import 'dotenv/config';

// Read all settings from environment variables (.env file)
export const config = {
    port: process.env.PORT || 3000,
    databaseFile: process.env.DATABASE_FILE || './data/dahican.db'
};
