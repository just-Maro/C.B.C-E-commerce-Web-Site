<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use App\Mail\OrderPlacedMail;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::where('user_id', auth()->id())
            ->with('user', 'items.product')
            ->paginate(15);

        return response()->json([
            'status' => 'success',
            'orders' => $orders,
        ]);
    }

    public function checkout(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'city' => 'required|string',
            'address'            => 'required|string|max:255',
            'payment_method'     => 'required|in:cash,visa,instapay',
            'phone'              => 'required|regex:/^01[0-9]{9}$/|max:20',
            'items'              => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity'   => 'required|integer|min:1',
            'shipping_price'     => 'nullable|numeric|min:0',
        ], [
            'phone.regex' => 'Phone must be a valid Egyptian mobile number (format: 01xxxxxxxxx, 11 digits).',
        ]);

        // ✅ 👉 ADD SHIPPING LOGIC HERE
        $shippingPrice = match ($request->city) {
            // Zone 1 (Nearby - cheapest)
            'Cairo', 'Giza', 'Qalyubia' => 75,

            // Zone 2 (Delta & Canal)
            'Alexandria', 'Beheira', 'Kafr El Sheikh', 'Gharbia',
            'Dakahlia', 'Sharqia', 'Monufia', 'Ismailia',
            'Suez', 'Port Said', 'Damietta' => 100,

            // Zone 3 (Upper Egypt)
            'Fayoum', 'Beni Suef', 'Minya', 'Assiut',
            'Sohag', 'Qena', 'Luxor', 'Aswan' => 120,

            // Zone 4 (Remote areas)
            'Red Sea', 'New Valley', 'Matrouh',
            'North Sinai', 'South Sinai' => 150,

            default => 150,
        };

        DB::beginTransaction();

        try {
            $order = Order::create([
                'user_id'        => $user->id,
                'address'        => $request->address,
                'phone'          => $request->phone,
                'payment_method' => $request->payment_method,
                'subtotal'       => 0,
                'shipping_price' => $shippingPrice,
                'total'          => 0,
                'status'         => 'pending',
                'payment_status' => 'pending',
            ]);

            $subtotal = 0;
            foreach ($request->items as $item) {

                $product = Product::where('id', $item['product_id'])
                    ->lockForUpdate()
                    ->first();

                if (!$product) {
                    throw new \Exception('Product not found');
                }

                if ($product->quantity < $item['quantity']) {
                    throw new \Exception("Insufficient stock for " . $product->name . ". Available: " . $product->quantity);
                }

                $subtotal += $product->price * $item['quantity'];

                $product->quantity -= $item['quantity'];
                $product->save();

                $order->items()->create([
                    'product_id' => $product->id,
                    'quantity'   => $item['quantity'],
                    'price'      => $product->price,
                ]);
            }

            $order->update([
                'subtotal' => $subtotal,
                'total'    => $subtotal + $shippingPrice
            ]);

            DB::commit();

            // 🔥 send email AFTER commit
            $order->load('items.product', 'user');

            try {
                Mail::to(config('mail.admin_address'))
                    ->send(new OrderPlacedMail($order));
            } catch (\Exception $e) {
                Log::error('Mail failed: ' . $e->getMessage());
            }

            return response()->json([
                'status' => 'success',
                'order'  => $order->load('items.product'),
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'status'  => 'error',
                'message' => 'Failed to place order: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show($id)
    {
        $order = Order::where('user_id', auth()->id())->with('items.product')->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'order' => $order,
        ]);
    }

    public function delete($id)
    {
        try {
            $order = Order::findOrFail($id);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Order not found'
            ], 404);
        }

        $order->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Order deleted successfully',
        ]);
    }
}
