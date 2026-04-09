<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\WishList;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WishlistsController extends Controller
{
    public function index()
    {
        $wishlistItems = Auth::user()
            ->wishlists()
            ->with('product')
            ->get();

        return response()->json([
            'wishlistItems' => $wishlistItems
        ]);
    }

    public function store($id)
    {
        $productExists = Product::find($id);
        if (!$productExists) {
            return response()->json([
                'message' => 'Product does not exist'
            ], 404);
        }

        $wishlistItem = WishList::where('user_id', Auth::id())
            ->where('product_id', $id)
            ->first();

        if ($wishlistItem) {
            return response()->json([
                'status' => 'exists',
                'message' => 'Product is already in your wishlist',
                'wishlistItem' => $wishlistItem
            ], 200);
        }

        // If not, add it
        $wishlistItem = WishList::create([
            'user_id' => Auth::id(),
            'product_id' => $id
        ]);
        return response()->json([
            'status' => 'success',
            'message' => 'Product added to wishlist',
            'wishlistItem' => $wishlistItem
        ], 201);
    }

    public function delete($productId)
    {
        $wishlistItem = WishList::where('user_id', Auth::id())->where('product_id', $productId)->first();
        if ($wishlistItem) {
            $wishlistItem->delete();
        }
        return response()->json(['message' => 'Product removed from wishlist']);
    }

    public function toggle(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id'
        ]);

        $wishlistItem = WishList::where('user_id', Auth::id())
            ->where('product_id', $request->product_id)
            ->first();

        if ($wishlistItem) {
            $wishlistItem->delete();
            $added = false;
        } else {
            WishList::create([
                'user_id' => Auth::id(),
                'product_id' => $request->product_id
            ]);
            $added = true;
        }
        return response()->json([
            'added' => $added,
            'message' => $added ? 'Product added to wishlist' : 'Product removed from wishlist'
        ]);
    }
}
