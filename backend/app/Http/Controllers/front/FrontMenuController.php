<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FrontMenuController extends Controller
{
    // 🔹 Home : 4 derniers par catégorie
    public function homeMenus(): JsonResponse
    {
        return response()->json([

            'breakfast' => Menu::where('category', 'breakfast')->latest()->take(4)->get(),
            'lunch' => Menu::where('category', 'lunch')->latest()->take(4)->get(),
            'dinner' => Menu::where('category', 'dinner')->latest()->take(4)->get(),
        ]);
    }

    // 🔹 Page Menu : tout par catégorie
    public function allMenus(): JsonResponse
    {
        return response()->json([

            'breakfast' => Menu::where('category', 'breakfast')->latest()->get(),
            'lunch' => Menu::where('category', 'lunch')->latest()->get(),
            'dinner' => Menu::where('category', 'dinner')->latest()->get(),
        ]);
    }

}