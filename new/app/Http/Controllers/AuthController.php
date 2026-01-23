<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    //
    public function register (Request $request){
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            // ما نباد همینطوری رمز عبور کاربر رو ذخیره کنیم برای امن سازی از
            // Hash::make استفاده میکنیم
            //به یک رشته ثابت با طول مشخص تبدیل می‌کنه که نمی‌شه به راحتی به اصل رمز عبور دسترسی پیدا کرد
            
            
        ]);
        return response()->json([
            'message' => 'User created',
            'user' => $user
        ], 201);
    }
}
