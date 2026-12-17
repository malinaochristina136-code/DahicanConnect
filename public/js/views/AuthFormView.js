import View from './View.js';

// Shared behaviour of the login and register forms.
// Each field is found by its `name` attribute.
export default class AuthFormView extends View {
    constructor(selector) {
        super();
        this._parentElement = document.querySelector(selector);
        this._message = document.querySelector('#formMessage');
    }

    exists() {
        return Boolean(this._parentElement);
    }

    // Publisher: form submitted (sends an object of field values)
    addHandlerSubmit(handler) {
        this._parentElement?.addEventListener('submit', event => {
            event.preventDefault();

            handler(Object.fromEntries(
                new FormData(this._parentElement)
            ));
        });

        // Clear a field's error as soon as the user edits it
        this._parentElement?.addEventListener('input', event => {
            this._clearFieldError(event.target);
            this.clearMessage();
        });
    }

    showErrors(errors) {
        this.clearErrors();

        Object.entries(errors).forEach(([name, text]) => {
            const field = this._parentElement.elements[name];
            if (!field) return;

            field.classList.add('input-error');
            field.setAttribute('aria-invalid', 'true');

            const error = document.createElement('small');
            error.className = 'field-error';
            error.textContent = text;
            field.parentElement.appendChild(error);
        });

        this._parentElement.elements[Object.keys(errors)[0]]?.focus();
    }

    clearErrors() {
        [...this._parentElement.elements].forEach(field =>
            this._clearFieldError(field)
        );
    }

    _clearFieldError(field) {
        field.classList?.remove('input-error');
        field.removeAttribute?.('aria-invalid');
        field.parentElement?.querySelector('.field-error')?.remove();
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

    setBusy(isBusy) {
        const button =
            this._parentElement.querySelector('button[type="submit"]');

        if (button) button.disabled = isBusy;
    }
}
