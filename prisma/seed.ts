import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const ships = [
    { shipName: "Mahru", username: "mahru", password: "mahru123" },
    { shipName: "Phoenix31", username: "phoenix31", password: "phoenix31123" },
    { shipName: "Koko", username: "koko", password: "koko123" },
    { shipName: "April2", username: "april2", password: "april2123" },
    { shipName: "Sea Regent", username: "searegent", password: "searegent123" }
  ];

  for (const s of ships) {
    const hashed = await bcrypt.hash(s.password, 10);
    await prisma.ship.upsert({
      where: { username: s.username },
      update: { shipName: s.shipName, password: hashed },
      create: { shipName: s.shipName, username: s.username, password: hashed }
    });
    console.log("Upserted", s.username);
  }
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
