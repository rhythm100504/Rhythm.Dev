export type AchievementTier = "Task" | "Goal" | "Challenge";

export interface AchievementItem {
  id: string;
  title: string;
  category: "Certification" | "Milestone" | "Engineering" | "Education";
  tier: AchievementTier;
  meta: string;
  accentColor: string;
}

/**
 * Verified achievements, education, and experience milestones from Rhythm Shesha's resume.
 */
export const achievements: AchievementItem[] = [
  {
    id: "nvidia-6g",
    title: "NVIDIA 6G Developer Program",
    category: "Certification",
    tier: "Challenge",
    meta: "NVIDIA Developer",
    accentColor: "#76B900",
  },
  {
    id: "tcs-hackquest",
    title: "TCS HackQuest Season 10 Finalist",
    category: "Milestone",
    tier: "Challenge",
    meta: "Finalist",
    accentColor: "#FACC15",
  },
  {
    id: "nirnayak-release",
    title: "Nirnayak News App Launch",
    category: "Engineering",
    tier: "Goal",
    meta: "Concept to Release",
    accentColor: "#38BDF8",
  },
  {
    id: "goat-live",
    title: "GOAT Live App Integrations",
    category: "Engineering",
    tier: "Goal",
    meta: "UI & REST APIs",
    accentColor: "#34D399",
  },
  {
    id: "mahakal-web",
    title: "mahakalbhasmaarti.com",
    category: "Milestone",
    tier: "Task",
    meta: "Devotional Web Archive",
    accentColor: "#A78BFA",
  },
  {
    id: "btech-cse",
    title: "B.Tech, Computer Science Engineering",
    category: "Education",
    tier: "Challenge",
    meta: "SVVV Indore · 2026",
    accentColor: "#FB7185",
  },
  {
    id: "industry-experience",
    title: "Niladri Tech & BTSPL - Broom Boom",
    category: "Milestone",
    tier: "Goal",
    meta: "1.5+ Years Flutter Dev",
    accentColor: "#2DD4BF",
  },
];
