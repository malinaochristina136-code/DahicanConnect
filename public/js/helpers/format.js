// Formatting and safety helpers shared by all views.
// Views import from here (not from the models), so a view
// never depends on application data or business rules.

const pesoFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
});

const dateFormatter = new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
});

// Format an amount as Philippine pesos
export const formatPrice = value =>
    pesoFormatter.format(Number(value) || 0);

// Format a YYYY-MM-DD value for display
export function formatDate(value) {
    if (!value) return 'Not selected';

    const date = new Date(`${value}T00:00:00`);

    return Number.isNaN(date.getTime())
        ? 'Invalid date'
        : dateFormatter.format(date);
}

// Format a duration given in minutes
export const formatDuration = minutes =>
    `${minutes} minutes`;

// Escape text before it is placed inside an HTML template,
// so data from the server can never inject markup.
export const escapeHtml = value =>
    String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
