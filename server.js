import { createApp } from './server/app.js';

const PORT = process.env.PORT || 3000;

createApp().listen(PORT, () => {
    console.log(`DahicanConnect running at http://localhost:${PORT}`);
});
