import './helpers/setup.js';
import { seedPackages } from './helpers/seedPackages.js';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import reservationRoutes from '../server/routes/reservations.js';
import { errorHandler } from '../server/middleware/errorHandler.js';

// Only the reservation router is mounted here.
let server;
let base;

before(async () => {
    seedPackages();
    const app = express();
    app.use(express.json());
    app.use('/api/reservations', reservationRoutes);
    app.use(errorHandler);

    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

const send = (path, method = 'GET', body) =>
    fetch(base + path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body)
    });

// A date far in the future so the test never expires
const validReservation = {
    packageId: 1,
    fullName: 'Ana Reyes',
    email: 'ana@example.com',
    phone: '09123456789',
    participants: 2,
    date: '2099-01-10',
    time: '08:00',
    notes: '',
    agreement: true
};

test('reservation CRUD with correct status codes', async () => {
    const created = await send('/reservations', 'POST', validReservation);
    assert.equal(created.status, 201);
    const { data } = await created.json();
    assert.equal(data.totalPrice, 1000); // 2 x 500, calculated by server
    assert.equal(created.headers.get('location'), `/api/reservations/${data.id}`);

    assert.equal((await send(`/reservations/${data.id}`)).status, 200);

    const updated = await send(`/reservations/${data.id}`, 'PUT',
        { ...validReservation, participants: 3 });
    assert.equal(updated.status, 200);
    assert.equal((await updated.json()).data.totalPrice, 1500);

    assert.equal((await send(`/reservations/${data.id}`, 'DELETE')).status, 204);
    assert.equal((await send(`/reservations/${data.id}`)).status, 404);
});

test('GET /api/reservations lists saved reservations', async () => {
    await send('/reservations', 'POST', validReservation);
    const json = await (await send('/reservations')).json();
    assert.ok(json.count >= 1);
});

test('POST rejects invalid data with field errors (400)', async () => {
    const res = await send('/reservations', 'POST', {
        ...validReservation, email: 'nope', participants: 99, phone: '123'
    });
    const json = await res.json();
    assert.equal(res.status, 400);
    assert.ok(json.errors.email && json.errors.phone && json.errors.participants);
});

test('POST ignores a client-supplied totalPrice', async () => {
    const res = await send('/reservations', 'POST',
        { ...validReservation, totalPrice: 1 });
    assert.equal((await res.json()).data.totalPrice, 1000);
});

test('POST with unknown package, past date, wrong types -> 400', async () => {
    assert.equal((await send('/reservations', 'POST',
        { ...validReservation, packageId: 999 })).status, 400);
    assert.equal((await send('/reservations', 'POST',
        { ...validReservation, date: '2020-01-01' })).status, 400);
    assert.equal((await send('/reservations', 'POST',
        { ...validReservation, fullName: { a: 1 } })).status, 400);
});

test('PUT / DELETE on a missing reservation -> 404, bad ID -> 400', async () => {
    assert.equal((await send('/reservations/99999', 'PUT', validReservation)).status, 404);
    assert.equal((await send('/reservations/99999', 'DELETE')).status, 404);
    assert.equal((await send('/reservations/abc')).status, 400);
});
