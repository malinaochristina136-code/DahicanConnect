import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { findPackage } from '../store/packages.js';
import * as store from '../store/reservations.js';
import { parseReservation } from '../validators/reservationValidator.js';

const router = express.Router();

// Every reservation route needs a valid login token
router.use(requireAuth);

const STATUSES = ['pending', 'confirmed', 'cancelled'];

const isAdmin = req => req.user.role === 'admin';

const forbidden = res =>
    res.status(403).json({
        success: false,
        message: 'You can only change your own reservations.'
    });

// Reject IDs that are not positive integers before any handler runs
router.param('id', (req, res, next, value) => {
    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid reservation ID.'
        });
    }

    req.reservationId = id;
    next();
});

const notFound = res =>
    res.status(404).json({
        success: false,
        message: 'Reservation not found.'
    });

const invalid = (res, errors) =>
    res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors
    });

// GET /api/reservations
router.get('/', asyncHandler(async (req, res) => {
    // Customers see their own records; admins see everything
    const data = await store.listReservations(
        isAdmin(req) ? {} : { userId: req.user.id }
    );

    res.status(200).json({ success: true, count: data.length, data });
}));

// GET /api/reservations/:id
router.get('/:id', asyncHandler(async (req, res) => {
    const record = await store.findReservation(req.reservationId);

    if (!record) return notFound(res);
    if (record.userId !== req.user.id && !isAdmin(req)) return forbidden(res);

    res.status(200).json({ success: true, data: record });
}));

// POST /api/reservations
router.post('/', asyncHandler(async (req, res) => {
    const selectedPackage = await findPackage(req.body?.packageId);
    const { errors, value } = parseReservation(req.body, selectedPackage);

    if (errors) return invalid(res, errors);

    const record = await store.createReservation(req.user.id, value);

    res.status(201)
        .location(`/api/reservations/${record.id}`)
        .json({ success: true, data: record });
}));

// PUT /api/reservations/:id  (replaces the editable fields)
router.put('/:id', asyncHandler(async (req, res) => {
    const current = await store.findReservation(req.reservationId);

    if (!current) return notFound(res);

    // Ownership check: only the owner may edit (403 otherwise)
    if (current.userId !== req.user.id) return forbidden(res);

    const selectedPackage = await findPackage(req.body?.packageId);
    const { errors, value } = parseReservation(req.body, selectedPackage);

    if (errors) return invalid(res, errors);

    const record = await store.updateReservation(current.id, value);

    res.status(200).json({ success: true, data: record });
}));

// DELETE /api/reservations/:id
router.delete('/:id', asyncHandler(async (req, res) => {
    const current = await store.findReservation(req.reservationId);

    if (!current) return notFound(res);
    if (current.userId !== req.user.id && !isAdmin(req)) return forbidden(res);

    await store.deleteReservation(current.id);

    res.status(204).end();
}));

// PATCH /api/reservations/:id/status  (admin only)
router.patch(
    '/:id/status',
    requireRole('admin'),
    asyncHandler(async (req, res) => {
        const status = req.body?.status;

        if (!STATUSES.includes(status)) {
            return invalid(res, {
                status: `Status must be one of: ${STATUSES.join(', ')}.`
            });
        }

        if (!await store.findReservation(req.reservationId)) {
            return notFound(res);
        }

        const record = await store.setReservationStatus(
            req.reservationId,
            status
        );

        res.status(200).json({ success: true, data: record });
    })
);

export default router;
