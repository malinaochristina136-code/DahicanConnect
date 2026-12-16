import 'dotenv/config';

// Read all settings from environment variables (.env file)
export const config = {
    port: process.env.PORT || 3000,
    databaseFile: process.env.DATABASE_FILE || './data/dahican.db',
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '2h'
};

// Fail early with a clear message instead of signing tokens
// with an undefined secret.
if (!config.jwtSecret) {
    throw new Error(
        'JWT_SECRET is missing. Copy .env.example to .env and set it.'
    );
}
