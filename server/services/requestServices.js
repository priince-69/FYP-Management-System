import { SupervisorRequest } from "../models/supervisorRequest.js"
import { User } from "../models/user.js";
import { Project } from "../models/project.js";
export const createRequest = async (requestData) => {
    const existingRequest = await SupervisorRequest.findOne({
        student: requestData.student,
        supervisor: requestData.supervisor,
        status: "pending",
    })
    if (existingRequest) {
        throw new Error("You have already sent a request to this supervisor. Please wait for their response.");

    }
    const request = await SupervisorRequest.create(requestData);
    return await request.save()
}


 export const getAllRequests = async (filters) => {
  const requests = await SupervisorRequest.find(filters)
    .populate("student", "name email")
    .populate("supervisor", "name email")
    .sort({ createdAt: -1 });

  const total = await SupervisorRequest.countDocuments(filters);

  return { requests, total };
};




// export const acceptRequest = async (requestId, supervisorId) => {
//   const request = await SupervisorRequest.findById(requestId);

//   if (!request) {
//     throw new Error("Request not found");
//   }

//   if (request.supervisor.toString() !== supervisorId.toString()) {
//     throw new Error("Not authorized to accept this request");
//   }

//   if (request.status !== "pending") {
//     throw new Error("Request has already been processed");
//   }

//   const student = await User.findById(request.student);
//   const supervisor = await User.findById(supervisorId);

//   if (!student || !supervisor) {
//     throw new Error("Student or supervisor not found");
//   }

//   if (student.supervisor) {
//     throw new Error("Student already has a supervisor");
//   }

//   if (supervisor.assignedStudents.length >= supervisor.maxStudents) {
//     throw new Error("Supervisor has reached maximum capacity");
//   }

//   student.supervisor = supervisor._id;

//   supervisor.assignedStudents.push(student._id);

//   request.status = "accepted";

//   await student.save();
//   await supervisor.save();
//   await request.save();

//   return request;
// };

 export const acceptRequest = async (requestId, supervisorId) => {
  const request = await SupervisorRequest.findById(requestId);

  if (!request) {
    throw new Error("Request not found");
  }

  if (request.supervisor.toString() !== supervisorId.toString()) {
    throw new Error("Not authorized to accept this request");
  }

  if (request.status !== "pending") {
    throw new Error("Request has already been processed");
  }

  const student = await User.findById(request.student);
  const supervisor = await User.findById(supervisorId);

  if (!student || !supervisor) {
    throw new Error("Student or supervisor not found");
  }

  if (student.supervisor) {
    throw new Error("Student already has a supervisor");
  }

  supervisor.assignedStudents = supervisor.assignedStudents || [];

  if (supervisor.assignedStudents.length >= supervisor.maxStudents) {
    throw new Error("Supervisor has reached maximum capacity");
  }

  // Assign supervisor to the student.
  student.supervisor = supervisor._id;

  // Add student to the teacher's assigned students.
  supervisor.assignedStudents.push(student._id);

  // IMPORTANT: Also assign the supervisor to the student's project.
  const project = student.project
    ? await Project.findById(student.project)
    : await Project.findOne({ student: student._id }).sort({ createdAt: -1 });

  if (project) {
    project.supervisor = supervisor._id;
    await project.save();
  }

  request.status = "accepted";

  await student.save();
  await supervisor.save();
  await request.save();

  // Populate these fields because your controller uses student.name/email.
  await request.populate([
    { path: "student", select: "name email" },
    { path: "supervisor", select: "name email" },
  ]);

  return request;
};

 

export const rejectRequest = async (requestId, supervisorId) => {
  const request = await SupervisorRequest.findById(requestId)
    .populate("student", "name email")
    .populate("supervisor", "name email");

  if (!request) {
    throw new Error("Request not found");
  }

  if (request.supervisor._id.toString() !== supervisorId.toString()) {
    throw new Error("Not authorized to reject this request");
  }

  if (request.status !== "pending") {
    throw new Error("Request has already been processed");
  }

  request.status = "rejected";
  await request.save();

  return request;
};

