export interface NowEntry {
  id: string;
  heading: string;
  description: string | string[];
}

export const NOW_META = {
  eyebrow: "Now",
  updatedLabel: "Updated December 2026 · Mumbai",
  headline: "What I’m up to right now.",
  subtitle:
    "A living snapshot of what currently has my focus — built to change as seasons, projects, and curiosities shift.",
};

/**
 * Edit, add, or reorder entries below to update /now without touching UI code.
 * Every entry renders as an independent, cleanly separated editorial block.
 */
export const NOW_ENTRIES: NowEntry[] = [
  {
    id: "project",
    heading: "Data Centre Project",
    description:
      "Building out my bare-metal private cloud and home data centre — turning dedicated hardware into an isolated compute environment with Proxmox virtualization, OpenZFS storage, and WireGuard networking.",
  },
  {
    id: "responsibility",
    heading: "Student Council",
    description:
      "Stepping into active Student Council work as Treasurer at FCRIT as planning begins for our upcoming college fest — organizing budgets, vendor workflows, and excited to help pull together an unforgettable edition.",
  },
  {
    id: "trip",
    heading: "Gujarat Trip",
    description:
      "Planning an upcoming trip in Gujarat — taking a short break away from terminals and dashboards to travel, explore new places, and reset.",
  },
  {
    id: "reading",
    heading: "Reading",
    description: "Economics in One Lesson by Henry Hazlitt.",
  },
  {
    id: "watching",
    heading: "Anime",
    description: "Jujutsu Kaisen.",
  },
];
