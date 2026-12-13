export const AVAILABILITY_STATES = [
  "AVAILABLE",
  "EDITION_OPEN",
  "LICENCE_AVAILABLE",
  "COMMISSION_REFERENCE",
  "ARCHIVE",
  "NOT_AVAILABLE",
] as const;

export type AvailabilityState = (typeof AVAILABILITY_STATES)[number];

export const availability: Record<string, AvailabilityState> = {
  "brb-overthinking": "AVAILABLE",
  "breaking-of-quiet": "AVAILABLE",
  "hide-fracture-reveal": "LICENCE_AVAILABLE",
  "beauty-in-ache": "AVAILABLE",
  "paris-quiet-luxury": "COMMISSION_REFERENCE",
  "celestial-script": "AVAILABLE",
  "blue-reset": "COMMISSION_REFERENCE",
  "the-suit-that-stayed": "COMMISSION_REFERENCE",
  "galaxy-bodice": "LICENCE_AVAILABLE",
  "coral-signal": "AVAILABLE",
  "gold-dust-dress": "AVAILABLE",
  "when-the-signal-fails": "ARCHIVE",
  "two-lives-one-cut": "AVAILABLE",
};

export function getAvailability(slug: string): AvailabilityState {
  return availability[slug] ?? "AVAILABLE";
}
