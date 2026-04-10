<?php

namespace App\Services;

use App\Models\PaymentTransaction;
use App\Models\RentalPayments;
use App\Models\RentalOrder;
use DB;
use Log;

class PaymentService
{
    public function __construct(protected CashfreeService $cashfree)
    {
    }

    public function initiate($order, $payment, $user, $phone = null)
    {
        // Generate a unique order ID for Cashfree (OrderNo + PaymentID)
        // This prevents "Order already exists" error when paying installments
        $cfOrderId = $order->order_no . '_' . $payment->id;
        $amount = $payment->amount;

        // 1. Check if transaction already exists
        $txn = PaymentTransaction::where('cf_order_id', $cfOrderId)
            ->where('status', 'pending')
            ->first();

        if ($txn && $txn->payment_session_id) {
            return $txn->payment_session_id;
        }

        // 2. Create or Update transaction
        $txn = PaymentTransaction::updateOrCreate(
            ['cf_order_id' => $cfOrderId],
            [
                'user_id' => $user->id,
                'rental_order_id' => $order->id,
                'rental_payment_id' => $payment->id,
                'order_no' => $order->order_no,
                'flow' => 'in',
                'gateway' => 'cashfree',
                'amount' => $amount,
                'status' => 'pending',
            ]
        );

        // 2. Call Cashfree
        $res = $this->cashfree->createOrder($order, $user, $amount, $cfOrderId, $phone);

        if (!isset($res['payment_session_id'])) {
            throw new \Exception("Cashfree failed: " . ($res['message'] ?? 'Unknown error'));
        }

        // 3. Update transaction
        $txn->update([
            'payment_session_id' => $res['payment_session_id'],
            'meta' => $res
        ]);

        return $res['payment_session_id'];
    }

    // public function verify($cfOrderId)
    // {
    //     // Verify via Cashfree API using the gateway order ID
    //     $data = $this->cashfree->verifyOrder($cfOrderId);

    //     // Find transaction by gateway identifier
    //     $txn = PaymentTransaction::where('cf_order_id', $cfOrderId)->firstOrFail();
    //     // $order = RentalOrder::findOrFail($txn->rental_order_id);

    //     if ($data['order_status'] === 'PAID') {
    //         // Get detailed payment info to extract cf_payment_id
    //         $payments = $this->cashfree->getOrderPayments($cfOrderId);
    //         $cfPaymentId = null;

    //         if (is_array($payments) && !empty($payments)) {
    //             // Find the first successful payment
    //             foreach ($payments as $payment) {
    //                 if (strtoupper($payment['payment_status'] ?? '') === 'SUCCESS') {
    //                     $cfPaymentId = $payment['cf_payment_id'] ?? null;
    //                     break;
    //                 }
    //             }
    //         }

    //         $txn->update([
    //             'status' => 'success',
    //             'cf_payment_id' => $cfPaymentId,
    //             'paid_at' => now(),
    //             'meta' => $data
    //         ]);

    //         RentalPayments::where('id', $txn->rental_payment_id)
    //             ->update([
    //                 'status' => 'paid',
    //                 'paid_at' => now()
    //             ]);



    //         return true;
    //     }

    //     $txn->update([
    //         'status' => 'failed',
    //         'meta' => $data
    //     ]);

    //     return false;
    // }



    public function verify($cfOrderId)
    {
        try {
            // 🔹 Verify order from Cashfree
            $data = $this->cashfree->verifyOrder($cfOrderId);

            // 🔹 Find transaction
            $txn = PaymentTransaction::where('cf_order_id', $cfOrderId)->first();

            if (!$txn) {
                Log::error('Transaction not found', [
                    'cf_order_id' => $cfOrderId
                ]);
                return false;
            }

            $status = $data['order_status'] ?? null;

            // 🔒 Prevent duplicate processing
            if ($txn->status === 'success') {
                return true;
            }

            // 🔹 SUCCESS (no logs)
            if ($status === 'PAID') {

                $payments = $this->cashfree->getOrderPayments($cfOrderId);

                $cfPaymentId = null;

                if (is_array($payments) && !empty($payments)) {
                    foreach ($payments as $payment) {
                        if (strtoupper($payment['payment_status'] ?? '') === 'SUCCESS') {
                            $cfPaymentId = $payment['cf_payment_id'] ?? null;
                            break;
                        }
                    }
                }

                DB::beginTransaction();

                $txn->update([
                    'status' => 'success',
                    'cf_payment_id' => $cfPaymentId,
                    'paid_at' => now(),
                    'meta' => $data
                ]);

                RentalPayments::where('id', $txn->rental_payment_id)
                    ->update([
                        'status' => 'paid',
                        'paid_at' => now()
                    ]);

                DB::commit();

                return "paid";
            }

            // 🔹 PENDING (optional log — can remove if you want ultra clean)
            if ($status === 'ACTIVE') {

                // Optional: comment this if you want ZERO noise
                Log::warning('Payment still pending', [
                    'cf_order_id' => $cfOrderId,
                    'status' => $status
                ]);

                $txn->update([
                    'status' => 'pending',
                    'meta' => $data
                ]);

                return 'pending';
            }

            // 🔴 FAILED / EXPIRED
            Log::error('Payment failed or expired', [
                'cf_order_id' => $cfOrderId,
                'status' => $status,
                'response' => $data
            ]);

            $txn->update([
                'status' => 'failed',
                'meta' => $data
            ]);

            return false;

        } catch (\Exception $e) {

            Log::error('Payment verification exception', [
                'cf_order_id' => $cfOrderId,
                'error' => $e->getMessage()
            ]);

            return false;
        }
    }
}