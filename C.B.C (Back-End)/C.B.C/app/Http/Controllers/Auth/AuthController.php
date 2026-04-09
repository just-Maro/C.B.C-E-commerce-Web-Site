<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{

    public function register(Request $request)
    {
        // 1️⃣ Validate
        // there is two ways to validate the request data in laravel,

        // The first one is using the validate method directly on the request object,
        // $validator = Validator::make($request->all(), [
        //     'name' => ['required', 'string', 'max:255'],
        //     'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
        //     'password' => ['required', 'string', 'min:8', 'confirmed', Password::default()]
        // ]);

        // if ($validator->fails()) {
        //     return response()->json([
        //         'success' => false,
        //         'errors' => $validator->errors()
        //     ], 422);
        // }

        // The second one is using the Validator facade. both ways are valid and can be used according to your preference. here is how you can use both methods:
        $request->validate([

            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed', Password::default()]
        ]);

        // 2️⃣ Create User
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role ?? 'customer', // default role
        ]);

        // 4️⃣ Return Response
        return response()->json([
            'success' => true,
            'user' => new UserResource($user),
            'message' => 'User registered successfully'
        ], 201);
    }

    public function Login(Request $request)
    {
        // 1️⃣ Validate
        $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string']
        ]);

        // 2️⃣ Check if the user exists
        $user = User::where('email', $request->email)->first();

        // 3️⃣ generate token and authenticate user
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email or password'
            ], 422);
        }

        $token = '';

        $token = $user->createToken('Api_Token')->plainTextToken;

        // 4️⃣ Return Response
        if ($token) {
            return response()->json([
                'success' => true,
                'user' => new UserResource($user),
                'token' => $token,
                'message' => $user->name . ' logged in successfully'
            ], 201);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Failed to log in'
            ], 422);
        }
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'User logged out successfully',
        ], 201);
    }
}
