import { asyncHandler } from "../middlewares/asyncHandler.js"
import ErrorHandler from "../middlewares/error.js"
import { User } from "../models/user.js"
import * as userServices from "../services/userServices.js"
import * as projectServices from "../services/projectServices.js"
import * as fileServices from "../services/fileServices.js"
import { Project } from "../models/project.js"
import { Notification } from "../models/notification.js";
import * as requestServices from "../services/requestServices.js";
import * as notificationServices from "../services/notificationServices.js";


// export const getStudentProject = asyncHandler(async (req, res, next) => {
//     const studentId = req.user._id;

//     const project = await projectServices.getProjectByStudent(studentId);

//     if (!project) {

//         return res.status(200).json({
//             success: true,
//             data: { project: null },
//             message: "No project found for this student"
//         })
//     }
//     return res.status(200).json({
//         success: true,
//         data: { project },
//         message: "Project retrieved successfully"
//     })

// })

export const getStudentProject = asyncHandler(
  async (req, res, next) => {
    const studentId = req.user._id;

    const project = await projectServices.getProjectByStudent(
      studentId
    );

    return res.status(200).json({
      success: true,
      data: {
        project: project || null,
      },
      message: project
        ? "Project retrieved successfully"
        : "No project found",
    });
  }
);




export const submitProposal = asyncHandler(async (req, res, next) => {
  const studentId = req.user._id;

  const title = req.body.title?.trim();
  const description = req.body.description?.trim();

  if (!title || !description) {
    return next(
      new ErrorHandler(
        400,
        "Project title and description are required"
      )
    );
  }

  const existingProject =
    await projectServices.getProjectByStudent(studentId);

  // Allow a new proposal only if there is no project
  // or the previous project was rejected.
  if (
    existingProject &&
    ["pending", "approved", "completed"].includes(
      existingProject.status
    )
  ) {
    return next(
      new ErrorHandler(
        409,
        "You already have an active project proposal. You cannot submit another proposal until the current project is rejected."
      )
    );
  }

  if(existingProject && existingProject?.status  === "rejected") {
    await Project.findByIdAndDelete(existingProject._id);
  }


  const project = await projectServices.createProject({
    student: studentId,
    title,
    description,
    status: "pending",
  });

  await User.findByIdAndUpdate(studentId, {
    project: project._id,
  });

  return res.status(201).json({
    success: true,
    data: { project },
    message: "Project proposal submitted successfully",
  });
});

// export const checkSupervisorAssigned = asyncHandler(
//   async (req, res, next) => {
//     const { projectId } = req.params;
//     const studentId = req.user._id;

//     const project = await Project.findById(projectId);

//     if (!project || project.student.toString() !== studentId.toString()) {
//       return next(
//         new ErrorHandler(
//           403,
//           "Project not found or you are not authorized to upload files."
//         )
//       );
//     }

//     if (!project.supervisor) {
//       return next(
//         new ErrorHandler(
//           403,
//           "Not authorized to upload files to this project. Please wait until a supervisor is assigned."
//         )
//       );
//     }

//     next();
//   }
// );

export const checkSupervisorAssigned = asyncHandler(
  async (req, res, next) => {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return next(
        new ErrorHandler(404, "Project not found")
      );
    }

    if (project.student.toString() !== req.user._id.toString()) {
      return next(
        new ErrorHandler(403, "Unauthorized project access")
      );
    }

    // Check supervisor assignment from User model
    const student = await User.findById(req.user._id)
      .select("supervisor");

    if (!student?.supervisor) {
      return next(
        new ErrorHandler(
          403,
          "Not authorized to upload files to this project. Please wait until a supervisor is assigned."
        )
      );
    }

    next();
  }
);

export const uploadFiles = asyncHandler(async (req, res, next) => {
    const { projectId } = req.params;
    const studentId = req.user._id;
    const project = await projectServices.getProjectById(projectId);

    if (!project || project.student._id.toString() !== studentId.toString()) {
         return next(
  new ErrorHandler(
    404,
    "Project not found or you are not the owner of this project."
  )
);
    }

    if (!req.files || req.files.length === 0) {
        return next(new ErrorHandler("No files were uploaded.", 400));
    }

    const updatedProject = await projectServices.addFilesToProject(projectId, req.files);

    res.status(200).json({
        success: true,
        data: { project: updatedProject },
        message: "Files uploaded successfully"
    })
})


