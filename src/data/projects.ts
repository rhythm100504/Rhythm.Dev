export type ProjectCategory = "Mobile App" | "Mobility" | "Website";

export type IslandBiome =
  | "futuristic"
  | "castle"
  | "laboratory"
  | "minimal"
  | "village"
  | "nether";

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  islandBiome: IslandBiome;
  techStack: string[];
  screenshot?: string;
  liveUrl?: string;
  githubUrl?: string;
  statusLabel?: string;
  featured: boolean;
  accentColor: string;
}

/**
 * Real production projects from Rhythm Shesha's resume.
 */
export const projects: ProjectItem[] = [
  {
    id: "goat-app",
    name: "GOAT - Go Out And Train",
    description:
      "Live gym attendance and rewards Flutter app with Firebase Auth, wallet, and leaderboards.",
    category: "Mobile App",
    islandBiome: "futuristic",
    techStack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    liveUrl: "https://gooutandtrain.com",
    featured: false,
    accentColor: "#38BDF8",
  },
  {
    id: "nirnayak-news",
    name: "Nirnayak News (App & Web)",
    description:
      "News website and Flutter app with real-time Firestore delivery, admin panel, and e-paper reader.",
    category: "Mobile App",
    islandBiome: "castle",
    techStack: ["Flutter", "Dart", "Firebase", "Web"],
    liveUrl: "https://nirnayaknews.com/",
    featured: false,
    accentColor: "#F59E0B",
  },
  {
    id: "yokaizen",
    name: "Yokaizen",
    description:
      "Interactive anime and quest Flutter platform live on the App Store and Google Play.",
    category: "Mobile App",
    islandBiome: "nether",
    techStack: ["Flutter", "Dart", "Android", "iOS"],
    liveUrl: "https://yokaizen.com",
    featured: true,
    accentColor: "#E11D48",
  },
  {
    id: "broom-boom-cabs",
    name: "Broom Boom Cabs",
    description:
      "Production Flutter cab booking app with live trip tracking, Razorpay payments, and street map API.",
    category: "Mobility",
    islandBiome: "laboratory",
    techStack: ["Flutter", "Dart", "REST APIs", "Razorpay", "Street Map API"],
    statusLabel: "Production App",
    featured: false,
    accentColor: "#F43F5E",
  },
  {
    id: "txigo",
    name: "Txigo",
    description:
      "Production Flutter travel booking app with REST APIs, booking sync, and Razorpay payments.",
    category: "Mobility",
    islandBiome: "village",
    techStack: ["Flutter", "Dart", "REST APIs", "Razorpay", "Street Map API"],
    statusLabel: "Production App",
    featured: false,
    accentColor: "#10B981",
  },
  {
    id: "mahakal-bhasma-aarti",
    name: "Mahakal Bhasma Aarti",
    description:
      "Devotional website for Mahakaleshwar Bhasma Aarti archives and temple information.",
    category: "Website",
    islandBiome: "minimal",
    techStack: ["Web", "Archives", "Temple Info"],
    liveUrl: "https://mahakalbhasmaarti.com",
    featured: false,
    accentColor: "#34D399",
  },
  {
    id: "snacky-nuts",
    name: "Snacky Nuts",
    description:
      "Official brand and product storefront website for Snacky Nuts.",
    category: "Website",
    islandBiome: "futuristic",
    techStack: ["Web", "Storefront", "Responsive UI"],
    liveUrl: "https://www.snackynuts.com/",
    featured: false,
    accentColor: "#F59E0B",
  },
];
