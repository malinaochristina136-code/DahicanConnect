// Pure package logic. No DOM and no imports: every function
// receives the data it needs and returns a new value.

// Find a package by ID (returns undefined when not found)
export const findPackageById = (packages, id) =>
    packages.find(item => item.id === Number(id));

// Filter packages by category and search keyword
export const filterPackages = (
    packages,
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
