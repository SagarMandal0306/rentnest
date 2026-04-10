<?php

namespace App\Services\Notification\Channels;

use App\Services\Notification\Contracts\NotificationChannelInterface;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SmsChannel implements NotificationChannelInterface
{
    protected string $baseUrl = 'https://www.smsgatewayhub.com/api/mt/SendSMS';

    public function send($user, string $message, array $meta = []): void
    {
        $phone = $this->formatPhone($meta['phone'] ?? '');

        if (empty($phone)) {
            Log::error('SMS Failed: Invalid or missing phone number', ['meta' => $meta]);
            return;
        }

        $queryParams = [
            'APIKey'        => config('services.sms.api_key'),
            'senderid'      => config('services.sms.sender_id'),
            'channel'       => '2',
            'DCS'           => '0',
            'flashsms'      => '0',
            'number'        => $phone,
            'text'          => $message,
            'route'         => '1',
            'EntityId'      => config('services.sms.entity_id'),
            'dlttemplateid' => $meta['templateId'] ?? '',
        ];

        Log::info('SMS Sending', [
            'phone'       => $phone,
            'template_id' => $queryParams['dlttemplateid'],
            'sender'      => $queryParams['senderid'],
        ]);

        try {
            $response = Http::withOptions(['verify' => false])
                ->post($this->baseUrl . '?' . http_build_query($queryParams), []);

            if ($response->failed()) {
                Log::error('SMS Failed', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                    'phone'  => $phone,
                ]);
            } else {
                Log::info('SMS Sent Successfully', [
                    'phone'    => $phone,
                    'response' => $response->body(),
                    'msg'=>$message
                ]);
            }
        } catch (\Exception $e) {
            Log::error('SMS Exception: ' . $e->getMessage(), [
                'phone' => $phone,
                'trace' => $e->getTraceAsString(),
            ]);
        }
    }

    protected function formatPhone(string $phone): string
    {
        // Strip all non-numeric characters
        $phone = preg_replace('/\D/', '', $phone);

        // Must be 10 digits (Indian mobile) or already 12 with 91 prefix
        if (strlen($phone) === 10) {
            return '91' . $phone;
        }

        if (strlen($phone) === 12 && str_starts_with($phone, '91')) {
            return $phone;
        }

        return ''; // invalid
    }
}