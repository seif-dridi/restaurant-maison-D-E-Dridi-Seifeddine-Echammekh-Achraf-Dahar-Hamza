<?php

namespace App\Http\Controllers\admin;
use App\Http\Controllers\Controller;

use App\Models\Menu;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use App\Models\TempImage;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MenuController extends Controller
{
    //pour afficher le menu fetch
    public function index()
    {
        $menus = Menu::orderBy('created_at', 'DESC')->get();

        return response()->json([
            'status' => true,
            'message' => "Category fetched successfully.",
            'data' => [
                'menus' => $menus
            ]
        ]);
    }
    //pour stocker un item dans bd
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|min:3|unique:menu,name',
            'price' => 'required',
            'category' => 'required',
            'imageId' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => "Please fix the validation errors.",
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 422);
        }

        $menu = new Menu();
        $menu->name = $request->name;
        $menu->description = $request->description;
        $menu->price = $request->price;
        $menu->category = strtolower($request->category);


        $menu->save();
        if ($request->imageId > 0) {

            $tempImage = TempImage::find($request->imageId);
            if ($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);
                $fileName = strtotime('now') . $menu->id . '.' . $ext;
                $sourcePath = public_path('uploads/temp/' . $tempImage->name);
                $destPath = public_path('uploads/menu/' . $fileName);
                $manager = new ImageManager(new Driver());
                $image = $manager->read($sourcePath);

                $image = $image->resize(325, 260);
                $image->toPng()->save($destPath);

                $menu->image = $fileName;
                $menu->save();

            }
        }// On enregistre l'objet dans la base de données

        return response()->json([
            'status' => true,
            'message' => "Menu added successfully.",
            'data' => [
                'menu' => $menu
            ]
        ], 200);

    }
    //fetch un seul item de la bd
    public function show($id)
    {
        $menu = Menu::find($id);
        if ($menu == null) {
            return response()->json([
                'status' => false,
                'message' => "Menu not found.",
                'data' => []
            ], 404);
        }

        return response()->json([
            'status' => true,
            'message' => "Menu found.",
            'data' => [
                'menu' => $menu
            ]
        ], 200);
    }
    //pour modifier un item
    public function update($id, Request $request)
    {
        $menu = Menu::find($id);
        if ($menu == null) {
            return response()->json([
                'status' => false,
                'message' => "Menu not found.",
                'data' => []
            ], 404);
        }
        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|min:3|unique:menu,name,' . $id,
            'price' => 'sometimes|numeric|min:0',
            'category' => 'sometimes|in:breakfast,lunch,dinner',
            'image' => 'sometimes'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => "Please fix the validation errors.",
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 422);
        }


        $menu->update($request->only([
            'name',
            'description',
            'price',
            'category',

        ]));

        // Save Temp Image here
        if ($request->imageId > 0) {
            $oldImage = $menu->image;
            $tempImage = TempImage::find($request->imageId);
            if ($tempImage != null) {
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);
                $fileName = strtotime('now') . $menu->id . '.' . $ext;
                $sourcePath = public_path('uploads/temp/' . $tempImage->name);
                $destPath = public_path('uploads/menu/' . $fileName);
                $manager = new ImageManager(new Driver());
                $image = $manager->read($sourcePath);

                $image = $image->resize(325, 260);
                $image->toPng()->save($destPath);

                $menu->image = $fileName;
                $menu->save();
                if ($oldImage != "") {
                    File::delete(public_path("uploads/menu/") . $oldImage);
                }
            }
        }
        $menu->refresh();

        return response()->json([
            'status' => true,
            'message' => "Menu updated successfully.",
            'data' => [
                'menu' => $menu
            ]
        ], 200);



    }
    //pour supprimer un item
    public function destroy($id)
    {
        $menu = Menu::find($id);
        if ($menu == null) {
            return response()->json([
                'status' => false,
                'message' => "Menu not found.",
                'data' => []
            ], 404);
        }
        $menu->delete();
        return response()->json([
            'status' => true,
            'message' => "Menu deleted successfully.",
            'data' => []
        ], 200);
    }
}
