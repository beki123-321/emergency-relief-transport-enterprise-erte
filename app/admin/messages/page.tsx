import { prisma } from "@/lib/prisma";
import MessagesClient from "./MessagesClient";
import { redirect } from "next/navigation";
import { getUserServer } from "@/lib/server/getUserServer";
import { canManageMessages } from "@/lib/permissions";

export default async function MessagesPage() {
  const user = await getUserServer();

  if (!user || !canManageMessages(user.role)) {
    redirect("/admin");
  }

  const messages = await prisma.contactMessage.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <MessagesClient
      initialMessages={messages}
    />
  );
}