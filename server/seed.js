// Fill the database with sample data:  npm run seed
// WARNING: this deletes the existing users, packages and reservations.
import bcrypt from 'bcryptjs';
import { db } from './db.js';
import { packages } from '../public/js/data.js';

const accounts = [
    { name: 'Admin Dahican', email: 'admin@dahican.test', password: 'Admin12345', role: 'admin' },
    { name: 'Ana Reyes', email: 'ana@dahican.test', password: 'Surfer12345', role: 'customer' },
    { name: 'Ben Cruz', email: 'ben@dahican.test', password: 'Surfer12345', role: 'customer' }
];

function seed() {
    db.exec('BEGIN');

    try {
        fill();
        db.exec('COMMIT');
    } catch (error) {
        db.exec('ROLLBACK');
        throw error;
    }
}

function fill() {
    db.exec('DELETE FROM reservations; DELETE FROM users; DELETE FROM packages;');
    db.exec("DELETE FROM sqlite_sequence WHERE name IN ('users','reservations');");

    const addPackage = db.prepare(`
        INSERT INTO packages (id, name, category, level, price, duration, image, description)
        VALUES (@id, @name, @category, @level, @price, @duration, @image, @description)
    `);
    packages.forEach(item => addPackage.run(item));

    const addUser = db.prepare(`
        INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)
    `);
    accounts.forEach(a =>
        addUser.run(a.name, a.email, bcrypt.hashSync(a.password, 10), a.role)
    );

    const addReservation = db.prepare(`
        INSERT INTO reservations
            (user_id, package_id, full_name, email, phone, participants,
             date, time, notes, total_price, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    addReservation.run(2, 1, 'Ana Reyes', 'ana@dahican.test', '09171234567', 2, '2027-01-15', '08:00', 'First time surfing', 1000, 'confirmed');
    addReservation.run(2, 4, 'Ana Reyes', 'ana@dahican.test', '09171234567', 1, '2027-01-16', '13:00', '', 250, 'pending');
    addReservation.run(3, 3, 'Ben Cruz', 'ben@dahican.test', '09181234567', 1, '2027-01-20', '09:00', 'Private lesson please', 900, 'pending');
}

seed();

console.log('Seed complete:');
console.log(`  ${packages.length} packages, ${accounts.length} users, 3 reservations`);
accounts.forEach(a => console.log(`  ${a.role.padEnd(8)} ${a.email} / ${a.password}`));
