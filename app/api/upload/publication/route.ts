import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const files = formData.getAll("files") as File[];

    if (!files.length) {
      return NextResponse.json(
        { error: "No PDF uploaded" },
        { status: 400 }
      );
    }

    const uploaded: string[] = [];

    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "publications"
    );

    await fs.mkdir(uploadDir, { recursive: true });

    for (const file of files) {
      if (file.type !== "application/pdf") {
        continue;
      }

      const bytes = await file.arrayBuffer();

      const buffer = Buffer.from(bytes);

      const filename =
        Date.now() +
        "-" +
        file.name.replace(/\s+/g, "_");

      await fs.writeFile(
        path.join(uploadDir, filename),
        buffer
      );

      uploaded.push("/uploads/publications/" + filename);
    }

    return NextResponse.json(uploaded);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}