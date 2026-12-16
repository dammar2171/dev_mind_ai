import dotenv from 'dotenv';

dotenv.config();

interface configuration {
  port: number;
  host: string;
  database_url: string;
  jwt_secret: string;
}

const config: configuration = {
  port: Number(process.env.PORT) || 5000,
  host: process.env.HOST || " ",
  database_url: process.env.DATABASE_URL || " ",
  jwt_secret: process.env.JWT_SECRET || "",
};

if (!config.jwt_secret) {
  throw new Error("JWT_SECRET is missing");
}

export default config;