// export const getAvailableSupervisors = asyncHandler(async (req, res, next) => {

//     const supervisors = await User.find({ role: "Teacher" }).select("name email department expertise").lean();

//     res.status(200).json({
//         success: true,
//         data: { supervisors },
//         message: "Available supervisors retrieved successfully"
//     })
// })



export const getAvailableSupervisors = asyncHandler(
  async (req, res) => {
    const supervisors = await User.find({
      role: { $regex: /^teacher$/i },
    })
      .select("name email department expertise")
      .sort({ name: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      data: { supervisors },
      message: "Available supervisors retrieved successfully",
    });
  }
);


export const getSupervisor = asyncHandler(async (req, res, next) => {
    const studentId = req.user._id;
    const student = await User.findById(studentId).populate("supervisor", "name email department expertise");
    if (!student.supervisor) {
         
    return res.status(200).json({
        success: true,
        data: { supervisor: null },
        message: "No supervisor assigned yet"
    })
   }
   res.status(200).json({
    success: true,
    data: { supervisor: student.supervisor },
    message: "Supervisor retrieved successfully"
   })   
  
})

// export const requestSupervisor = asyncHandler(async (req, res, next) => {
//     const {teacherId} = req.body;
//     const studentId = req.user._id;

//     const student = await User.findById(studentId);
//     if (student.supervisor) {
//         return next(new ErrorHandler(400, "You already have a supervisor assigned."));
//     }
//     const supervisor = await User.findById(teacherId);
//     if (!supervisor || supervisor.role !== "Teacher") {
//         return next(new ErrorHandler(404, "Supervisor not found."));
//     }

//     // if (supervisor.maxStudents && supervisor.students.length >= supervisor.maxStudents) {
//     //     return next(new ErrorHandler(400, "This supervisor has reached the maximum number of students."));
//     // }
//     if (supervisor.maxStudents === supervisor.assignedStudents.length) {
//         return next(new ErrorHandler(400, "This supervisor has reached the maximum number of students."));
//     }

//     const requestData = {
//         student: studentId,
//         supervisor: teacherId,
//         message,
//     }
//     const request = await  requestService.createRequest(requestData);

//     await notificationService.notifyUser(
//         teacherId,
//         `${student.name} has requested ${supervisor.name} to be their supervisor.`,
//         "request",
//         `/teacher/requests`,
//         "medium"
//     );
//    res.status(201).json({
//     success:true,
//     data:{request},
//     message:"Supervisor request submitted successfully",
//    })

// })

// export const requestSupervisor = asyncHandler(async (req, res, next) => {
//   const { teacherId, message } = req.body;
//   const studentId = req.user._id;

//   // Validate request data
//   if (!teacherId || !message?.trim()) {
//     return next(
//       new ErrorHandler(
//         400,
//         "Supervisor ID and request message are required."
//       )
//     );
//   }

//   const student = await User.findById(studentId);

//   if (!student) {
//     return next(new ErrorHandler(404, "Student not found."));
//   }

//   if (student.supervisor) {
//     return next(
//       new ErrorHandler(400, "You already have a supervisor assigned.")
//     );
//   }

//   const supervisor = await User.findById(teacherId);

//   // User model uses lowercase role values
//   if (!supervisor || supervisor.role?.toLowerCase() !== "teacher") {
//     return next(new ErrorHandler(404, "Supervisor not found."));
//   }

//   // Check supervisor capacity
//   if (
//     supervisor.assignedStudents.length >= supervisor.maxStudents
//   ) {
//     return next(
//       new ErrorHandler(
//         400,
//         "This supervisor has reached the maximum number of students."
//       )
//     );
//   }

//   // Create request
//   const requestData = {
//     student: studentId,
//     supervisor: teacherId,
//     message: message.trim(),
//   };

//   const request = await requestServices.createRequest(requestData);

//   // Notify supervisor
//   await notificationServices.notifyUser(
//     teacherId,
//     `${student.name} has requested ${supervisor.name} to be their supervisor.`,
//     "request",
//     "/teacher/requests",
//     "medium"
//   );

//   return res.status(201).json({
//     success: true,
//     data: { request },
//     message: "Supervisor request submitted successfully.",
//   });
// });


