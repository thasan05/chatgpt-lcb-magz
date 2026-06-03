import type { MagazineDraft } from "./types";

const people = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80"
];

export const initialDraft: MagazineDraft = {
  cover: {
    title: "Link to Thrive",
    subtitle: "Stories, sessions, and builders shaping Bangladesh's professional future.",
    edition: "Issue 01 · LCB Magazine",
    date: "June 2026",
    tagline: "Bangladesh's first LinkedIn-based professional community",
    logoText: "LCB",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
  },
  theme: {
    template: "modern-tech",
    primary: "#0A66C2",
    accent: "#00C2FF",
    surface: "#061829",
    typeScale: "editorial",
    format: "A4",
    mode: "light"
  },
  contributors: [
    { id: "c1", name: "Sadia Akter Ananna", designation: "Campus Lead", company: "University of Dhaka", avatar: people[0], linkedin: "https://linkedin.com" },
    { id: "c2", name: "Md. Yasin Islam", designation: "Social Media Lead", company: "LinkedIn Community Bangladesh", avatar: people[1], linkedin: "https://linkedin.com" },
    { id: "c3", name: "Farjana Yeasmin Rimi", designation: "Executive, Communication", company: "LCB Central Team", avatar: people[2], linkedin: "https://linkedin.com" }
  ],
  sections: [
    {
      id: "s1",
      type: "longform",
      category: "The Story",
      title: "Where ambition finds its people",
      subtitle: "How LCB turns networking into a nationwide movement for young professionals.",
      author: { id: "c2", name: "Md. Yasin Islam", designation: "Social Media Lead", company: "LinkedIn Community Bangladesh", avatar: people[1], linkedin: "https://linkedin.com" },
      readingTime: "4 min read",
      tags: ["Community", "Professional Growth", "Leadership"],
      quotes: ["We don't do meetups. We move together."],
      highlights: ["24K+ members", "40+ campus leads", "192+ career sessions"],
      images: [
        { id: "i1", src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80", alt: "Community workshop", caption: "LCB members learning in public", aspect: "landscape" }
      ],
      body: "LCB started with a simple belief: Bangladesh's next generation deserves a professional community built around growth, opportunity, and connection. Today it has become a movement where students, founders, creators, and future leaders learn in public, build together, and open doors for one another. The strongest communities are not only built by events; they are built by rituals, trust, recognition, and a shared language of progress. Across campuses and cities, LCB creates practical bridges between student life and corporate readiness through sessions, stories, mentorship, and visible examples of leadership."
    },
    {
      id: "s2",
      type: "event",
      category: "Event Recap",
      title: "Campus Leads Summit · Vol. 02",
      subtitle: "A strategy lab for the people carrying the movement across Bangladesh.",
      author: { id: "c3", name: "Farjana Yeasmin Rimi", designation: "Executive, Communication", company: "LCB Central Team", avatar: people[2], linkedin: "https://linkedin.com" },
      readingTime: "3 min read",
      tags: ["Events", "Campus Leads", "Dhaka"],
      quotes: ["Leadership becomes real when it is practiced with people."],
      highlights: ["Hybrid gathering", "Leadership labs", "Quarterly roadmap"],
      images: [
        { id: "i2", src: "https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=900&q=80", alt: "Audience", aspect: "landscape" },
        { id: "i3", src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80", alt: "Team discussion", aspect: "landscape" },
        { id: "i4", src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80", alt: "Workshop", aspect: "landscape" },
        { id: "i5", src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80", alt: "Campus community", aspect: "landscape" }
      ],
      body: "The summit brought campus representatives into one room to align on community standards, content systems, program design, and member experience. Instead of a passive conference, the format encouraged each lead to map problems, pitch rituals, and design initiatives that can be repeated across universities. The result is a clearer operating model for a stronger national network."
    },
    {
      id: "s3",
      type: "interview",
      category: "Member Spotlight",
      title: "Building confidence through visible work",
      subtitle: "A conversation about learning, contribution, and the courage to connect.",
      author: { id: "c1", name: "Sadia Akter Ananna", designation: "Campus Lead", company: "University of Dhaka", avatar: people[0], linkedin: "https://linkedin.com" },
      readingTime: "5 min read",
      tags: ["Spotlight", "Personal Branding", "Growth"],
      quotes: ["LCB gave me the courage to speak up and the confidence to connect.", "A professional brand begins with consistent contribution."],
      highlights: ["Member journey", "Practical confidence", "Public learning"],
      images: [
        { id: "i6", src: people[0], alt: "Featured member portrait", caption: "Sadia Akter Ananna", aspect: "portrait" }
      ],
      body: "For many students, professional networking feels distant and intimidating. The member spotlight series reframes that experience by showing growth as a set of small, repeatable actions: introduce yourself, share what you learn, ask better questions, and support others publicly. In this conversation, Sadia describes how community practice helped her build confidence beyond the classroom. Her story reflects a larger truth inside LCB: opportunity becomes easier to access when people can see your effort, values, and voice."
    }
  ]
};
