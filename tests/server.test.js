import './helpers/setup.js';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';

let server;
let origin;

before(async () => {
    server = createApp().listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    origin = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('GET /api answers 200 with a success message', async () => {
    const res = await fetch(`${origin}/api`);
    const json = await res.json();
    assert.equal(res.status, 200);
    assert.equal(json.success, true);
});

test('the server serves the front end', async () => {
    const res = await fetch(`${origin}/index.html`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /html/);
});

test('unknown /api route -> 404 JSON', async () => {
    const res = await fetch(`${origin}/api/nothing-here`);
    assert.equal(res.status, 404);
    assert.equal((await res.json()).success, false);
});

test('malformed JSON body -> 400 JSON', async () => {
    const res = await fetch(`${origin}/api`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{ broken'
    });
    assert.equal(res.status, 400);
    assert.equal((await res.json()).success, false);
});
