<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Order;
use App\Models\OrderItem;


class ShowController extends Controller
{
    //
    public function index () {
        $users = User::all();

        
        return response()->json($users);
        
    }
    public function indexOrder () {
        $users = Order::all();

        
        return response()->json($users);

    }
    public function indexOrderItem () {
        $users = OrderItem::all();

        
        return response()->json($users);

    }
}
