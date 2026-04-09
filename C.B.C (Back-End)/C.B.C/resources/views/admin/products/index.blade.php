@extends('admin.main')
@section('title', 'product')

@section('body')
    <div class="card">
        <div class="card-body">
            <div class="mb-4">
                <a href="{{ route('create-product') }}"><button class="btn btn-primary btn-lg py-3 px-6 mb-3">Add Product</button></a>
            </div>
            <div class="row justify-content-center mb-5">
                <div class="col-md-8 col-lg-6">
                    <form method="GET" action="{{ route('product') }}" class="shadow-xl">
                        <div class="input-group input-group-xl rounded-4 bg-dark border border-white p-2">
                            <input
                                type="text"
                                name="search"
                                class="form-control bg-transparent text-white border-0 px-2 py-2 fs-5"
                                placeholder="🔍 Search products by name, category, slug..."
                                value="{{ $search ?? '' }}"
                                style="outline: none;"
                            >
                            <button type="submit" class="btn btn-primary px-2 py-2 fs-5 rounded-end-4">
                                <i class="fa fa-search me-2"></i>Search
                            </button>
                            @if($search ?? false)
                                <a href="{{ route('product') }}" class="btn btn-outline-light px-2 py-2 fs-5">
                                    <i class="fa fa-times me-2"></i>Clear
                                </a>
                            @endif
                        </div>
                    </form>
                </div>
            </div>
            <h4 class="card-title">Products @if(isset($search) && $search) - Searching for "{{ $search }}"@endif</h4>
            <div class="table-responsive">
                <table class="table table-sm table-responsive-sm text-white">
                    <thead>
                        <tr>
                            <th class="text-white">#</th>
                            <th class="text-white text-center">Name</th>
                            <th class="text-white text-center">Image</th>
                            <th class="text-white text-center">Category</th>
                            <th class="text-white text-center">Slug</th>
                            <th class="text-white text-center">Gender</th>
                            <th class="text-white text-center">Price</th>
                            <th class="text-white text-center">Quantity</th>
                            <th class="text-white text-center">In Stock</th>
                            <th class="text-white text-center">Best Seller</th>
                            <th class="text-white">Description</th>
                            <th class="text-white text-center">Edit</th>
                            <th class="text-white text-center">Delete</th>
                        </tr>
                    </thead>
                    @foreach ($products as $product)
                        <tbody>
                            <tr>
                                <td class="text-center">{{ $loop->iteration }}</td>
                                <td class="text-center">{{ $product->name }}</td>
                                <td class="text-center"><img src="{{ asset('storage/' . $product->image) }}" alt="">
                                </td>
                                <td class="text-center">{{ $product->category->name }}</td>
                                <td class="text-center">{{ $product->slug }}</td>
                                <td class="text-center">{{ $product->gender }}</td>
                                <td class="text-center">{{ $product->price }}</td>
                                <td class="text-center">{{ $product->quantity }}</td>
                                @if ($product->quantity > 0)
                                    <td class="text-center"><span class="text-green-600 font-bold">In Stock</span></td>
                                @else
                                    <td class="text-center"><span class="text-red-600 font-bold">Out of Stock</span></td>-
                                @endif

                                @if (in_array($product->id, $bestSellerIds))
                                    <td class="text-center"><span class="badge badge-success">🔥 Best Seller</span></td>
                                @else
                                    <td class="text-center"><span class="">—</span></td>
                                @endif
                                <td class="text-center">{{ $product->description }}</td>
                                <td class="text-center"><a href="{{ route('edit-product', $product->id) }}"
                                        style="margin-right:10px; color:blue;"><i
                                            class="d-flex justify-content-center fa-solid fa-pen-to-square"></i></a></td>
                                <td class="text-center"><a href="{{ route('delete-product', $product->id) }}"
                                        style="margin-right:10px; color:red;"><i
                                            class="d-flex justify-content-center fa-solid fa-trash"></i></a></td>
                            </tr>
                    @endforeach
                    </tbody>
                </table>
                <div class="d-flex justify-content-center mt-4">
                    @if ($products->hasPages())
                        {{ $products->links('admin.pagination') }}
                    @endif
                </div>
            </div>

        @endsection
