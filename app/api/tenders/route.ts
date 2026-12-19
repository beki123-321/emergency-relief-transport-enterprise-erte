import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";
import { canManageTenders } from "@/lib/permissions";

// GET
export async function GET() {
  try {
    const tenders = await prisma.tender.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(tenders);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch tenders" },
      { status: 500 }
    );
  }
}

// POST
export async function POST(req: Request) {
  const user = await getUser();

  if (
    !user ||
    !canManageTenders(user.role as string)
  ) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const data = await req.json();

    const tender =
      await prisma.tender.create({
        data: {
          title: data.title,
          tenderNumber:
            data.tenderNumber,

          description:
            data.description,

          openingDate: new Date(
            data.openingDate
          ),

          closingDate: new Date(
            data.closingDate
          ),

          eligibilityCriteria:
            data.eligibilityCriteria,

          contactInformation:
            data.contactInformation,

          document:
            data.document || null,
        },
      });

    return NextResponse.json(
      tender
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to create tender",
      },
      { status: 500 }
    );
  }
}

// PUT
export async function PUT(req: Request) {
  const user = await getUser();

  if (
    !user ||
    !canManageTenders(user.role as string)
  ) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const data = await req.json();

    const tender =
      await prisma.tender.update({
        where: {
          id: Number(data.id),
        },

        data: {
          title: data.title,

          tenderNumber:
            data.tenderNumber,

          description:
            data.description,

          openingDate: new Date(
            data.openingDate
          ),

          closingDate: new Date(
            data.closingDate
          ),

          eligibilityCriteria:
            data.eligibilityCriteria,

          contactInformation:
            data.contactInformation,

          document:
            data.document || undefined,
        },
      });

    return NextResponse.json(
      tender
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to update tender",
      },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(
  req: Request
) {
  const user = await getUser();

  if (
    !user ||
    !canManageTenders(user.role as string)
  ) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  try {
    const { id } =
      await req.json();

    await prisma.tender.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to delete tender",
      },
      { status: 500 }
    );
  }
}