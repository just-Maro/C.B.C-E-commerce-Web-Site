@extends('admin.main')
@section('title', 'Edit Order')

@section('body')
    <div class="card">
        <div class="card-body">
            <h4 class="card-title">Edit Order</h4>
            <form action="{{ route('update-order', $order->id) }}" method="POST">
                @csrf

                <div class="form-group">
                    <label>User</label>
                    <input type="text" class="form-control" value="{{ $order->user->name }}" disabled>
                </div>

                <div class="form-group">
                    <label>Status</label>
                    <select name="status" class="form-control" class="@error('status') is-invalid @enderror">
                        @foreach ($statuses as $status)
                            <option value="{{ $status }}" {{ $order->status === $status ? 'selected' : '' }}>
                                {{ ucfirst($status) }}</option>
                        @endforeach
                    </select>
                    @error('status')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>

                <div class="form-group">
                    <label>Payment Status</label>
                    <select name="payment_status" class="form-control">
                        @foreach ($paymentStatuses as $pstatus)
                            <option value="{{ $pstatus }}" {{ $order->payment_status === $pstatus ? 'selected' : '' }}>
                                {{ ucfirst($pstatus) }}</option>
                        @endforeach
                    </select>
                </div>

                <div class="form-group">
                    <label>Payment Method</label>
                    <select name="payment_method" class="form-control">
                        @foreach ($paymentMethods as $method)
                            <option value="{{ $method }}" {{ $order->payment_method === $method ? 'selected' : '' }}>
                                {{ ucfirst($method) }}</option>
                        @endforeach
                    </select>
                </div>

                <div class="form-group">
                    <label>Address</label>
                    <input type="text" name="address" value="{{ $order->address }}" class="form-control">
                </div>

                <button type="submit" class="btn btn-primary mt-2">Update Order</button>
            </form>
        </div>
    </div>
@endsection
