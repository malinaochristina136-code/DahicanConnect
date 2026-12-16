import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { listPackages, findPackage } from '../store/packages.js';

const router = express.Router();

// GET /api/packages
router.get('/', asyncHandler(async (req, res) => {
    const data = await listPackages();

    res.status(200).json({
        success: true,
        count: data.length,
        data
    });
}));

// GET /api/packages/:id
router.get('/:id', asyncHandler(async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid package ID.'
        });
    }

    const item = await findPackage(id);

    if (!item) {
        return res.status(404).json({
            success: false,
            message: 'Package not found.'
        });
    }

    res.status(200).json({ success: true, data: item });
}));

export default router;
