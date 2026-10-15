import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User ID is required"]
    },
    message: {
        type: String,
        required: [true, "Notification message is required"],
        trim: true,
        maxlength: [500, "Notification message cannot be more than 500 characters"],
    },
    isRead: {
        type: Boolean,
        default: false,
    },
    link: {
        type: String,
        default: null,
    },
    type: {
        type: String,
        enum: ["request", "approval", "rejection", "feedback", "deadline", "general", "meeting", "reminder", "system",],
        default: "general",
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "low",
    },
    

   
          
    
}, { timestamps: true });

// indexes for efficient querying

notificationSchema.index({ user: 1 });
notificationSchema.index({ isRead: 1 });

export const Notification = mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
