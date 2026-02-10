#!/usr/bin/env node

/**
 * Test script for BFHL API
 * Run with: node test.js
 */

const API_URL = process.env.API_URL || 'http://localhost:3000';

// ANSI color codes
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

async function testEndpoint(name, method, endpoint, body = null) {
    console.log(`\n${colors.cyan}Testing: ${name}${colors.reset}`);

    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_URL}${endpoint}`, options);
        const data = await response.json();

        console.log(`Status: ${response.status}`);
        console.log('Response:', JSON.stringify(data, null, 2));

        if (data.is_success) {
            console.log(`${colors.green}✓ PASSED${colors.reset}`);
            return true;
        } else {
            console.log(`${colors.red}✗ FAILED${colors.reset}`);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}✗ ERROR: ${error.message}${colors.reset}`);
        return false;
    }
}

async function runTests() {
    console.log(`${colors.blue}=================================`);
    console.log(`BFHL API Test Suite`);
    console.log(`Testing: ${API_URL}`);
    console.log(`=================================${colors.reset}\n`);

    const results = [];

    // Test 1: Health endpoint
    results.push(await testEndpoint(
        'GET /health',
        'GET',
        '/health'
    ));

    // Test 2: Fibonacci
    results.push(await testEndpoint(
        'POST /bfhl - Fibonacci',
        'POST',
        '/bfhl',
        { fibonacci: 7 }
    ));

    // Test 3: Prime numbers
    results.push(await testEndpoint(
        'POST /bfhl - Prime',
        'POST',
        '/bfhl',
        { prime: [2, 4, 7, 9, 11] }
    ));

    // Test 4: LCM
    results.push(await testEndpoint(
        'POST /bfhl - LCM',
        'POST',
        '/bfhl',
        { lcm: [12, 18, 24] }
    ));

    // Test 5: HCF
    results.push(await testEndpoint(
        'POST /bfhl - HCF',
        'POST',
        '/bfhl',
        { hcf: [24, 36, 60] }
    ));

    // Test 6: AI (skip if no API key)
    if (process.env.GEMINI_API_KEY || process.argv.includes('--with-ai')) {
        results.push(await testEndpoint(
            'POST /bfhl - AI',
            'POST',
            '/bfhl',
            { AI: 'What is the capital city of Maharashtra?' }
        ));
    } else {
        console.log(`\n${colors.yellow}Skipping AI test (no API key configured)${colors.reset}`);
    }

    // Test 7: Error case - multiple keys
    console.log(`\n${colors.cyan}Testing: Error Case - Multiple Keys${colors.reset}`);
    const errorTest = await testEndpoint(
        'POST /bfhl - Multiple Keys (should fail)',
        'POST',
        '/bfhl',
        { fibonacci: 5, prime: [2, 3] }
    );
    // This should fail, so we invert the result
    results.push(!errorTest);

    // Test 8: Error case - invalid key
    console.log(`\n${colors.cyan}Testing: Error Case - Invalid Key${colors.reset}`);
    const invalidTest = await testEndpoint(
        'POST /bfhl - Invalid Key (should fail)',
        'POST',
        '/bfhl',
        { invalid: 123 }
    );
    results.push(!invalidTest);

    // Summary
    const passed = results.filter(r => r).length;
    const total = results.length;

    console.log(`\n${colors.blue}=================================`);
    console.log(`Test Summary`);
    console.log(`=================================${colors.reset}`);
    console.log(`Passed: ${colors.green}${passed}${colors.reset}/${total}`);
    console.log(`Failed: ${colors.red}${total - passed}${colors.reset}/${total}`);

    if (passed === total) {
        console.log(`\n${colors.green}✓ All tests passed!${colors.reset}\n`);
        process.exit(0);
    } else {
        console.log(`\n${colors.red}✗ Some tests failed${colors.reset}\n`);
        process.exit(1);
    }
}

// Run tests
runTests().catch(error => {
    console.error(`${colors.red}Fatal error: ${error.message}${colors.reset}`);
    process.exit(1);
});
