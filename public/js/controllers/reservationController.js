import * as model from '../model.js';
import formView from '../views/ReservationFormView.js';
import summaryView from '../views/SummaryView.js';

// Read the form, select the package and refresh the summary
function refreshSummary() {
    const values = formView.getValues();
    const selected = model.selectPackage(values.packageId);

    try {
        summaryView.render({
            ...model.getSummary(values.count),
            selectedPackage: selected,
            date: values.date,
            timeLabel: values.timeLabel
        });
    } catch (error) {
        // calculateTotal() throws for a quantity outside 1-10
        formView.showMessage('error', error.message);
    }

    return values;
}

// Subscriber: any field changed
function controlChange(fieldId) {
    formView.clearFieldError(fieldId);
    formView.clearMessage();
    refreshSummary();
}

// Subscriber: form submitted
async function controlSubmit() {
    formView.clearMessage();

    const values = refreshSummary();

    try {
        model.assertValidDraft(values);
    } catch (error) {
        // Only a ValidationError carries field messages
        if (!error.errors) throw error;

        formView.showErrors(error.errors);
        formView.showMessage('error', error.message);
        return;
    }

    // Only signed-in customers may reserve (the server enforces it too)
    if (!model.state.user) {
        window.location.href =
            `login.html?next=${encodeURIComponent(
                'reservation.html' + window.location.search
            )}`;
        return;
    }

    formView.renderSpinner();

    try {
        const saved = await model.createReservation(values);

        formView.reset();
        refreshSummary();
        formView.showMessage(
            'success',
            `Reservation #${saved.id} was saved with status "${saved.status}". The provider will confirm it.`
        );
    } catch (error) {
        // The server re-validates: show its field errors if it sent any
        if (error.status === 401) {
            // token expired: sign in again, then come back here
            model.logout();
            window.location.href = 'login.html?next=reservation.html';
            return;
        }

        if (error.errors) formView.showErrors(error.errors);
        formView.showMessage('error', error.message);
    } finally {
        formView.setBusy(false);
    }
}

// Initialize the reservation page
export async function initReservationPage() {
    if (!formView.exists()) return;

    formView.setMinimumDate(model.getToday());
    formView.renderSpinner();

    try {
        await model.loadPackages();
    } catch (error) {
        formView.renderError(error.message);
        return;
    }

    await model.restoreSession();

    formView.setBusy(false);
    formView.populatePackages(model.state.packages);

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || params.get('packageId');
    if (id) formView.setPackage(id);

    // Prefill the visitor's own details
    if (model.state.user) {
        formView.setValues({
            fullName: model.state.user.name,
            email: model.state.user.email
        });
    } else {
        formView.showMessage(
            'error',
            'Please sign in before you submit a reservation.'
        );
    }

    refreshSummary();
    formView.addHandlerChange(controlChange);
    formView.addHandlerSubmit(controlSubmit);
}
