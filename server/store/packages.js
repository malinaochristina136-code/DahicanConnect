import { db } from '../db.js';

// Package data access (SQLite). Same function names as Activity 5.
export const listPackages = async () =>
    db.prepare('SELECT * FROM packages ORDER BY id').all();

export const findPackage = async id =>
    db.prepare('SELECT * FROM packages WHERE id = ?')
        .get(Number(id)) ?? null;
