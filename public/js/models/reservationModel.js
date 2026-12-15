
// Calculate estimated reservation cost
export const calculateTotal = (price, quantity) =>
    price * quantity;

// Validate participant quantity
export const isValidQuantity = quantity =>
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 10;

// Retrieve the current local date
export function getLocalDate(now = new Date()) {
    const year = now.getFullYear();

    const month = String(
        now.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        now.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Format reservation date
export function formatDate(value) {
    if (!value) return 'Not selected';

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return 'Invalid date';
    }

    return new Intl.DateTimeFormat('en-PH', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).format(date);
}

// Validate reservation information
export function validateReservation(
    details,
    now = new Date()
) {
    const {
        fullName,
        email,
        phone,
        selectedPackage,
        count,
        date,
        time,
        agreement
    } = details;

    if (fullName.trim().length < 2) {
        return 'Please enter a valid full name.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return 'Please enter a valid email address.';
    }

    if (!/^09\d{9}$/.test(phone)) {
        return 'Please enter a valid 11-digit mobile number.';
    }

    if (!selectedPackage) {
        return 'Please select a surfing package.';
    }

    if (!isValidQuantity(count)) {
        return 'Participants must be between 1 and 10.';
    }

    const preferredSchedule = new Date(
        `${date}T${time}:00`
    );

    if (
        Number.isNaN(preferredSchedule.getTime()) ||
        preferredSchedule <= now
    ) {
        return 'Please select a valid future schedule.';
    }

    if (!agreement) {
        return 'Please accept the reservation conditions.';
    }

    return null;
}
