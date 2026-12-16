// Pure reservation business rules. No DOM code.
// The same file is imported by the Express server, so the
// browser and the server enforce exactly the same rules.

// Calculate estimated reservation cost
export const calculateTotal = (price, quantity) =>
    price * quantity;

// Validate participant quantity
export const isValidQuantity = quantity =>
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 10;

// Retrieve a local date as YYYY-MM-DD
export function getLocalDate(now = new Date()) {
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^09\d{9}$/;

// Return trimmed text, or '' when the value is not a string
const toText = value =>
    typeof value === 'string' ? value.trim() : '';

// Convert a count to a number; anything else becomes NaN
const toCount = value =>
    (typeof value === 'number' ||
        (typeof value === 'string' && value.trim() !== ''))
        ? Number(value)
        : NaN;

// Validate reservation details.
// Returns an object with one message per invalid field.
// An empty object means the details are valid.
export function validateReservationFields(
    details,
    now = new Date()
) {
    const errors = {};

    const fullName = toText(details.fullName);
    const email = toText(details.email);
    const phone = toText(details.phone);
    const date = toText(details.date);
    const time = toText(details.time);
    const today = getLocalDate(now);

    if (!details.selectedPackage) {
        errors.package = 'Please select a valid surfing package.';
    }

    if (!fullName) {
        errors.fullName = 'Please enter your full name.';
    } else if (fullName.length < 2) {
        errors.fullName = 'Name must contain at least 2 characters.';
    } else if (fullName.length > 100) {
        errors.fullName = 'Name must not exceed 100 characters.';
    }

    if (!email) {
        errors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email)) {
        errors.email = 'Please enter a valid email address.';
    }

    if (!phone) {
        errors.phone = 'Please enter your contact number.';
    } else if (!PHONE_PATTERN.test(phone)) {
        errors.phone = 'Enter a valid 11-digit number starting with 09.';
    }

    if (!isValidQuantity(toCount(details.count))) {
        errors.count = 'Participants must be between 1 and 10.';
    }

    if (!date) {
        errors.date = 'Please select your preferred date.';
    } else if (date < today) {
        errors.date = 'Please select a valid date.';
    }

    if (!time) {
        errors.time = 'Please select your preferred time.';
    }

    // Check the combined schedule only when both parts are present
    if (date && time && !errors.date) {
        const schedule = new Date(`${date}T${time}:00`);

        if (Number.isNaN(schedule.getTime())) {
            errors.date = 'Please select a valid date.';
        } else if (schedule <= now) {
            // A past time can only happen when the date is today
            errors.time = 'Please select a time that has not passed.';
        }
    }

    if (details.agreement !== true) {
        errors.agreement = 'Please accept the reservation agreement.';
    }

    return errors;
}

// Return the first validation message, or null when valid
export function validateReservation(details, now = new Date()) {
    const [firstMessage = null] = Object.values(
        validateReservationFields(details, now)
    );

    return firstMessage;
}
