@extends('admin.main')
@section('title', 'user')

@section('body')
    <div class="card">
        <div class="card-body">
            <div class="mb-4">
                <a href="{{ route('create-user') }}"><button class="btn btn-primary btn-lg py-3 px-6 mb-3">Add User</button></a>
            </div>
            <div class="row justify-content-center mb-5">
                <div class="col-md-8 col-lg-6">
                    <form method="GET" action="{{ route('user') }}" class="shadow-xl">
                        <div class="input-group input-group-xl rounded-4 bg-dark border border-white p-2">
                            <input
                                type="text"
                                name="search"
                                class="form-control bg-transparent text-white border-0 px-2 py-2 fs-5"
                                placeholder="🔍 Search users by name or email..."
                                value="{{ $search ?? '' }}"
                                style="outline: none;"
                            >
                            <button type="submit" class="btn btn-primary px-2 py-2 fs-5 rounded-end-4">
                                <i class="fa fa-search me-2"></i>Search
                            </button>
                            @if($search ?? false)
                                <a href="{{ route('user') }}" class="btn btn-outline-light px-2 py-2 rounded-end-4 fs-5">
                                    <i class="fa fa-times me-2"></i>Clear
                                </a>
                            @endif
                        </div>
                    </form>
                </div>
            </div>
            <h4 class="card-title">Users @if(isset($search) && $search) - Searching for "{{ $search }}"@endif</h4>
            <div class="table-responsive">
                <table class="table table-sm table-responsive-sm text-white">
                    <thead>
                        <tr>
                            <th class="text-white">#</th>
                            <th class="text-white">Name</th>
                            {{-- <th class="text-white">Image</th> --}}
                            <th class="text-white">Email</th>
                            <th class="text-white">Role</th>
                            <th class="text-white text-center">Created</th>
                            <th class="text-white">Edit</th>
                            <th class="text-white">Delete</th>
                        </tr>
                    </thead>
                    @foreach ($users as $user)
                        <tbody>
                            <tr>
                                <td>{{ $loop->iteration }}</td>
                                <td>{{ $user->name }}</td>
                                {{-- <td><img src="{{asset('storage/' . $user->image)}}" alt=""></td> --}}
                                <td>{{ $user->email }}</td>
                                <td>{{ $user->role }}</td>
                                <td class="text-center">{{ $user->created_at }}</td>
                                <td><a href="{{ route('edit-user', $user->id) }}" style="margin-right:10px; color:blue;"><i
                                            class="d-flex justify-content-center fa-solid fa-pen-to-square"></i></a></td>
                                <td><a href="{{ route('delete-user', $user->id) }}" style="margin-right:10px; color:red;"><i
                                            class="d-flex justify-content-center fa-solid fa-trash"></i></a></td>
                            </tr>
                    @endforeach
                    </tbody>
                </table>
                <div class="d-flex justify-content-center mt-4">
                    @if ($users->hasPages())
                        {{ $users->links('admin.pagination') }}
                    @endif
                </div>
            </div>

        @endsection
