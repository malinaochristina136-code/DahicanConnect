// Print "METHOD /url status time" once the response is finished
export function requestLogger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        console.log(
            `${req.method} ${req.originalUrl} ` +
            `${res.statusCode} ${Date.now() - start}ms`
        );
    });

    next();
}
