import './helpers/setup.js';
import { seedPackages } from './helpers/seedPackages.js';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';

// Checks that every router is mounted in the real application.
let server;
let base;

before(async () => {
    seedPackages();
    server = createApp().listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

const reservation = {
    packageId: 1, fullName: 'Ana Reyes', email: 'ana@example.com',
    phone: '09123456789', participants: 2, date: '2099-01-10',
    time: '08:00', notes: '', agreement: true
};

test('packages and reservations are reachable through createApp()', async () => {
    assert.equal((await fetch(`${base}/packages`)).status, 200);

    const created = await fetch(`${base}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reservation)
    });
    assert.equal(created.status, 201);
    assert.equal((await fetch(`${base}/reservations`)).status, 200);
});

test('malformed JSON on a real route -> 400, unknown route -> 404', async () => {
    const bad = await fetch(`${base}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{ broken'
    });
    assert.equal(bad.status, 400);
    assert.equal((await fetch(`${base}/nothing-here`)).status, 404);
});
