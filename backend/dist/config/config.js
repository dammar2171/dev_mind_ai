import dotenv from 'dotenv';
dotenv.config();
const config = {
    port: Number(process.env.PORT) || 5000,
    host: process.env.HOST || " ",
    database_url: process.env.DATABASE_URL || " ",
};
export default config;
