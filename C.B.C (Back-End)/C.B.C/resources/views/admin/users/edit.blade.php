@extends('admin.main')
@section('title', 'edit-user')

@section('body')
    <div class="col-md-12 grid-margin stretch-card">
        <div class="card">
            <div class="card-body">
                <h4 class="card-title">Edit user</h4>
                <form class="forms-sample" action="{{ route('update-user', $user->id) }}" method="post"
                    enctype="multipart/form-data">
                    @csrf
                    <div class="form-group">
                        <label for="exampleInputUsername1">Name</label>
                        <input type="text" value="{{ $user->name }}" class="form-control mb-3"
                            placeholder="Name of user" name="name">

                        <label for="exampleInputUsername1">Email</label>
                        <input type="text" value="{{ $user->email }}" class="form-control mb-3" placeholder="Email"
                            name="email">

                        <label for="exampleInputUsername1">Password</label>
                        <input type="password" value="{{ $user->password }}" class="form-control mb-3" placeholder="Password"
                            name="password">

                        <label class="d-block mt-2" for="exampleInputUsername1">Role</label>
                        <input type="text" value="{{ $user->role }}" class="form-control mb-3" placeholder="Role"
                            name="role">

                        {{-- <label class="d-block">Image</label>
                        <input type="file" class="mb-3" name="image"> --}}
                    </div>
                    <button type="submit" class="btn btn-primary mr-2">Submit</button>
                </form>
            </div>

        @endsection
