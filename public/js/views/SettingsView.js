import AuthFormView from './AuthFormView.js';

// The settings form: change password
class SettingsView extends AuthFormView {
    constructor() {
        super('#passwordForm');
    }

    reset() {
        this._parentElement.reset();
    }
}

export default new SettingsView();
