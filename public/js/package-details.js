
import { packages } from './data.js';

const detailsContainer =
    document.querySelector('#packageDetails');

const params =
    new URLSearchParams(window.location.search);

const packageId = Number(params.get('id'));

const selectedPackage = packages.find(
    (item) => item.id === packageId
);

const formatPrice = (price) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP'
    }).format(price);

if (!selectedPackage) {

    detailsContainer.innerHTML = `
        <div class="empty-state">
            <h2>Package not found</h2>
            <p>The selected package does not exist.</p>
            <a href="packages.html" class="back-link">
                Browse available packages
            </a>
        </div>
    `;

} else {

    const {
        id,
        name,
        category,
        level,
        price,
        duration,
        image,
        description
    } = selectedPackage;

    document.title = `${name} | DahicanConnect`;

    detailsContainer.innerHTML = `
        <div class="details-layout">

            <img
                src="${image}"
                alt="${name}"
                class="details-image"
            >

            <div class="details-content">

                <span class="package-category">
                    ${category}
                </span>

                <h1>${name}</h1>

                <p>${description}</p>

                <div class="package-meta">
                    <span>Duration: ${duration} minutes</span>
                    <span>Level: ${level}</span>
                </div>

                <div class="package-price">
                    ${formatPrice(price)}
                </div>

                <p>
                    Service availability and safety requirements
                    are subject to provider confirmation.
                </p>

                <a href="reservation.html?id=${id}"
                   class="package-link">
                    View Reservation Form
                </a>

                <p>Academic demonstration only.</p>

            </div>

        </div>
    `;
}
