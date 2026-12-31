import express from 'express';
import errorHandler from './middlewares/errorHandler.js';
import helmet from 'helmet';
import cors from 'cors';

// import routes
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import modelsRoutes from './routes/model.routes.js';
import conversationRoutes from './routes/conversation.routes.js';

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["POST", "GET", "PATCH", "DELETE"],
  credentials: true,
}));
app.use(helmet());
app.use(express.json());

// routes here
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/user",userRoutes);
app.use("/api/v1/settings",settingsRoutes);
app.use("/api/v1/models",modelsRoutes);
app.use("/api/v1/conversations",conversationRoutes);

app.get("/api/health",(req,res)=>{
  res.send("Api health is good!")
})

app.use(errorHandler);

export default app;
