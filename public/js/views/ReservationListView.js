import View from './View.js';
import { formatPrice, formatDate, escapeHtml } from '../helpers/format.js';

// Table of reservations used by "My reservations" and the admin page
class ReservationListView extends View {
    _parentElement = document.querySelector('#reservationList');
    _errorMessage = 'Reservations could not be loaded.';
    _admin = false;

    // render(list, { admin }) - admin adds a customer column and
    // status buttons instead of the customer's cancel button
    render(data, { admin = false } = {}) {
        this._admin = admin;
        super.render(data);
    }

    // Publisher: a button inside the table was clicked
    addHandlerAction(handler) {
        this._parentElement?.addEventListener('click', event => {
            const button = event.target.closest('[data-action]');
            if (!button) return;

            handler(button.dataset.action, Number(button.dataset.id));
        });
    }

    confirmAction(text) {
        return window.confirm(text);
    }

    _actions(item) {
        if (this._admin) {
            return `
                <button data-action="confirmed" data-id="${item.id}"
                        class="row-btn"
                        ${item.status === 'confirmed' ? 'disabled' : ''}>
                    Confirm</button>
                <button data-action="cancelled" data-id="${item.id}"
                        class="row-btn row-btn-danger"
                        ${item.status === 'cancelled' ? 'disabled' : ''}>
                    Cancel</button>`;
        }

        return `
            <button data-action="delete" data-id="${item.id}"
                    class="row-btn row-btn-danger">
                Cancel reservation</button>`;
    }

    _generateMarkup() {
        if (this._data.length === 0) {
            return `
                <div class="empty-state">
                    <h2>No reservations yet</h2>
                    <p>Pick a package and book your first session.</p>
                    <a href="packages.html" class="back-link">
                        Explore packages</a>
                </div>`;
        }

        return `
            <div class="table-wrap">
            <table class="res-table">
                <thead><tr>
                    <th>Package</th>
                    ${this._admin ? '<th>Customer</th>' : ''}
                    <th>Date</th><th>Time</th><th>Guests</th>
                    <th>Total</th><th>Status</th><th></th>
                </tr></thead>
                <tbody>
                ${this._data.map(item => `
                    <tr>
                        <td>${escapeHtml(item.packageName)}</td>
                        ${this._admin
                            ? `<td>${escapeHtml(item.fullName)}<br>
                               <small>${escapeHtml(item.phone)}</small></td>`
                            : ''}
                        <td>${formatDate(item.date)}</td>
                        <td>${escapeHtml(item.time)}</td>
                        <td>${item.participants}</td>
                        <td>${formatPrice(item.totalPrice)}</td>
                        <td><span class="status status-${escapeHtml(item.status)}">
                            ${escapeHtml(item.status)}</span></td>
                        <td class="row-actions">${this._actions(item)}</td>
                    </tr>`).join('')}
                </tbody>
            </table>
            </div>`;
    }
}

export default new ReservationListView();
