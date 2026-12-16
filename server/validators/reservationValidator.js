import {
    validateReservationFields,
    calculateTotal
} from '../../public/js/models/reservationModel.js';

// Never trust the browser: the same business rules that the form
// uses are run again here on whatever the client really sent.
export function parseReservation(body, selectedPackage, now = new Date()) {
    const input =
        body && typeof body === 'object' && !Array.isArray(body)
            ? body
            : {};

    const errors = validateReservationFields({
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        selectedPackage,
        count: input.participants,
        date: input.date,
        time: input.time,
        agreement: input.agreement
    }, now);

    // The API calls this field "participants"
    if (errors.count) {
        errors.participants = errors.count;
        delete errors.count;
    }

    if (
        input.notes !== undefined &&
        (typeof input.notes !== 'string' || input.notes.length > 500)
    ) {
        errors.notes = 'Notes must be text of at most 500 characters.';
    }

    if (Object.keys(errors).length > 0) {
        return { errors };
    }

    const participants = Number(input.participants);

    return {
        errors: null,
        value: {
            packageId: selectedPackage.id,
            fullName: input.fullName.trim(),
            email: input.email.trim(),
            phone: input.phone.trim(),
            participants,
            date: input.date,
            time: input.time,
            notes: (input.notes ?? '').trim(),
            // The server calculates the price, never the client
            totalPrice: calculateTotal(selectedPackage.price, participants)
        }
    };
}
