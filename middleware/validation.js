/**
 * Middleware to validate BFHL request
 * Ensures exactly one operation key is present
 */
function validateBFHLRequest(req, res, next) {
    const validKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
    const body = req.body;

    // Check if body exists
    if (!body || typeof body !== 'object') {
        return res.status(400).json({
            is_success: false,
            error: 'Request body must be a valid JSON object'
        });
    }

    // Get all keys from the request body
    const bodyKeys = Object.keys(body);

    // Check if exactly one key is present
    if (bodyKeys.length === 0) {
        return res.status(400).json({
            is_success: false,
            error: 'Request must contain exactly one operation key'
        });
    }

    if (bodyKeys.length > 1) {
        return res.status(400).json({
            is_success: false,
            error: 'Request must contain exactly one operation key. Multiple keys found.'
        });
    }

    const requestKey = bodyKeys[0];

    // Check if the key is valid
    if (!validKeys.includes(requestKey)) {
        return res.status(400).json({
            is_success: false,
            error: `Invalid operation key: ${requestKey}. Valid keys are: ${validKeys.join(', ')}`
        });
    }

    // Store the operation and value for later use
    req.operation = requestKey;
    req.operationValue = body[requestKey];

    next();
}

/**
 * Global error handler middleware
 */
function errorHandler(err, req, res, next) {
    console.error('Error:', err);

    // Default error response
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal server error';

    res.status(statusCode).json({
        is_success: false,
        error: message
    });
}

module.exports = {
    validateBFHLRequest,
    errorHandler
};
