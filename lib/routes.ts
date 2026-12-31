export function journeyHref(slug: string) {
  return `/journeys/${slug}/`;
}

export function lineHref(slug: string) {
  return `/lines/${slug}/`;
}

export function textHref(slug: string) {
  return `/texts/${slug}/`;
}

/** A text opened from a journey, so the page can offer the next stop. */
export function journeyStopHref(textSlug: string, journeySlug: string) {
  return `/texts/${textSlug}/?journey=${journeySlug}`;
}
