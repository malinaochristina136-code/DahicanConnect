import { testDbFile } from './helpers/setup.js';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';

const { createApp } = await import('../server/app.js');
const { db } = await import('../server/db.js');
const bcrypt = (await import('bcryptjs')).default;

let server;
let base;

before(async () => {
    db.prepare(`INSERT INTO users (name,email,password_hash,role)
                VALUES ('Admin','admin@profile.dev',?, 'admin')`)
        .run(bcrypt.hashSync('Admin12345', 4));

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

const register = async (name, email) => {
    const res = await send('/auth/register', {
        method: 'POST',
        body: { name, email, password: 'Surfer12345' }
    });
    return (await res.json());
};

test('profile: a signed-in user can change name and e-mail', async () => {
    const { token } = await register('Pia Lopez', 'pia@profile.dev');

    const res = await send('/auth/me', {
        method: 'PATCH', token,
        body: { name: 'Pia L. Santos', email: 'Pia.New@profile.dev' }
    });
    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(data.user.name, 'Pia L. Santos');
    assert.equal(data.user.email, 'pia.new@profile.dev');

    const me = await (await send('/auth/me', { token })).json();
    assert.equal(me.user.name, 'Pia L. Santos');
});

test('profile: no token -> 401, bad data -> 400, taken e-mail -> 409', async () => {
    const { token } = await register('Rico Dela Cruz', 'rico@profile.dev');
    await register('Sam Reyes', 'sam@profile.dev');

    const none = await send('/auth/me', {
        method: 'PATCH', body: { name: 'X Y', email: 'x@y.dev' }
    });
    assert.equal(none.status, 401);

    const bad = await send('/auth/me', {
        method: 'PATCH', token, body: { name: 'A', email: 'not-an-email' }
    });
    assert.equal(bad.status, 400);
    const badData = await bad.json();
    assert.ok(badData.errors.name && badData.errors.email);

    const taken = await send('/auth/me', {
        method: 'PATCH', token,
        body: { name: 'Rico Dela Cruz', email: 'sam@profile.dev' }
    });
    assert.equal(taken.status, 409);

    // keeping your own e-mail is fine
    const same = await send('/auth/me', {
        method: 'PATCH', token,
        body: { name: 'Rico D.', email: 'rico@profile.dev' }
    });
    assert.equal(same.status, 200);
});

test('profile: a role sent in the body is ignored', async () => {
    const { token } = await register('Mia Tan', 'mia@profile.dev');

    const res = await send('/auth/me', {
        method: 'PATCH', token,
        body: { name: 'Mia Tan', email: 'mia@profile.dev', role: 'admin' }
    });
    const data = await res.json();

    assert.equal(data.user.role, 'customer');
});

test('settings: change password (customer and admin), wrong current -> 400', async () => {
    const { token } = await register('Ken Uy', 'ken@profile.dev');

    const wrong = await send('/auth/password', {
        method: 'PUT', token,
        body: { currentPassword: 'nope-nope', newPassword: 'NewSurfer123' }
    });
    assert.equal(wrong.status, 400);

    const short = await send('/auth/password', {
        method: 'PUT', token,
        body: { currentPassword: 'Surfer12345', newPassword: 'short' }
    });
    assert.equal(short.status, 400);

    const ok = await send('/auth/password', {
        method: 'PUT', token,
        body: { currentPassword: 'Surfer12345', newPassword: 'NewSurfer123' }
    });
    assert.equal(ok.status, 200);

    const oldLogin = await send('/auth/login', {
        method: 'POST', body: { email: 'ken@profile.dev', password: 'Surfer12345' }
    });
    const newLogin = await send('/auth/login', {
        method: 'POST', body: { email: 'ken@profile.dev', password: 'NewSurfer123' }
    });
    assert.equal(oldLogin.status, 401);
    assert.equal(newLogin.status, 200);

    // the admin uses the same endpoints
    const adminLogin = await (await send('/auth/login', {
        method: 'POST', body: { email: 'admin@profile.dev', password: 'Admin12345' }
    })).json();
    const adminSave = await send('/auth/me', {
        method: 'PATCH', token: adminLogin.token,
        body: { name: 'Admin Dahican', email: 'admin@profile.dev' }
    });
    assert.equal(adminSave.status, 200);
    assert.equal((await adminSave.json()).user.role, 'admin');
});
