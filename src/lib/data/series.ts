export type SeriesId = "unfinished-cut" | "ritual-without-crew" | "looking-back";

export type Series = {
  id: SeriesId;
  title: string;
  slug: string;
  statement: string;
  rules: string;
  provenance: string;
  heroSlug: string;
  workSlugs: string[];
};

export const series: Series[] = [
  {
    id: "unfinished-cut",
    title: "The Unfinished Cut",
    slug: "the-unfinished-cut",
    statement:
      "Every frame is a scene the edit almost cut. These works keep the moment just before the cut lands — the corridor that loops, the identity that fractures, the thought that dresses itself differently each time you look.",
    rules:
      "Single dominant gesture held in suspension. Soft glitch or double exposure as the only disruption. No resolved ending. Palette of bone, ink, antique gold, cool moonlight.",
    provenance:
      "These stills began as prompt worlds that refused to settle. The final selection keeps the frames where the system (and the maker) hesitated longest. Authorship lives in the choice of what not to resolve.",
    heroSlug: "brb-overthinking",
    workSlugs: [
      "brb-overthinking",
      "breaking-of-quiet",
      "hide-fracture-reveal",
      "celestial-script",
      "when-the-signal-fails",
      "two-lives-one-cut",
    ],
  },
  {
    id: "ritual-without-crew",
    title: "Ritual Without Crew",
    slug: "ritual-without-crew",
    statement:
      "Eleven seconds. No crew. No flights. A product, a garment, or a place is allowed to inhabit a world that already exists. The film does not sell. It seduces by simply staying in the room.",
    rules:
      "Object or garment as the only actor. Natural light or single practical source. Motion limited to the object’s own logic. No human presence unless the body is already leaving the frame.",
    provenance:
      "These are the commercial stills that passed the same selection gate as the pure art works. The brief is always three words. What remains after the product leaves is the world that held it. That residue is the authorship.",
    heroSlug: "paris-quiet-luxury",
    workSlugs: [
      "paris-quiet-luxury",
      "blue-reset",
      "tumbler-ritual",
      "villa-light",
      "after-hours",
      "the-suit-that-stayed",
      "galaxy-bodice",
      "crystal-atelier",
    ],
  },
  {
    id: "looking-back",
    title: "Looking Back",
    slug: "looking-back",
    statement:
      "The image starts looking. Mirrors, faces, and surfaces that refuse to stay passive. You glance once; something glances back a fraction later. The question is no longer who is watching whom.",
    rules:
      "Direct or near-direct gaze, or a surface that implies one. Slight temporal offset. High detail on skin, chrome, or water that can hold a reflection. Colour that feels slightly wrong for the light source.",
    provenance:
      "These works come from the same prompt architecture as the rest of the reel, but the final frames were chosen only when the image appeared to notice the viewer. If it does not look back, it does not stay.",
    heroSlug: "beauty-in-ache",
    workSlugs: [
      "beauty-in-ache",
      "the-beauty-issue",
      "coral-signal",
      "holiday-protocol",
      "gold-dust-dress",
    ],
  },
];

export function getSeries(slug: string) {
  return series.find((s) => s.slug === slug);
}
