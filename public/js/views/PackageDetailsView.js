import View from './View.js';
import { formatPrice, formatDuration, escapeHtml }
    from '../helpers/format.js';

// Single package page
class PackageDetailsView extends View {
    _parentElement = document.querySelector('#packageDetails');
    _errorMessage = 'The package could not be loaded.';

    _generateMarkup() {
        const item = this._data;

        if (!item) {
            return `
                <div class="empty-state">
                    <h2>Package not found</h2>
                    <p>The selected package does not exist.</p>
                    <a href="packages.html" class="back-link">
                        Browse available packages
                    </a>
                </div>`;
        }

        document.title = `${item.name} | DahicanConnect`;

        return `
            <div class="details-layout">
                <img src="${escapeHtml(item.image)}"
                     alt="${escapeHtml(item.name)}"
                     class="details-image">

                <div class="details-content">
                    <span class="package-category">
                        ${escapeHtml(item.category)}
                    </span>

                    <h1>${escapeHtml(item.name)}</h1>
                    <p>${escapeHtml(item.description)}</p>

                    <div class="package-meta">
                        <span>Duration: ${formatDuration(item.duration)}</span>
                        <span>Level: ${escapeHtml(item.level)}</span>
                    </div>

                    <div class="package-price">
                        ${formatPrice(item.price)}
                    </div>

                    <p>
                        Service availability and safety requirements
                        are subject to provider confirmation.
                    </p>

                    <a href="reservation.html?id=${item.id}"
                       class="package-link">
                        Reserve this package
                    </a>
                </div>
            </div>`;
    }
}

export default new PackageDetailsView();
