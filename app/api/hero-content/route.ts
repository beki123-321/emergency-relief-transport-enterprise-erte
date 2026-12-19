import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const content =
    await prisma.heroContent.findFirst();

  return NextResponse.json(content);
}

export async function POST(req: Request) {
  const data = await req.json();

  const existing =
    await prisma.heroContent.findFirst();

  if (existing) {
    const updated =
      await prisma.heroContent.update({
        where: {
          id: existing.id,
        },
        data: {
          title: data.title,
          subtitle: data.subtitle,
        },
      });

    return NextResponse.json(updated);
  }

  const created =
    await prisma.heroContent.create({
      data: {
        title: data.title,
        subtitle: data.subtitle,
      },
    });

  return NextResponse.json(created);
}