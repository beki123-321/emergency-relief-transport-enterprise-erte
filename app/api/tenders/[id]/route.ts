import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const tender = await prisma.tender.findUnique({
      where: { id: Number(id) },
    });
    if (!tender) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(tender);
  } catch {
    return NextResponse.json({ error: "Failed to fetch tender" }, { status: 500 });
  }
}
