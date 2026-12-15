
import * as packageModel from '../models/packageModel.js';

import {
    renderPackages,
    updateActiveFilter,
    getSearchKeyword,
    renderPackageDetails
} from '../views/packageView.js';

// Initialize package listing page
export function initPackagesPage() {

    const params =
        new URLSearchParams(window.location.search);

    const requestedCategory =
        params.get('category');

    let selectedCategory =
        ['Lesson', 'Rental'].includes(requestedCategory)
            ? requestedCategory
            : 'All';

    const filterButtons =
        document.querySelectorAll('.filter-btn');

    const searchInput =
        document.querySelector('#packageSearch');

    // Coordinate model and view
    function refreshPackages() {

        const keyword = getSearchKeyword();

        const filteredPackages =
            packageModel.filterPackages(
                selectedCategory,
                keyword
            );

        renderPackages(filteredPackages);
    }

    // Handle category selection
    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            selectedCategory =
                button.dataset.category;

            updateActiveFilter(selectedCategory);

            refreshPackages();
        });
    });

    // Handle package search
    searchInput?.addEventListener(
        'input',
        refreshPackages
    );

    // Initial page rendering
    updateActiveFilter(selectedCategory);

    refreshPackages();
}

// Initialize package details page
export function initPackageDetailsPage() {

    const params =
        new URLSearchParams(window.location.search);

    const packageId =
        Number(params.get('id'));

    const selectedPackage =
        packageModel.getPackageById(packageId);

    renderPackageDetails(selectedPackage);
}
