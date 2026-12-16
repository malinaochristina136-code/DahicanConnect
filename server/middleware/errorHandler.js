// Central error handler. Express recognises it by its 4 parameters.
export function errorHandler(err, req, res, next) {
    // Malformed JSON sent by the client
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            message: 'Request body is not valid JSON.'
        });
    }

    // Errors we raised ourselves with a status code
    if (err.status && err.status < 500) {
        return res.status(err.status).json({
            success: false,
            message: err.message
        });
    }

    // Anything else is our bug: log it, but do not leak details
    console.error(err);

    res.status(500).json({
        success: false,
        message: 'Internal server error.'
    });
}
