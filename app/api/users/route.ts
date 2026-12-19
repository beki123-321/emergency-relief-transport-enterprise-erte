import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManageUsers } from "@/lib/permissions";
import bcrypt from "bcryptjs";

export async function GET() {
  const user = await getUser();

  if (!user || !canManageUsers(user.role)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const user = await getUser();

  if (!user || !canManageUsers(user.role)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const {
      name,
      email,
      password,
      role,
    } = await req.json();

    const existing =
      await prisma.user.findUnique({
        where: { email },
      });

    if (existing) {
      return NextResponse.json(
        {
          error:
            "Email already exists",
        },
        { status: 400 }
      );
    }

    const hashed =
      await bcrypt.hash(password, 10);

    const newUser =
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashed,
          role,
        },
      });

    return NextResponse.json(
      newUser
    );
  } catch {
    return NextResponse.json(
      { error: "Failed" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const user = await getUser();

  if (!user || !canManageUsers(user.role)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const {
      id,
      name,
      email,
      role,
    } = await req.json();

    const updated =
      await prisma.user.update({
        where: {
          id: Number(id),
        },
        data: {
          name,
          email,
          role,
        },
      });

    return NextResponse.json(
      updated
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to update",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  req: Request
) {
  const current =
    await getUser();

  if (
    !current ||
    !canManageUsers(current.role)
  ) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { id } =
    await req.json();

  if (current.id === id) {
    return NextResponse.json(
      {
        error:
          "You cannot delete yourself",
      },
      {
        status: 400,
      }
    );
  }

  await prisma.user.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}