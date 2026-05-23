<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use App\Models\User;
class AdminAuthController extends Controller
{
    public function authenticate(Request $request)
    {

        $validator = Validator::make($request->all(), [

            'email' => 'required|email',
            'password' => 'required'

        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => "Please fix the validation errors",
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 400);

        }
        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            $userId = auth('sanctum')->user()->id;
            $user = User::find($userId);
            if ($user->role != "admin") {
                return response()->json([
                    'status' => false,
                    'message' => "Either email/password is icorrect.",
                    'data' => []
                ], 404);
            }

            $token = $user->createToken('token')->plainTextToken;
            return response()->json([
                'status' => true,
                'message' => "You have logged in successfully.",
                'data' => [
                    'name' => $user->name,
                    'token' => $token
                ]

            ], 200);

        } else {
            return response()->json([
                'status' => false,
                'message' => "Either email/password is icorrect.",
                'data' => []
            ], 404);
        }
    }


    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => true,
            'message' => 'Logged out successfully'
        ]);
    }
}