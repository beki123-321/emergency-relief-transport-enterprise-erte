import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [
      news,
      tenders,
      publications,
      vacancies,
      users,
      messages,
      certificates,
      premiumClients,
      visitors,
    ] = await Promise.all([
      prisma.news.count(),
      prisma.tender.count(),
      prisma.publication.count(),
      prisma.vacancy.count(),
      prisma.user.count(),
      prisma.contactMessage.count(),
      prisma.certificate.count(),
      prisma.premiumClient.count(),
      prisma.websiteVisitor.count().catch(() => 0),
    ]);

    return NextResponse.json({
      news,
      tenders,
      publications,
      vacancies,
      users,
      messages,
      certificates,
      premiumClients,
      visitors,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to load analytics",
      },
      {
        status: 500,
      }
    );
  }
}