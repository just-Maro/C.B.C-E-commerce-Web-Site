<h2>🛒 New Order Received</h2>

<p><strong>Customer:</strong> {{ $order->user->name }}</p>
<p><strong>Email:</strong> {{ $order->user->email }}</p>
<p><strong>Phone:</strong> {{ $order->phone }}</p>
<p><strong>Address:</strong> {{ $order->address }}</p>

<p><strong>Total:</strong> {{ $order->total }} EGP</p>

<h4>Items:</h4>
<ul>
    @foreach ($order->items as $item)
        <li>
            {{ $item->product->name }}
            ({{ $item->quantity }})
            - {{ $item->price }}
        </li>
    @endforeach
</ul>
