import AuthFormView from './AuthFormView.js';

// The profile form: shows the signed-in user's details and lets them edit
// the name and e-mail. The role is shown but can never be changed here.
class ProfileView extends AuthFormView {
    constructor() {
        super('#profileForm');
        this._roleLabel = document.querySelector('#profileRole');
        this._links = document.querySelector('#profileLinks');
    }

    fill(user) {
        this._parentElement.elements.name.value = user.name;
        this._parentElement.elements.email.value = user.email;

        const isAdmin = user.role === 'admin';

        this._roleLabel.textContent = isAdmin ? 'Administrator' : 'Customer';
        this._links.innerHTML = isAdmin
            ? '<a href="admin.html">Go to the admin panel</a>'
            : '<a href="my-reservations.html">Go to my reservations</a>';
    }
}

export default new ProfileView();
