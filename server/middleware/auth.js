import jwt from 'jsonwebtoken';
import { config } from '../config.js';

// Create a signed token that stores the user's ID and role
export const signToken = user =>
    jwt.sign(
        { sub: user.id, role: user.role },
        config.jwtSecret,
        { expiresIn: config.jwtExpiresIn }
    );

const reject = (res, status, message) =>
    res.status(status).json({ success: false, message });

// Protect a route: requires "Authorization: Bearer <token>"
export function requireAuth(req, res, next) {
    const header = req.headers.authorization ?? '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return reject(res, 401, 'Please sign in to continue.');
    }

    try {
        const payload = jwt.verify(token, config.jwtSecret);

        // The identity comes from the signed token, never from the body
        req.user = { id: payload.sub, role: payload.role };
        next();
    } catch {
        reject(res, 401, 'Your session is invalid or has expired.');
    }
}

// Allow only certain roles (use after requireAuth)
export const requireRole = (...roles) => (req, res, next) =>
    roles.includes(req.user.role)
        ? next()
        : reject(res, 403, 'You are not allowed to do that.');
