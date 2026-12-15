
import { formatPrice } from '../models/packageModel.js';

// Render available packages
export function renderPackages(items) {
    const packageGrid =
        document.querySelector('#packageGrid');

    const resultCount =
        document.querySelector('#resultCount');

    if (!packageGrid || !resultCount) return;

    resultCount.textContent =
        `${items.length} service(s) available`;

    if (items.length === 0) {
        packageGrid.innerHTML = `
            <div class="empty-state">
                <h2>No packages found</h2>
                <p>Try another keyword or category.</p>
            </div>
        `;
        return;
    }

    packageGrid.innerHTML = items.map(({
        id,
        name,
        category,
        level,
        price,
        duration,
        image,
        description
    }) => `
        <article class="package-card">

            <img src="${image}"
                 alt="${name}"
                 loading="lazy">

            <div class="package-content">

                <span class="package-category">
                    ${category}
                </span>

                <h2>${name}</h2>

                <p>${description}</p>

                <div class="package-meta">
                    <span>${duration} minutes</span>
                    <span>${level}</span>
                </div>

                <div class="package-price">
                    ${formatPrice(price)}
                </div>

                <a class="package-link"
                   href="package-details.html?id=${id}">
                    View Details
                </a>

            </div>
        </article>
    `).join('');
}

// Update active category button
export function updateActiveFilter(category) {
    const filterButtons =
        document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        const isActive =
            button.dataset.category === category;

        button.classList.toggle('active', isActive);

        button.setAttribute(
            'aria-pressed',
            String(isActive)
        );
    });
}

// Retrieve search input
export function getSearchKeyword() {
    return document.querySelector('#packageSearch')
        ?.value || '';
}

// Render selected package details
export function renderPackageDetails(selectedPackage) {
    const detailsContainer =
        document.querySelector('#packageDetails');

    if (!detailsContainer) return;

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
        return;
    }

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

            <img src="${image}"
                 alt="${name}"
                 class="details-image">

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
