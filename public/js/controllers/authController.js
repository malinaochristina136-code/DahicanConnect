import * as model from '../model.js';
import loginView from '../views/LoginView.js';
import registerView from '../views/RegisterView.js';
import navView from '../views/NavView.js';

// Only allow redirects to pages of this site (blocks open redirects)
const safeNext = value =>
    /^[a-z-]+\.html(\?[\w=&.%-]*)?$/i.test(value ?? '')
        ? value
        : 'my-reservations.html';

const nextPage = () =>
    safeNext(new URLSearchParams(window.location.search).get('next'));

// Header link on every page
export async function initNav() {
    await model.restoreSession();

    navView.render(model.state.user);
    navView.addHandlerSignOut(() => {
        model.logout();
        window.location.href = 'index.html';
    });
}

// Build a submit handler shared by the login and register forms
function authHandler(view, action) {
    return async values => {
        view.clearMessage();
        view.setBusy(true);

        try {
            const user = await action(values);

            view.showMessage('success', `Welcome, ${user.name}! Redirecting…`);
            window.location.href =
                user.role === 'admin' && !new URLSearchParams(
                    window.location.search).get('next')
                    ? 'admin.html'
                    : nextPage();
        } catch (error) {
            if (error.errors) view.showErrors(error.errors);
            view.showMessage('error', error.message);
            view.setBusy(false);
        }
    };
}

export function initLoginPage() {
    if (!loginView.exists()) return;

    loginView.addHandlerSubmit(authHandler(loginView, model.login));
}

export function initRegisterPage() {
    if (!registerView.exists()) return;

    registerView.addHandlerSubmit(values => {
        // Client-side check only for convenience; the server checks too
        if (values.password !== values.confirmPassword) {
            registerView.showErrors({
                confirmPassword: 'Passwords do not match.'
            });
            return;
        }

        authHandler(registerView, model.register)({
            name: values.name,
            email: values.email,
            password: values.password
        });
    });
}
