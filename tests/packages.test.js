import './helpers/setup.js';
import { seedPackages } from './helpers/seedPackages.js';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import packageRoutes from '../server/routes/packages.js';

// Only the package router is mounted here, so this test does not
// depend on the rest of the server.
let server;
let base;

before(async () => {
    seedPackages();
    const app = express();
    app.use('/api/packages', packageRoutes);

    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://localhost:${server.address().port}/api/packages`;
});

after(() => server.close());

test('GET /api/packages returns the list (200)', async () => {
    const res = await fetch(base);
    const json = await res.json();
    assert.equal(res.status, 200);
    assert.equal(json.success, true);
    assert.equal(json.count, 4);
    assert.equal(json.data[0].id, 1);
});

test('GET /api/packages/:id returns one package (200)', async () => {
    const res = await fetch(`${base}/2`);
    const json = await res.json();
    assert.equal(res.status, 200);
    assert.equal(json.data.id, 2);
});

test('GET /api/packages/:id with an unknown ID -> 404', async () => {
    const res = await fetch(`${base}/999`);
    assert.equal(res.status, 404);
    assert.equal((await res.json()).success, false);
});

test('GET /api/packages/:id with a non-numeric ID -> 400', async () => {
    assert.equal((await fetch(`${base}/abc`)).status, 400);
    assert.equal((await fetch(`${base}/0`)).status, 400);
});
