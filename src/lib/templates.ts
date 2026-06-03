import type { MagazineTemplateId } from "./types";

export const magazineTemplates: Record<MagazineTemplateId, { name: string; description: string; palette: string[]; personality: string }> = {
  "corporate-editorial": {
    name: "Corporate Editorial",
    description: "Premium LinkedIn-blue business magazine with sharp grids and executive polish.",
    palette: ["#0A66C2", "#061829", "#F8FBFF"],
    personality: "Executive, trustworthy, polished"
  },
  "modern-tech": {
    name: "Modern Tech Magazine",
    description: "Gradient-rich youth-tech aesthetic with glass cards, code-like grids, and crisp hierarchy.",
    palette: ["#0A66C2", "#00C2FF", "#111827"],
    personality: "Fast, digital, future-ready"
  },
  "event-recap": {
    name: "Event Recap",
    description: "Photo-first layouts for summits, sessions, campus programs, and nationwide activations.",
    palette: ["#0077B5", "#12B886", "#EEF6FF"],
    personality: "Energetic, social, documentary"
  },
  "interview-spotlight": {
    name: "Interview Spotlight",
    description: "Quote-led pages with cinematic portraits, pull quotes, and contributor authority.",
    palette: ["#061829", "#0A66C2", "#FACC15"],
    personality: "Human, thoughtful, iconic"
  },
  "community-highlights": {
    name: "Community Highlights",
    description: "Modular digest layouts for wins, testimonials, galleries, and member momentum.",
    palette: ["#0A66C2", "#7C3AED", "#ECFEFF"],
    personality: "Inclusive, vibrant, celebratory"
  },
  "member-stories": {
    name: "Member Stories",
    description: "Warm editorial storytelling for student journeys, career growth, and transformation.",
    palette: ["#0F766E", "#0A66C2", "#FFF7ED"],
    personality: "Personal, aspirational, warm"
  },
  "monthly-newsletter": {
    name: "Monthly Newsletter",
    description: "Structured issue format for recurring updates, announcements, and leader notes.",
    palette: ["#0A66C2", "#334155", "#FFFFFF"],
    personality: "Clear, repeatable, concise"
  },
  "achievement-showcase": {
    name: "Achievement Showcase",
    description: "Heroic award-style pages for milestones, recognitions, and impact reporting.",
    palette: ["#061829", "#0A66C2", "#F59E0B"],
    personality: "Bold, prestigious, memorable"
  }
};
