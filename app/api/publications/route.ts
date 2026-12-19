import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManagePublications } from "@/lib/permissions";

// GET
export async function GET() {
  const data = await prisma.publication.findMany({
    include: {
      files: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(data);
}

// POST
export async function POST(req: Request) {
  const user = await getUser();

  if (!user || !canManagePublications(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { title, description, files } = await req.json();

  const publication = await prisma.publication.create({
    data: {
      title,
      description,
      files: {
        create: files.map((file: string) => ({
          fileUrl: file,
        })),
      },
    },
    include: {
      files: true,
    },
  });

  return NextResponse.json(publication);
}

// PUT
export async function PUT(req: Request) {
  const user = await getUser();

  if (!user || !canManagePublications(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { id, title, description, files } = await req.json();

  await prisma.publicationFile.deleteMany({
    where: {
      publicationId: id,
    },
  });

  const publication = await prisma.publication.update({
    where: {
      id,
    },
    data: {
      title,
      description,
      files: {
        create: files.map((file: string) => ({
          fileUrl: file,
        })),
      },
    },
    include: {
      files: true,
    },
  });

  return NextResponse.json(publication);
}

// DELETE
export async function DELETE(req: Request) {
  const user = await getUser();

  if (!user || !canManagePublications(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { id } = await req.json();

  await prisma.publication.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}