import type { Request, Response } from "express";
import formidable from "formidable";
import path from "node:path";
import crypto from "node:crypto";

export async function uploadFileLocal(req: Request, res: Response) {
  const uploadDir = path.join(import.meta.dirname, "../../uploads");
  const form = formidable({
    uploadDir,
    createDirsFromUploads: true,
    keepExtensions: true,
    filename(name, ext, part, form) {
      const currentDate = new Date();
      // Generate a unique filename based on the current date and original name
      const newName = crypto.randomBytes(16).toString("hex");
      return `${currentDate.getFullYear()}-${
        currentDate.getMonth() + 1
      }-${currentDate.getDate()}/${newName}${ext}`;
    },
  });

  const [fields, files] = await form.parse(req);
  res.json({ fields, files, message: "File uploaded successfully" });
}
