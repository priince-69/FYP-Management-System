import express from "express";

import {
  getAvailableSupervisors,
  getStudentProject,
  getSupervisor,
  requestSupervisor,
  submitProposal,
  uploadFiles,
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

router.post(
  "/upload/:projectId",
  isAuthenticated,
  isAuthorized("student"),
  upload.array("files", 10),
  handleUploadError,
  uploadFiles,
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

export default router;
