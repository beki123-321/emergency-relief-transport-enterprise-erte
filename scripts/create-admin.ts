import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {

  const password = await bcrypt.hash(
    "Admin@123",
    10
  );

  await prisma.user.create({
    data: {
      name: "ICT Super Admin",
      email: "admin@eletderash.com",
      password,
      role: "SUPER_ADMIN",
    },
  });

  console.log("Super Admin Created");
}

main();