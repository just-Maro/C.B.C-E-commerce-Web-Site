<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Order;

class HomeController extends Controller
{
    public function index()
    {
        $totalOrders = Order::count();
        $totalSales = Order::sum('total');
        $monthlyIncome = Order::where('payment_status', 'paid')
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->sum('total');
        $expenses = Order::sum('total') * .30;
        return view('admin.home', compact('totalOrders', 'totalSales', 'monthlyIncome', 'expenses'));
    }
}
