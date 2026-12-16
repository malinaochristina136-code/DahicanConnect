import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { findPackage } from '../store/packages.js';
import * as store from '../store/reservations.js';
import { parseReservation } from '../validators/reservationValidator.js';

const router = express.Router();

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
    const data = await store.listReservations();

    res.status(200).json({ success: true, count: data.length, data });
}));

// GET /api/reservations/:id
router.get('/:id', asyncHandler(async (req, res) => {
    const record = await store.findReservation(req.reservationId);

    if (!record) return notFound(res);

    res.status(200).json({ success: true, data: record });
}));

// POST /api/reservations
router.post('/', asyncHandler(async (req, res) => {
    const selectedPackage = await findPackage(req.body?.packageId);
    const { errors, value } = parseReservation(req.body, selectedPackage);

    if (errors) return invalid(res, errors);

    const record = await store.createReservation(value);

    res.status(201)
        .location(`/api/reservations/${record.id}`)
        .json({ success: true, data: record });
}));

// PUT /api/reservations/:id  (replaces the editable fields)
router.put('/:id', asyncHandler(async (req, res) => {
    const current = await store.findReservation(req.reservationId);

    if (!current) return notFound(res);

    const selectedPackage = await findPackage(req.body?.packageId);
    const { errors, value } = parseReservation(req.body, selectedPackage);

    if (errors) return invalid(res, errors);

    const record = await store.updateReservation(current.id, value);

    res.status(200).json({ success: true, data: record });
}));

// DELETE /api/reservations/:id
router.delete('/:id', asyncHandler(async (req, res) => {
    const removed = await store.deleteReservation(req.reservationId);

    if (!removed) return notFound(res);

    res.status(204).end();
}));

export default router;
