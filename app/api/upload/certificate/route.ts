import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No image uploaded" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "certificates"
    );

    await fs.mkdir(uploadDir, { recursive: true });

    const filename =
      Date.now() +
      "-" +
      file.name.replace(/\s+/g, "_");

    await fs.writeFile(
      path.join(uploadDir, filename),
      buffer
    );

    return NextResponse.json({
      image: "/uploads/certificates/" + filename,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}