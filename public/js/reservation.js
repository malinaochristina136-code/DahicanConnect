
import { packages } from './data.js';

const form = document.querySelector('#reservationForm');
const packageSelect = document.querySelector('#packageId');
const participants = document.querySelector('#participants');
const dateInput = document.querySelector('#reservationDate');
const timeInput = document.querySelector('#reservationTime');
const message = document.querySelector('#formMessage');

// Philippine currency formatting
const currencyFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
});

// Pure function for automatic price calculation
const calculateTotal = (price, quantity) => price * quantity;

// Pure function for participant validation
const isValidQuantity = quantity =>
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 10;

// Get current local date
function getLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Prevent selection of past dates
dateInput.min = getLocalDate();

// Populate package dropdown
packages.forEach(item => {
    const option = document.createElement('option');

    option.value = item.id;
    option.textContent = `${item.name} - ${
        currencyFormatter.format(item.price)
    }`;

    packageSelect.appendChild(option);
});

// Retrieve selected package from URL
const params = new URLSearchParams(window.location.search);

const selectedId =
    params.get('id') || params.get('packageId');

if (selectedId && packages.some(
    item => String(item.id) === selectedId
)) {
    packageSelect.value = selectedId;
}

// Find the currently selected package
function getSelectedPackage() {
    return packages.find(
        item => String(item.id) === packageSelect.value
    );
}

// Format reservation date
function formatDate(value) {
    if (!value) return 'Not selected';

    const date = new Date(`${value}T00:00:00`);

    return new Intl.DateTimeFormat('en-PH', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).format(date);
}

// Update booking summary
function updateSummary() {
    const selectedPackage = getSelectedPackage();

    const quantity = Number(participants.value);

    const count = isValidQuantity(quantity)
        ? quantity
        : 0;

    const price = selectedPackage
        ? Number(selectedPackage.price)
        : 0;

    const total = calculateTotal(price, count);

    const image = document.querySelector('#summaryImage');

    document.querySelector('#summaryName').textContent =
        selectedPackage?.name || 'No package selected';

    document.querySelector('#summaryDuration').textContent =
        selectedPackage
            ? `${selectedPackage.duration} | ${selectedPackage.level || 'All levels'}`
            : 'Select a package to continue.';

    document.querySelector('#summaryPrice').textContent =
        currencyFormatter.format(price);

    document.querySelector('#summaryParticipants').textContent =
        count;

    document.querySelector('#summaryTotal').textContent =
        currencyFormatter.format(total);

    document.querySelector('#summaryDate').textContent =
        formatDate(dateInput.value);

    document.querySelector('#summaryTime').textContent =
        timeInput.value
            ? timeInput.options[timeInput.selectedIndex].text
            : 'Not selected';

    if (selectedPackage?.image) {
        const imagePath = selectedPackage.image;

        image.src = imagePath.includes('/')
            ? imagePath
            : `assets/images/${imagePath}`;

        image.alt = selectedPackage.name;
        image.hidden = false;
    } else {
        image.removeAttribute('src');
        image.hidden = true;
    }
}

// Display submission feedback
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message-${type}`;
}

// Update summary whenever an input changes
form.addEventListener('input', () => {
    updateSummary();

    message.textContent = '';
    message.className = '';
});

form.addEventListener('change', updateSummary);

// Handle reservation form submission
form.addEventListener('submit', event => {
    event.preventDefault();

    const selectedPackage = getSelectedPackage();
    const count = Number(participants.value);

    const fullName =
        document.querySelector('#fullName').value.trim();

    const email =
        document.querySelector('#email').value.trim();

    const phone =
        document.querySelector('#phone').value.trim();

    const agreement =
        document.querySelector('#agreement').checked;

    // Validate full name
    if (fullName.length < 2) {
        showMessage(
            'Please enter a valid full name.',
            'error'
        );
        return;
    }

    // Validate email address
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage(
            'Please enter a valid email address.',
            'error'
        );
        return;
    }

    // Validate Philippine mobile number
    if (!/^09\d{9}$/.test(phone)) {
        showMessage(
            'Please enter a valid 11-digit mobile number.',
            'error'
        );
        return;
    }

    // Validate package selection
    if (!selectedPackage) {
        showMessage(
            'Please select a surfing package.',
            'error'
        );
        return;
    }

    // Validate participant count
    if (!isValidQuantity(count)) {
        showMessage(
            'Participants must be between 1 and 10.',
            'error'
        );
        return;
    }

    // Validate reservation schedule
    const preferredSchedule = new Date(
        `${dateInput.value}T${timeInput.value}:00`
    );

    if (
        Number.isNaN(preferredSchedule.getTime()) ||
        preferredSchedule <= new Date()
    ) {
        showMessage(
            'Please select a valid future schedule.',
            'error'
        );
        return;
    }

    // Validate agreement checkbox
    if (!agreement) {
        showMessage(
            'Please accept the reservation conditions.',
            'error'
        );
        return;
    }

    // Calculate estimated total
    const total = calculateTotal(
        Number(selectedPackage.price),
        count
    );

    // Display successful validation
    showMessage(
        `Thank you, ${fullName}! ` +
        `Your reservation details are valid. ` +
        `Estimated total: ${currencyFormatter.format(total)}. ` +
        `This is a frontend demonstration only. ` +
        `No reservation has been saved or confirmed.`,
        'success'
    );
});

// Automatically update footer year
document.querySelector('#currentYear').textContent =
    new Date().getFullYear();

// Initialize booking summary
updateSummary();
