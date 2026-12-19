import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Comms@123", 10);

  await prisma.user.create({
    data: {
      name: "ICT Communication Admin",
      email: "comms@eletderash.com",
      password,
      role: "COMMUNICATION_ADMIN",
    },
  });

  console.log("Communication Admin Created");
  console.log("Email:    comms@eletderash.com");
  console.log("Password: Comms@123");
}

main();
