import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import path from "path";

export async function POST(req: Request) {
  try {
    const data = await req.formData();

    const file = data.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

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
      "tenders",
      filename
    );

    await writeFile(filepath, buffer);

    return NextResponse.json({
      fileUrl: `/uploads/tenders/${filename}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}