import * as model from '../model.js';
import profileView from '../views/ProfileView.js';
import settingsView from '../views/SettingsView.js';

// Profile and settings need a signed-in user (customer or admin)
async function requireUser() {
    const user = await model.restoreSession();

    if (!user) {
        const page = window.location.pathname.split('/').pop() || 'profile.html';
        window.location.href = `login.html?next=${encodeURIComponent(page)}`;
        return null;
    }

    return user;
}

export async function initProfilePage() {
    if (!profileView.exists()) return;

    const user = await requireUser();
    if (!user) return;

    profileView.fill(user);

    profileView.addHandlerSubmit(async values => {
        profileView.clearMessage();
        profileView.setBusy(true);

        try {
            const saved = await model.updateProfile({
                name: values.name,
                email: values.email
            });

            profileView.fill(saved);
            profileView.showMessage('success', 'Profile saved.');
        } catch (error) {
            if (error.errors) profileView.showErrors(error.errors);
            profileView.showMessage('error', error.message);
        } finally {
            profileView.setBusy(false);
        }
    });
}

export async function initSettingsPage() {
    if (!settingsView.exists()) return;

    if (!await requireUser()) return;

    settingsView.addHandlerSubmit(async values => {
        settingsView.clearMessage();

        // Convenience check only; the server checks too
        if (values.newPassword !== values.confirmPassword) {
            settingsView.showErrors({
                confirmPassword: 'Passwords do not match.'
            });
            return;
        }

        settingsView.setBusy(true);

        try {
            await model.changePassword({
                currentPassword: values.currentPassword,
                newPassword: values.newPassword
            });

            settingsView.reset();
            settingsView.showMessage('success', 'Password changed.');
        } catch (error) {
            if (error.errors) settingsView.showErrors(error.errors);
            settingsView.showMessage('error', error.message);
        } finally {
            settingsView.setBusy(false);
        }
    });
}
