// Dené photo moved down
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const r = await p.teamMember.updateMany({
  where: { photoUrl: "/uploads/team/nithijounie-dene-eang-v10.webp" },
  data: { photoUrl: "/uploads/team/nithijounie-dene-eang-v11.webp" },
});
console.log("updated", r.count);
await p.$disconnect();
