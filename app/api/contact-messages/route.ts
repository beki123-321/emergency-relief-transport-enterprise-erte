import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManageMessages } from "@/lib/permissions";

/* ============================
   GET ALL MESSAGES
============================ */

export async function GET() {
  const user = await getUser();

  if (!user || !canManageMessages(user.role)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const messages =
      await prisma.contactMessage.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(messages);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to load messages",
      },
      {
        status: 500,
      }
    );
  }
}

/* ============================
   SAVE CONTACT MESSAGE
============================ */

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      fullName,
      email,
      subject,
      message,
    } = body;

    if (
      !fullName ||
      !email ||
      !subject ||
      !message
    ) {
      return NextResponse.json(
        {
          error: "All fields are required.",
        },
        {
          status: 400,
        }
      );
    }

    const newMessage =
      await prisma.contactMessage.create({
        data: {
          fullName,
          email,
          subject,
          message,
        },
      });

    return NextResponse.json(
      newMessage,
      {
        status: 201,
      }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Unable to send message.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ============================
   MARK READ / UNREAD
============================ */

export async function PUT(req: Request) {
  const user = await getUser();

  if (!user || !canManageMessages(user.role)) {
    return NextResponse.json(
      {
        error: "Forbidden",
      },
      {
        status: 403,
      }
    );
  }

  try {
    const { id } = await req.json();

    // Fetch current state so we can toggle it server-side
    const current = await prisma.contactMessage.findUnique({
      where: { id },
      select: { isRead: true },
    });

    if (!current) {
      return NextResponse.json(
        { error: "Message not found." },
        { status: 404 }
      );
    }

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: !current.isRead },
    });

    return NextResponse.json(message);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Unable to update message.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ============================
   DELETE MESSAGE
============================ */

export async function DELETE(req: Request) {
  const user = await getUser();

  if (!user || !canManageMessages(user.role)) {
    return NextResponse.json(
      {
        error: "Forbidden",
      },
      {
        status: 403,
      }
    );
  }

  try {
    const { id } =
      await req.json();

    await prisma.contactMessage.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Unable to delete message.",
      },
      {
        status: 500,
      }
    );
  }
}