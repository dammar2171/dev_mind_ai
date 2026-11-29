import express from 'express';
import errorHandler from './middlewares/errorHandler.js';
import helmet from 'helmet';
import cors from 'cors';
const app = express();
app.use(cors({
    origin: "http://localhost:3000/",
    methods: ["POST", "GET", "PATCH", "DELETE"],
    credentials: true
}));
app.use(helmet());
app.use(express.json());
app.get("/api/health", (req, res) => {
    res.send("Api health is good!");
});
app.use(errorHandler);
export default app;
