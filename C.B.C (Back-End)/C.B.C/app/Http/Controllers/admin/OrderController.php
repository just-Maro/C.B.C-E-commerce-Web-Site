<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');

        $orders = Order::with('user', 'items.product')
            ->when($search, function ($query, $search) {
                return $query->where(function($q) use ($search) {
                    $q->where('id', 'LIKE', "%{$search}%")
                      ->orWhere('address', 'LIKE', "%{$search}%")
                      ->orWhereHas('user', function($q) use ($search) {
                          $q->where('name', 'LIKE', "%{$search}%")
                            ->orWhere('email', 'LIKE', "%{$search}%");
                      });
                });
            })
            ->latest()
            ->paginate(20);

        return view('admin.orders.index', compact('orders', 'search'));
    }

    public function edit(Order $order)
    {
        $order->load('user');

        $statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        $paymentStatuses = ['pending', 'paid', 'failed'];
        $paymentMethods = ['cash', 'visa', 'instapay'];

        return view('admin.orders.edit', compact('order', 'statuses', 'paymentStatuses', 'paymentMethods'));
    }

    public function update(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled',
            'payment_status' => 'required|in:unpaid,paid,failed',
            'payment_method' => 'required|in:cash,visa,instapay',
            'address' => 'required|string|max:255',
        ]);

        $order->update($request->only(['status', 'payment_status', 'payment_method', 'address']));

        return redirect()->route('orders')->with('success', 'Order updated successfully');
    }


    public function destroy($id)
    {
        $order = Order::findOrFail($id);
        $order->delete();
        return redirect()->route('orders')->with('success', 'Order Deleted');
    }
}
