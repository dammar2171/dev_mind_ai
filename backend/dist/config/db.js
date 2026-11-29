import { PrismaPg } from "@prisma/adapter-pg";
import config from "./config.js";
import { PrismaClient } from "../generated/prisma/client.js";
const connectionString = config.database_url || "";
if (!connectionString) {
    throw Error("Database URL is missing...");
}
const adapter = new PrismaPg({ connectionString });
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
