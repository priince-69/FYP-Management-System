import express from "express";
import cors from "cors";

import { config } from "dotenv";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import { errorMiddleware } from "./middlewares/error.js";
import authRoutes from "./router/userRoutes.js";
import adminRoutes from "./router/adminRoutes.js";
import studentRoutes from "./router/studentRoutes.js";
import  notificationRoutes from "./router/notificationRoutes.js";
import projectRoutes from './router/projectRoutes.js'
import deadlineRoutes from './router/deadlineRoutes.js'
import teacherRoutes from './router/teacherRoutes.js'
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
    cors({
        origin:[process.env.FRONTEND_URL],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

const uploadsDir = path.join(__dirname, "uploads");
const tempDir = path.join(__dirname, "others");

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}     

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/student", studentRoutes);
app.use("/api/v1/notification", notificationRoutes);
app.use("/api/v1/project", projectRoutes);
app.use("/api/v1/deadline", deadlineRoutes);
app.use("/api/v1/teacher", teacherRoutes);

app.use(errorMiddleware);

export default app;