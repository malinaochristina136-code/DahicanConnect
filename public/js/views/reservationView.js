
import { formatPrice } from '../models/packageModel.js';

import {
    formatDate
} from '../models/reservationModel.js';

// Retrieve reservation form elements
export function getFormElements() {
    return {
        form: document.querySelector('#reservationForm'),
        packageSelect: document.querySelector('#packageId'),
        participants: document.querySelector('#participants'),
        dateInput: document.querySelector('#reservationDate'),
        timeInput: document.querySelector('#reservationTime'),
        message: document.querySelector('#formMessage')
    };
}

// Populate package dropdown
export function populatePackages(items) {
    const packageSelect =
        document.querySelector('#packageId');

    items.forEach(item => {
        const option =
            document.createElement('option');

        option.value = item.id;

        option.textContent =
            `${item.name} - ${formatPrice(item.price)}`;

        packageSelect.appendChild(option);
    });
}

// Set selected package
export function setSelectedPackage(id) {
    document.querySelector('#packageId').value =
        String(id);
}

// Set minimum reservation date
export function setMinimumDate(date) {
    document.querySelector('#reservationDate').min =
        date;
}

// Retrieve reservation form values
export function getReservationDetails() {
    const {
        packageSelect,
        participants,
        dateInput,
        timeInput
    } = getFormElements();

    return {
        packageId: Number(packageSelect.value),

        count: Number(participants.value),

        fullName: document.querySelector('#fullName')
            .value.trim(),

        email: document.querySelector('#email')
            .value.trim(),

        phone: document.querySelector('#phone')
            .value.trim(),

        date: dateInput.value,

        time: timeInput.value,

        timeLabel: timeInput.value
            ? timeInput.options[timeInput.selectedIndex].text
            : 'Not selected',

        agreement: document.querySelector('#agreement')
            .checked
    };
}

// Render booking summary
export function renderSummary({
    selectedPackage,
    count,
    price,
    total,
    date,
    timeLabel
}) {
    const image =
        document.querySelector('#summaryImage');

    document.querySelector('#summaryName').textContent =
        selectedPackage?.name || 'No package selected';

    document.querySelector('#summaryDuration').textContent =
        selectedPackage
            ? `${selectedPackage.duration} | ${selectedPackage.level || 'All levels'}`
            : 'Select a package to continue.';

    document.querySelector('#summaryPrice').textContent =
        formatPrice(price);

    document.querySelector('#summaryParticipants').textContent =
        count;

    document.querySelector('#summaryTotal').textContent =
        formatPrice(total);

    document.querySelector('#summaryDate').textContent =
        formatDate(date);

    document.querySelector('#summaryTime').textContent =
        timeLabel;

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

// Display validation or success message
export function showMessage(text, type) {
    const message =
        document.querySelector('#formMessage');

    message.textContent = text;
    message.className = `message-${type}`;
}

// Clear feedback message
export function clearMessage() {
    const message =
        document.querySelector('#formMessage');

    message.textContent = '';
    message.className = '';
}

// Update footer year
export function updateFooterYear() {
    const yearElement =
        document.querySelector('#currentYear');

    if (yearElement) {
        yearElement.textContent =
            new Date().getFullYear();
    }
}
