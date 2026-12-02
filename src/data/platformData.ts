export interface FeatureCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  iconName: string;
  uiView: 'pt' | 'workspace' | 'media' | 'social' | 'dev' | 'automation';
  bullets: string[];
}

export const FEATURES_DATA: FeatureCard[] = [
  {
    id: "coaching",
    title: "Personal Training & Coaching",
    subtitle: "From training block to session sheet",
    description: "A training block brings weekly goals, exercises and session notes into one plan. Explore a three-day split and preview its export summary.",
    tag: "Fitness Studio",
    iconName: "Dumbbell",
    uiView: "pt",
    bullets: [
      "Switch between push, pull and lower-body sessions",
      "Review sets, repetitions and effort targets",
      "Preview a sample training sheet"
    ]
  },
  {
    id: "workspace",
    title: "Intelligent Workspace",
    subtitle: "Project context across sessions",
    description: "Project notes and preferences give the next session a starting point. Search a small collection of sample records to see how context is organized.",
    tag: "Core Workspace",
    iconName: "Layout",
    uiView: "workspace",
    bullets: [
      "Browse preferences and active project notes",
      "Filter records by key or value",
      "Inspect a sample cache entry"
    ]
  },
  {
    id: "media",
    title: "Creative & Media Studio",
    subtitle: "One brief, several formats",
    description: "See how the same training journal reads as a vertical story, a portrait post and a landscape banner.",
    tag: "Creative Studio",
    iconName: "Clapperboard",
    uiView: "media",
    bullets: [
      "Switch between three aspect ratios",
      "Compare headline styles",
      "Inspect the composition at each size"
    ]
  },
  {
    id: "social-comms",
    title: "Social & Unified Communications",
    subtitle: "From inquiry to reply",
    description: "Follow a sample conversation from a short question to a reply grounded in the workspace.",
    tag: "Communications",
    iconName: "Share2",
    uiView: "social",
    bullets: [
      "Choose a coaching, media or project inquiry",
      "Read the prepared reply alongside the message",
      "Trace the reply back to a studio example"
    ]
  },
  {
    id: "projects-dev",
    title: "Projects & Software Factory",
    subtitle: "From change to review",
    description: "Step through an illustrative verification run to see where a developer would check a change before accepting it.",
    tag: "Development",
    iconName: "Code2",
    uiView: "dev",
    bullets: [
      "Start a simulated check sequence",
      "Follow type checks and sample test results",
      "See when a change is ready for review"
    ]
  },
  {
    id: "automations",
    title: "Everyday Automations",
    subtitle: "Finding the right document",
    description: "Explore how an index can bring agreements, invoices and shared folders into a single view.",
    tag: "Automations",
    iconName: "Zap",
    uiView: "automation",
    bullets: [
      "Browse a synthetic document index",
      "Filter by document category",
      "Read a short summary of each result"
    ]
  }
];

export const JOURNEY_MILESTONES = {
  activeToday: [
    {
      title: "Coaching plans and project memory",
      desc: "The private workspace stores project notes and turns structured training plans into PDF and DOCX coaching sheets. The public demo lets you inspect the session data behind a sheet."
    },
    {
      title: "Six working browser demos",
      desc: "Visitors can inspect a session, search sample notes, change a layout, compare replies, simulate checks and filter documents. Each studio starts with a fresh sample when opened."
    },
    {
      title: "Desktop and mobile previews",
      desc: "The workspace gallery shows how a multi-column desktop layout translates to a compact mobile view."
    }
  ],
  engineering: [
    {
      title: "Checking exports before reporting success",
      desc: "Generating a coaching sheet takes two steps. The document engine writes the file, then checks its presence and format signature before offering the download."
    },
    {
      title: "Keeping private data out of a public demo",
      desc: "This React and TypeScript site keeps synthetic records in the browser. Vite builds static files, so exploring a workflow never needs access to the private application."
    },
    {
      title: "Adapting studio controls to small screens",
      desc: "A wide training sheet and a tall story preview need different amounts of space. Each inspector scrolls within the available viewport while its close control stays within reach."
    }
  ]
};
