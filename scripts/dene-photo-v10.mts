// Dené new speaker photo
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const r = await p.teamMember.updateMany({
  where: { photoUrl: "/uploads/team/nithijounie-dene-eang-v9.webp" },
  data: { photoUrl: "/uploads/team/nithijounie-dene-eang-v10.webp" },
});
console.log("updated", r.count);
await p.$disconnect();
