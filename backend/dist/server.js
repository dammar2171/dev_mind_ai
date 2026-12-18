import app from './app.js';
import dotenv from 'dotenv';
import config from './config/config.js';
import { connectDb } from './config/db.js';
dotenv.config();
const startServer = async () => {
    try {
        await connectDb();
        app.listen(config.port, () => {
            console.log(`Server is runnning on ${config.port}`);
        });
    }
    catch (error) {
        console.log("Server startup failed!", error);
        process.exit(1);
    }
};
startServer();
