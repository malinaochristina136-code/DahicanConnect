import { db } from '../db.js';

// Convert a database row (snake_case) into the API shape (camelCase)
const toReservation = row => row && ({
    id: row.id,
    userId: row.user_id,
    packageId: row.package_id,
    packageName: row.package_name,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    participants: row.participants,
    date: row.date,
    time: row.time,
    notes: row.notes,
    totalPrice: row.total_price,
    status: row.status,
    createdAt: row.created_at
});

// Every query joins the package so the client gets its name
const SELECT = `
    SELECT r.*, p.name AS package_name
    FROM reservations r
    JOIN packages p ON p.id = r.package_id
`;

// All reservations, or only one user's when userId is given
export const listReservations = async ({ userId } = {}) => {
    const rows = userId === undefined
        ? db.prepare(`${SELECT} ORDER BY r.date, r.time`).all()
        : db.prepare(`${SELECT} WHERE r.user_id = ? ORDER BY r.date, r.time`)
            .all(userId);

    return rows.map(toReservation);
};

export const findReservation = async id =>
    toReservation(
        db.prepare(`${SELECT} WHERE r.id = ?`).get(Number(id))
    ) ?? null;

export async function createReservation(userId, data) {
    const { lastInsertRowid } = db.prepare(`
        INSERT INTO reservations
            (user_id, package_id, full_name, email, phone,
             participants, date, time, notes, total_price)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
        userId, data.packageId, data.fullName, data.email, data.phone,
        data.participants, data.date, data.time, data.notes,
        data.totalPrice
    );

    return findReservation(lastInsertRowid);
}

export async function updateReservation(id, data) {
    db.prepare(`
        UPDATE reservations SET
            package_id = ?, full_name = ?, email = ?, phone = ?,
            participants = ?, date = ?, time = ?, notes = ?,
            total_price = ?
        WHERE id = ?
    `).run(
        data.packageId, data.fullName, data.email, data.phone,
        data.participants, data.date, data.time, data.notes,
        data.totalPrice, Number(id)
    );

    return findReservation(id);
}

export async function setReservationStatus(id, status) {
    db.prepare('UPDATE reservations SET status = ? WHERE id = ?')
        .run(status, Number(id));

    return findReservation(id);
}

export async function deleteReservation(id) {
    return db.prepare('DELETE FROM reservations WHERE id = ?')
        .run(Number(id)).changes > 0;
}
