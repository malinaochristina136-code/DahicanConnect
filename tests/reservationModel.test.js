import test from 'node:test';
import assert from 'node:assert/strict';

import {
    calculateTotal,
    assertValidReservation,
    validateReservationFields,
    ValidationError
} from '../public/js/models/reservationModel.js';

// A fixed "now" so the tests do not depend on today's date
const NOW = new Date('2026-12-01T08:00:00');

const validDetails = () => ({
    selectedPackage: { id: 1, price: 500 },
    fullName: 'Ana Reyes',
    email: 'ana@example.com',
    phone: '09123456789',
    count: 2,
    date: '2026-12-20',
    time: '10:00',
    agreement: true
});

test('calculateTotal multiplies price by participants', () => {
    assert.equal(calculateTotal(500, 3), 1500);
    assert.equal(calculateTotal(0, 1), 0);
});

test('calculateTotal throws a RangeError for a bad quantity', () => {
    for (const bad of [0, 11, -2, 2.5, '3', null, NaN]) {
        assert.throws(() => calculateTotal(500, bad), RangeError);
    }
});

test('calculateTotal throws a TypeError for a bad price', () => {
    for (const bad of [-1, NaN, Infinity, '500', null, undefined]) {
        assert.throws(() => calculateTotal(bad, 2), TypeError);
    }
});

test('assertValidReservation accepts valid details', () => {
    assert.doesNotThrow(() => assertValidReservation(validDetails(), NOW));
});

test('assertValidReservation throws a ValidationError with field messages', () => {
    const details = { ...validDetails(), fullName: '', email: 'nope' };

    try {
        assertValidReservation(details, NOW);
        assert.fail('it should have thrown');
    } catch (error) {
        assert.ok(error instanceof ValidationError);
        assert.equal(error.name, 'ValidationError');
        assert.ok(error.errors.fullName);
        assert.ok(error.errors.email);
        assert.equal(error.errors.phone, undefined);
    }
});

test('validateReservationFields still returns an object and never throws', () => {
    const errors = validateReservationFields(
        { ...validDetails(), count: 99 },
        NOW
    );

    assert.ok(errors.count);
});
