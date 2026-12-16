// node:sqlite is built into Node.js 22.13+, so there is nothing to compile.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.js';

// Open (and create, if needed) the SQLite database
export function openDatabase(file = config.databaseFile) {
    if (file !== ':memory:') {
        fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
    }

    const database = new DatabaseSync(file);

    // SQLite ignores foreign keys unless this is switched on
    database.exec('PRAGMA foreign_keys = ON');

    database.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            name          TEXT NOT NULL,
            email         TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            role          TEXT NOT NULL DEFAULT 'customer'
                          CHECK (role IN ('customer', 'admin')),
            created_at    TEXT NOT NULL DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS packages (
            id          INTEGER PRIMARY KEY,
            name        TEXT NOT NULL,
            category    TEXT NOT NULL,
            level       TEXT NOT NULL,
            price       REAL NOT NULL CHECK (price >= 0),
            duration    INTEGER NOT NULL,
            image       TEXT NOT NULL,
            description TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS reservations (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id      INTEGER NOT NULL
                         REFERENCES users(id) ON DELETE CASCADE,
            package_id   INTEGER NOT NULL REFERENCES packages(id),
            full_name    TEXT NOT NULL,
            email        TEXT NOT NULL,
            phone        TEXT NOT NULL,
            participants INTEGER NOT NULL
                         CHECK (participants BETWEEN 1 AND 10),
            date         TEXT NOT NULL,
            time         TEXT NOT NULL,
            notes        TEXT NOT NULL DEFAULT '',
            total_price  REAL NOT NULL,
            status       TEXT NOT NULL DEFAULT 'pending'
                         CHECK (status IN ('pending','confirmed','cancelled')),
            created_at   TEXT NOT NULL DEFAULT (datetime('now'))
        );
    `);

    return database;
}

export const db = openDatabase();
