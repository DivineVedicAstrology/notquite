import { Link } from "@tanstack/react-router";

const series = [
  {
    id: "unfinished-cut",
    slug: "the-unfinished-cut",
    title: "The Unfinished Cut",
    statement:
      "Every frame is a scene the edit almost cut. These works keep the moment just before the cut lands — the corridor that loops, the identity that fractures, the thought that dresses itself differently each time you look.",
    rules: "Single dominant gesture held in suspension. Soft glitch or double exposure as the only disruption. No resolved ending.",
    provenance:
      "These stills began as prompt worlds that refused to settle. The final selection keeps the frames where the system (and the maker) hesitated longest. Authorship lives in the choice of what not to resolve.",
  },
  {
    id: "ritual-without-crew",
    slug: "ritual-without-crew",
    title: "Ritual Without Crew",
    statement:
      "Eleven seconds. No crew. No flights. A product, a garment, or a place is allowed to inhabit a world that already exists. The film does not sell. It seduces by simply staying in the room.",
    rules: "Object or garment as the only actor. Natural light or single practical. Motion limited to the object’s own logic.",
    provenance:
      "These are the commercial stills that passed the same selection gate as the pure art works. The brief is always three words. What remains after the product leaves is the world that held it.",
  },
  {
    id: "looking-back",
    slug: "looking-back",
    title: "Looking Back",
    statement:
      "The image starts looking. Mirrors, faces, and surfaces that refuse to stay passive. You glance once; something glances back a fraction later. The question is no longer who is watching whom.",
    rules: "Direct or near-direct gaze, or a surface that implies one. Slight temporal offset. High detail on skin, chrome, or water.",
    provenance:
      "The final frames were chosen only when the image appeared to notice the viewer. If it does not look back, it does not stay.",
  },
];

export function SeriesSection() {
  return (
    <section id="series" className="scroll-mt-24 border-t border-border px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-[0.65rem] tracking-[0.32em] text-muted uppercase">
          the series
        </p>
        <h2 className="font-display mt-3 pr-2 text-3xl text-fg italic md:text-6xl">
          three worlds, not one reel.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          The reel is the archive. These are the rooms inside it. Each series has a rule, a selection logic, and a reason it remains unfinished.
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {series.map((s) => (
            <article key={s.id} className="border-t border-border pt-8">
              <h3 className="font-display text-2xl text-fg italic md:text-3xl">
                {s.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-fg/90">{s.statement}</p>
              <p className="mt-6 font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
                Visual rules
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.rules}</p>
              <p className="mt-6 font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
                Provenance
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.provenance}</p>
              <Link
                to="/series/$slug"
                params={{ slug: s.slug }}
                className="mt-6 inline-flex items-center font-mono text-[0.62rem] tracking-[0.18em] text-fg uppercase underline-offset-4 hover:underline"
              >
                Enter the series →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <p className="font-mono text-[0.65rem] tracking-[0.32em] text-muted uppercase">
            for collectors and commissioners
          </p>
          <h3 className="font-display mt-3 text-3xl text-fg italic md:text-5xl">
            a finished cut that remains unfinished.
          </h3>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Original stills, limited series, and commissioned visual worlds. Not UGC. Not a test film.
          </p>
          <Link
            to="/acquire"
            className="mt-8 inline-flex items-center font-mono text-[0.65rem] tracking-[0.22em] text-fg uppercase underline-offset-4 hover:underline"
          >
            Enter the acquisition room →
          </Link>
        </div>
      </div>
    </section>
  );
}
