<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class CashfreeService
{
    protected function headers()
    {
        return [
            'x-client-id' => config('services.cashfree.app_id'),
            'x-client-secret' => config('services.cashfree.secret_key'),
            'x-api-version' => '2025-01-01',
            'Content-Type' => 'application/json',
        ];
    }

    public function createOrder($order, $user, $amount, $cfOrderId, $phone)
    {
        return Http::withHeaders($this->headers())
            ->when(!config('services.cashfree.verify_ssl'), fn($http) => $http->withoutVerifying())
            ->post(config('services.cashfree.base_url') . '/orders', [
                "order_id" => $cfOrderId,
                "order_amount" => $amount,
                "order_currency" => "INR",
                "customer_details" => [
                    "customer_id" => (string)$user->id,
                    "customer_email" => $user->email,
                    "customer_phone" => $phone,
                ],
                "order_meta" => [
                    "return_url" => route('cashfree.return') . "?order_id={order_id}"
                ]
            ])->json();
    }

    public function verifyOrder($orderId)
    {
        return Http::withHeaders($this->headers())
            ->when(!config('services.cashfree.verify_ssl'), fn($http) => $http->withoutVerifying())
            ->get(config('services.cashfree.base_url') . "/orders/{$orderId}")
            ->json();
    }

    public function getOrderPayments($orderId)
    {
        return Http::withHeaders($this->headers())
            ->when(!config('services.cashfree.verify_ssl'), fn($http) => $http->withoutVerifying())
            ->get(config('services.cashfree.base_url') . "/orders/{$orderId}/payments")
            ->json();
    }
}
