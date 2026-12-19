import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";

export async function PUT(req: Request) {
  const user = await getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { title, subtitle } =
    await req.json();

  await prisma.heroSlide.updateMany({
    data: {
      title,
      subtitle,
    },
  });

  return NextResponse.json({
    success: true,
  });
}