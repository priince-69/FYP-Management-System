//! import multer from "multer";

// import path from "path";
// import fs from "fs";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const ensureUploadDirectoryExists = (directory) => {
//     if (!fs.existsSync(directory)) {
//         fs.mkdirSync(directory, { recursive: true });
//     }
// }

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         let uploadPath;

//         if (req.route.path.includes("/upload/:projectId")) {
//             uploadPath = path.join(__dirname, "../uploads/projects", req.params.projectId);
//         }
//         else if (req.route.path.includes("/upload/:userId")) {
//             uploadPath = path.join(__dirname, "../uploads/users", req.params.userId);
//         } else {
//             uploadPath = path.join(__dirname, "../uploads/others");
//         }

//         ensureUploadDirectoryExists(uploadPath);
//         cb(null, uploadPath);

//     },
//     filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//         cb(null, uniqueSuffix + '-' + file.originalname);
//     }
// });

// const fileFilter = (req, file, cb) => {
//     const allowedTypes = [
//         "application/pdf",
//         "application/msword",
//         "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//         "application/vnd.ms-powerpoint",
//         "application/vnd.openxmlformats-officedocument.presentationml.presentation",
//         "application/zip",
//         "application/x-zip-compressed",
//         "application/x-rar-compressed",
//         "application/x-rar",
//         "application/vnd.rar",
//         "application/octet-stream",
//         "image/jpeg",
//         "image/png",
//         "image/gif",
//         "text/plain",
//         "application/javascript",
//         "text/css",
//         "text/html",
//         "application/json",
//     ];
//     const allowedExtensions = [
//         ".pdf",
//         ".doc",
//         ".docx",
//         ".ppt",
//         ".pptx",
//         ".zip",
//         ".rar",
//         ".jpg",
//         ".jpeg",
//         ".png",
//         ".gif",
//         ".txt",
//         ".js",
//         ".css",
//         ".html",
//         ".json",
//     ];

//     const fileExtension = path.extname(file.originalname).toLowerCase();

//     if (allowedTypes.includes(file.mimetype) && allowedExtensions.includes(fileExtension)) {
//         cb(null, true);
//     } else {
//         cb(new Error("Invalid file type. Only PDF, Word, PowerPoint, ZIP, RAR, images, and text files are allowed."), false);
//     }



// };

//  const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024, files: 10 } }); // Limit file size to 10MB

//  const handleUploadError = (err, req, res, next) => {
//     if (err instanceof multer.MulterError) {
//         // A Multer error occurred when uploading.  
//         if (err.code === "LIMIT_FILE_SIZE") {
//             res.status(400).json({ success: false, error: "File size is too large. Maximum limit is 10MB." });
//         }

//         if (err.code === "LIMIT_FILE_COUNT") {
//             res.status(400).json({ success: false, error: "Too many files uploaded. Maximum limit is 10 files." });
//         }

//         if (err.message && err.message.includes("Invalid file type")) {
//             res.status(400).json({ success: false, error: err.message });
//         }
//     }
//     next(err); // Pass the error to the next middleware

// };
// export { upload, handleUploadError };




import multer from "multer";
import path from "path";

// Allowed MIME types
const allowedTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/zip",
  "application/x-zip-compressed",
  "application/x-rar-compressed",
  "application/x-rar",
  "application/vnd.rar",
  "application/octet-stream",
  "image/jpeg",
  "image/png",
  "image/gif",
  "text/plain",
  "application/javascript",
  "text/css",
  "text/html",
  "application/json",
];

// Allowed file extensions
const allowedExtensions = [
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
  ".zip",
  ".rar",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".txt",
  ".js",
  ".css",
  ".html",
  ".json",
];

// File validation
const fileFilter = (req, file, cb) => {
  const fileExtension = path
    .extname(file.originalname)
    .toLowerCase();

  if (
    allowedTypes.includes(file.mimetype) &&
    allowedExtensions.includes(fileExtension)
  ) {
    return cb(null, true);
  }

  return cb(
    new Error(
      "Invalid file type. Only PDF, Word, PowerPoint, ZIP, RAR, images, and text files are allowed."
    ),
    false
  );
};

// Multer configuration using memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
    files: 10,
  },
});

// Multer error handler
const handleUploadError = (err, req, res, next) => {
  if (!err) {
    return next();
  }

  if (err instanceof multer.MulterError) {
    let message = err.message;

    if (err.code === "LIMIT_FILE_SIZE") {
      message = "File size is too large. Maximum limit is 10MB.";
    } else if (err.code === "LIMIT_FILE_COUNT") {
      message = "Too many files uploaded. Maximum limit is 10 files.";
    }

    return res.status(400).json({
      success: false,
      error: message,
    });
  }

  if (err.message?.includes("Invalid file type")) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }

  return next(err);
};

export { upload, handleUploadError };
