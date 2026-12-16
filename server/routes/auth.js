import express from 'express';
import bcrypt from 'bcryptjs';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth, signToken } from '../middleware/auth.js';
import {
    createUser, findUserByEmail, findUserById
} from '../store/users.js';

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SALT_ROUNDS = 10;

// A fixed hash so a login for an unknown email takes about as long
// as a real one (prevents guessing which emails exist by timing).
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', SALT_ROUNDS);

// Never send the password hash back to the browser
const publicUser = ({ id, name, email, role }) =>
    ({ id, name, email, role });

const text = value => (typeof value === 'string' ? value.trim() : '');

// POST /api/auth/register
router.post('/register', asyncHandler(async (req, res) => {
    const name = text(req.body?.name);
    const email = text(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string'
        ? req.body.password : '';

    const errors = {};

    if (name.length < 2) errors.name = 'Please enter your name.';
    if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';
    if (password.length < 8) errors.password = 'Password must be at least 8 characters.';
    if (password.length > 72) errors.password = 'Password must not exceed 72 characters.';

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Please correct the highlighted fields.',
            errors
        });
    }

    if (await findUserByEmail(email)) {
        return res.status(409).json({
            success: false,
            message: 'That email is already registered.',
            errors: { email: 'That email is already registered.' }
        });
    }

    // role is always "customer": a role sent by the client is ignored
    const user = await createUser({
        name,
        email,
        passwordHash: await bcrypt.hash(password, SALT_ROUNDS)
    });

    res.status(201).json({
        success: true,
        token: signToken(user),
        user: publicUser(user)
    });
}));

// POST /api/auth/login
router.post('/login', asyncHandler(async (req, res) => {
    const email = text(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string'
        ? req.body.password : '';

    const user = await findUserByEmail(email);

    // Always run bcrypt, even when the user does not exist
    const matches = await bcrypt.compare(
        password,
        user?.passwordHash ?? DUMMY_HASH
    );

    if (!user || !matches) {
        // Same message for both cases, so attackers learn nothing
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password.'
        });
    }

    res.status(200).json({
        success: true,
        token: signToken(user),
        user: publicUser(user)
    });
}));

// GET /api/auth/me
router.get('/me', requireAuth, asyncHandler(async (req, res) => {
    const user = await findUserById(req.user.id);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Account no longer exists.'
        });
    }

    res.status(200).json({ success: true, user: publicUser(user) });
}));

export default router;
