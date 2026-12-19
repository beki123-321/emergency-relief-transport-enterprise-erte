import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { page } = await req.json();

    const forwarded =
      req.headers.get("x-forwarded-for");

    const ip =
      forwarded?.split(",")[0] ||
      req.headers.get("x-real-ip") ||
      "unknown";

    await prisma.websiteVisitor.create({
      data: {
        ip,
        page,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save visitor." },
      { status: 500 }
    );
  }
}