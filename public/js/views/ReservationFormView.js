import View from './View.js';
import { formatPrice } from '../helpers/format.js';

// Maps a validation key to the ID of its form control
const FIELD_IDS = {
    package: 'packageId',
    fullName: 'fullName',
    email: 'email',
    phone: 'phone',
    date: 'reservationDate',
    time: 'reservationTime',
    count: 'participants',
    agreement: 'agreement',
    // keys used by the server's error messages
    packageId: 'packageId',
    participants: 'participants',
    notes: 'notes'
};

// Reservation form. The form markup is static HTML, so this view
// never re-renders it: typed values are never lost.
class ReservationFormView extends View {
    _parentElement = document.querySelector('#reservationForm');
    _message = document.querySelector('#formMessage');

    // Publisher: the visitor submitted the form
    addHandlerSubmit(handler) {
        this._parentElement?.addEventListener('submit', event => {
            event.preventDefault();
            handler();
        });
    }

    // Publisher: a field changed (sends the field's ID)
    addHandlerChange(handler) {
        ['input', 'change'].forEach(type =>
            this._parentElement?.addEventListener(type, event =>
                handler(event.target.id)
            )
        );
    }

    exists() {
        return Boolean(this._parentElement);
    }

    populatePackages(packages) {
        const select = document.querySelector('#packageId');

        packages.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent =
                `${item.name} - ${formatPrice(item.price)}`;
            select.appendChild(option);
        });
    }

    setPackage(id) {
        document.querySelector('#packageId').value = String(id);
    }

    setMinimumDate(date) {
        document.querySelector('#reservationDate').min = date;
    }

    // Read the current form values
    getValues() {
        const value = id => document.getElementById(id).value;
        const participants = value('participants');

        return {
            packageId: value('packageId'),
            fullName: value('fullName').trim(),
            email: value('email').trim(),
            phone: value('phone').trim(),
            date: value('reservationDate'),
            time: value('reservationTime'),
            timeLabel: document.querySelector(
                '#reservationTime option:checked'
            )?.value
                ? document.querySelector(
                    '#reservationTime option:checked'
                ).textContent
                : '',
            count: participants === '' ? null : Number(participants),
            notes: value('notes').trim(),
            agreement: document.getElementById('agreement').checked
        };
    }

    // Prefill fields (used after login redirects, etc.)
    setValues(values = {}) {
        Object.entries(values).forEach(([id, value]) => {
            const field = document.getElementById(id);
            if (field && !field.value) field.value = value;
        });
    }

    // Show one message under each invalid field
    showErrors(errors) {
        this.clearErrors();

        Object.entries(errors).forEach(([key, text]) => {
            const field = document.getElementById(FIELD_IDS[key]);
            if (!field) return;

            field.classList.add('input-error');
            field.setAttribute('aria-invalid', 'true');

            const error = document.createElement('small');
            error.className = 'field-error';
            error.textContent = text;
            field.parentElement.appendChild(error);
        });

        const [firstKey] = Object.keys(errors);
        document.getElementById(FIELD_IDS[firstKey])?.focus();
    }

    clearErrors() {
        Object.values(FIELD_IDS).forEach(id =>
            this.clearFieldError(id)
        );
    }

    clearFieldError(id) {
        const field = document.getElementById(id);
        if (!field) return;

        field.classList.remove('input-error');
        field.removeAttribute('aria-invalid');
        field.parentElement.querySelector('.field-error')?.remove();
    }

    showMessage(type, text) {
        this._message.textContent = text;
        this._message.className = `message-${type}`;
        this._message.style.display = 'block';
    }

    clearMessage() {
        this._message.textContent = '';
        this._message.className = '';
        this._message.style.display = 'none';
    }

    // The form stays on screen: only the button changes
    renderSpinner() {
        this.setBusy(true);
    }

    renderError(text = 'Something went wrong.') {
        this.setBusy(false);
        this.showMessage('error', text);
    }

    setBusy(isBusy) {
        const button =
            this._parentElement?.querySelector('button[type="submit"]');

        if (button) button.disabled = isBusy;
    }

    reset() {
        this._parentElement.reset();
    }
}

export default new ReservationFormView();
