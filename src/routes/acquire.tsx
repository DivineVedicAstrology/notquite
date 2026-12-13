import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { ContactSection } from "@/components/contact-section";

export const Route = createFileRoute("/acquire")({
  component: AcquirePage,
  head: () => ({
    meta: [
      { title: "Acquire · notquite" },
      {
        name: "description",
        content:
          "Some images should remain yours. Digital editions, commissions, and commercial licensing.",
      },
    ],
  }),
});

function AcquirePage() {
  return (
    <main>
      <section className="px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[0.65rem] tracking-[0.32em] text-muted uppercase">
            acquire
          </p>
          <h1 className="font-display mt-4 text-5xl text-fg italic md:text-7xl">
            Some images should remain yours.
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-muted">
            Original stills, limited series, and commissioned visual worlds. Not UGC. Not a test film. A finished cut that remains unfinished.
          </p>
        </div>
      </section>

      <section className="border-t border-border px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-fg italic">Collect a work</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Selected authored stills from the three series. Digital editions or prints where available. Scarcity is deliberate.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl text-fg italic">Commission a world</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              A work or short series developed around your concept. Same selection gate. Same unfinished logic.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl text-fg italic">Licence an existing work</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Existing artwork licensed for defined uses. Media, territory, duration, and exclusivity are clarified before any quote.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl text-fg italic">Put a product inside one</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              For brands. The existing founder path remains open: three words, three frames, eleven seconds.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-xl text-center">
          <Link
            to="/#contact"
            className="inline-flex h-12 items-center rounded-lg bg-fg px-8 text-sm tracking-[0.14em] text-bg uppercase"
          >
            Ask about a work
          </Link>
          <p className="mt-6 text-xs text-muted">
            Or open the <Link to="/founders" className="underline-offset-4 hover:underline">founder book</Link> for brand UGC.
          </p>
        </div>
      </section>

      <ContactSection />
      <SiteFooter />
    </main>
  );
}
