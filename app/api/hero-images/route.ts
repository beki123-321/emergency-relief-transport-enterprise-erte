import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const images =
    await prisma.heroImage.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

  return NextResponse.json(images);
}

export async function POST(req: Request) {
  const { image } = await req.json();

  const item =
    await prisma.heroImage.create({
      data: {
        image,
      },
    });

  return NextResponse.json(item);
}

export async function DELETE(
  req: Request
) {
  const { id } =
    await req.json();

  await prisma.heroImage.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    success: true,
  });
}