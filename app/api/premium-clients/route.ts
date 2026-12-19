import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const clients = await prisma.premiumClient.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(clients);
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name =
      (formData.get("name") as string);

    const category =
      (formData.get("category") as string) || "FREIGHT";

    const file =
      formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "Logo is required" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "premium-clients"
    );

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, {
        recursive: true,
      });
    }

    const fileName =
      Date.now() +
      "-" +
      file.name.replace(/\s+/g, "-");

    const filePath = path.join(
      uploadDir,
      fileName
    );

    fs.writeFileSync(filePath, buffer);

    const logo =
      "/uploads/premium-clients/" + fileName;

    const client =
      await prisma.premiumClient.create({
        data: {
          name,
          logo,
          category,
        },
      });

    return NextResponse.json(client);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to create client",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const formData = await req.formData();

    const id = Number(
      formData.get("id")
    );

    const name =
      (formData.get("name") as string) ;

    const category =
      (formData.get("category") as string) || "FREIGHT";

    const file =
      formData.get("file") as File | null;

    const existing =
      await prisma.premiumClient.findUnique({
        where: {
          id,
        },
      });

    if (!existing) {
      return NextResponse.json(
        {
          error: "Client not found",
        },
        {
          status: 404,
        }
      );
    }

    let logo = existing.logo;

    if (file) {
      const bytes =
        await file.arrayBuffer();

      const buffer =
        Buffer.from(bytes);

      const uploadDir = path.join(
        process.cwd(),
        "public",
        "uploads",
        "premium-clients"
      );

      const fileName =
        Date.now() +
        "-" +
        file.name.replace(/\s+/g, "-");

      const filePath =
        path.join(
          uploadDir,
          fileName
        );

      fs.writeFileSync(
        filePath,
        buffer
      );

      if (existing.logo) {
        const oldFile = path.join(
          process.cwd(),
          "public",
          existing.logo
        );

        if (fs.existsSync(oldFile)) {
          fs.unlinkSync(oldFile);
        }
      }

      logo =
        "/uploads/premium-clients/" +
        fileName;
    }

    const client =
      await prisma.premiumClient.update({
        where: {
          id,
        },
        data: {
          name,
          logo,
          category,
        },
      });

    return NextResponse.json(client);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update client",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    const client =
      await prisma.premiumClient.findUnique({
        where: {
          id: body.id,
        },
      });

    if (client?.logo) {
      const filePath = path.join(
        process.cwd(),
        "public",
        client.logo
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await prisma.premiumClient.delete({
      where: {
        id: body.id,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to delete client",
      },
      {
        status: 500,
      }
    );
  }
}