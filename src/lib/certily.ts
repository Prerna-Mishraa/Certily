export const AGE_GROUPS = [
  { label: "Pre-elementary", cls: "bg-[#FF6B4A] text-white" },
  { label: "Elementary", cls: "bg-[#FDB92F] text-[#3B2A00]" },
  { label: "Middle School", cls: "bg-[#14B8A6] text-white" },
  { label: "High School", cls: "bg-[#2F6BFF] text-white" },
  { label: "College & Universities", cls: "bg-[#8B5CF6] text-white" },
  { label: "Professional", cls: "bg-[#0F5C4A] text-white" },
];

export const IDEA_CARDS = [
  {
    kicker: "01 · Skill-based learning",
    title: "Learn real skills by doing",
    body: "Every certification builds named skills (coding, data, AI, design, safety) through live classes and a project learners make themselves.",
    bg: "from-[#6D5DF8] to-[#5B4CF5]",
  },
  {
    kicker: "02 · Certified by Certifier",
    title: "Prove it with a verifiable certificate",
    body: "Pass, and your certificate is issued via Certifier as a verifiable digital credential you can share on LinkedIn or in a portfolio.",
    bg: "from-[#2F6BFF] to-[#1E4FD0]",
  },
  {
    kicker: "03 · Personalised Tutor",
    title: "Supported at your own pace",
    body: "A Personalised Tutor gives guidance and support that adapts to each learner's pace, between and beyond the live classes.",
    bg: "from-[#F25C3B] to-[#D9363E]",
  },
];

export const AGE_CARDS = [
  { id: "pre-elementary", label: "Pre-elementary", badge: "Nursery–K-2",
    desc: "Pattern/algorithm artefacts, block project, safety role-play, robot/AI awareness.",
    tags: ["Pattern & sequencing", "Block coding", "Digital safety", "AI awareness"],
    accent: "#FF6B4A", ink: "#C2410C", tint: "#FFEDE8", badgeText: "#FFFFFF" },
  { id: "elementary", label: "Elementary", badge: "Grades 3-5",
    desc: "Coding project, data story, prototype, AI experiment, AI safety defence.",
    tags: ["Coding games", "Data detective", "Robotics & sensors", "Responsible GenAI"],
    accent: "#FDB92F", ink: "#92400E", tint: "#FFF4D6", badgeText: "#3B2A00" },
  { id: "middle", label: "Middle School", badge: "Grades 6-8",
    desc: "Python project, data notebook, AI experiment, prototype, threat model.",
    tags: ["Python", "Data thinking", "How AI works", "Cyber safety"],
    accent: "#14B8A6", ink: "#0F766E", tint: "#DDF7F3", badgeText: "#FFFFFF" },
  { id: "high", label: "High School", badge: "Grades 9-12",
    desc: "Software repository, ML/data/GenAI evidence and capstone defence.",
    tags: ["Software engineering", "Machine learning", "Generative AI", "Data science"],
    accent: "#2F6BFF", ink: "#1D4ED8", tint: "#E3ECFF", badgeText: "#FFFFFF" },
  { id: "college", label: "College & Uni", badge: "Postsecondary",
    desc: "Technical/policy portfolios, reproducible evidence and viva.",
    tags: ["ML foundations", "Data engineering", "Deep learning", "AI governance"],
    accent: "#8B5CF6", ink: "#6D28D9", tint: "#EEE7FF", badgeText: "#FFFFFF" },
  { id: "professional", label: "Professional", badge: "Adults, leaders & educators",
    desc: "Use-case, workflow/product/risk/teaching portfolio.",
    tags: ["AI literacy", "Prompt design", "No-code automation", "AI product & risk"],
    accent: "#0F5C4A", ink: "#0F5C4A", tint: "#DDEFE9", badgeText: "#FFFFFF" },
];

export const STEPS = [
  {
    num: "1",
    title: "Choose an age group & skill",
    body: "Pick from six age groups and five certifications in each. Start with one, or plan a pathway.",
    color: "#C2410C",
    showChips: true,
  },
  {
    num: "2",
    title: "Learn live for 6 weeks",
    body: "Three 45-minute live classes a week, short self-paced practice, and a Personalised Tutor adapting to your pace.",
    color: "#2F54EB",
    showChips: false,
  },
  {
    num: "3",
    title: "Build a project, earn a certificate",
    body: "Make and present a real artefact. Pass, and get a verifiable certificate issued via Certifier.",
    color: "#7C3AED",
    showChips: false,
  },
];

