<?php

namespace App\Services\Notification;

use App\Services\Notification\Channels\EmailChannel;
use App\Services\Notification\Channels\SmsChannel;

class NotificationService
{
    protected array $channels;

    public function __construct()
    {
        $this->channels = [
            'email' => app(EmailChannel::class),
            'sms' => app(SmsChannel::class),
        ];
    }

    private function send($user, string $message, array $channels = ['email'], array $meta = []): void
    {
        foreach ($channels as $channel) {
            if (isset($this->channels[$channel])) {
                $this->channels[$channel]->send($user, $message, $meta);
            }
        }
    }

    public function sendOtp($user, int $otp, array $channels = ['sms'],$phone): void
    {
        $message = "Your OTP for login ZERO DEGREE COOLING verification is {$otp}. Please do not share this OTP with anyone for security reasons";

        $this->send($user, $message, $channels, [
           'templateId'=>'1707177521318175121',
           'phone'=>$phone
        ]);
    }
}