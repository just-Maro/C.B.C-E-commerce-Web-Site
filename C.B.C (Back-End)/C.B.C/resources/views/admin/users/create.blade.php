@extends('admin.main')
@section('title', 'createUser')

@section('body')
    <div class="col-md-12 grid-margin stretch-card">
        <div class="card">
            <div class="card-body">
                <h4 class="card-title">Create User</h4>
                <form class="forms-sample" action="{{ route('store-user') }}" method="post" enctype="multipart/form-data">
                    @csrf
                    <div class="form-group">
                        <label for="exampleInputUsername1">Name</label>
                        <input type="text" class="form-control mb-3" placeholder="Name of User" name="name">

                        <label for="exampleInputUsername1">Email</label>
                        <input type="email" class="form-control mb-3" placeholder="Email" name="email">

                        <label for="exampleInputUsername1">Password</label>
                        <input type="password" class="form-control mb-3" placeholder="Password" name="password">

                        <label for="exampleInputUsername1">Role</label>
                        <input type="text" class="form-control mb-3" placeholder="Role" name="role">

                        {{-- <label class="d-block">Image</label>
                        <input type="file" class="mb-3" name="image"> --}}
                    </div>
                    <button type="submit" class="btn btn-primary mr-2">Submit</button>
                </form>
            </div>

        @endsection
