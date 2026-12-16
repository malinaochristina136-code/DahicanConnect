// Imported FIRST by every test file: it points the app at a
// throw-away database before any server module reads the settings.
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

export const testDbFile = path.join(
    fs.mkdtempSync(path.join(os.tmpdir(), 'dahican-')),
    'test.db'
);

process.env.DATABASE_FILE = testDbFile;
process.env.JWT_SECRET = 'test-secret';
