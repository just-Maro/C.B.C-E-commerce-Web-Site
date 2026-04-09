<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');

        $products = Product::with('category')
            ->when($search, function ($query, $search) {
                return $query->where(function($q) use ($search) {
                    $q->where('name', 'LIKE', "%{$search}%")
                      ->orWhere('slug', 'LIKE', "%{$search}%")
                      ->orWhere('description', 'LIKE', "%{$search}%")
                      ->orWhereHas('category', function($q) use ($search) {
                          $q->where('name', 'LIKE', "%{$search}%");
                      });
                });
            })
            ->paginate(30);

        // Get best seller product IDs
        $bestSellerIds = Product::select('products.id')
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->where('orders.payment_status', 'completed')
            ->groupBy('products.id')
            ->orderByRaw('SUM(order_items.quantity) DESC')
            ->take(10)
            ->pluck('products.id')
            ->toArray();
        return view("admin.products.index", compact("products", "bestSellerIds", "search"));
    }

    public function create()
    {
        $categories = Category::all();
        return view("admin.products.create", compact("categories"));
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required|unique:Products',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'quantity' => 'required|integer',
            'gender' => 'required|string',
            'slug' => 'required|unique:Products,slug',
            'category_id' => 'required|exists:categories,id',
            'image' => 'required|image|mimes:jpg,png,jpeg|max:2048'
        ]);
        if ($request->hasFile('image')) {
            $validate['image'] = $request->file('image')->store('products', 'public');
        }
        Product::create($validate);
        return redirect()->route('product')->with('success', 'Product Created');
    }

    public function show($id)
    {
        $product = Product::with('comments.user')->findOrFail($id);
        $total = 0;
        if (auth()->check()) {
            $carts = Cart::with('items.product',)->where('user_id', auth()->user()->id)->first();
            if ($carts) {
                $total = $carts->items->sum(function ($item) {
                    return $item->price;
                });
            }
        }
        $categories = Category::all();
        return view('customer.showProduct', compact('product', 'categories', 'total'));
    }

    public function edit($id)
    {
        $categories = Category::all();
        $product = Product::find($id);
        return view('admin.products.edit', compact('product', 'categories'));
    }

    public function update(Request $request, $id)
    {
        $product = Product::find($id);
        $request->validate([
            'name' => 'required|unique:Products,name,' . $product->id,
            'description' => 'required|string',
            'price' => 'required|numeric',
            'quantity' => 'required|integer',
            'gender' => 'required|string',
            'slug' => 'required|unique:Products,slug,' . $product->id,
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpg,png,jpeg|max:2048'
        ]);
        $data = $request->only('name', 'description', 'price', 'quantity', 'slug', 'category_id', 'gender');

        if ($request->hasFile('image')) {
            if ($product->image && Storage::disk('public')->exists($product->image)) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        }
        $product->update($data);
        return redirect()->route('product')->with('success', 'Product Updated');
    }
    public function bestSellers()
    {
        $bestSellers = Product::select('products.*', DB::raw('SUM(order_items.quantity) as total_sold'))
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->where('orders.status', 'completed')
            ->groupBy('products.id')
            ->orderByDesc('total_sold')
            ->take(10)
            ->get();

        return response()->json($bestSellers);
    }

    public function delete($id)
    {
        $product = Product::find($id);
        $product->delete();
        return redirect()->route('product')->with('success', 'Product Deleted');
    }
}
