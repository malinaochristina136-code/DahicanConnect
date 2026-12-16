import { testDbFile } from './helpers/setup.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const { db } = await import('../server/db.js');

const insertUser = email =>
    db.prepare(`INSERT INTO users (name, email, password_hash)
                VALUES ('Test', ?, 'hash')`).run(email);

test('the three tables exist', () => {
    const names = db.prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table'"
    ).all().map(row => row.name);

    for (const table of ['users', 'packages', 'reservations']) {
        assert.ok(names.includes(table), `${table} is missing`);
    }
});

test('email must be unique', () => {
    insertUser('same@test.dev');
    assert.throws(() => insertUser('same@test.dev'));
});

test('a reservation needs a real user (foreign key)', () => {
    assert.throws(() => db.prepare(`
        INSERT INTO reservations
            (user_id, package_id, full_name, email, phone, participants,
             date, time, total_price)
        VALUES (999, 1, 'X', 'x@x.dev', '09123456789', 1,
                '2099-01-01', '08:00', 100)
    `).run());
});

test('role must be customer or admin (CHECK rule)', () => {
    assert.throws(() => db.prepare(`
        INSERT INTO users (name, email, password_hash, role)
        VALUES ('Bad', 'bad@test.dev', 'h', 'boss')
    `).run());
});

test('data survives a restart: a new connection sees the same rows', () => {
    insertUser('persist@test.dev');

    const reopened = new DatabaseSync(testDbFile, { readOnly: true });
    const row = reopened.prepare(
        'SELECT email FROM users WHERE email = ?'
    ).get('persist@test.dev');
    reopened.close();

    assert.equal(row.email, 'persist@test.dev');
});

test('npm run seed fills a fresh database', () => {
    const file = path.join(
        fs.mkdtempSync(path.join(os.tmpdir(), 'dahican-seed-')), 'seed.db'
    );

    const output = execFileSync(process.execPath, ['server/seed.js'], {
        env: { ...process.env, DATABASE_FILE: file },
        encoding: 'utf8'
    });
    assert.match(output, /Seed complete/);

    const seeded = new DatabaseSync(file, { readOnly: true });
    const count = table =>
        seeded.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n;
    assert.equal(count('packages'), 4);
    assert.equal(count('users'), 3);
    assert.equal(count('reservations'), 3);
    seeded.close();
});
