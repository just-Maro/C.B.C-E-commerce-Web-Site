<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Mail\Mailable;

class OrderPlacedMail extends Mailable
{
    public Order $order;

    public function __construct(Order $order)
    {
        $this->order = $order;
    }

    public function build()
    {
        return $this->from(env('MAIL_USERNAME'), 'Your Store')
            ->subject('New Order Received')
            ->view('emails.order');
    }
}
