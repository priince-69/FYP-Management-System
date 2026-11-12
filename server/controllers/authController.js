import crypto from "crypto";
import { asyncHandler } from "../middlewares/asyncHandler.js"
import ErrorHandler from "../middlewares/error.js";
import { User } from "../models/user.js";
import { generateForgotPasswordEmailTemplate } from "../utils/emailTemplates.js";
import { generateToken } from "../utils/generateToken.js";
import { sendEmail } from "../services/emailService.js";


// Register User
export const registerUser = asyncHandler(async (req, res, next) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return next(new ErrorHandler(400, "Please provide all required fields"))
    }

    let user = await  User.findOne({ email });
    if (user) {
        return next(new ErrorHandler(400, "User already exists"))
    }

    user =  new User({
        name,
        email,
        password,
        role,
    });

    await user.save();  
    generateToken(user, 201, "User registered successfully", res);

});

export const loginUser = asyncHandler(async (req, res, next) => {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
        return next(new ErrorHandler(400, "Please provide email, password and role"));
    }
    
    const user = await User.findOne({ email, role }).select("+password");
    

    if (!user) {
        return next(new ErrorHandler(401, "Invalid email, password or role"));
    }

    const isPasswordMatched = await user.comparePassword(password);

    if (!isPasswordMatched) {
        return next(new ErrorHandler(401, "Invalid email or password"));
    }

    generateToken(user, 200, "Login successful", res);
});

export const logoutUser = asyncHandler(async (req, res, next) => {
    res.status(200).cookie("token", " ", {
            expires: new Date(Date.now() ), // Cookie expires after 7 days
            httpOnly: true,
            secure:true,
            sameSite:"None",

    }).json({
            success: true,
            message: "Logged out successfully",
    });
})


export const getUserProfile = asyncHandler(async (req, res, next) => {
    const user = req.user;
    res.status(200).json({
        success: true,
        user,
    });
})


export const forgotPassword = asyncHandler(async (req, res, next) => {
    const {email} = req.body
    const user = await User.findOne({ email });
    
    if (!user) {
        return next(new ErrorHandler(404, "User not found with this email"));
    }   
    const resetToken = user.getResetPasswordToken();

    await user.save({ validateBeforeSave: false });
    const resetPasswordUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    const message = generateForgotPasswordEmailTemplate(resetPasswordUrl);

    try {   
        await sendEmail({
            to: user.email,
            subject: "FYP SYSTEM - 🔐 Password Reset Request",
            message,
        });
        res.status(200).json({
            success: true,
            message: `Email sent to ${user.email} successfully`,
        });
    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new ErrorHandler(500, error.message || "Email could not be sent"));
    }

});

export const resetPassword = asyncHandler(async (req, res, next) => {
    const { password, confirmPassword } = req.body;
    const { token } = req.params;

    const resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
        return next(new ErrorHandler(400, "Invalid or expired password reset token"));
    }
    
    if (
    password === undefined ||
    confirmPassword === undefined ||
    password === "" ||
    confirmPassword === ""
) {
    return next(
        new ErrorHandler(
            400,
            "Please provide both password and confirm password"
        )
    );
}

if (password !== confirmPassword) {
    return next(
        new ErrorHandler(
            400,
            "Password and Confirm Password do not match"
        )
    );
}


    user.password =password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    generateToken(user, 200, "Password reset successful", res);


})

