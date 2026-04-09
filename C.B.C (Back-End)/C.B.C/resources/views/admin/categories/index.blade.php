@extends('admin.main')
@section('title', 'category')

@section('body')
    <div class="card">
        <div class="card-body">
            <div class="mb-4">
                <a href="{{ route('create-category') }}"><button class="btn btn-primary btn-lg py-3 px-6 mb-3">➕ Add Category</button></a>
            </div>
            <div class="row justify-content-center mb-5">
                <div class="col-md-8 col-lg-6">
                    <form method="GET" action="{{ route('category') }}" class="shadow-xl">
                        <div class="input-group input-group-xl rounded-4 bg-dark border border-white p-2">
                            <input
                                type="text"
                                name="search"
                                class="form-control bg-transparent text-white border-0 px-2 py-2 fs-5"
                                placeholder="🔍 Search categories..."
                                value="{{ $search ?? '' }}"
                                style="outline: none;"
                            >
                            <button type="submit" class="btn btn-primary px-2 py-2 fs-5 rounded-end-4">
                                <i class="fa fa-search me-2"></i>Search
                            </button>
                            @if($search ?? false)
                                <a href="{{ route('category') }}" class="btn btn-outline-light px-2 py-2 rounded-end-4 fs-5">
                                    <i class="fa fa-times me-2"></i>Clear
                                </a>
                            @endif
                        </div>
                    </form>
                </div>
            </div>
            <h4 class="card-title">Categories @if(isset($search) && $search) - Searching for \"{{ $search }}\"@endif</h4>
            <div class="table-responsive">
                <table class="table table-sm table-responsive-sm text-white">
                    <thead>
                        <tr>
                            <th class="text-white">#</th>
                            <th class="text-white">Name</th>
                            <th class="text-white">Created at</th>
                            <th class="text-white text-center">Edit</th>
                            <th class="text-white text-center">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($categories as $category)
                            <tr>
                                <td>{{ $loop->iteration }}</td>
                                <td>{{ $category->name }}</td>
                                <td>{{ $category->created_at }}</td>
                                <td><a href="{{ route('edit-category', $category->id) }}"
                                        style="margin-right:10px; color:blue;"><i
                                            class="d-flex justify-content-center fa-solid fa-pen-to-square"></i></a></td>
                                <td><a href="{{ route('delete-category', $category->id) }}"
                                        style="margin-right:10px; color:red;"><i
                                            class="d-flex justify-content-center fa-solid fa-trash"></i></a></td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
                <div class="d-flex justify-content-center mt-4">
                    @if ($categories->hasPages())
                        {{ $categories->links('admin.pagination') }}
                    @endif
                </div>
            </div>

        @endsection
