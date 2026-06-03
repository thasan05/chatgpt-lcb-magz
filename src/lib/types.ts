export type MagazineTemplateId =
  | "corporate-editorial"
  | "modern-tech"
  | "event-recap"
  | "interview-spotlight"
  | "community-highlights"
  | "member-stories"
  | "monthly-newsletter"
  | "achievement-showcase";

export type SectionType = "longform" | "event" | "interview" | "announcement" | "gallery" | "showcase";
export type LayoutStyle = "newspaper" | "photo-heavy" | "quote-focus" | "minimal" | "mosaic" | "showcase";

export interface MagazineImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  aspect?: "portrait" | "landscape" | "square" | "wide";
}

export interface Contributor {
  id: string;
  name: string;
  designation: string;
  company: string;
  avatar: string;
  linkedin: string;
}

export interface MagazineSection {
  id: string;
  type: SectionType;
  category: string;
  title: string;
  subtitle: string;
  author: Contributor;
  body: string;
  quotes: string[];
  highlights: string[];
  tags: string[];
  images: MagazineImage[];
  readingTime?: string;
}

export interface MagazineDraft {
  cover: {
    title: string;
    subtitle: string;
    edition: string;
    date: string;
    tagline: string;
    image: string;
    logoText: string;
  };
  theme: {
    template: MagazineTemplateId;
    primary: string;
    accent: string;
    surface: string;
    typeScale: "compact" | "editorial" | "poster";
    format: "A4" | "web";
    mode: "light" | "dark";
  };
  contributors: Contributor[];
  sections: MagazineSection[];
}

export interface LayoutDecision {
  style: LayoutStyle;
  columns: 1 | 2 | 3;
  imageTreatment: "hero" | "rail" | "mosaic" | "bleed" | "inline";
  quoteWeight: "subtle" | "strong" | "dominant";
  density: "airy" | "balanced" | "packed";
  reason: string;
}
