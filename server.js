require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { validateBFHLRequest, errorHandler } = require('./middleware/validation');
const { generateFibonacci, filterPrimes, calculateHCF, calculateLCM } = require('./utils/mathUtils');
const { getAIResponse } = require('./services/aiService');

const app = express();
const PORT = process.env.PORT || 3000;
const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || 'default@example.com';

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
});

/**
 * POST /bfhl
 * Main processing endpoint
 */
app.post('/bfhl', validateBFHLRequest, async (req, res) => {
    try {
        const { operation, operationValue } = req;
        let result;

        switch (operation) {
            case 'fibonacci':
                // Validate input is a positive integer
                if (typeof operationValue !== 'number' || !Number.isInteger(operationValue) || operationValue < 0) {
                    return res.status(400).json({
                        is_success: false,
                        error: 'Fibonacci input must be a non-negative integer'
                    });
                }
                result = generateFibonacci(operationValue);
                break;

            case 'prime':
                // Validate input is an array
                if (!Array.isArray(operationValue)) {
                    return res.status(400).json({
                        is_success: false,
                        error: 'Prime input must be an array of integers'
                    });
                }
                try {
                    result = filterPrimes(operationValue);
                } catch (error) {
                    return res.status(400).json({
                        is_success: false,
                        error: error.message
                    });
                }
                break;

            case 'lcm':
                // Validate input is an array
                if (!Array.isArray(operationValue)) {
                    return res.status(400).json({
                        is_success: false,
                        error: 'LCM input must be an array of positive integers'
                    });
                }
                try {
                    result = calculateLCM(operationValue);
                } catch (error) {
                    return res.status(400).json({
                        is_success: false,
                        error: error.message
                    });
                }
                break;

            case 'hcf':
                // Validate input is an array
                if (!Array.isArray(operationValue)) {
                    return res.status(400).json({
                        is_success: false,
                        error: 'HCF input must be an array of positive integers'
                    });
                }
                try {
                    result = calculateHCF(operationValue);
                } catch (error) {
                    return res.status(400).json({
                        is_success: false,
                        error: error.message
                    });
                }
                break;

            case 'AI':
                // Validate input is a string
                if (typeof operationValue !== 'string' || operationValue.trim() === '') {
                    return res.status(400).json({
                        is_success: false,
                        error: 'AI input must be a non-empty string'
                    });
                }
                try {
                    result = await getAIResponse(operationValue);
                } catch (error) {
                    return res.status(500).json({
                        is_success: false,
                        error: error.message
                    });
                }
                break;

            default:
                return res.status(400).json({
                    is_success: false,
                    error: 'Invalid operation'
                });
        }

        // Return successful response
        res.json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: result
        });

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: 'Internal server error'
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        is_success: false,
        error: 'Endpoint not found'
    });
});

// Global error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`🚀 BFHL API Server running on port ${PORT}`);
    console.log(`📧 Official Email: ${OFFICIAL_EMAIL}`);
    console.log(`🔐 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`\nAvailable endpoints:`);
    console.log(`  GET  /health`);
    console.log(`  POST /bfhl`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    process.exit(0);
});

module.exports = app;
