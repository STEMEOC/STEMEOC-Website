import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Flask, Handshake, Lightbulb, Target, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { getSiteStats, getTeamMembers } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { PARTNERS } from "@/lib/brand";
import { allSponsors } from "@/lib/program-pages";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { StatBoxes } from "@/components/StatBoxes";
import { Magnetic } from "@/components/interactive/Magnetic";
import { PartnerLogos } from "@/components/PartnerLogos";
import { TeamCard } from "@/components/TeamCard";
import { ScrollRow } from "@/components/ScrollRow";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Timeline } from "@/components/Timeline";
import { QuestionsBand } from "@/components/QuestionsBand";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.about.metaTitle };
}

// Logo colors, in Figma order.
const STAND_FOR = [
  { icon: Flask, color: "bg-blue", photo: "/uploads/about/values.webp" },
  { icon: Lightbulb, color: "bg-red", photo: "/uploads/about/workshop.webp" },
  { icon: UsersThree, color: "bg-orange", photo: "/uploads/about/collage-2.webp" },
  { icon: Handshake, color: "bg-green", photo: "/uploads/about/collage-3.webp" },
];

export default async function AboutPage() {
  const [team, stats, { dict }] = await Promise.all([getTeamMembers(), getSiteStats(), getDictionary()]);
  const a = dict.about;
  const t = dict.home.landing;

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative -mt-(--header-h) overflow-hidden bg-navy pt-(--header-h) text-white">
        <HeroSlideshow
          images={[
            "/uploads/about/about-hero-v4.webp",
            "/uploads/events/icia-2026/01.jpg",
            "/uploads/STEM-Group.jpg",
            "/uploads/events/icia-2026/02.jpg",
          ]}
        />
        {/* scrim */}
        <div className="absolute inset-0 bg-[linear-gradient(to_left,rgb(5_19_59/0.85),rgb(5_19_59/0.55)_50%,rgb(5_19_59/0.2))]" />
        <div className="container-site relative flex min-h-[min(80svh,52rem)] items-center py-16 md:py-20 lg:justify-end lg:pb-28">
          <Reveal className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold md:text-6xl">{a.hero.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed md:text-lg md:text-justify">{a.hero.body}</p>

            <StatBoxes stats={stats.slice(0, 3)} className="mt-8 max-w-xl" />

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 rounded-full border border-navy bg-white px-6 py-2.5 font-display text-navy text-base font-bold press hover:-translate-y-0.5"
              >
                {t.exploreAllPrograms}
                <ArrowRight size={20} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Magnetic strength={0.25}>
                <Link
                  href="/get-involved"
                  className="inline-flex items-center rounded-full bg-blue px-7 py-2.5 font-display text-base font-bold text-white press hover:-translate-y-0.5 hover:bg-blue-deep"
                >
                  {t.getInvolved}
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Story, on a white tab rising out of the hero */}
      <section className="relative">
        <div className="absolute bottom-full left-0 h-10 translate-y-px w-[85%] bg-white tab-slant-top [--slant:3rem] md:h-14 md:w-[55%] md:[--slant:5rem]" />
        <div className="container-site grid gap-12 py-12 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl font-bold md:text-5xl">{a.story.title}</h2>
            {[a.story.body, ...a.story.more].map((para) => (
              <p key={para.slice(0, 24)} className="mt-4 text-base leading-relaxed md:text-lg">{para}</p>
            ))}
          </Reveal>

          {/* story photos */}
          <Reveal delay={0.12} className="relative pb-16 pl-10 md:pb-20 md:pl-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-placeholder">
              <Image src="/uploads/events/festival-2026/02.jpg" alt={a.storyPhotoAlt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 620px" />
            </div>
            <div className="absolute bottom-0 left-0 aspect-[4/3] w-1/2 overflow-hidden rounded-[1.25rem] border-[6px] border-white bg-placeholder">
              <Image src="/uploads/events/festival-2024/01.jpg" alt="" fill className="object-cover" sizes="320px" />
            </div>
            <div className="absolute bottom-4 right-4 bg-navy px-5 py-4 text-white md:bottom-6 md:right-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/70">{a.since}</p>
              <p className="font-display text-4xl font-bold leading-none md:text-5xl">2016</p>
            </div>
          </Reveal>
        </div>

        <div className="container-site pb-4">
          <Timeline items={a.timeline} />
        </div>
      </section>

      {/* Mission and vision */}
      <section className="container-site section-y">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem]">
          <Image src="/uploads/about/mission.webp" alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(245_247_250/0.95),rgb(245_247_250/0.4))]" />
          <div className="relative grid gap-6 px-5 py-16 md:grid-cols-2 md:gap-8 md:p-16 lg:p-24">
            {[
              { label: a.mission.label, body: a.mission.body, icon: Target, color: "bg-blue" },
              { label: a.vision.label, body: a.vision.body, icon: Compass, color: "bg-green" },
            ].map(({ label, body, icon: Icon, color }, i) => (
              <Reveal key={label} delay={i * 0.12} className="relative min-h-72 overflow-hidden rounded-[1.5rem] bg-white p-8 shadow-[0_8px_40px_-12px_rgb(5_19_59/0.25)] md:min-h-80 md:p-12">
                <Image
                  src="/brand/logo-mark.png"
                  alt=""
                  width={400}
                  height={395}
                  className="pointer-events-none absolute -bottom-16 -right-16 w-52 opacity-[0.07] md:-bottom-20 md:-right-20 md:w-64"
                />
                <span className={`absolute right-6 top-6 flex size-9 items-center justify-center rounded-full text-white ${color}`}>
                  <Icon size={20} weight="bold" />
                </span>
                <p className="relative text-base">{a.our}</p>
                <h2 className="relative font-display text-3xl font-bold md:text-4xl">{label}</h2>
                <p className="relative mt-6 text-base leading-relaxed md:text-lg md:text-justify">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="container-site pb-[clamp(4rem,8vw,9rem)]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold md:text-5xl">{a.standFor.title}</h2>
          <p className="mt-4 text-base md:text-lg">{a.standFor.body}</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {a.standFor.items.map((item, i) => {
            const { icon: Icon, color, photo } = STAND_FOR[i % STAND_FOR.length];
            return (
              <li key={item.title}>
                <Reveal scroll={(i % 2) * 0.12} className="relative flex h-full items-center gap-6 rounded-[1.5rem] bg-paper p-5 md:gap-8 md:p-6">
                  <span className={`absolute right-5 top-5 flex size-8 items-center justify-center rounded-full text-white ${color}`}>
                    <Icon size={18} weight="bold" />
                  </span>
                  <div className="relative aspect-[4/3.6] w-2/5 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={photo} alt="" fill className="object-cover" sizes="(max-width: 768px) 40vw, 260px" />
                  </div>
                  <div className="pr-8">
                    <h3 className="font-body text-lg font-bold md:text-xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6a6a6a] md:text-base">{item.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 text-center">
          <Link
            href="/child-protection-policy"
            className="inline-flex items-center rounded-full bg-red px-8 py-3 font-display text-base font-bold text-white underline underline-offset-4 press hover:-translate-y-0.5 md:text-lg"
          >
            {a.childPolicy}
          </Link>
        </div>
      </section>

      {/* Team */}
      {team.length > 0 && (
        <section id="team" className="scroll-mt-32 bg-paper section-y">
          <div className="container-site">
            <Reveal className="text-center">
              <h2 className="font-display text-3xl font-bold md:text-4xl">{a.team.title}</h2>
            </Reveal>
            <ScrollRow className="mt-12 gap-5 md:gap-8" labels={{ prev: a.team.prev, next: a.team.next }}>
              {team.map((member, i) => (
                <li
                  key={member.id}
                  className="w-[calc((100%-1.25rem)/2)] shrink-0 snap-start md:w-[calc((100%-4rem)/3)] lg:w-[calc((100%-6rem)/4)]"
                >
                  <Reveal scroll={(i % 4) * 0.12}>
                    <TeamCard member={member} />
                  </Reveal>
                </li>
              ))}
            </ScrollRow>
          </div>
        </section>
      )}

      {/* Partners */}
      <section className="container-site section-y">
        <h2 className="text-center font-body text-xl font-semibold text-[#6a6a6a] md:text-2xl">{t.partnersTitle}</h2>
        <div className="mt-10">
          <PartnerLogos partners={allSponsors(PARTNERS)} />
        </div>
      </section>

      <QuestionsBand
        title={dict.footer.questions.title}
        body={dict.footer.questions.body}
        cta={dict.footer.questions.cta}
        href="/faq"
      />
    </PageTransition>
  );
}
