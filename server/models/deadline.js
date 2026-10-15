import mongoose from "mongoose";

const deadlineSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Deadline name/title is required"],
        trim: true,
        maxlength: [200, "Deadline name/title cannot be more than 200 characters"],
    },
    dueDate: {
        type: Date,
        required: [true, "Deadline due date is required"],
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Creator ID is required"],
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        default: null,
    },
       
    
}, { timestamps: true });

// indexes for efficient querying

deadlineSchema.index({  dueDate: 1 });
deadlineSchema.index({ createdBy: 1 });
deadlineSchema.index({ project: 1 });

export const Deadline = mongoose.models.Deadline || mongoose.model("Deadline", deadlineSchema);
