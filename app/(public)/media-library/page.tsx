import type { Metadata } from "next";
import Link from "next/link";
import { GameController } from "@phosphor-icons/react/dist/ssr";
import { getNewsPosts, getPodcastEpisodes } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { NewsExplorer } from "@/components/NewsExplorer";
import { YouTubePlayer } from "@/components/YouTubePlayer";
import { EpisodePager } from "@/components/EpisodePager";
import { ProgramJumpNav } from "@/components/ProgramJumpNav";
import { QuestionsBand } from "@/components/QuestionsBand";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.mediaLibrary.metaTitle };
}

const GAMES_URL = "https://game.stemcambodia.ngo/homepage";
const pad = (n: number) => String(n).padStart(2, "0");

// News, then Podcast, then Games
export default async function MediaLibraryPage() {
  const [posts, episodes, { dict }] = await Promise.all([getNewsPosts(), getPodcastEpisodes(), getDictionary()]);
  const m = dict.mediaLibrary;
  const t = dict.podcast;
  const nav = dict.header.nav;
  // newest episode featured
  const [latest, ...rest] = episodes;

  return (
    <PageTransition>
      {/* Title + section tabs */}
      <section className="container-site pt-12 md:pt-16">
        <Reveal className="text-center">
          <h1 className="font-display text-3xl font-bold md:text-5xl">{m.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-navy/70 md:text-lg">{m.intro}</p>
        </Reveal>
        <div className="mt-10 flex justify-center border-b border-navy/10 pb-4">
          <ProgramJumpNav
            named
            label={m.tabsLabel}
            items={[
              { id: "news", title: nav.news },
              { id: "podcast", title: nav.podcast },
              { id: "games", title: nav.games },
            ]}
          />
        </div>
      </section>

      {/* News */}
      <section id="news" className="container-site scroll-mt-32 pb-16 pt-14 md:scroll-mt-36 md:pb-24 md:pt-20">
        {posts.length === 0 ? (
          <>
            <h2 className="text-center font-display text-3xl font-bold md:text-5xl">{dict.news.whatsNew}</h2>
            <p className="mt-8 text-center text-navy/60">{dict.news.empty}</p>
          </>
        ) : (
          <NewsExplorer posts={posts} dict={dict.news} common={dict.common} />
        )}
      </section>

      {/* Podcast */}
      <section id="podcast" className="scroll-mt-32 bg-paper py-16 md:scroll-mt-36 md:py-24">
        <div className="container-site">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">{t.title}</h2>
          </Reveal>

          {latest && (
            <Reveal delay={0.1}>
              <article className="mt-12 grid items-center gap-8 rounded-3xl bg-white p-5 shadow-[0_30px_60px_-36px_rgb(5_19_59/0.55)] ring-1 ring-navy/10 md:mt-16 md:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
                <div className="order-last lg:order-first">
                  <span className="inline-block rounded-full bg-red px-3 py-0.5 text-xs font-bold text-white">
                    {t.episode} {pad(latest.order)}
                  </span>
                  <h3 className="mt-4 font-body text-xl font-bold md:text-2xl">{latest.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed md:text-justify md:text-base">{latest.description}</p>
                </div>
                <YouTubePlayer videoId={latest.videoId} title={latest.title} sizes="(max-width: 1024px) 100vw, 620px" />
              </article>
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="mt-20 md:mt-24">
              <Reveal>
                <h3 className="font-display text-3xl font-bold md:text-4xl">{t.moreEpisodes}</h3>
              </Reveal>
              <EpisodePager
                episodes={rest}
                labels={{ episode: t.episode, page: t.page, previous: t.previous, next: t.next }}
              />
            </div>
          )}

          {/* Invite to be a guest */}
          <Reveal className="relative mx-auto mt-20 max-w-2xl pb-3 pr-3 md:mt-24">
            <span aria-hidden className="absolute inset-0 left-3 top-3 rounded-3xl bg-navy" />
            <div className="relative rounded-3xl bg-white px-6 py-10 text-center ring-1 ring-navy/10 md:px-12">
              <h3 className="font-display text-2xl font-bold">{t.guest.title}</h3>
              <p className="mx-auto mt-4 max-w-md text-base text-navy/70">{t.guest.body}</p>
              <Link
                href="/get-involved#contact"
                className="mt-6 inline-flex h-10 items-center rounded-full bg-navy px-6 text-sm font-bold uppercase text-white press hover:-translate-y-0.5 hover:bg-blue"
              >
                {t.guest.cta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Games */}
      <section id="games" className="container-site scroll-mt-32 py-16 md:scroll-mt-36 md:py-24">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-5xl">{m.gamesTitle}</h2>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <a
            href={GAMES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-3xl border border-navy/15 transition hover:border-navy/40"
          >
            <div className="relative aspect-video overflow-hidden bg-navy/5">
              {/* preview */}
              <iframe
                src={GAMES_URL}
                title={m.gamesTitle}
                loading="lazy"
                tabIndex={-1}
                aria-hidden
                sandbox="allow-scripts allow-same-origin"
                className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
              />
            </div>
            <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row md:px-8 md:text-left">
              <p className="text-base text-navy/70 md:text-lg">{m.gamesBody}</p>
              <span className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-navy px-6 text-sm font-bold uppercase text-white transition group-hover:bg-blue">
                <GameController size={20} weight="fill" />
                {m.gamesCta}
              </span>
            </div>
          </a>
        </Reveal>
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
