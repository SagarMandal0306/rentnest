<?php

namespace App\Services\Notification\Contracts;

interface NotificationChannelInterface
{
    public function send($user, string $message, array $meta = []): void;
}