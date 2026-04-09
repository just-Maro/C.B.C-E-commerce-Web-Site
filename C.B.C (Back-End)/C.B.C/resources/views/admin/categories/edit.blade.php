@extends('admin.main')
@section('title', 'edit-category')

@section('body')
    <div class="col-md-12 grid-margin stretch-card">
        <div class="card">
            <div class="card-body">
                <h4 class="card-title">Create Category</h4>
                <form class="forms-sample" action="{{route('update-category',$category->id)}}" method="post">
                    @csrf
                    <div class="form-group">
                        <label for="exampleInputUsername1">Name</label>
                        <input type="text" class="form-control" value="{{$category->name}}" placeholder="Name of Category" name="name">
                    </div>
                    <button type="submit" class="btn btn-primary mr-2">Submit</button>
                </form>
            </div>

    @endsection
