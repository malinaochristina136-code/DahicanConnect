import View from './View.js';
import { formatPrice, formatDuration, escapeHtml }
    from '../helpers/format.js';

// Package listing page: cards, filter buttons and search box
class PackageListView extends View {
    _parentElement = document.querySelector('#packageGrid');
    _errorMessage = 'Packages could not be loaded.';

    // Publisher: tell the controller which category was chosen
    addHandlerFilter(handler) {
        document.querySelectorAll('.filter-btn')
            .forEach(button => {
                button.addEventListener('click', () =>
                    handler(button.dataset.category)
                );
            });
    }

    // Publisher: tell the controller what was typed
    addHandlerSearch(handler) {
        document.querySelector('#packageSearch')
            ?.addEventListener('input', event =>
                handler(event.target.value)
            );
    }

    // Highlight the active category button
    updateActiveFilter(category) {
        document.querySelectorAll('.filter-btn')
            .forEach(button => {
                const isActive =
                    button.dataset.category === category;

                button.classList.toggle('active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });
    }

    // Targeted update of the result counter
    renderCount(count) {
        const counter = document.querySelector('#resultCount');

        if (counter) {
            counter.textContent = `${count} service(s) available`;
        }
    }

    _generateMarkup() {
        if (this._data.length === 0) {
            return `
                <div class="empty-state">
                    <h2>No packages found</h2>
                    <p>Try another keyword or category.</p>
                </div>`;
        }

        return this._data.map(item => `
            <article class="package-card">
                <img src="${escapeHtml(item.image)}"
                     alt="${escapeHtml(item.name)}"
                     loading="lazy">

                <div class="package-content">
                    <span class="package-category">
                        ${escapeHtml(item.category)}
                    </span>

                    <h2>${escapeHtml(item.name)}</h2>
                    <p>${escapeHtml(item.description)}</p>

                    <div class="package-meta">
                        <span>${formatDuration(item.duration)}</span>
                        <span>${escapeHtml(item.level)}</span>
                    </div>

                    <div class="package-price">
                        ${formatPrice(item.price)}
                    </div>

                    <a class="package-link"
                       href="package-details.html?id=${item.id}">
                        View Details
                    </a>
                </div>
            </article>`).join('');
    }
}

export default new PackageListView();
