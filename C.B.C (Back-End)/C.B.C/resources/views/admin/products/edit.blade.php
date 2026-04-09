@extends('admin.main')
@section('title', 'edit-product')

@section('body')
    <div class="col-md-12 grid-margin stretch-card">
        <div class="card">
            <div class="card-body">
                <h4 class="card-title">Edit Product</h4>
                <form class="forms-sample" action="{{ route('update-product', $product->id) }}" method="post"
                    enctype="multipart/form-data">
                    @csrf
                    <div class="form-group">
                        <label class="d-block mt-2">Name</label>
                        <input type="text" value="{{ $product->name }}" class="form-control mb-3"
                            placeholder="Name of Product" name="name">

                        <label class="d-block mt-2">Description</label>
                        <input type="text" value="{{ $product->description }}" class="form-control mb-3"
                            placeholder="Description" name="description">

                        <label class="d-block mt-2">Category</label>
                        <select class="btn btn-primary" name="category_id">
                            @foreach ($categories as $category)
                                <option value="{{ $category->id }}">{{ $category->name }}</option>
                            @endforeach
                        </select>

                        <label class="d-block mt-3">Slug</label>
                        <input type="text" value="{{ $product->slug }}" class="form-control mb-3" placeholder="Slug"
                            name="slug">

                        <label class="d-block mt-2">Price</label>
                        <input type="number" value="{{ $product->price }}" class="form-control mb-3" placeholder="Price"
                            name="price">

                        <label class="d-block mt-2">Gender</label>
                        <input type="text" value="{{ $product->gender }}" class="form-control mb-3" placeholder="Gender"
                            name="gender">

                        <label class="d-block mt-2">Quantity</label>
                        <input type="number" value="{{ $product->quantity }}" class="form-control mb-3"
                            placeholder="Quantity" name="quantity">

                        <label class="d-block mt-2">Image</label>
                        <input type="file" class="mb-3" name="image">
                    </div>
                    <button type="submit" class="btn btn-primary mr-2">Submit</button>
                </form>
            </div>

        @endsection
