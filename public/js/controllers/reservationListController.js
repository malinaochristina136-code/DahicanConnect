import * as model from '../model.js';
import listView from '../views/ReservationListView.js';

const loginUrl = () =>
    `login.html?next=${window.location.pathname.split('/').pop()}`;

// Shared start-up: needs a signed-in user, loads, renders
async function start({ adminOnly }) {
    listView.renderSpinner();

    const user = await model.restoreSession();

    if (!user) {
        window.location.href = loginUrl();
        return false;
    }

    if (adminOnly && !model.isAdmin()) {
        listView.renderError('This page is for administrators only.');
        return false;
    }

    try {
        await model.loadReservations();
    } catch (error) {
        listView.renderError(error.message);
        return false;
    }

    return true;
}

// "My reservations" page
export async function initMyReservationsPage() {
    if (!await start({ adminOnly: false })) return;

    listView.render(model.state.reservations);

    listView.addHandlerAction(async (action, id) => {
        if (action !== 'delete') return;
        if (!listView.confirmAction('Cancel this reservation?')) return;

        try {
            await model.removeReservation(id);
            listView.render(model.state.reservations);
        } catch (error) {
            listView.renderError(error.message);
        }
    });
}

// Admin page
export async function initAdminPage() {
    if (!await start({ adminOnly: true })) return;

    const show = () =>
        listView.render(model.state.reservations, { admin: true });

    show();

    listView.addHandlerAction(async (status, id) => {
        try {
            await model.changeStatus(id, status);
            show();
        } catch (error) {
            listView.renderError(error.message);
        }
    });
}
