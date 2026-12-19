import dotenv from 'dotenv';
dotenv.config();
const required = (name) => {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is missing`);
    }
    return value;
};
const config = {
    port: Number(process.env.PORT) || 5000,
    host: process.env.HOST || 'localhost',
    databaseUrl: required('DATABASE_URL'),
    jwtSecret: required('JWT_SECRET'),
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
    jwtRefreshSecret: required('JWT_REFRESH_SECRET'),
    jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
};
export default config;
