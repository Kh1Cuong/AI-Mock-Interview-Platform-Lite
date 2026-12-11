import { envs } from "./config/envs.config.js";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import { AppError } from "./utils/appError.utils.js";
import { errorMiddleware } from "./middlewares/error.middlewares.js";

const app = express();

const allowedOrigins = [envs.clientUrl];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new AppError("Not allowed by CORS", 403));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "100kb" }));

app.use(cookieParser());

app.use("/api/auth", authRouter);

app.use(errorMiddleware);

export default app;
