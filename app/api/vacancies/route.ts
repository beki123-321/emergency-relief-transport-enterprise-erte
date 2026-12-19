import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManageVacancies } from "@/lib/permissions";

// GET /api/vacancies — public
export async function GET() {
  try {
    const vacancies = await prisma.vacancy.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(vacancies);
  } catch {
    return NextResponse.json({ error: "Failed to fetch vacancies" }, { status: 500 });
  }
}

// POST /api/vacancies — SUPER_ADMIN only
export async function POST(req: Request) {
  const user = await getUser();
  if (!user || !canManageVacancies(user.role as string)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { title, description, location, deadline } = await req.json();
    const vacancy = await prisma.vacancy.create({
      data: {
        title,
        description,
        location,
        deadline: new Date(deadline),
      },
    });
    return NextResponse.json(vacancy);
  } catch {
    return NextResponse.json({ error: "Failed to create vacancy" }, { status: 500 });
  }
}

// PUT /api/vacancies — SUPER_ADMIN only
export async function PUT(req: Request) {
  const user = await getUser();
  if (!user || !canManageVacancies(user.role as string)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id, title, description, location, deadline } = await req.json();
    const vacancy = await prisma.vacancy.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
        location,
        deadline: new Date(deadline),
      },
    });
    return NextResponse.json(vacancy);
  } catch {
    return NextResponse.json({ error: "Failed to update vacancy" }, { status: 500 });
  }
}

// DELETE /api/vacancies — SUPER_ADMIN only
export async function DELETE(req: Request) {
  const user = await getUser();
  if (!user || !canManageVacancies(user.role as string)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id } = await req.json();
    await prisma.vacancy.delete({ where: { id: Number(id) } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete vacancy" }, { status: 500 });
  }
}
