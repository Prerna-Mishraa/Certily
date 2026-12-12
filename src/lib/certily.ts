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
  ink?: string;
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


export type AgeCert = {
  code: string;
  title: string;
  purpose: string;
  modules: string[];
  outcomes?: string;
  skills: string[];
  evidence: string;
  forWho: string;
  prerequisites: string;
};

export type AgeCerts = {
  eyebrow: string;
  stage: string; // stage id used by the learning page
  title: string;
  intro: string;
  hours: string;
  time: string;
  toPass: string;
  accent: string;
  ink: string;
  tint: string;
  line: string;
  badgeText: string;
  pathwayBg?: string;
  items: AgeCert[];
  pathway: { eyebrow: string; title: string; body: string; button: string };
};

// Full certification cards for each age page (same slugs as AGE_PAGES).
export const AGE_CERTS: Record<string, AgeCerts> = {
  "pre-elementary": {
    eyebrow: "Pre-elementary",
    stage: "pre-elementary",
    title: "All five Pre-elementary certifications, in full",
    intro:
      "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
    hours: "20 h · 6 weeks",
    time: "20 h: 14 live · 4 self-paced · 2 project",
    toPass: "Rubric ≥ 70% + responsible-use check",
    accent: "#FF7A59",
    ink: "#C2410C",
    tint: "#FFEDE8",
    line: "#FFD9CC",
    badgeText: "#3B1300",
    items: [
      {
        code: "P1",
        title: "Playful Algorithms and Patterns",
        purpose: "Build sequencing, patterns and instructions through play.",
        modules: [
          "Stories, songs and patterns",
          "Unplugged algorithms and sorting",
          "Inputs, outputs and cause/effect",
          "Team challenge and reflection",
        ],
        outcomes: "Sequence instructions; identify patterns; explain input/output; collaborate.",
        skills: ["Early years reasoning", "Computational thinking", "Digital readiness"],
        evidence: "Picture algorithm, sorting task, oral explanation.",
        forWho: "Nursery–K-2",
        prerequisites: "None",
      },
      {
        code: "P2",
        title: "Creative Coding with Blocks",
        purpose: "Introduce screen-based coding through stories and animation.",
        modules: [
          "Sprites, scenes and events",
          "Sequences and loops",
          "Conditions, messages and debugging",
          "Create and present a mini story/game",
        ],
        skills: ["Early programming", "Logic", "Creativity", "Communication"],
        evidence: "Working block project, annotated sequence, show-and-tell.",
        forWho: "K-1 to K-2",
        prerequisites: "Basic device use",
      },
      {
        code: "P3",
        title: "Digital Safety and Smart Devices",
        purpose: "Develop safe, kind and purposeful device use.",
        modules: [
          "Device parts and safe handling",
          "Privacy, passwords and asking for help",
          "Smart assistants, robots and human choice",
          "Safety poster and role-play",
        ],
        skills: ["Digital citizenship", "Online safety", "Human agency"],
        evidence: "Safe-use routine, role-play, poster.",
        forWho: "Nursery–K-2",
        prerequisites: "None",
      },
      {
        code: "P4",
        title: "Early Robotics and Logic",
        purpose: "Use programmable toys or simulations to practise logic.",
        modules: [
          "Robot commands and routes",
          "Sensors, movement and outputs",
          "Loops and simple conditions",
          "Obstacle-course challenge",
        ],
        skills: ["Inputs/outputs", "Algorithms", "Physical computing"],
        evidence: "Robot route, explanation, observation.",
        forWho: "K-2",
        prerequisites: "P1 recommended",
      },
      {
        code: "P5",
        title: "AI Around Us: People, Pictures and Voices",
        purpose: "Introduce AI awareness without model training or child accounts.",
        modules: [
          "Where children see AI",
          "Pictures, voices and recommendations",
          "What machines do well and badly",
          "Human check and reflection",
        ],
        skills: ["Picture sort", "Oral explanation", "Teacher observation"],
        evidence: "Sort examples into human/machine/robot; explain checking.",
        forWho: "K-2",
        prerequisites: "P1 recommended",
      },
    ],
    pathway: {
      eyebrow: "Full pathway",
      title: "All five Pre-elementary certifications",
      body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
      button: "See the pathway",
    },
  },
};


export type AgeExtras = {
  hoursTitle: string;
  faqTitle: string;
  faqs: { q: string; a: string; tbc?: boolean }[];
  next: {
    title: string;
    body: string;
    primary: { label: string; to: string; search?: Record<string, string>; hash?: string };
    secondary: { label: string; to: string };
  };
};

// Hours strip title, FAQ and "next step" banner for each age page.
export const AGE_EXTRAS: Record<string, AgeExtras> = {
  "pre-elementary": {
    hoursTitle: "About 3¼ hours a week, plus your Personalised Tutor",
    faqTitle: "Pre-elementary questions",
    faqs: [
      {
        q: "Can we take just one Pre-elementary certification?",
        a: "Yes. Each one can be completed on its own, with its own outcome, artefact and certificate issued via Certifier.",
      },
      {
        q: "Which certification should we start with?",
        a: "The recommended order is P1 → choose P2/P3 → choose P4/P5. Prerequisites are listed on every certification card above.",
      },
      {
        q: "How much time does it take each week?",
        a: "Three 45-minute live classes a week for six weeks, plus about 40 minutes of self-paced work and a 30-minute milestone clinic in Week 3.",
      },
      {
        q: "How is it assessed?",
        a: "A common rubric: understanding 25%, application 30%, responsible practice 20%, communication 15%, reflection 10%. The pass mark is 70% plus a responsible-use check.",
      },
      {
        q: "Is there a Personalised Tutor?",
        a: "Yes: personalised guidance and support that adapts to each learner’s pace. Format and access details:",
        tbc: true,
      },
    ],
    next: {
      title: "Ready for Elementary next?",
      body: "When a learner outgrows Pre-elementary, the Elementary certifications are the next step up.",
      primary: { label: "Explore Elementary", to: "/learning", search: { stage: "elementary" }, hash: "courses-section" },
      secondary: { label: "Talk to an advisor", to: "/contact" },
    },
  },
};


