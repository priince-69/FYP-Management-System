import express from "express";

import {
  downloadFile,
  getAvailableSupervisors,
  getDashboardStats,
  getFeedback,
  getStudentProject,
  getSupervisor,
  requestSupervisor,
  submitProposal,
  uploadFiles,
  checkSupervisorAssigned,
} from "../controllers/studentController.js";

import multer from "multer";

import {
  isAuthenticated,
  isAuthorized,
} from "../middlewares/authMiddleware.js";
import { handleUploadError, upload } from "../middlewares/upload.js";

const router = express.Router();

router.get(
  "/project",
  isAuthenticated,
  isAuthorized("student"),
  getStudentProject,
);

router.post(
  "/project-proposal",
  isAuthenticated,
  isAuthorized("student"),
  submitProposal,
);

// router.post(
//   "/upload/:projectId",
//   isAuthenticated,
//   isAuthorized("student"),
//   upload.array("files", 10),
//   handleUploadError,
//   uploadFiles,
// );

router.post(
  "/upload/:projectId",
  isAuthenticated,
  isAuthorized("student"),
  checkSupervisorAssigned, // Check before processing uploaded files
  upload.array("files", 10),
  handleUploadError,
  uploadFiles
);

router.get(
  "/fetch-supervisors",
  isAuthenticated,
  isAuthorized("student"),
  getAvailableSupervisors,
);


router.get(
  "/supervisors",
  isAuthenticated,
  isAuthorized("student"),
  getSupervisor,
);


router.post(
  "/request-supervisor",
  isAuthenticated,
  isAuthorized("student"),
  requestSupervisor,
);

router.get(
  "/feedback/:projectId",
  isAuthenticated,
  isAuthorized("student"),
  getFeedback,
);

router.get(
  "/fetch-dashboard-stats",
  isAuthenticated,
  isAuthorized("student"),
  getDashboardStats,
);


router.get(
  "/download/:projectId/:fileId",
  isAuthenticated,
  isAuthorized("student"),
  downloadFile,
);


export default router;