export const JOURNEY = [
  { id: "pre-elementary", label: "Pre-elementary", grade: "Nursery–K-2", color: "#FF6B4A", text: "#FFFFFF",
    skills: ["Patterns & sequencing", "Block coding", "Digital safety", "AI awareness"] },
  { id: "elementary", label: "Elementary", grade: "Grades 3-5", color: "#FDB92F", text: "#3B2A00",
    skills: ["Coding games", "Data detective", "Robotics & sensors", "Responsible GenAI"] },
  { id: "middle", label: "Middle School", grade: "Grades 6-8", color: "#14B8A6", text: "#FFFFFF",
    skills: ["Python", "Data literacy", "How AI works", "Cyber safety"] },
  { id: "high", label: "High School", grade: "Grades 9-12", color: "#2F6BFF", text: "#FFFFFF",
    skills: ["Software engineering", "Machine learning", "Generative AI", "Data science"] },
  { id: "college", label: "College & Uni", grade: "Postsecondary", color: "#8B5CF6", text: "#FFFFFF",
    skills: ["ML foundations", "Data engineering", "Deep learning", "AI governance"] },
  { id: "professional", label: "Professional", grade: "Adults, leaders & educators", color: "#0F5C4A", text: "#FFFFFF",
    skills: ["AI literacy", "Prompt design", "No-code automation", "AI product & risk"] },
];

export const MAKES = [
  { badge: "Pre-elementary · P1", caption: "Picture algorithm", color: "#FF6B4A", text: "#FFFFFF" },
  { badge: "Elementary · E1", caption: "Block-coded game", color: "#FDB92F", text: "#3B2A00" },
  { badge: "Middle School · M2", caption: "Data story & chart", color: "#14B8A6", text: "#FFFFFF" },
  { badge: "Middle/High · M4, E3", caption: "Sensor prototype", color: "#14B8A6", text: "#FFFFFF" },
  { badge: "High School · H5", caption: "Capstone defence", color: "#2F6BFF", text: "#FFFFFF" },
  { badge: "Professional · P8", caption: "AI workflow & SOP", color: "#0F5C4A", text: "#FFFFFF" },
];


export type AgePage = {
  label: string;
  range: string;
  title: string;
  body: string;
  chips: string[];
  certCard: { title: string; sub: string };
  seoTitle: string;
  seoDescription: string;
};


export const AGE_PAGES: Record<string, AgePage> = {
  "pre-elementary": {
    label: "Pre-elementary",
    range: "Nursery–K-2",
    title: "Playful coding and AI awareness for Nursery to K-2",
    body: "Little learners start with stories, songs and patterns, long before any screen time is needed. Across five certifications they learn to give instructions, spot patterns, use devices kindly and safely, and notice where AI shows up in everyday life. Live facilitators lead every class, and AI awareness is taught without model training or child accounts.",
    chips: ["Nursery–K-2", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
    certCard: { title: "5 skill certifications", sub: "P1 to P5 · 20 hours each" },
    seoTitle: "Coding & AI Awareness for Nursery–K-2",
    seoDescription:
      "Playful, safe first steps in patterns, block coding, robotics and AI awareness. Five 20-hour certifications for the youngest learners.",
  },
};


export type AgeSkills = {
  title: string;
  intro: string;
  accent: string;
  badgeText: string;
  items: { code: string; title: string; body: string }[];
};

// Skill tiles for each age page (same slugs as AGE_PAGES).
export const AGE_SKILLS: Record<string, AgeSkills> = {
  "pre-elementary": {
    title: "Five skills for Nursery–K-2",
    intro: "One skill per certification. Each tile links to the full certification below.",
    accent: "#FF7A59",
    badgeText: "#3B1300",
    items: [
      { code: "P1", title: "Patterns & algorithms", body: "Build sequencing, patterns and instructions through play." },
      { code: "P2", title: "Block coding", body: "Introduce screen-based coding through stories and animation." },
      { code: "P3", title: "Digital safety", body: "Develop safe, kind and purposeful device use." },
      { code: "P4", title: "Robotics & logic", body: "Use programmable toys or simulations to practise logic." },
      { code: "P5", title: "AI awareness", body: "Introduce AI awareness without model training or child accounts." },
    ],
  },
};
