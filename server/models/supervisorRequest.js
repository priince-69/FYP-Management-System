import mongoose from "mongoose";

const supervisorRequestSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Student ID is required"]
    },
    supervisor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Supervisor ID is required"]
    },
    message: {
        type: String,
        required: [true, "Request message is required"],
        trim: true,
        maxlength: [500, "Request message cannot be more than 500 characters"],
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
    },
    
}, { timestamps: true });


// indexes for efficient querying

supervisorRequestSchema.index({ student: 1 });
supervisorRequestSchema.index({ supervisor: 1 });
supervisorRequestSchema.index({ status: 1 });

export const SupervisorRequest = mongoose.models.SupervisorRequest || mongoose.model("SupervisorRequest", supervisorRequestSchema);
