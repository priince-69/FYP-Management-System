

 import express from "express";

import {
  getTeacherDashboardStats,
  getRequests,
  acceptRequest,
  rejectRequest,
} from "../controllers/teacherController.js";

import {
  isAuthenticated,
  isAuthorized,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get(
  "/fetch-dashboard-stats",
  isAuthenticated,
  isAuthorized("teacher"),
  getTeacherDashboardStats
);

router.get(
  "/requests",
  isAuthenticated,
  isAuthorized("teacher"),
  getRequests
);

router.put(
  "/requests/:requestId/accept",
  isAuthenticated,
  isAuthorized("teacher"),
  acceptRequest
);

router.put(
  "/requests/:requestId/reject",
  isAuthenticated,
  isAuthorized("teacher"),
  rejectRequest
);

export default router;
