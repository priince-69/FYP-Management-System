import express from "express";
import cors from "cors";

import { config } from "dotenv";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import { errorMiddleware } from "./middlewares/error.js";
import authRoutes from "./router/userRoutes.js";
import adminRoutes from "./router/adminRoutes.js";

config();

const app = express();

app.use(
    cors({
        origin:[process.env.FRONTEND_URL],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);


app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);

app.use(errorMiddleware);

export default app;