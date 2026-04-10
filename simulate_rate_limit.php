<?php

/**
 * Rate Limit Simulation Script
 * 
 * Instructions:
 * 1. Ensure your Laravel server is running (usually at http://localhost:8000).
 * 2. Run this script using: php simulate_rate_limit.php
 */

$baseUrl = 'http://localhost:8000'; // Adjust if your server is on a different port

function checkRateLimit($url, $method = 'GET', $data = [], $expectedLimit) {
    echo "\n--- Testing $url ($method) --- expect throttle after $expectedLimit attempts ---\n";
    
    for ($i = 1; $i <= $expectedLimit + 1; $i++) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
        if ($method === 'POST' || $method === 'PATCH') {
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
        }
        
        // We don't need real CSRF for this test if we just want to see the 429 response from the middleware
        // Browsers handle this, but for a script, Laravel might return 419 (CSRF) before 429.
        // However, the Rate Limiting middleware usually runs BEFORE CSRF in the web group order? 
        // Actually, in Laravel 11, it depends on the append order.
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        echo "Attempt $i: HTTP Status $httpCode\n";
        
        if ($httpCode == 429) {
            echo "SUCCESS: Rate limit triggered at attempt $i!\n";
            return;
        }
        
        if ($httpCode == 419) {
            echo "NOTE: Received 419 (CSRF mismatch). This still confirms the request reached the app.\n";
            echo "To fully test with 429, we'd need a valid CSRF token or to disable CSRF for this test.\n";
        }
    }
    
    echo "FAILED: Rate limit not triggered within " . ($expectedLimit + 1) . " attempts.\n";
}

// 1. Test Auth Throttling (Limit: 5)
checkRateLimit($baseUrl . '/login', 'POST', ['email' => 'test@example.com', 'password' => 'password'], 5);

// 2. Test General Web Throttling (Limit: 100) - Optional, takes longer
// echo "\nDo you want to test general web throttling (100+ requests)? (y/n): ";
// if (trim(fgets(STDIN)) === 'y') {
//     checkRateLimit($baseUrl . '/', 'GET', [], 100);
// }

echo "\nSimulation complete.\n";
