<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class TempImageController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|mimes:png,jpg,jpeg,gif'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $image = $request->file('image');

        if (!$image) {
            return response()->json([
                'status' => false,
                'errors' => [
                    'image' => ['No file received']
                ]
            ]);
        }
        if (!empty($image)) {
            // 1. Extraire l'extension du fichier original
            $ext = $image->getClientOriginalExtension();

            // 2. Créer un nom unique pour l'image (pour éviter les doublons)
            $imageName = time() . '.' . $ext;
            //stocker dans la table iamges
            $model = new TempImage();
            $model->name = $imageName;
            $model->save();
            if (!file_exists(public_path('uploads/temp'))) {
                mkdir(public_path('uploads/temp'), 0777, true);
            }

            if (!file_exists(public_path('uploads/temp/petit'))) {
                mkdir(public_path('uploads/temp/petit'), 0777, true);
            }
            // 3. Sauvegarder l'image dans le dossier 'uploads/temp'
            $path = public_path('uploads/temp');

            if (!$image->move($path, $imageName)) {
                return response()->json([
                    'status' => false,
                    'errors' => [
                        'image' => ['Move failed']
                    ]
                ]);
            }
            //creer des petits images selon affichage
            $sourcePath = public_path('uploads/temp/' . $imageName);
            $destPath = public_path('uploads/temp/petit/' . $imageName);
            $manager = new ImageManager(new Driver());
            $image = $manager->read($sourcePath);

            $image = $image->resize(325, 260);
            $image->toPng()->save($destPath);
            return response()->json([
                'status' => true,
                'message' => 'Image uploaded successfully.',
                "data" => $model
            ]);


        }
    }
}
