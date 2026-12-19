import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";

export async function GET() {
  const slides = await prisma.heroSlide.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(slides);
}

export async function POST(req: Request) {
  const user = await getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const data = await req.json();

  const slide =
    await prisma.heroSlide.create({
      data: {
        title: data.title,
        subtitle: data.subtitle,
        image: data.image,
        isActive: data.isActive,
      },
    });

  return NextResponse.json(slide);
}

export async function PUT(req: Request) {
  const user = await getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const data = await req.json();

  const slide =
    await prisma.heroSlide.update({
      where: {
        id: Number(data.id),
      },
      data: {
        title: data.title,
        subtitle: data.subtitle,
        image: data.image,
        isActive: data.isActive,
      },
    });

  return NextResponse.json(slide);
}

export async function DELETE(
  req: Request
) {
  const user = await getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } =
    await req.json();

  await prisma.heroSlide.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    success: true,
  });
}