// CRO double title + ECO-STEM "Eco Hero" text (client edits V2)
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const fixes: Record<string, (d: string) => string> = {
  "cambodia-robotics-olympiad": (d) =>
    d
      .replace(/^The Cambodian Robotics Olympiad(?=The Cambodian Robotics Olympiad)/, "")
      .replace(/levels\.Beyond/, "levels. Beyond"),
  "eco-stem": (d) => d.replace(/Eco Hero/g, "ECO-STEM"),
};

for (const [slug, fix] of Object.entries(fixes)) {
  const row = await p.program.findUniqueOrThrow({ where: { slug } });
  const description = fix(row.description);
  if (description === row.description) {
    console.log(`${slug}: no change`);
    continue;
  }
  await p.program.update({ where: { slug }, data: { description } });
  console.log(`${slug}: ${description.slice(0, 120)}…`);
}
await p.$disconnect();
