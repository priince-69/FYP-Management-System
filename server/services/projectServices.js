 
import { Project } from "../models/project.js"
import { uploadToCloudinary } from "./cloudinaryServices.js";

import ErrorHandler from "../middlewares/error.js";
 

export const getProjectByStudent = async (studentId) => {
    return await Project.findOne({
        student: studentId,
    })
        .populate("student", "name email")
        .populate("supervisor", "name email");
};

export const createProject = async (projectData) => {
    const project = new Project(projectData);
    await project.save();
    return project;
}

export const getProjectById = async (id) => {
    const project = await Project.findById(id).populate("student", "name email").populate("supervisor", "name email").populate("feedback.supervisorId", "name email");

    if (!project) {
        throw new Error("Project not found");
    }
    return project;
}

//! export const addFilesToProject = async (projectId, files) => {
//     const project = await Project.findById(projectId);
//     if (!project) {
//         throw new Error("Project not found");
//     }

//     const fileMetaData = files.map(file => ({
//         fileType: file.mimetype,
//         fileUrl: file.path,
//         originalName: file.originalname,
//         uploadedAt: new Date(),
//     }));

//     project.files.push(...fileMetaData);
//     await project.save();
//     return project;
// }


export const addFilesToProject = async (projectId, files) => {
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ErrorHandler("Project not found", 404);
  }

  const uploadedFiles = [];

  try {
    for (const file of files) {
      const result = await uploadToCloudinary(file);

      uploadedFiles.push({
        fileType: file.mimetype,
        fileUrl: result.secure_url,
        publicId: result.public_id,
        resourceType: result.resource_type,
        originalName: file.originalname,
        fileSize: result.bytes,
        uploadedAt: new Date(),
      });
    }

    project.files.push(...uploadedFiles);

    await project.save();

    return project;
  } catch (error) {
    // Remove successfully uploaded files if DB operation fails.
    const { deleteFromCloudinary } = await import(
      "./cloudinaryServices.js"
    );

    await Promise.allSettled(
      uploadedFiles.map((file) =>
        deleteFromCloudinary(
          file.publicId,
          file.resourceType
        )
      )
    );

    throw error;
  }
};


export const markComplete = async (projectId) => {
  const project = await Project.findByIdAndUpdate(
    projectId,
    { status: "completed" },
    { new: true, runValidators: true }
  )
  .populate("student", "name email")
  .populate("supervisor", "name email");
  
  if (!project) {
    throw new ErrorHandler("Project not found", 404);
  }
  return project;
};

export const addFeedback = async (
  projectId,
  supervisorId,
  message,
  title,
  type
) => {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new ErrorHandler("Project not found", 404);
  }

  project.feedback.push({
    supervisorId,
    message,
    title,
    type,
  });
  
  
  
  await project.save();
  const latestFeedback = project.feedback[project.feedback.length-1];
  return {project, latestFeedback};
};

 
export const getProjectsBySupervisor = async (supervisorId) => {
  return await Project.find({ supervisor: supervisorId })
    .populate("student", "name email")
    .populate("supervisor", "name email")
    .sort({ createdAt: -1 });
};


 export const getAllProjects = async () => {
    const projects = await Project.find()
        .populate("student", "name email")
        .populate("supervisor", "name email")
        .sort({ createdAt: -1 });

    return projects;
};
 

export const updateProject = async (id, updatedData) => {
  const project = await Project.findByIdAndUpdate(
    id,
    updatedData,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("student", "name email")
    .populate("supervisor", "name email");

  if (!project) {
    throw new ErrorHandler("Project not found", 404);
  }

  return project;
};