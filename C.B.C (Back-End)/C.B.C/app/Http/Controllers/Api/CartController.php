<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItems;
use App\Models\Product;
use Illuminate\Http\Request;

use function Symfony\Component\String\s;

class CartController extends Controller
{
    public function getCart()
    {
        $cart = Cart::where('user_id', auth()->id())
            ->with('items.product')
            ->first();

        if (!$cart) {
            return response()->json([
                'cart' => ['items' => []],
                'numOfItems' => 0,
                'cartId' => null,
                'totalCartPrice' => 0
            ], 200);
        }

        $totalPrice = $cart->items->sum(function ($item) {
            return $item->price;
        });

        return response()->json([
            'cart' => $cart,
            'numOfItems' => $cart->items()->sum('quantity'),
            'cartId' => $cart->id,
            'totalCartPrice' => $totalPrice
        ], 200);
    }

    public function addToCart($product_id, Request $request)
    {
        $product = Product::findOrFail($product_id);

        if ($product->quantity < $request->quantity) {
            return response()->json([
                'message' => 'Not enough stock available'
            ], 400);
        }

        $cart = Cart::firstOrCreate([
            'user_id' => auth()->id()
        ]);

        $item = $cart->items()
            ->where('product_id', $product->id)
            ->first();

        if ($item) {
            $item->update([
                'quantity' => $item->quantity + 1,
                'price' => $product->price * ($item->quantity + 1)
            ]);
        } else {
            $cart->items()->create([
                'product_id' => $product->id,
                'price' => $product->price,
                'quantity' => 1
            ]);
        }

        return response()->json(
            [
                'cart' => $cart->load('items.product'),
                'numOfItems' => $cart->items()->sum('quantity'),
                'cartId' => $cart->id,
                'totalCartPrice' => $cart->items->sum('price'),
                'status' => 'success',
                'message' => 'The Perfume Added to cart'
            ],
            201
        );
    }

    public function updateCart(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $item = CartItems::with(['product', 'cart.items'])
            ->where('id', $id)
            ->whereHas('cart', function ($query) {
                $query->where('user_id', auth()->id());
            })
            ->first();

        if (!$item) {
            return response()->json([
                'message' => 'Item not found or not yours'
            ], 404);
        }

        if ($item->product->quantity < $request->quantity) {
            return response()->json([
                'message' => 'Not enough stock'
            ], 400);
        }

        $item->quantity = $request->quantity;
        $item->price = $item->product->price * $request->quantity;
        $item->save();

        $cartTotal = $item->cart->items->sum('price');

        return response()->json([
            'message' => 'Updated',
            'item' => $item,
            'cart_total' => $cartTotal
        ]);
    }

    public function mergeCart(Request $request)
    {
        $user = auth()->user();

        $cart = Cart::firstOrCreate([
            'user_id' => $user->id
        ]);

        foreach ($request->products as $guestItem) {

            $product = Product::find($guestItem['product_id']);

            if (!$product) continue;

            if ($product->quantity < $guestItem['quantity']) {
                continue;
            }

            $existingItem = $cart->items()
                ->where('product_id', $product->id)
                ->first();

            if ($existingItem) {
                $existingItem->quantity = $guestItem['quantity']; // SET to guest qty
                $existingItem->price = $product->price * $guestItem['quantity'];
                $existingItem->save();
            } else {
                $cart->items()->create([
                    'product_id' => $product->id,
                    'quantity' => $guestItem['quantity'],
                    'price' => $product->price * $guestItem['quantity']
                ]);
            }
        }

        return response()->json([
            'message' => 'Cart merged successfully'
        ]);
    }


    public function removeItem($id = null)
    {
        // Check if ID was provided
        if (!$id) {
            return response()->json(['message' => 'No ID provided'], 400);
        }

        // Find the item and make sure it belongs to the authenticated user
        $item = CartItems::where('id', $id)
            ->whereHas('cart', function ($query) {
                $query->where('user_id', auth()->id());
            })
            ->first();

        if (!$item) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        // Get the cart before deleting the item
        $cart = Cart::find($item->cart_id);

        $item->delete();

        if ($cart && $cart->items()->count() === 0) {
            $cart->delete();
        }

        return response()->json(['message' => 'Removed']);
    }

    public function deleteAll(Request $request)
    {
        $user = $request->user();
        $cart = Cart::with('items')->where('user_id', $user->id)->first();
        if ($cart) {
            $cart->items()->delete();
        }
        return response()->json(['message' => 'All CartItems deleted successfully']);
    }
}
