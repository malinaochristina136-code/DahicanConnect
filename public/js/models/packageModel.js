
import { packages } from '../data.js';

// Retrieve all available packages
export const getAllPackages = () => [...packages];

// Retrieve a package using its ID
export const getPackageById = (id) =>
    packages.find(item => item.id === Number(id));

// Filter packages by category and search keyword
export const filterPackages = (
    category = 'All',
    keyword = ''
) => {
    const searchTerm = keyword.trim().toLowerCase();

    return packages.filter(item => {
        const matchesCategory =
            category === 'All' ||
            item.category === category;

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });
};

// Format prices using Philippine currency
export const formatPrice = (price) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP'
    }).format(price);
