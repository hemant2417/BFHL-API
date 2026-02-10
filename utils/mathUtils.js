/**
 * Math utility functions for the BFHL API
 */

/**
 * Generate Fibonacci series up to N terms
 * @param {number} n - Number of terms
 * @returns {number[]} Fibonacci series
 */
function generateFibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const result = [0, 1];
    for (let i = 2; i < n; i++) {
        result.push(result[i - 1] + result[i - 2]);
    }
    return result;
}

/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} True if prime
 */
function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;

    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

/**
 * Filter prime numbers from an array
 * @param {number[]} numbers - Array of numbers
 * @returns {number[]} Array of prime numbers
 */
function filterPrimes(numbers) {
    if (!Array.isArray(numbers)) {
        throw new Error('Input must be an array');
    }
    return numbers.filter(num => {
        if (typeof num !== 'number' || !Number.isInteger(num)) {
            throw new Error('All elements must be integers');
        }
        return isPrime(num);
    });
}

/**
 * Calculate GCD (Greatest Common Divisor) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} GCD
 */
function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

/**
 * Calculate LCM (Least Common Multiple) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} LCM
 */
function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / gcd(a, b);
}

/**
 * Calculate HCF (Highest Common Factor) of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} HCF
 */
function calculateHCF(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) {
        throw new Error('Input must be a non-empty array');
    }

    // Validate all elements are positive integers
    for (const num of numbers) {
        if (typeof num !== 'number' || !Number.isInteger(num) || num <= 0) {
            throw new Error('All elements must be positive integers');
        }
    }

    return numbers.reduce((acc, num) => gcd(acc, num));
}

/**
 * Calculate LCM of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} LCM
 */
function calculateLCM(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) {
        throw new Error('Input must be a non-empty array');
    }

    // Validate all elements are positive integers
    for (const num of numbers) {
        if (typeof num !== 'number' || !Number.isInteger(num) || num <= 0) {
            throw new Error('All elements must be positive integers');
        }
    }

    return numbers.reduce((acc, num) => lcm(acc, num));
}

module.exports = {
    generateFibonacci,
    filterPrimes,
    calculateHCF,
    calculateLCM,
    isPrime
};
