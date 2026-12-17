// Small wrapper around fetch(). Every model talks to the server
// through this file, so error handling lives in one place.

const TOKEN_KEY = 'dahican_token';

// The login token is kept in localStorage (see docs 8.5 for the risk)
export const getToken = () => {
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
};

export const setToken = token => {
    try {
        token
            ? localStorage.setItem(TOKEN_KEY, token)
            : localStorage.removeItem(TOKEN_KEY);
    } catch {
        // storage blocked: the visitor simply has to sign in again
    }
};

async function request(path, { method = 'GET', body } = {}) {
    let response;

    try {
        response = await fetch(`/api${path}`, {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...(getToken() && { Authorization: `Bearer ${getToken()}` })
            },
            body: body === undefined ? undefined : JSON.stringify(body)
        });
    } catch {
        throw new Error('Cannot reach the server. Is it running?');
    }

    // 204 No Content has no body to parse
    if (response.status === 204) return null;

    let payload = null;

    try {
        payload = await response.json();
    } catch {
        // leave payload as null
    }

    if (!response.ok) {
        const error = new Error(
            payload?.message ?? `Request failed (${response.status}).`
        );

        error.status = response.status;
        error.errors = payload?.errors ?? null;
        throw error;
    }

    return payload;
}

export const get = path => request(path);
export const post = (path, body) => request(path, { method: 'POST', body });
export const put = (path, body) => request(path, { method: 'PUT', body });
export const patch = (path, body) => request(path, { method: 'PATCH', body });
export const del = path => request(path, { method: 'DELETE' });
