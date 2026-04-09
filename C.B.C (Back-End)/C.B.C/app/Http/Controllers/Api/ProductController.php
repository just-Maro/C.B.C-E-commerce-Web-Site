<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Cart;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function getByCategory($id)
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'message' => 'Category not found'
            ], 404);
        }

        $products = Product::where('category_id', $id)->paginate(30);

        $products->each(fn($p) => $p->image = asset('storage/' . $p->image));

        return response()->json([
            'category_name' => $category->name,
            'products' => $products
        ]);
    }

    public function getMenProducts()
    {
        $products = Product::where('gender', 'male')->paginate(30);
        $products->getcollection()->transform(function ($p) {
            $p->image = asset('storage/' . $p->image);
            return $p;
        });
        return response()->json($products);
    }

    public function getWomenProducts()
    {
        $products = Product::where('gender', 'female')->paginate(30)
            ->map(function ($p) {
                $p->image = asset('storage/' . $p->image);
                return $p;
            });
        return response()->json($products);
    }

    public function getunisexProducts()
    {
        $products = Product::where('gender', 'unisex')->paginate(30)
            ->map(function ($p) {
                $p->image = asset('storage/' . $p->image);
                return $p;
            });
        return response()->json($products);
    }

    public function show(Product $product)
    {
        $product->load(['ratings.user', 'category']);
        $averageRating = $product->ratings()->avg('rating');
        $ratingCount = $product->ratings()->count();
        $distribution = [
            5 => $product->ratings->where('rating', 5)->count(),
            4 => $product->ratings->where('rating', 4)->count(),
            3 => $product->ratings->where('rating', 3)->count(),
            2 => $product->ratings->where('rating', 2)->count(),
            1 => $product->ratings->where('rating', 1)->count(),
        ];


        $total = 0;
        if (auth()->check()) {
            $cart = Cart::with('items.product')->where('user_id', auth()->user()->id)->first();
            if ($cart) $total = $cart->items->sum(fn($item) => $item->price);
        }

        return response()->json([
            'id' => $product->id,
            'name' => $product->name,
            'description' => $product->description,
            'price' => $product->price,
            'quantity' => $product->quantity,
            'product_image' => asset('storage/' . $product->image),
            'category' => [
                'id' => $product->category->id,
                'name' => $product->category->name,
            ],
            'rating_summary' => [
                'average' => $averageRating,
                'count' => $ratingCount,
                'distribution' => $distribution
            ],
            'reviews' => $product->ratings->map(fn($rating) => [
                'id' => $rating->id,
                'user' => $rating->user->name,
                'rating' => $rating->rating,
                'created_at' => $rating->created_at->diffForHumans(),
            ]),
            'user_rating' => auth()->check()
                ? optional($product->ratings()->where('user_id', auth()->id())->first())->rating
                : null,
            'cart_total' => $total,
        ]);
    }

    public function bestSellers()
    {
        $products = Product::bestSellers()
            ->limit(15)
            ->get();
        $products->each(fn($p) => $p->image = asset('storage/' . $p->image));
        return response()->json($products);}
}
