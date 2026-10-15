import express from "express";
import multer from "multer";
import { registerUser, loginUser, logoutUser, getUserProfile, forgotPassword, resetPassword} from "../controllers/authController.js";
import { isAuthenticated } from "../middlewares/authMiddleware.js";


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile",isAuthenticated, getUserProfile);
router.get("/logout", isAuthenticated, logoutUser);
router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);



export default router;

