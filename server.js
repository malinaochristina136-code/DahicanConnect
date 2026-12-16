import { config } from './server/config.js';
import { createApp } from './server/app.js';

createApp().listen(config.port, () => {
    console.log(`DahicanConnect running at http://localhost:${config.port}`);
});
