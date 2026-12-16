import { escapeHtml } from '../helpers/format.js';

// Base class for every view (the "V" in MVC).
// A view only touches the DOM. It never imports a model
// and it never decides business rules.
export default class View {
    _parentElement = null;
    _data = null;
    _errorMessage = 'Something went wrong. Please try again.';

    // Build the markup from data and place it in the page
    render(data) {
        if (!this._parentElement) return;

        this._data = data;
        this._clear();

        this._parentElement.insertAdjacentHTML(
            'afterbegin',
            this._generateMarkup()
        );
    }

    // Show a loading indicator
    renderSpinner() {
        if (!this._parentElement) return;

        this._clear();

        this._parentElement.insertAdjacentHTML(
            'afterbegin',
            `<div class="spinner" role="status"
                  aria-label="Loading"></div>`
        );
    }

    // Show an error message
    renderError(message = this._errorMessage) {
        if (!this._parentElement) return;

        this._clear();

        this._parentElement.insertAdjacentHTML(
            'afterbegin',
            `<div class="empty-state" role="alert">
                <h2>Oops!</h2>
                <p>${escapeHtml(message)}</p>
            </div>`
        );
    }

    _clear() {
        this._parentElement.innerHTML = '';
    }

    // Every subclass that calls render() must implement this
    _generateMarkup() {
        throw new Error('_generateMarkup() must be implemented.');
    }
}
