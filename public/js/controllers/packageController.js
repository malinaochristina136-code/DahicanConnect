import * as model from '../model.js';
import packageListView from '../views/PackageListView.js';
import packageDetailsView from '../views/PackageDetailsView.js';

// Subscriber: filter buttons
function controlFilter(category) {
    model.setFilter({ category });
    packageListView.updateActiveFilter(category);
    showPackages();
}

// Subscriber: search box
function controlSearch(keyword) {
    model.setFilter({ keyword });
    showPackages();
}

function showPackages() {
    const items = model.getFilteredPackages();
    packageListView.render(items);
    packageListView.renderCount(items.length);
}

// Initialize the package listing page
export async function initPackagesPage() {
    const requested =
        new URLSearchParams(window.location.search).get('category');

    const category =
        ['Lesson', 'Rental'].includes(requested) ? requested : 'All';

    packageListView.renderSpinner();

    try {
        await model.loadPackages();
    } catch (error) {
        packageListView.renderError(error.message);
        return;
    }

    model.setFilter({ category });
    packageListView.updateActiveFilter(category);
    packageListView.addHandlerFilter(controlFilter);
    packageListView.addHandlerSearch(controlSearch);
    showPackages();
}

// Initialize the package details page
export async function initPackageDetailsPage() {
    const id =
        Number(new URLSearchParams(window.location.search).get('id'));

    packageDetailsView.renderSpinner();

    try {
        await model.loadPackages();
        packageDetailsView.render(model.getPackage(id));
    } catch (error) {
        packageDetailsView.renderError(error.message);
    }
}
