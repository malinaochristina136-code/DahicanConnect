import { db } from '../db.js';

const toUser = row => row && ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    passwordHash: row.password_hash
});

export const findUserByEmail = async email =>
    toUser(db.prepare('SELECT * FROM users WHERE email = ?').get(email))
    ?? null;

export const findUserById = async id =>
    toUser(db.prepare('SELECT * FROM users WHERE id = ?').get(id)) ?? null;

export async function createUser({ name, email, passwordHash, role = 'customer' }) {
    const { lastInsertRowid } = db.prepare(`
        INSERT INTO users (name, email, password_hash, role)
        VALUES (?, ?, ?, ?)
    `).run(name, email, passwordHash, role);

    return findUserById(lastInsertRowid);
}
