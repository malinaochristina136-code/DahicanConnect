// Application state (the "M" in MVC).
// Controllers read and change the state only through the
// functions exported here. Views never import this file.

import * as api from './api.js';
import { setToken, getToken } from './api.js';
import * as packageModel from './models/packageModel.js';
import * as reservationModel from './models/reservationModel.js';

export const state = {
    packages: [],
    category: 'All',
    keyword: '',
    selectedPackage: null,
    user: null,
    reservations: []
};

// Load the packages from the REST API into the state
export async function loadPackages() {
    const { data } = await api.get('/packages');
    state.packages = data;
}

// Send a new reservation to the server
export async function createReservation(values) {
    const { data } = await api.post('/reservations', {
        packageId: Number(values.packageId),
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        participants: values.count,
        date: values.date,
        time: values.time,
        notes: values.notes,
        agreement: values.agreement
    });

    return data;
}

// Remember the active category and search keyword
export function setFilter({ category, keyword }) {
    if (category !== undefined) state.category = category;
    if (keyword !== undefined) state.keyword = keyword;
}

// Packages that match the active filter
export const getFilteredPackages = () =>
    packageModel.filterPackages(
        state.packages,
        state.category,
        state.keyword
    );

// Package for a given ID, or null
export const getPackage = id =>
    packageModel.findPackageById(state.packages, id) ?? null;

// Remember which package the visitor selected
export function selectPackage(id) {
    state.selectedPackage = getPackage(id);
    return state.selectedPackage;
}

// Values shown in the booking summary
export function getSummary(count) {
    const quantity = Number(count) || 1;
    const price = state.selectedPackage?.price ?? 0;

    return {
        selectedPackage: state.selectedPackage,
        count: quantity,
        price,
        total: reservationModel.calculateTotal(price, quantity)
    };
}

// Check the form values against the business rules.
// Throws a ValidationError (with an `errors` object) when invalid.
export const assertValidDraft = values =>
    reservationModel.assertValidReservation({
        ...values,
        selectedPackage: state.selectedPackage
    });

export const getToday = () => reservationModel.getLocalDate();

// ---------- Authentication ----------

// Ask the server who owns the stored token (if there is one)
export async function restoreSession() {
    if (!getToken()) return null;

    try {
        const { user } = await api.get('/auth/me');
        state.user = user;
    } catch {
        // expired or invalid token: forget it
        setToken(null);
        state.user = null;
    }

    return state.user;
}

async function startSession(path, credentials) {
    const { token, user } = await api.post(path, credentials);

    setToken(token);
    state.user = user;
    return user;
}

export const login = credentials =>
    startSession('/auth/login', credentials);

export const register = details =>
    startSession('/auth/register', details);

export function logout() {
    setToken(null);
    state.user = null;
    state.reservations = [];
}

// Save a new name / e-mail for the signed-in user
export async function updateProfile(values) {
    const { user } = await api.patch('/auth/me', values);
    state.user = user;
    return user;
}

export const changePassword = values =>
    api.put('/auth/password', values);

export const isAdmin = () => state.user?.role === 'admin';

// ---------- Reservations of the signed-in user ----------

export async function loadReservations() {
    const { data } = await api.get('/reservations');
    state.reservations = data;
}

export async function removeReservation(id) {
    await api.del(`/reservations/${id}`);
    state.reservations =
        state.reservations.filter(item => item.id !== Number(id));
}

export async function changeStatus(id, status) {
    const { data } = await api.patch(`/reservations/${id}/status`, { status });

    state.reservations = state.reservations.map(item =>
        item.id === data.id ? data : item
    );
}
