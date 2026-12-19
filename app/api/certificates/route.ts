import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManageCertificates } from "@/lib/permissions";

// GET
export async function GET() {
  const certificates = await prisma.certificate.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(certificates);
}

// POST
export async function POST(req: Request) {
  const user = await getUser();

  if (!user || !canManageCertificates(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { title, image, issuedBy } = await req.json();

  const certificate = await prisma.certificate.create({
    data: {
      title,
      image,
      issuedBy,
    },
  });

  return NextResponse.json(certificate);
}

// PUT
export async function PUT(req: Request) {
  const user = await getUser();

  if (!user || !canManageCertificates(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { id, title, image, issuedBy } = await req.json();

  const certificate = await prisma.certificate.update({
    where: {
      id,
    },
    data: {
      title,
      image,
      issuedBy,
    },
  });

  return NextResponse.json(certificate);
}

// DELETE
export async function DELETE(req: Request) {
  const user = await getUser();

  if (!user || !canManageCertificates(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { id } = await req.json();

  await prisma.certificate.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}