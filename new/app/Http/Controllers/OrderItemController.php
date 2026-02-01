<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;


class OrderItemController extends Controller
{
    //
    
    //
    public function store (Request $request) {

        // خرئجی فرضی

        $userId = 1;

        // الان ما داریم در اصل یک سبد خرید میسازیم میدونی


        $order = Order::where('user_id', $userId)
        ->where('status','pending') // pendeing باز 
        ->first();
        
        //اگر نداشت بسازش

        if (!$order) {
            $order = Order::create([
                'user_id' => $userId,
                'total_price' => 0,
                'status' => 'pending',
            ]);
        }
        //اضافه کردن مصول به سبد
        $item = OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $request->product_id,
            'quantity' => 1,
            'price' => $request->price,
        ]);


        $order->total_price += $request->price;
        $order->save();



return response()->json($item->load('product'), 201);


    }

    public function index()
{
    return OrderItem::with('product')->get();
}



}
