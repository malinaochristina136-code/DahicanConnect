
import { packages } from './data.js';

const packageGrid = document.querySelector('#packageGrid');
const searchInput = document.querySelector('#packageSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const resultCount = document.querySelector('#resultCount');

const params = new URLSearchParams(window.location.search);

const requestedCategory = params.get('category');

let selectedCategory = ['Lesson', 'Rental'].includes(requestedCategory)
    ? requestedCategory
    : 'All';

const formatPrice = (price) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP'
    }).format(price);

const renderPackages = (items) => {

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

            <img src="${image}" alt="${name}" loading="lazy">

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
};

const filterPackages = () => {

    const keyword = searchInput.value
        .trim()
        .toLowerCase();

    const filtered = packages.filter((item) => {

        const matchesCategory =
            selectedCategory === 'All' ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(keyword) ||
            item.description.toLowerCase().includes(keyword);

        return matchesCategory && matchesSearch;
    });

    renderPackages(filtered);
};

const updateActiveFilter = () => {
    filterButtons.forEach((button) => {
        const isActive =
            button.dataset.category === selectedCategory;

        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
};

filterButtons.forEach((button) => {

    button.addEventListener('click', () => {

        selectedCategory = button.dataset.category;

        updateActiveFilter();
        filterPackages();

    });

});

searchInput.addEventListener('input', filterPackages);

updateActiveFilter();
filterPackages();