export const requestSupervisor = asyncHandler(async (req, res, next) => {
  const { teacherId, message } = req.body;
  const studentId = req.user._id;

  if (!teacherId || !message?.trim()) {
    return next(
      new ErrorHandler(400, "Teacher ID and message are required")
    );
  }

  const student = await User.findById(studentId);

  if (student.supervisor) {
    return next(
      new ErrorHandler(400, "You already have a supervisor assigned.")
    );
  }

  const supervisor = await User.findById(teacherId);

  if (!supervisor || supervisor.role.toLowerCase() !== "teacher") {
    return next(
      new ErrorHandler(404, "Supervisor not found.")
    );
  }

  if (
    supervisor.maxStudents &&
    (supervisor.assignedStudents?.length || 0) >= supervisor.maxStudents
  ) {
    return next(
      new ErrorHandler(400, "This supervisor has reached maximum capacity.")
    );
  }

  const requestData = {
    student: studentId,
    supervisor: teacherId,
    message: message.trim(),
  };

  const request = await requestServices.createRequest(requestData);

  await notificationServices.notifyUser(
    teacherId,
    `${student.name} has requested ${supervisor.name} to be their supervisor.`,
    "request",
    "/teacher/requests",
    "medium"
  );

  return res.status(201).json({
    success: true,
    data: { request },
    message: "Supervisor request submitted successfully",
  });
});



export const getDashboardStats = asyncHandler(async(req, res, next)=>{
  const studentId = req.user._id;

  const project = await Project.findOne({student: studentId}).sort({createdAt: -1}).populate("supervisor", "name email department expertise").lean();


  const now = new Date();

  const upcomingDeadlines = await Project.find({student: studentId, deadline: {$gt: now}}).select("title deadline").sort({deadline: 1}).limit(3) .lean();

  const topNotifications = await Notification.find({student: studentId}).populate("user", "name email department expertise").sort({createdAt: -1}).limit(3).lean();

  const feedbackNotifications = project?.feedback && project?.feedback.length > 0 ? project.feedback.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 2) : [];

  const supervisorName = project?.supervisor?.name || null;

  res.status(200).json({
    success: true,
    data: { project, upcomingDeadlines, topNotifications, feedbackNotifications, supervisorName},
    message: "Dashboard stats retrieved successfully"
  })
  
})


export const getFeedback = asyncHandler(async (req, res, next) => {
  const { projectId } = req.params;
  const studentId = req.user._id;

  const project = await projectServices.getProjectById(projectId);

  if (!project || project.student._id.toString() !== studentId.toString()) {
    return next(
      new ErrorHandler(
        "Not authorized to view feedback for this project",
        403
      )
    );
  }

  const sortedFeedback = project.feedback
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .map((f) => ({
    _id: f._id,
    title: f.title,
    message: f.message,
    type: f.type,
    createdAt: f.createdAt,
    supervisorName: f.supervisorId?.name,
    supervisorEmail: f.supervisorId?.email,
  }));

  res.status(200).json({
    success: true,
    data: { feedback: sortedFeedback },
  });
});


// export const downloadFile = asyncHandler(async (req, res, next) => {
//   const { projectId, fileId } = req.params;
//   const studentId = req.user._id;

//   const project = await projectServices.getProjectById(projectId);

//    if (!project ) {
//     return next(new ErrorHandler("Project not found", 404));
//    }

//    if (project.student.toString() !== studentId.toString()) {
//     return next(new ErrorHandler("Not authorized to download file for this project", 403));
//    }
  
//    const file = project.files.id(fileId);
//    if (!file) {
//      return next(new ErrorHandler("File not found", 404));
//    }
//    fileServices.streamDownload(file.fileUrl, res, file.originalName)
   
// })



export const downloadFile = asyncHandler(async (req, res, next) => {
  const { projectId, fileId } = req.params;
  const studentId = req.user._id;

  const project = await projectServices.getProjectById(projectId);

  // Check whether project exists
  if (!project) {
    return next(
      new ErrorHandler(404, "Project not found")
    );
  }

  // Handle both populated and unpopulated student references
  const projectStudentId = project.student?._id || project.student;

  // Verify project ownership
  if (projectStudentId?.toString() !== studentId.toString()) {
    return next(
      new ErrorHandler(
        403,
        "Not authorized to download file for this project"
      )
    );
  }

  // Find requested file
  const file = project.files.id(fileId);

  if (!file) {
    return next(
      new ErrorHandler(404, "File not found")
    );
  }

  // Stream file to browser
  return fileServices.streamDownload(
    file.fileUrl,
    res,
    file.originalName
  );
});