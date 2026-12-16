import { testDbFile } from './helpers/setup.js';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import jwt from 'jsonwebtoken';

const { createApp } = await import('../server/app.js');
const { db } = await import('../server/db.js');
const bcrypt = (await import('bcryptjs')).default;

let server;
let base;

before(async () => {
    // an admin account, created directly in the database
    db.prepare(`INSERT INTO users (name,email,password_hash,role)
                VALUES ('Admin','admin@test.dev',?, 'admin')`)
        .run(bcrypt.hashSync('Admin12345', 4));

    const items = (await import('../public/js/data.js')).packages;
    const add = db.prepare(`INSERT INTO packages
        (id,name,category,level,price,duration,image,description)
        VALUES (@id,@name,@category,@level,@price,@duration,@image,@description)`);
    items.forEach(item => add.run(item));

    server = createApp().listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

const send = (path, { method = 'GET', body, token } = {}) =>
    fetch(base + path, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` })
        },
        body: body === undefined ? undefined : JSON.stringify(body)
    });

async function register(name, email, password = 'Password123') {
    const res = await send('/auth/register', {
        method: 'POST', body: { name, email, password }
    });
    return { res, json: await res.json() };
}

const valid = {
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

test('packages are public and come from the database', async () => {
    const res = await send('/packages');
    assert.equal(res.status, 200);
    assert.equal((await res.json()).count, 4);
    assert.equal((await send('/packages/999')).status, 404);
    assert.equal((await send('/packages/abc')).status, 400);
});

test('register hashes the password and never returns it', async () => {
    const { res, json } = await register('Ana', 'Ana@Test.dev');
    assert.equal(res.status, 201);
    assert.ok(json.token);
    assert.equal(json.user.email, 'ana@test.dev'); // lower-cased
    assert.equal(json.user.passwordHash, undefined);

    const row = db.prepare('SELECT password_hash FROM users WHERE email=?')
        .get('ana@test.dev');
    assert.notEqual(row.password_hash, 'Password123');
    assert.match(row.password_hash, /^\$2[aby]\$/);
});

test('register: duplicate email 409, bad input 400, role ignored', async () => {
    assert.equal((await register('Ana', 'ana@test.dev')).res.status, 409);
    assert.equal((await register('Alice', 'bad', 'short')).res.status, 400);

    const res = await send('/auth/register', {
        method: 'POST',
        body: { name: 'Eve', email: 'eve@test.dev', password: 'Password123', role: 'admin' }
    });
    assert.equal((await res.json()).user.role, 'customer');
});

test('login: success, wrong password and unknown email look the same', async () => {
    const ok = await send('/auth/login', { method: 'POST',
        body: { email: 'ana@test.dev', password: 'Password123' } });
    assert.equal(ok.status, 200);

    const wrong = await send('/auth/login', { method: 'POST',
        body: { email: 'ana@test.dev', password: 'nope' } });
    const unknown = await send('/auth/login', { method: 'POST',
        body: { email: 'ghost@test.dev', password: 'nope' } });
    assert.equal(wrong.status, 401);
    assert.equal(unknown.status, 401);
    assert.deepEqual(await wrong.json(), await unknown.json());
});

test('reservations require a valid token (401)', async () => {
    assert.equal((await send('/reservations')).status, 401);
    assert.equal((await send('/reservations', { token: 'garbage' })).status, 401);

    const forged = jwt.sign({ sub: 1, role: 'admin' }, 'wrong-secret');
    assert.equal((await send('/reservations', { token: forged })).status, 401);
});

test('create / read / update / delete own reservation', async () => {
    const { json: { token } } = await register('Cara', 'cara@test.dev');

    const created = await send('/reservations', { method: 'POST', body: valid, token });
    assert.equal(created.status, 201);
    const { data } = await created.json();
    assert.equal(data.totalPrice, 1000);
    assert.equal(data.packageName, 'Beginner Surf Lesson');

    assert.equal((await send(`/reservations/${data.id}`, { token })).status, 200);

    const put = await send(`/reservations/${data.id}`, {
        method: 'PUT', token, body: { ...valid, participants: 3 }
    });
    assert.equal((await put.json()).data.totalPrice, 1500);

    assert.equal((await send(`/reservations/${data.id}`, { method: 'DELETE', token })).status, 204);
    assert.equal((await send(`/reservations/${data.id}`, { token })).status, 404);
});

test('user A cannot read, edit or delete user B (403)', async () => {
    const a = (await register('Alice', 'a@test.dev')).json.token;
    const b = (await register('Bob', 'b@test.dev')).json.token;

    const { data } = await (await send('/reservations',
        { method: 'POST', body: valid, token: a })).json();

    assert.equal((await send(`/reservations/${data.id}`, { token: b })).status, 403);
    assert.equal((await send(`/reservations/${data.id}`,
        { method: 'PUT', body: valid, token: b })).status, 403);
    assert.equal((await send(`/reservations/${data.id}`,
        { method: 'DELETE', token: b })).status, 403);

    // B's list does not contain A's record
    const list = await (await send('/reservations', { token: b })).json();
    assert.equal(list.data.some(r => r.id === data.id), false);

    // the record is untouched
    assert.equal((await send(`/reservations/${data.id}`, { token: a })).status, 200);
});

test('the owner cannot be changed through the request body', async () => {
    const a = (await register('Alice Two', 'a2@test.dev')).json.token;
    const res = await send('/reservations', {
        method: 'POST', token: a, body: { ...valid, userId: 1, totalPrice: 1 }
    });
    const { data } = await res.json();
    assert.notEqual(data.userId, 1);
    assert.equal(data.totalPrice, 1000);
});

test('validation errors (400) and unknown IDs (404)', async () => {
    const t = (await register('Vera', 'v@test.dev')).json.token;
    const bad = await send('/reservations', { method: 'POST', token: t,
        body: { ...valid, email: 'x', participants: 99, date: '2020-01-01' } });
    const json = await bad.json();
    assert.equal(bad.status, 400);
    assert.ok(json.errors.email && json.errors.participants && json.errors.date);

    assert.equal((await send('/reservations/99999', { token: t })).status, 404);
    assert.equal((await send('/reservations/abc', { token: t })).status, 400);
    assert.equal((await send('/reservations', { method: 'POST', token: t,
        body: { ...valid, packageId: 999 } })).status, 400);
});

test('admin sees all, can change status; customer cannot', async () => {
    const login = await send('/auth/login', { method: 'POST',
        body: { email: 'admin@test.dev', password: 'Admin12345' } });
    const admin = (await login.json()).token;
    const c = (await register('Carl', 'c@test.dev')).json.token;
    const { data } = await (await send('/reservations',
        { method: 'POST', body: valid, token: c })).json();

    const all = await (await send('/reservations', { token: admin })).json();
    assert.ok(all.count >= 2);

    const patch = await send(`/reservations/${data.id}/status`,
        { method: 'PATCH', token: admin, body: { status: 'confirmed' } });
    assert.equal((await patch.json()).data.status, 'confirmed');

    assert.equal((await send(`/reservations/${data.id}/status`,
        { method: 'PATCH', token: c, body: { status: 'confirmed' } })).status, 403);
    assert.equal((await send(`/reservations/${data.id}/status`,
        { method: 'PATCH', token: admin, body: { status: 'bogus' } })).status, 400);
});

test('malformed JSON -> 400, unknown route -> 404', async () => {
    const bad = await fetch(base + '/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{ x'
    });
    assert.equal(bad.status, 400);
    assert.equal((await send('/nothing-here')).status, 404);
});

test('data survives a restart: a new connection sees the same rows', () => {
    const reopened = new DatabaseSync(testDbFile, { readOnly: true });
    const { n } = reopened.prepare('SELECT COUNT(*) n FROM users').get();
    const { r } = reopened.prepare('SELECT COUNT(*) r FROM reservations').get();
    reopened.close();
    assert.ok(n >= 5);
    assert.ok(r >= 1);
});
