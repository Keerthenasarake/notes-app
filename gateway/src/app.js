import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import healthRoute from "./routes/health.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(helmet());

app.use(morgan("dev"));

app.use(rateLimiter);

app.use("/", healthRoute);

export default app;
