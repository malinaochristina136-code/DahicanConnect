import * as model from '../model.js';
import formView from '../views/ReservationFormView.js';
import summaryView from '../views/SummaryView.js';

// Read the form, select the package and refresh the summary
function refreshSummary() {
    const values = formView.getValues();
    const selected = model.selectPackage(values.packageId);

    summaryView.render({
        ...model.getSummary(values.count),
        selectedPackage: selected,
        date: values.date,
        timeLabel: values.timeLabel
    });

    return values;
}

// Subscriber: any field changed
function controlChange(fieldId) {
    formView.clearFieldError(fieldId);
    formView.clearMessage();
    refreshSummary();
}

// Subscriber: form submitted
function controlSubmit() {
    formView.clearMessage();

    const values = refreshSummary();
    const errors = model.validateDraft(values);

    if (Object.keys(errors).length > 0) {
        formView.showErrors(errors);
        formView.showMessage(
            'error',
            'Please check the highlighted fields and correct the information.'
        );
        return;
    }

    formView.showMessage(
        'success',
        'Your reservation details are valid! This is a frontend demonstration only. No reservation has been saved or confirmed.'
    );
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

    formView.setBusy(false);
    formView.populatePackages(model.state.packages);

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || params.get('packageId');
    if (id) formView.setPackage(id);

    refreshSummary();
    formView.addHandlerChange(controlChange);
    formView.addHandlerSubmit(controlSubmit);
}
