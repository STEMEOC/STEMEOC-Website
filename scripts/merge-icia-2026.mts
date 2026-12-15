// merge 3 ICIA Global Round 2026 posts into one
import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();
const KEEP = "icia-global-round-2026-has-officially-begun-here-in-cambodia";
const DROP = ["day-2-of-icia-global-round-2026-cambodia", "day-2-of-icia-global-round-2026-in-cambodia-cultural-night-party"];

const posts = await p.newsPost.findMany({ where: { slug: { in: [KEEP, ...DROP] } } });
const bySlug = Object.fromEntries(posts.map((r) => [r.slug, r]));
if (posts.length !== 3) throw new Error(`expected 3 posts, got ${posts.length}`);

const photos = (body: string) => (body.match(/<a href="[^"]+"><\/a>/g) ?? []).join("");

const body = [
  "<p>ICIA Global Round 2026 came to Cambodia, bringing students and educators from around the world together for days of learning, creativity and connection.</p>",
  "<h3>Day 1: Welcome to Cambodia</h3>",
  "<p>Day 1 was all about warm welcomes, new connections and unforgettable first impressions, from our campus tour to a vibrant welcoming buffet dinner bringing together participants from around the world. We’re proud to host such an incredible global community and share the spirit, culture and hospitality of Cambodia with you all.</p>",
  photos(bySlug[KEEP].body),
  "<h3>Day 2: Workshops, exhibition and judging</h3>",
  "<p>From an inspiring workshop for teachers and students, to the engaging Educators Meetalk, followed by the exciting project exhibition competition and rigorous judging sessions, every moment was full of innovation and passion.</p>",
  photos(bySlug[DROP[0]].body),
  "<h3>Cultural Night</h3>",
  "<p>We ended Day 2 on a high note with an unforgettable Cultural Night celebrating diversity, talent and unity across nations. Beyond innovation, these brilliant minds shine just as brightly on stage, where creativity meets culture and talent takes the spotlight.</p>",
  photos(bySlug[DROP[1]].body),
].join("\n");

await p.$transaction([
  p.newsPost.update({
    where: { slug: KEEP },
    data: {
      title: "ICIA Global Round 2026 in Cambodia",
      excerpt: "Students and educators from around the world came to Cambodia for ICIA Global Round 2026: a warm welcome, workshops, the project exhibition, judging and a Cultural Night.",
      body,
    },
  }),
  // unpublish, not delete, so it can be undone
  p.newsPost.updateMany({ where: { slug: { in: DROP } }, data: { published: false } }),
]);
console.log("merged into", KEEP);
await p.$disconnect();
