<?php

namespace App\Services\Notification\Channels;

use App\Services\Notification\Contracts\NotificationChannelInterface;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class EmailChannel implements NotificationChannelInterface
{
    public function send($user, string $message, array $meta = []): void
    {
        Log::info("Attempting to send email to {$user->email} with subject " . ($meta['subject'] ?? 'Notification') . ": {$message}");

        try {


            dispatch(function () use ($user, $message, $meta) {

                Mail::raw($message, function ($mail) use ($user, $meta) {
                    $mail->to($user->email)
                        ->subject($meta['subject'] ?? 'Notification');
                });

            })->afterResponse();

        } catch (\Exception $e) {
            Log::error("Failed to send email to {$user->email}. Error: " . $e->getMessage());
        }
    }
}