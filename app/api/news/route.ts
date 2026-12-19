import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManageNews } from "@/lib/permissions";

// =====================
// GET NEWS (PUBLIC)
// =====================
export async function GET() {
  try {
    const news = await prisma.news.findMany({
      include: { images: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(news);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
}

// =====================
// POST NEWS (CREATE)
// =====================
export async function POST(req: Request) {
  const user = await getUser();

  if (!user || !canManageNews(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const { title, description, images } = await req.json();

    if (!title?.trim() || !description?.trim()) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    const news = await prisma.news.create({
      data: {
        title,
        description,
        images: {
          create: (images ?? []).map((url: string) => ({
            imageUrl: url,
          })),
        },
      },
      include: { images: true },
    });

    return NextResponse.json(news);
  } catch {
    return NextResponse.json(
      { error: "Failed to create news" },
      { status: 500 }
    );
  }
}

// =====================
// PUT NEWS (UPDATE)
// =====================
export async function PUT(req: Request) {
  const user = await getUser();

  if (!user || !canManageNews(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const { id, title, description, images } = await req.json();

    const news = await prisma.news.update({
      where: { id: Number(id) },
      data: {
        title,
        description,

        // Replace images (simple CMS behavior)
        images: images
          ? {
              deleteMany: {}, // remove old images
              create: images.map((url: string) => ({
                imageUrl: url,
              })),
            }
          : undefined,
      },
      include: { images: true },
    });

    return NextResponse.json(news);
  } catch {
    return NextResponse.json(
      { error: "Failed to update news" },
      { status: 500 }
    );
  }
}

// =====================
// DELETE NEWS
// =====================
export async function DELETE(req: Request) {
  const user = await getUser();

  if (!user || !canManageNews(user.role as string)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const { id } = await req.json();

    await prisma.news.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete news" },
      { status: 500 }
    );
  }
}