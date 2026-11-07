import {User} from "../models/user.js"


export const createUser = async (userData)=>{
  
    try {
        const user = new User(userData)
        return await user.save()
    } catch (error) {
        throw new Error(`Error creating user: ${error.message}`)
    }
    
}

export const updateUser = async (id, updatedData)=>{
    try {
        const user = await User.findByIdAndUpdate(id, updatedData, {new:true, runValidators:true}).select('-password');
        return user;
    } catch (error) {
        throw new Error(`Error updating user: ${error.message}`)
    }
}

export const getUserById = async (id)=>{
    try {
        const user = await User.findById(id).select('-password -resetPasswordToken -resetPasswordExpire');
        return user;
    } catch (error) {
        throw new Error(`Error getting user by id: ${error.message}`)
    }
}

export const deleteUser = async (id)=>{
    
        const user = await User.findById(id);
        if(!user){
            throw new Error("User not found");
        }
      return await user.deleteOne();
     
}

//  export const getAllUsers = async () => {
//   const query = { role: { $ne: "admin" } };

//   const users = await User.find(query)
//     .select("-password -resetPasswordToken -resetPasswordExpire")
//     .sort({ createdAt: -1 });

//   return users;
// };
 

export const getAllUsers = async () => {
  const query = { role: { $ne: "admin" } };

  const users = await User.find(query)
    .select("-password -resetPasswordToken -resetPasswordExpire")
    .populate("supervisor", "name email")
    .sort({ createdAt: -1 });

  return users;
};


// export const assignSupervisorDirectly = async (studentId, supervisorId) => {
//   const student = await User.findOne({
//     _id: studentId,
//     role: "student",
//   });

//   const supervisor = await User.findOne({
//     _id: supervisorId,
//     role: "Teacher",
//   });

//   if (!student || !supervisor) {
//     throw new Error("Student or Supervisor not found");
//   }

//   if (!supervisor.hasCapacity()) {
//     throw new Error("Student or Supervisor not found");
//   }

//   student.supervisor = supervisorId;
//   supervisor.assignedStudents.push(studentId);

//   await Promise.all([
//     student.save(),
//     supervisor.save(),
//   ]);

//   return { student, supervisor };
// };



export const assignSupervisorDirectly = async (studentId, supervisorId) => {
  const student = await User.findOne({
    _id: studentId,
    role: "student",
  });

  if (!student) {
    throw new Error("Student not found");
  }

  const supervisor = await User.findOne({
    _id: supervisorId,
    role: "teacher",
  });

  if (!supervisor) {
    throw new Error("Supervisor not found");
  }

  if (student.supervisor) {
    throw new Error("Student already has a supervisor");
  }

  if (!supervisor.hasCapacity()) {
    throw new Error("Supervisor has reached maximum capacity");
  }

  student.supervisor = supervisor._id;
  supervisor.assignedStudents.push(student._id);

  await Promise.all([
    student.save(),
    supervisor.save(),
  ]);

  return { student, supervisor };
};
