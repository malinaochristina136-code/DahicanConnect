
import { packages } from '../data.js';

import * as packageModel from '../models/packageModel.js';

import * as reservationModel from '../models/reservationModel.js';

import {
    getFormElements,
    populatePackages,
    setSelectedPackage,
    setMinimumDate,
    getReservationDetails,
    renderSummary,
    showMessage,
    clearMessage,
    updateFooterYear
} from '../views/reservationView.js';

// Initialize reservation page
export function initReservationPage() {

    const { form } = getFormElements();

    if (!form) return;

    // Set minimum selectable date
    setMinimumDate(
        reservationModel.getLocalDate()
    );

    // Populate available packages
    populatePackages(packages);

    // Retrieve selected package from URL
    const params =
        new URLSearchParams(window.location.search);

    const selectedId = Number(
        params.get('id') ||
        params.get('packageId')
    );

    if (packageModel.getPackageById(selectedId)) {
        setSelectedPackage(selectedId);
    }

    // Update reservation summary
    function updateSummary() {

        const details =
            getReservationDetails();

        const selectedPackage =
            packageModel.getPackageById(
                details.packageId
            );

        const count =
            reservationModel.isValidQuantity(
                details.count
            )
                ? details.count
                : 0;

        const price =
            selectedPackage
                ? Number(selectedPackage.price)
                : 0;

        const total =
            reservationModel.calculateTotal(
                price,
                count
            );

        renderSummary({
            selectedPackage,
            count,
            price,
            total,
            date: details.date,
            timeLabel: details.timeLabel
        });
    }

    // Handle changes in form inputs
    form.addEventListener('input', () => {

        updateSummary();

        clearMessage();
    });

    form.addEventListener(
        'change',
        updateSummary
    );

    // Handle reservation submission
    form.addEventListener('submit', event => {

        event.preventDefault();

        const details =
            getReservationDetails();

        const selectedPackage =
            packageModel.getPackageById(
                details.packageId
            );

        // Validate using the Model
        const validation =
            reservationModel.validateReservation({
                ...details,
                selectedPackage
            });

        if (!validation.valid) {

            showMessage(
                validation.message,
                'error'
            );

            return;
        }

        // Calculate estimated reservation total
        const total =
            reservationModel.calculateTotal(
                Number(selectedPackage.price),
                details.count
            );

        // Display successful validation
        showMessage(
            `Thank you, ${details.fullName}! ` +
            `Your reservation details are valid. ` +
            `Estimated total: ${packageModel.formatPrice(total)}. ` +
            `This is a frontend demonstration only. ` +
            `No reservation has been saved or confirmed.`,
            'success'
        );
    });

    // Initialize interface
    updateFooterYear();

    updateSummary();
}
