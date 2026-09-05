class ErrorHandler extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorMiddleware = (err, req, res, next) => {


    console.log("🔥 ACTUAL ERROR:");
    console.log(err);
    console.log(err.stack);


    err.message = err.message || "Internal Server Error";
    err.statusCode = err.statusCode || 500;

    if(err.code === 11000) {
        const message = `Duplicate ${Object.keys(err.keyValue)} Entered`;
        err = new ErrorHandler(400, message);
    }

    if(err.name === "jsonWebTokenError") {
        const message = "JSON Web Token is invalid, Try Again";
        err = new ErrorHandler(400, message);
    }

    if(err.name === "TokenExpiredError") {
        const message = "JSON Web Token is Expired, Try Again";
        err = new ErrorHandler(400, message);
    }

    if(err.name === "CastError") {
        const message = `Resource not found. Invalid: ${err.path}`;
        err = new ErrorHandler(400, message);
    }

    const errorMessage = err.errors
    ? Object.values(err.errors).map((value) => value.message).join(", ")
    : err.message;

    return res.status(err.statusCode).json({
        success: false,
        message: errorMessage,
    });
}
export default ErrorHandler;