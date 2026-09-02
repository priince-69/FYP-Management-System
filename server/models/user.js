import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter your name"],
    trim: true,
    maxLength: [50, "Name cannot exceed 50 characters"],
  },
  email: {
    type: String,
    required: [true, "Please enter your email"], 
    unique: [true, "Email already exists"],
    lowercase: true,
    match: [/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "Please enter a valid email address"],
  },
  password: {
    type: String,
    required: [true, "Please enter your password"],
    minLength: [8, "Password must be at least 8 characters"],
    select: false,
  },
  role: {
    type: String,
    default: "Student",
    enum: ["Student", "Teacher", "Admin"],
  },
   resetPasswordToken: String,
   resetPasswordExpire: Date,
   
   department: {
    type: String,
    trim: true,
    default: "null",

   },
   expertise: {
    type: [String],
    default: [],    
   },

   maxStudents: {
    type: Number,
    default: 10,
    min: [1, "Min students must be at least 1"],
   },

   assignedStudents: [
    {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "User",
   },
],

supervisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,

},
project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    default: null,
},
},{
    timestamps: true,
});

export const User = mongoose.model("User", userSchema);