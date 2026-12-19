import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const vacancy = await prisma.vacancy.findUnique({
      where: { id: Number(id) },
    });
    if (!vacancy) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(vacancy);
  } catch {
    return NextResponse.json({ error: "Failed to fetch vacancy" }, { status: 500 });
  }
}
