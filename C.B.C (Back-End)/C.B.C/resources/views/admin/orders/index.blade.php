@extends('admin.main')
@section('title', 'Orders')

@section('body')
    <div class="card">
        <div class="card-body">
            <div class="row justify-content-center mb-5">
                <div class="col-md-8 col-lg-6">
                    <form method="GET" action="{{ route('orders') }}" class="shadow-xl">
                        <div class="input-group input-group-xl rounded-4 bg-dark border border-white p-2">
                            <input
                                type="text"
                                name="search"
                                class="form-control bg-transparent text-white border-0 px-2 py-2 fs-5"
                                placeholder="🔍 Search orders by ID, address, user..."
                                value="{{ $search ?? '' }}"
                                style="outline: none;"
                            >
                            <button type="submit" class="btn btn-primary px-1 py-2 fs-5 rounded-end-4">
                                <i class="fa fa-search me-2"></i>Search
                            </button>
                            @if($search ?? false)
                                <a href="{{ route('orders') }}" class="btn btn-outline-light px-2 py-2 rounded-end-4 fs-5">
                                    <i class="fa fa-times me-2"></i>Clear
                                </a>
                            @endif
                        </div>
                    </form>
                </div>
            </div>
            <h4 class="card-title">Orders @if(isset($search) && $search) - Searching for "{{ $search }}"@endif</h4>
            <div class="table-responsive">
                <table class="table table-sm table-responsive-sm text-white">
                    <thead>
                        <tr>
                            <th class="text-white text-center">#</th>
                            <th class="text-white text-center">User</th>
                            <th class="text-white text-center">Status</th>
                            <th class="text-white text-center">Payment Status</th>
                            <th class="text-white text-center">Payment Method</th>
                            <th class="text-white text-center">Subtotal</th>
                            <th class="text-white text-center">Shipping</th>
                            <th class="text-white text-center">Total</th>
                            <th class="text-white text-center">Address</th>
                            <th class="text-white text-center">Created</th>
                            <th class="text-white text-center">Edit</th>
                            <th class="text-white text-center">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($orders as $order)
                            <tr>
                                <td class="text-center">{{ $loop->iteration }}</td>
                                <td class="text-center">{{ $order->user->name }}</td>
                                <td class="text-center">{{ ucfirst($order->status) }}</td>
                                <td class="text-center">{{ ucfirst($order->payment_status) }}</td>
                                <td class="text-center">{{ ucfirst($order->payment_method) }}</td>
                                <td class="text-center">{{ $order->subtotal }}</td>
                                <td class="text-center">{{ $order->shipping_price }}</td>
                                <td class="text-center">{{ $order->total }}</td>
                                <td class="text-center">{{ $order->address }}</td>
                                <td class="text-center">{{ $order->created_at->format('Y-m-d') }}</td>

                                <td class="text-center">
                                    <a href="{{ route('edit-order', $order->id) }}" class="btn btn-sm btn-primary"><i
                                            class="d-flex justify-content-center fa-solid fa-pen-to-square"></i>
                                    </a>
                                </td>
                                <td>
                                    <a href="{{ route('delete-order', $order->id) }}"
                                        onclick="return confirm('Are you sure?')" style="color:red;">
                                        <i class="d-flex justify-content-center fa-solid fa-trash"></i>
                                    </a>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
                <div class="d-flex justify-content-center mt-4">
                    @if ($orders->hasPages())
                        {{ $orders->links('admin.pagination') }}
                    @endif
                </div>
            </div>
        </div>
    </div>
@endsection
