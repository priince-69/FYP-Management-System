

 import express from "express";

import {
  getTeacherDashboardStats,
  getRequests,
  acceptRequest,
  rejectRequest,
  addFeedback,
  markComplete,
  getAssignedStudents,
  downloadFile,
  getFiles,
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
router.post(
  "/feedback/:projectId",
  isAuthenticated,
  isAuthorized("teacher"),
  addFeedback
);

router.post(
  "/mark-complete/:projectId",
  isAuthenticated,
  isAuthorized("teacher"),
  markComplete
);

router.get(
  "/assigned-students",
  isAuthenticated,
  isAuthorized("teacher"),
  getAssignedStudents
);

router.get(
  "/download/:projectId/:fileId",
  isAuthenticated,
  isAuthorized("teacher"),
  downloadFile
);
router.get(
  "/files",
  isAuthenticated,
  isAuthorized("teacher"),
  getFiles
);





export default router;
