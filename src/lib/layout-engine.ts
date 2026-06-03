import type { LayoutDecision, MagazineSection } from "./types";

const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export function decideLayout(section: MagazineSection): LayoutDecision {
  const words = wordCount(section.body);
  const imageCount = section.images.length;
  const quoteDensity = section.quotes.length / Math.max(1, Math.ceil(words / 220));

  if (section.type === "event" || imageCount >= 4) {
    return {
      style: imageCount >= 6 ? "mosaic" : "photo-heavy",
      columns: 2,
      imageTreatment: "mosaic",
      quoteWeight: quoteDensity > 1 ? "strong" : "subtle",
      density: words > 700 ? "packed" : "balanced",
      reason: "Photo-rich event content receives a mosaic system to create momentum without leaving awkward white space."
    };
  }

  if (section.type === "interview" || quoteDensity >= 1.25) {
    return {
      style: "quote-focus",
      columns: 2,
      imageTreatment: "rail",
      quoteWeight: "dominant",
      density: "airy",
      reason: "Interview-style copy and frequent quotes are promoted into a portrait rail with dominant pull quotes."
    };
  }

  if (section.type === "announcement" || words < 320) {
    return {
      style: "minimal",
      columns: 1,
      imageTreatment: imageCount ? "bleed" : "inline",
      quoteWeight: "subtle",
      density: "airy",
      reason: "Short announcements get a minimal poster layout with strong hierarchy and generous breathing room."
    };
  }

  if (section.type === "showcase") {
    return {
      style: "showcase",
      columns: 2,
      imageTreatment: "hero",
      quoteWeight: "strong",
      density: "balanced",
      reason: "Achievements need a heroic showcase composition that balances recognition, proof, and narrative."
    };
  }

  return {
    style: "newspaper",
    columns: words > 900 ? 3 : 2,
    imageTreatment: imageCount > 1 ? "rail" : "hero",
    quoteWeight: quoteDensity > 0.7 ? "strong" : "subtle",
    density: words > 1200 ? "packed" : "balanced",
    reason: "Long-form editorial content is balanced with newspaper columns, drop caps, and image rhythm."
  };
}

export function estimateReadingTime(body: string) {
  return `${Math.max(1, Math.round(wordCount(body) / 220))} min read`;
}
