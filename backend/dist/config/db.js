import { PrismaPg } from "@prisma/adapter-pg";
import config from "./config.js";
import { PrismaClient } from "../generated/prisma/client.js";
const adapter = new PrismaPg({ connectionString: config.databaseUrl });
const prisma = new PrismaClient({ adapter });
export const connectDb = async () => {
    try {
        await prisma.$connect();
        console.log("Database connected successfully!");
    }
    catch (error) {
        console.log("Database connection failed", error);
        throw error;
    }
};
export default prisma;
