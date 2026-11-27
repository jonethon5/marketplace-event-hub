import { prisma } from "../src/shared/prisma.js";

const evento = await prisma.event.count();

console.log("Total de eventos:", evento);

await prisma.$disconnect();
