import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import path from "path";

export async function POST(req: Request) {
  try {
    const data = await req.formData();

    const files = data.getAll("files") as File[];

    const uploadedFiles = [];

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const filename =
        uuidv4() +
        "-" +
        file.name.replace(/\s/g, "_");

      const filepath = path.join(
        process.cwd(),
        "public",
        "uploads",
        "news",
        filename
      );

      console.log("Saving:", filepath);

await writeFile(filepath, buffer);

console.log("Saved:", filepath);

      uploadedFiles.push(
        `/uploads/news/${filename}`
      );
    }

    return NextResponse.json(uploadedFiles);
  } catch {
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}