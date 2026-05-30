import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where:  { email: "admin@shecan.org" },
    update: {},
    create: {
      email:    "admin@shecan.org",
      password: hashed,
      role:     "admin",
    },
  });

  console.log("Admin user ready:", admin.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
