import { asyncHandler } from "../middlewares/asyncHandler.js"
import ErrorHandler from "../middlewares/error.js"
import { User } from "../models/user.js"
import * as userServices from "../services/userServices.js"
import * as projectServices from "../services/projectServices.js"
import * as requestServices from "../services/requestServices.js"
import * as notificationServices from "../services/notificationServices.js"
import * as fileServices from "../services/fileServices.js"
import { Project } from "../models/project.js"
import { Notification } from "../models/notification.js";
import { SupervisorRequest } from "../models/supervisorRequest.js"
import {sendEmail} from '../services/emailService.js'
import { generateRequestAcceptedTemplate, generateRequestRejectedTemplate } from "../utils/emailTemplates.js"
 
export const getTeacherDashboardStats = asyncHandler(
  async (req, res, next) => {
    const teacherId = req.user._id;

    const totalPendingRequests = await SupervisorRequest.countDocuments({
      supervisor: teacherId,
      status: "pending",
    });

    const completedProjects = await Project.countDocuments({
      supervisor: teacherId,
      status: "completed",
    });

    const recentNotifications = await Notification.find({
      user: teacherId,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    const dashboardStats = {
      totalPendingRequests,
      completedProjects,
      recentNotifications,
    };

    res.status(200).json({
      success: true,
      message: "Dashboard stats fetched for teacher successfully",
      data: {dashboardStats},
    });
  }
);


export const getRequests = asyncHandler(async (req, res, next) => {
  const { supervisor } = req.query;

  const filters = {};

  if (supervisor) {
    filters.supervisor = supervisor;
  }

  const {requests, total} = await requestServices.getAllRequests(filters);

  const updatedRequests = await Promise.all(
  requests.map(async (reqObj) => {
    const requestObj = reqObj.toObject
      ? reqObj.toObject()
      : reqObj;

    if (requestObj?.student?._id) {
      const latestProject = await Project.findOne({
        student: requestObj.student._id,
      })
        .sort({ createdAt: -1 })
        .lean();

      return {
        ...requestObj,
        latestProject,
      };
    }
 
const { requests, total } =
  await requestServices.getAllRequests(filters);

console.log("Fetched Requests:", requests.length);
console.log("Total Requests:", total);
    return requestObj;
  })
);

res.status(200).json({
  success: true,
  message: "Requests fetched successfully",
  data: {
    requests: updatedRequests,
    total,
  },
});

});

 
export const acceptRequest = asyncHandler(async (req, res, next) => {
  const { requestId } = req.params;
  const teacherId = req.user._id;

  const request = await requestServices.acceptRequest(
    requestId,
    teacherId
  );

  // Send notification
  try {
    await notificationServices.notifyUser(
      request.student._id,
      `Your supervisor request has been accepted by ${req.user.name}`,
      "approval",
      "/students/status",
      "low"
    );
  } catch (error) {
    console.error("Acceptance notification failed:", error);
  }

  // Send email
  try {
    if (request.student?.email) {
      const message = generateRequestAcceptedTemplate(req.user.name);

      await sendEmail({
        to: request.student.email,
        subject: "FYP SYSTEM - Your Supervisor Request Has Been Accepted",
        message,
      });
    }
  } catch (error) {
    console.error("Acceptance email failed:", error);
  }

  return res.status(200).json({
    success: true,
    message: "Request accepted successfully",
    data: { request },
  });
});


export const rejectRequest = asyncHandler(async (req, res, next) => {
  const { requestId } = req.params;
  const teacherId = req.user._id;

  console.log("Reject route params:", req.params);
  console.log("Reject request ID:", requestId);

  if (!requestId || !/^[0-9a-fA-F]{24}$/.test(requestId)) {
    return next(new ErrorHandler("Invalid request ID", 400));
  }


  const request = await requestServices.rejectRequest(
    requestId,
    teacherId
  );

  if (!request) {
    return next(new ErrorHandler("Request not found", 404));
  }

  // Notification should not undo a successful rejection.
  try {
    await notificationServices.notifyUser(
      request.student._id,
      `Your supervisor request has been rejected by ${req.user.name}`,
      "rejection",
      "/students/status",
      "high"
    );
  } catch (error) {
    console.error("Rejection notification failed:", error);
  }

  // Email should not undo a successful rejection.
  try {
    const student = await User.findById(request.student._id);

    if (student?.email) {
      const message = generateRequestRejectedTemplate(req.user.name);

      await sendEmail({
        to: student.email,
        subject: "FYP SYSTEM - Your Supervisor Request Has Been Rejected",
        message,
      });
    }
  } catch (error) {
    console.error("Rejection email failed:", error);
  }

  return res.status(200).json({
    success: true,
    message: "Request rejected successfully",
    data: { request },
  });
});


export const getAssignedStudents = asyncHandler(async (req, res, next) => {
  const teacherId = req.user._id;

   
  const students = await User.find({ supervisor: teacherId })
  .populate("project")
  .sort({ createdAt: -1 });

  const total = await User.countDocuments({ supervisor: teacherId });

  res.status(200).json({
    success: true,
    data: {
      students,
      total,
    },
  });
});


export const markComplete = asyncHandler(async (req, res, next) => {
  const { projectId } = req.params;
  const teacherId = req.user._id;

  // Find project
  const project = await projectServices.getProjectById(projectId);

  if (!project) {
    return next(new ErrorHandler("Project not found", 404));
  }

  // Verify supervisor authorization
  const supervisorId = project.supervisor?._id || project.supervisor;

  if (!supervisorId || supervisorId.toString() !== teacherId.toString()) {
    return next(
      new ErrorHandler("You are not authorized to complete this project", 403)
    );
  }

  // Prevent duplicate completion
  if (project.status === "completed") {
    return next(
      new ErrorHandler("This project is already completed", 409)
    );
  }

  // Update project status
  const updatedProject = await projectServices.markComplete(projectId);

  // Notify student
  const studentId = project.student?._id || project.student;

  await notificationServices.notifyUser(
    studentId,
    `Your project "${project.title}" has been marked as completed by your supervisor (${req.user.name}).`,
    "general",
    "/students/status",
    "low"
  );

  return res.status(200).json({
    success: true,
    data: {
      project: updatedProject,
    },
    message: "Project marked as completed successfully",
  });
});

export const addFeedback = asyncHandler(async (req, res, next) => {
  const { projectId } = req.params;
  const teacherId = req.user._id;
  const { message, title, type } = req.body;

  const project = await projectServices.getProjectById(projectId);

  if (!project) {
    return next(new ErrorHandler("Project not found", 404));
  }

  if (project.supervisor._id.toString() !== teacherId.toString()) {
    return next(new ErrorHandler("Not authorized to mark complete", 403));
  }

  if (!message || !title) {
    return next(
      new ErrorHandler("Feedback title and message are required", 400)
    );
  }

  const {project:updatedProject, latestFeedback} = await projectServices.addFeedback(
  projectId,
  teacherId,
  message,
  title,
  type
);

await notificationServices.notifyUser(
  project.student._id,
  `Your project has received feedback from your supervisor (${req.user.name})`,
  "general",
  "/students/feedback",
   type === "positive" ? "low" : type === "negative" ? "high" : "low"
);


res.status(200).json({
  success: true,
  message: "Feedback posted successfully",
  data: 
    {project: updatedProject, feedback:latestFeedback},
  
});
});

 
export const getFiles = asyncHandler(async (req, res, next) => {
  const teacherId = req.user._id;

  const projects = await projectServices.getProjectsBySupervisor(teacherId);

  const allFiles = projects.flatMap((project) =>
    (project.files || []).map((file) => {
      const fileData = file.toObject
        ? file.toObject()
        : file;

      return {
        ...fileData,
        fileId: fileData._id?.toString(),
        projectId: project._id.toString(),
        projectTitle: project.title,
        studentName: project.student?.name,
        studentEmail: project.student?.email,
      };
    })
  );

  return res.status(200).json({
    success: true,
    message: "Files fetched successfully",
    data: {
      files: allFiles,
      total: allFiles.length,
    },
  });
});

 


export const downloadFile = asyncHandler(async (req, res, next) => {
  const { projectId, fileId } = req.params;
  const supervisorId = req.user._id;

  // 1. Validate request parameters
  if (!projectId || !fileId) {
    return next(
      new ErrorHandler("Project ID and File ID are required", 400)
    );
  }

  // 2. Find project
  const project = await projectServices.getProjectById(projectId);

  if (!project) {
    return next(new ErrorHandler("Project not found", 404));
  }

  // 3. Verify supervisor authorization
  const assignedSupervisorId =
    project.supervisor?._id || project.supervisor;

  if (
    !assignedSupervisorId ||
    assignedSupervisorId.toString() !== supervisorId.toString()
  ) {
    return next(
      new ErrorHandler(403,"Not authorized to download this file" )
    );
  }

  // 4. Find requested file inside the project
  const file = project.files.id(fileId);

  if (!file) {
    return next(new ErrorHandler("File not found", 404));
  }

  // 5. Download file
  return await fileServices.streamDownload(
    file.fileUrl,
    res,
    file.originalName
  );
});

