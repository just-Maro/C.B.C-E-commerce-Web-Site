<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Rating;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Product;

class RatingController extends Controller
{

    public function show($id)
    {
        $rating = Rating::findOrFail($id);
        return response()->json($rating);
    }

    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'rating' => 'required|integer|min:1|max:5'
        ]);

        $user = auth()->user();

        // ✅ MUST BUY + DELIVERED
        $hasPurchased = Order::where('user_id', $user->id)
            ->where('status', 'delivered')
            ->whereHas('items', function ($q) use ($request) {
                $q->where('product_id', $request->product_id);
            })
            ->exists();

        if (!$hasPurchased) {
            return response()->json([
                'message' => 'You can only rate after purchasing and receiving the product'
            ], 403);
        }

        $rating = Rating::updateOrCreate(
            [
                'user_id' => $user->id,
                'product_id' => $request->product_id,
            ],
            [
                'rating' => $request->rating
            ]
        );

        // ✅ UPDATE PRODUCT STATS
        $product = Product::find($request->product_id);
        $product->rating_avg = $product->ratings()->avg('rating');
        $product->rating_count = $product->ratings()->count();
        $product->save();

        return response()->json([
            'message' => 'Rating saved',
            'rating' => $rating
        ]);
    }

    public function canRate($id)
    {
        $hasPurchased = Order::where('user_id', auth()->id())
            ->where('status', 'delivered')
            ->whereHas('items', fn($q) => $q->where('product_id', $id))
            ->exists();

        return response()->json([
            'canRate' => $hasPurchased
        ]);
    }
}
