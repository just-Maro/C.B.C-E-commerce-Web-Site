<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;



class Product extends Model
{
    protected $fillable = [
        'name',
        'description',
        'price',
        'slug',
        'quantity',
        'category_id',
        'image',
        'gender'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItems::class);
    }

    public function ratings()
    {
        return $this->hasMany(Rating::class);
    }

    public function getInStockAttribute()
    {
        return $this->quantity > 0;
    }

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($product) {
            if (!$product->slug) {
                $product->slug = Str::slug($product->name);
            }
        });
    }

    public function scopeBestSellers($query, $categoryId = null)
    {
        return $query
            ->select(
                'products.id',
                'products.name',
                'products.price',
                'products.image',
                'products.category_id',
                'products.description',
                'products.gender',
                'products.rating_avg',
                'products.rating_count'
            )
            ->with('category')
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->where('orders.status', 'delivered')
            ->selectRaw('SUM(order_items.quantity) as order_items_sum_quantity')
            ->groupBy(
                'products.id',
                'products.name',
                'products.price',
                'products.image',
                'products.category_id',
                'products.description',
                'products.gender',
                'products.rating_avg',
                'products.rating_count'
            )
            ->when($categoryId, fn($q) => $q->where('products.category_id', $categoryId))
            ->orderByDesc('order_items_sum_quantity');
    }
}
