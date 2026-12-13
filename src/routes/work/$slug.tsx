import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/lib/data/projects";
import { series } from "@/lib/data/series";
import { getAvailability } from "@/lib/data/availability";
import { useSiteArt } from "@/lib/art-context";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/work/$slug")({
  component: WorkPage,
  loader: ({ params }) => {
    const work = projects.find((p) => p.slug === params.slug);
    if (!work) throw notFound();
    const belongingSeries = series.find((s) => s.workSlugs.includes(work.slug));
    const availability = getAvailability(work.slug);
    const related = projects
      .filter((p) => p.slug !== work.slug && p.category === work.category)
      .slice(0, 3);
    return { work, series: belongingSeries, availability, related };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.work.title} · notquite` },
      { name: "description", content: loaderData?.work.line },
    ],
  }),
});

function WorkPage() {
  const { work, series: s, availability, related } = Route.useLoaderData();
  const { src } = useSiteArt();

  return (
    <main>
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <img
              src={src(work.slug, work.image)}
              alt={work.title}
              className="w-full rounded-lg object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.65rem] tracking-[0.32em] text-muted uppercase">
              work
            </p>
            <h1 className="font-display mt-3 text-4xl text-fg italic md:text-5xl">
              {work.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-fg/90">{work.line}</p>

            <dl className="mt-10 space-y-4 text-sm">
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted">Year</dt>
                <dd>{work.year}</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted">Series</dt>
                <dd>
                  {s ? (
                    <Link to="/series/$slug" params={{ slug: s.slug }} className="underline-offset-4 hover:underline">
                      {s.title}
                    </Link>
                  ) : (
                    work.category
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted">Availability</dt>
                <dd className="font-mono text-[0.65rem] tracking-[0.14em] uppercase">{availability.replace("_", " ")}</dd>
              </div>
            </dl>

            <div className="mt-10">
              <Link
                to="/acquire"
                className="inline-flex h-12 items-center rounded-lg bg-fg px-6 text-sm tracking-[0.14em] text-bg uppercase"
              >
                Enquire about this work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border px-5 py-16 md:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-[0.65rem] tracking-[0.32em] text-muted uppercase">
              related
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} to="/work/$slug" params={{ slug: r.slug }} className="group">
                  <img
                    src={src(r.slug, r.image)}
                    alt={r.title}
                    className="aspect-[4/5] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <p className="mt-3 font-display text-lg italic">{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
