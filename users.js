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

// Change name and e-mail (role and password are never touched here)
export async function updateProfile(id, { name, email }) {
    db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?')
        .run(name, email, id);

    return findUserById(id);
}

export async function updatePasswordHash(id, passwordHash) {
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?')
        .run(passwordHash, id);
}
