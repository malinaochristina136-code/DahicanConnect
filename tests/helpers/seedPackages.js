import { db } from '../../server/db.js';
import { packages } from '../../public/js/data.js';

// Put the four sample packages into the test database
export function seedPackages() {
    const add = db.prepare(`
        INSERT OR REPLACE INTO packages
            (id, name, category, level, price, duration, image, description)
        VALUES (@id, @name, @category, @level, @price, @duration, @image, @description)
    `);

    packages.forEach(item => add.run(item));
}
