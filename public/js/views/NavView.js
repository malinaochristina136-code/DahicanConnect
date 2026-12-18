import View from './View.js';
import { escapeHtml } from '../helpers/format.js';

// The "Sign In" link in the page header. Updated in place:
// the rest of the navigation is never re-rendered.
class NavView extends View {
    _parentElement =
        document.querySelector('.dc-nav, .navbar');

    _link() {
        return this._parentElement?.querySelector('a[href="login.html"]');
    }

    // Show the signed-in state, or leave "Sign In" for visitors
    render(user) {
        const link = this._link();
        if (!link || !user) return;

        link.href = user.role === 'admin'
            ? 'admin.html'
            : 'my-reservations.html';
        link.textContent = user.role === 'admin'
            ? 'Admin panel'
            : 'My reservations';

        if (!this._parentElement.querySelector('#signOut')) {
            link.insertAdjacentHTML('afterend', `
                <a href="profile.html" class="dc-signout">Profile</a>
                <button type="button" id="signOut" class="dc-signout"
                        title="Signed in as ${escapeHtml(user.name)}">
                    Sign out
                </button>`);
        }
    }

    // Publisher: Sign out clicked
    addHandlerSignOut(handler) {
        this._parentElement
            ?.addEventListener('click', event => {
                if (event.target.closest('#signOut')) handler();
            });
    }
}

export default new NavView();
