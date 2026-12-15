
import * as packageModel from '../models/packageModel.js';
import * as reservationModel from '../models/reservationModel.js';

export function initReservationPage() {
    const form = document.getElementById('reservationForm');

    if (!form) return;

    const packageSelect = document.getElementById('packageId');
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const date = document.getElementById('reservationDate');
    const time = document.getElementById('reservationTime');
    const participants = document.getElementById('participants');
    const notes = document.getElementById('notes');
    const agreement = document.getElementById('agreement');
    const message = document.getElementById('formMessage');

    const fields = [
        fullName,
        email,
        phone,
        date,
        time,
        participants,
        packageSelect,
        agreement
    ];

    let selectedPackage = null;

    // -------------------------------
    // NOTIFICATION SYSTEM
    // -------------------------------

    function showNotification(type, text) {
        message.textContent = text;
        message.className = `message-${type}`;
        message.style.display = 'block';

        message.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }

    function clearNotification() {
        message.textContent = '';
        message.className = '';
        message.style.display = 'none';
    }

    // -------------------------------
    // FIELD ERROR HANDLING
    // -------------------------------

    function markInvalid(field, errorText) {
        field.classList.add('input-error');
        field.setAttribute('aria-invalid', 'true');

        let error = field.parentElement.querySelector('.field-error');

        if (!error) {
            error = document.createElement('small');
            error.className = 'field-error';
            field.parentElement.appendChild(error);
        }

        error.textContent = errorText;
    }

    function clearFieldError(field) {
        field.classList.remove('input-error');
        field.removeAttribute('aria-invalid');

        const error = field.parentElement.querySelector('.field-error');

        if (error) {
            error.remove();
        }
    }

    function clearAllErrors() {
        fields.forEach(clearFieldError);
    }

    // -------------------------------
    // PACKAGE LOADING
    // -------------------------------

    const packages = packageModel.getAllPackages();

    packages.forEach(item => {
        const option = document.createElement('option');

        option.value = item.id;
        option.textContent =
            `${item.name} - ₱${Number(item.price).toFixed(2)}`;

        packageSelect.appendChild(option);
    });

    // Select package from URL
    const params = new URLSearchParams(window.location.search);
    const packageId = params.get('id') || params.get('packageId');

    if (packageId) {
        packageSelect.value = packageId;
    }

    // -------------------------------
    // DATE RESTRICTION
    // -------------------------------

    const localToday = reservationModel.getLocalDate();

    date.min = localToday;

    // -------------------------------
    // BOOKING SUMMARY
    // -------------------------------

    function updateSummary() {
        const id = packageSelect.value;

        selectedPackage = packageModel.getPackageById(id);

        if (!selectedPackage) {
            document.getElementById('summaryName').textContent =
                'No package selected';

            document.getElementById('summaryPrice').textContent =
                '₱0.00';

            document.getElementById('summaryParticipants').textContent =
                Number(participants.value) || 1;

            document.getElementById('summaryTotal').textContent =
                '₱0.00';

            document.getElementById('summaryDuration').textContent =
                'Select a package to continue.';

            const image = document.getElementById('summaryImage');
            image.removeAttribute('src');
            image.hidden = true;

        } else {
            const quantity = Number(participants.value) || 1;
            const price = Number(selectedPackage.price) || 0;

            const total = reservationModel.calculateTotal(
                price,
                quantity
            );

            document.getElementById('summaryName').textContent =
                selectedPackage.name;

            document.getElementById('summaryPrice').textContent =
                `₱${price.toFixed(2)}`;

            document.getElementById('summaryParticipants').textContent =
                quantity;

            document.getElementById('summaryTotal').textContent =
                `₱${total.toLocaleString('en-PH', {
                    minimumFractionDigits: 2
                })}`;

            document.getElementById('summaryDuration').textContent =
                `${selectedPackage.duration || ''} | ${selectedPackage.level || 'All levels'}`;

            const image = document.getElementById('summaryImage');

            if (selectedPackage.image) {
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

        document.getElementById('summaryDate').textContent =
            date.value
                ? reservationModel.formatDate(date.value)
                : 'Not selected';

        document.getElementById('summaryTime').textContent =
            time.value
                ? time.options[time.selectedIndex].text
                : 'Not selected';
    }

    packageSelect.addEventListener('change', () => {
        clearNotification();
        updateSummary();
    });

    [participants, date, time].forEach(field => {
        field.addEventListener('input', updateSummary);
        field.addEventListener('change', updateSummary);
    });

    updateSummary();

    // -------------------------------
    // LIVE ERROR CLEARING
    // -------------------------------

    fields.forEach(field => {
        field.addEventListener('input', () => {
            clearFieldError(field);
            clearNotification();
        });

        field.addEventListener('change', () => {
            clearFieldError(field);
            clearNotification();
        });
    });

    // -------------------------------
    // FORM VALIDATION
    // -------------------------------

    function validateForm() {
        clearAllErrors();

        let firstInvalid = null;

        function fail(field, text) {
            markInvalid(field, text);

            if (!firstInvalid) {
                firstInvalid = field;
            }
        }

        if (!packageSelect.value || !selectedPackage) {
            fail(packageSelect, 'Please select a valid surfing package.');
        }

        if (!fullName.value.trim()) {
            fail(fullName, 'Please enter your full name.');
        } else if (fullName.value.trim().length < 2) {
            fail(fullName, 'Name must contain at least 2 characters.');
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email.value.trim()) {
            fail(email, 'Please enter your email address.');
        } else if (!emailPattern.test(email.value.trim())) {
            fail(email, 'Please enter a valid email address.');
        }

        const phonePattern = /^09[0-9]{9}$/;

        if (!phone.value.trim()) {
            fail(phone, 'Please enter your contact number.');
        } else if (!phonePattern.test(phone.value.trim())) {
            fail(phone, 'Enter a valid 11-digit number starting with 09.');
        }

        if (!date.value) {
            fail(date, 'Please select your preferred date.');
        } else if (date.value < localToday) {
            fail(date, 'Please select a valid date.');
        }

        if (!time.value) {
            fail(time, 'Please select your preferred time.');
        }

        const quantity = Number(participants.value);

        if (
            !participants.value ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > 10
        ) {
            fail(participants, 'Participants must be between 1 and 10.');
        }

        if (!agreement.checked) {
            fail(agreement, 'Please accept the reservation agreement.');
        }

        if (firstInvalid) {
            showNotification(
                'error',
                'Please check the highlighted fields and correct the information.'
            );

            firstInvalid.focus();

            return false;
        }

        return true;
    }

    // -------------------------------
    // SUBMIT RESERVATION
    // -------------------------------

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        clearNotification();

        if (!validateForm()) {
            return;
        }

        // Convert form values into the exact structure
        // expected by reservationModel.js.

        const details = {
            fullName: fullName.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            selectedPackage: selectedPackage,
            count: Number(participants.value),
            date: date.value,
            time: time.value,
            agreement: agreement.checked
        };

        const validation =
            reservationModel.validateReservation(details);

        if (validation !== null) {
            const scheduleField =
                date.value === localToday ? time : date;

            markInvalid(scheduleField, validation);

            showNotification('error', validation);

            scheduleField.focus();

            return;
        }

        showNotification(
            'success',
            'Your reservation details are valid! This is a frontend demonstration only. No reservation has been saved or confirmed.'
        );
    });

    // -------------------------------
    // FOOTER YEAR
    // -------------------------------

    const year = document.getElementById('currentYear');

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}
