//! import fs from "fs";
// import ErrorHandler from "../middlewares/error.js";

// export const streamDownload = (filePath, res, originalName) => {
//   try {
//     if (!fs.existsSync(filePath)) {
//       throw new ErrorHandler("File not found", 404);
//     }

//     res.download(filePath, originalName, (err) => {
//       if (err) {
//         throw new ErrorHandler("Error downloading file", 500);
//       }
//     });
//   } catch (error) {
//     if (error instanceof ErrorHandler) {
//       return res.status(error.statusCode).json({
//         success: false,
//         error: error.message,
//       });
//     }

//     return res.status(500).json({
//       success: false,
//       error: "Error streaming file",
//     });
//   }
// }; 




import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { pipeline } from "stream/promises";



export const streamDownload = async (
  fileUrl,
  res,
  originalName
) => {
  try {
    const safeName = path
      .basename(originalName || "download")
      .replace(/[\r\n"]/g, "_");

    // Cloudinary download
    if (
      fileUrl?.startsWith("https://") ||
      fileUrl?.startsWith("http://")
    ) {
      const response = await fetch(fileUrl);

if (!response.ok) {
  const errorDetails = await response.text();

  console.error("========== CLOUDINARY DOWNLOAD ERROR ==========");
  console.error("HTTP Status:", response.status);
  console.error("Status Text:", response.statusText);
  console.error("File URL:", fileUrl);
  console.error("Cloudinary Response:", errorDetails);
  console.error("================================================");

  throw new Error(
    `Cloudinary download failed: ${response.status}`
  );


        throw new Error("Unable to fetch file from Cloudinary");
      }

      if (!response.body) {
        throw new Error("Cloudinary returned an empty file");
      }

      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(safeName)}`
      );

      res.setHeader(
        "Content-Type",
        response.headers.get("content-type") ||
          "application/octet-stream"
      );

      // Do not set Content-Length when Cloudinary does not provide it.
      await pipeline(
        Readable.fromWeb(response.body),
        res
      );

      return;
    }

    // Legacy local file download
    if (!fileUrl || !fs.existsSync(fileUrl)) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    return res.download(fileUrl, safeName);

  } catch (error) {
    console.error("File download error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to download file",
      });
    }

    if (!res.destroyed) {
      res.destroy(error);
    }
  }
};
