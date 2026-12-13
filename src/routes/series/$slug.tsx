import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getSeries } from "@/lib/data/series";
import { projects } from "@/lib/data/projects";
import { getAvailability } from "@/lib/data/availability";
import { useSiteArt } from "@/lib/art-context";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/series/$slug")({
  component: SeriesPage,
  loader: ({ params }) => {
    const s = getSeries(params.slug);
    if (!s) throw notFound();
    const works = s.workSlugs
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter(Boolean);
    return { series: s, works };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.series.title} · notquite` },
      {
        name: "description",
        content: loaderData?.series.statement.slice(0, 160),
      },
    ],
  }),
});

function SeriesPage() {
  const { series: s, works } = Route.useLoaderData();
  const { src } = useSiteArt();
  const hero = projects.find((p) => p.slug === s.heroSlug);

  return (
    <main>
      {hero && (
        <section className="relative min-h-[70svh] overflow-hidden">
          <img
            src={src(hero.slug, hero.image)}
            alt={hero.title}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
          <div className="relative mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-end px-5 pb-16 md:px-8">
            <p className="font-mono text-[0.65rem] tracking-[0.32em] text-accent uppercase">
              series
            </p>
            <h1 className="font-display mt-4 text-5xl text-fg italic md:text-7xl">
              {s.title}
            </h1>
          </div>
        </section>
      )}

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-fg/90">{s.statement}</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
                Visual rules
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.rules}</p>
            </div>
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
                Provenance
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.provenance}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[0.65rem] tracking-[0.32em] text-muted uppercase">
            selected works
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {works.map((work) =>
              work ? (
                <Link key={work.slug} to="/work/$slug" params={{ slug: work.slug }} className="group">
                  <article>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                      <img
                        src={src(work.slug, work.image)}
                        alt={work.title}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="font-display mt-4 text-xl text-fg italic">{work.title}</h3>
                    <p className="mt-2 text-sm text-muted">{work.line}</p>
                    <p className="mt-2 font-mono text-[0.6rem] tracking-[0.16em] text-subtle uppercase">
                      {getAvailability(work.slug).replace("_", " ")}
                    </p>
                  </article>
                </Link>
              ) : null
            )}
          </div>

          <div className="mt-16 border-t border-border pt-12 text-center">
            <Link
              to="/acquire"
              className="inline-flex h-12 items-center rounded-lg bg-fg px-8 text-sm tracking-[0.14em] text-bg uppercase"
            >
              Acquire / Licence / Commission
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
