import { asyncHandler } from "../middlewares/asyncHandler.js"
import ErrorHandler from "../middlewares/error.js"
import { User } from "../models/user.js"
import * as userServices from "../services/userServices.js"
import * as projectServices from "../services/projectServices.js"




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
 
export const uploadFiles = asyncHandler(async (req, res, next) => {
    const { projectId } = req.params;
    const studentId = req.user._id;
    const project = await projectServices.getProjectById(projectId);

    if (!project || project.student.toString() !== studentId.toString()) {
        return next(new ErrorHandler("Project not found or you are not the owner of this project.", 404));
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


export const getAvailableSupervisors = asyncHandler(async (req, res, next) => {

    const supervisors = await User.find({ role: "Teacher" }).select("name email department expertise").lean();

    res.status(200).json({
        success: true,
        data: { supervisors },
        message: "Available supervisors retrieved successfully"
    })
})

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

