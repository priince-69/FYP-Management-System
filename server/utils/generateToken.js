    export const generateToken = (user, statusCode, message, res) => {
        const token = user.generateToken();
        res.status(statusCode).cookie("token", token, {
            expires: new Date(Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000), // Cookie expires after 7 days
            httpOnly: true,
            secure:true,
            sameSite:"None",

    }).json({
            success: true,
            user,
            message,
        token,
    });
}
