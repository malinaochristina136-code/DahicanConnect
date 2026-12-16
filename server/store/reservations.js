// In-memory reservation store (Activity 5).
// Data is lost when the server restarts; Activity 6 replaces this
// file with a database version that exports the same functions.

const reservations = new Map();
let nextId = 1;

export const listReservations = async () => [...reservations.values()];

export const findReservation = async id =>
    reservations.get(Number(id)) ?? null;

export async function createReservation(data) {
    const record = {
        id: nextId++,
        ...data,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    reservations.set(record.id, record);
    return record;
}

export async function updateReservation(id, data) {
    const current = reservations.get(Number(id));
    if (!current) return null;

    const updated = { ...current, ...data };
    reservations.set(current.id, updated);
    return updated;
}

export async function deleteReservation(id) {
    return reservations.delete(Number(id));
}
