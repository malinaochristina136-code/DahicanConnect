import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { requestLogger } from './middleware/logger.js';
import { apiNotFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const publicDir = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    '..',
    'public'
);

// Build the Express application. Kept separate from server.js
// so the tests can start it on a random port.
export function createApp() {
    const app = express();

    // The order below matters: see documentation section 7.4.
    app.use(requestLogger);          // 1. log every request
    app.use(express.json());         // 2. parse JSON bodies
    app.use(express.static(publicDir)); // 3. serve the front end

    app.get('/api', (req, res) => {
        res.json({
            success: true,
            message: 'DahicanConnect REST API is running.'
        });
    });

    // 4. routers are mounted here (added during integration)

    app.use('/api', apiNotFound);    // 5. unknown /api path -> 404
    app.use(errorHandler);           // 6. error handler is always last

    return app;
}