// Elementary age page (/ai-courses/elementary)
AGE_PAGES["elementary"] = {
  label: "Elementary",
  range: "Grades 3–5",
  title: "Coding and AI classes for kids in Grades 3–5",
  body: "Children in Grades 3–5 move from following instructions to designing their own. They code stories and games, investigate real data, build sensor-driven inventions, train a no-code AI model and learn to check what generative AI tells them. Every certification ends with a project they present.",
  chips: ["Grades 3–5", "5 certifications", "20 hours each", "6 weeks each", "100-hour pathway"],
  certCard: { title: "5 skill certifications", sub: "E1 to E5 · 20 hours each" },
  seoTitle: "Coding & AI Classes for Kids, Grades 3–5",
  seoDescription:
    "Live coding, data, robotics and AI classes for Grades 3–5. Build games and sensor projects, learn to check generative AI, and earn certificates.",
};


// Elementary skill tiles
AGE_SKILLS["elementary"] = {
  title: "Five skills for Grades 3–5",
  intro: "One skill per certification. Each tile links to the full certification below.",
  accent: "#FDB92F",
  badgeText: "#3B2A00",
  ink: "#9A5B00",
  items: [
    { code: "E1", title: "Coding games & stories", body: "Strengthen block coding and computational thinking." },
    { code: "E2", title: "Data & digital citizenship", body: "Build data literacy, privacy and source-checking habits." },
    { code: "E3", title: "Robotics & sensors", body: "Apply coding to physical systems and engineering design." },
    { code: "E4", title: "How machines learn", body: "Explain data, patterns, predictions and model limitations." },
    { code: "E5", title: "Responsible GenAI", body: "Use generative tools critically, safely and creatively." },
  ],
};


// Elementary certification cards
AGE_CERTS["elementary"] = {
  eyebrow: "Elementary",
  stage: "elementary",
  title: "All five Elementary certifications, in full",
  intro:
    "Purpose, modules, skills, assessment evidence and prerequisites for each one. Every certification can be bought on its own and ends with its own certificate, issued via Certifier.",
  hours: "20 h · 6 weeks",
  time: "20 h: 14 live · 4 self-paced · 2 project",
  toPass: "Rubric ≥ 70% + responsible-use check",
  accent: "#FDB92F",
  ink: "#9A5B00",
  tint: "#FFF4D6",
  line: "#F6E2A8",
  badgeText: "#3B2A00",
  pathwayBg: "#FFF8E1",
  items: [
    {
      code: "E1",
      title: "Coding Stories, Games and Animations",
      purpose: "Strengthen block coding and computational thinking.",
      modules: [
        "Events, loops and variables",
        "Conditions, messages and functions",
        "Debugging and user feedback",
        "Original game/story project",
      ],
      skills: ["Programming", "Algorithms", "Decomposition", "Creativity"],
      evidence: "Working program, algorithm, debugging log.",
      forWho: "Grades 3–5",
      prerequisites: "P2 or equivalent",
    },
    {
      code: "E2",
      title: "Data Detectives and Digital Citizenship",
      purpose: "Build data literacy, privacy and source-checking habits.",
      modules: [
        "Data types and collection",
        "Sorting, charts and patterns",
        "Privacy, consent and misinformation",
        "Team investigation and presentation",
      ],
      skills: ["Data literacy", "Safety", "Communication", "Responsible technology"],
      evidence: "Dataset, chart, source-check and privacy pledge.",
      forWho: "Grades 3–5",
      prerequisites: "Basic spreadsheet or coding",
    },
    {
      code: "E3",
      title: "Young Inventors: Robotics and Sensors",
      purpose: "Apply coding to physical systems and engineering design.",
      modules: [
        "Circuits, sensors and actuators",
        "Control logic and decision rules",
        "Design, build and test",
        "Prototype challenge and reflection",
      ],
      skills: ["Physical computing", "Design thinking", "Systems"],
      evidence: "Prototype/simulator, system diagram, test table.",
      forWho: "Grades 3–5",
      prerequisites: "E1 recommended",
    },
    {
      code: "E4",
      title: "AI Explorers: Learning from Data",
      purpose: "Explain data, patterns, predictions and model limitations.",
      modules: [
        "Examples of classification",
        "Training examples and labels",
        "Predictions, errors and fairness",
        "No-code model experiment",
      ],
      skills: ["AI/ML learning", "Representation", "Data", "Societal impact"],
      evidence: "Model experiment, error log, concept map.",
      forWho: "Grades 3–5",
      prerequisites: "E2 recommended",
    },
    {
      code: "E5",
      title: "Responsible Generative AI for Learners",
      purpose: "Use generative tools critically, safely and creatively.",
      modules: [
        "Prompts and generated patterns",
        "Checking and hallucinations",
        "Attribution, privacy and inclusion",
        "Human-reviewed creative artefact",
      ],
      skills: ["AI literacy", "Media literacy", "Ethics", "Human-centred design"],
      evidence: "Prompt journal, verification checklist, final artefact.",
      forWho: "Grades 4–5",
      prerequisites: "E2 recommended; teacher mediated",
    },
  ],
  pathway: {
    eyebrow: "Full pathway",
    title: "All five Elementary certifications",
    body: "100 hours, five certificates (each issued via Certifier) and a category completion badge.",
    button: "See the pathway",
  },
};