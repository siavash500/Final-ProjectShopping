<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    // نمایش فرم Blade
    public function create()
    {
        return view('pcreate'); // مسیر view
    }

    // ذخیره محصول
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'image' => 'required|image|mimes:jpg,jpeg,png|max:10048',
        ]);

        // ذخیره فایل در storage/app/public/products
        $path = $request->file('image')->store('products', 'public');

        // ذخیره در دیتابیس
        Product::create([
            'name' => $request->name,
            'price' => $request->price,
            'image' => $path,
        ]);

        return redirect()->route('products.create')->with('success', 'Product uploaded successfully!');
    }



    ///now we want to get the all data and send they to react

public function index()
{
    // همه محصولات
    $products = Product::all();
    

    // اگر چیزی وجود دارد، مسیر عکس را کامل کن
    $products = $products->map(function ($product) {
        // اگر image خالی نیست
        if ($product->image) {
            $product->image = asset('storage/' . $product->image);
        } else {
            $product->image = null;
        }
        return $product;
    });

    return response()->json($products);
}

public function show($id)
{
    // پیدا کردن محصول با id
    $product = Product::find($id);

    // اگر محصول وجود نداشت
    if (!$product) {
        return response()->json(null, 404);
    }

    // کامل کردن مسیر تصویر
    if ($product->image) {
        $product->image = asset('storage/' . $product->image);
    }

    return response()->json($product);
}


   

}
