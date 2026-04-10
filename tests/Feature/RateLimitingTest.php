<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RateLimitingTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test that authentication attempts are throttled after 5 requests.
     */
    public function test_authentication_attempts_are_throttled(): void
    {
        $user = User::factory()->create();

        // Simulate 5 failed login attempts
        for ($i = 0; $i < 5; $i++) {
            $response = $this->post('/login', [
                'email' => $user->email,
                'password' => 'wrong-password',
            ]);
            $response->assertStatus(302); // Redirect back with errors
        }

        // The 6th attempt should be throttled
        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $response->assertStatus(429);
    }

    /**
     * Test that sensitive routes are throttled after 10 requests.
     */
    public function test_sensitive_routes_are_throttled(): void
    {
        $user = User::factory()->create();

        // Authenticate the user
        $this->actingAs($user);

        // Simulate 10 profile update requests
        for ($i = 0; $i < 10; $i++) {
            $response = $this->patch('/profile', [
                'name' => 'New Name ' . $i,
                'email' => $user->email,
            ]);
            $response->assertStatus(302); // Redirect back success/error
        }

        // The 11th attempt should be throttled
        $response = $this->patch('/profile', [
            'name' => 'Final Attempt',
            'email' => $user->email,
        ]);

        $response->assertStatus(429);
    }

    /**
     * Test that general web requests are throttled after 100 requests.
     */
    public function test_general_web_requests_are_throttled(): void
    {
        // Simulate 100 requests to the home page
        for ($i = 0; $i < 100; $i++) {
            $response = $this->get('/');
            $response->assertStatus(200);
        }

        // The 101st attempt should be throttled
        $response = $this->get('/');
        $response->assertStatus(429);
    }
}
