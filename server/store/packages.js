import { packages } from '../../public/js/data.js';

// Package data access. Activity 5 reads the shared sample data;
// the function names stay the same when the database is added.
export const listPackages = async () => [...packages];

export const findPackage = async id =>
    packages.find(item => item.id === Number(id)) ?? null;
