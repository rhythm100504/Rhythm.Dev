export type SkillCategory =
  | "Languages"
  | "Frontend & Mobile"
  | "Backend & APIs"
  | "Cloud & Tools";

export interface SkillItem {
  id: string;
  name: string;
  shortCode: string;
  category: SkillCategory;
  craftRecipe: string[];
  accentColor: string;
}

/**
 * Centralized technical skills inventory from Rhythm Shesha's resume.
 */
export const skills: SkillItem[] = [
  {
    id: "dart",
    name: "Dart",
    shortCode: "DT",
    category: "Languages",
    craftRecipe: ["OOP", "Strong Types", "Async"],
    accentColor: "#38BDF8",
  },
  {
    id: "oop",
    name: "OOP",
    shortCode: "OO",
    category: "Languages",
    craftRecipe: ["Classes", "Patterns", "Clean Code"],
    accentColor: "#FACC15",
  },
  {
    id: "flutter",
    name: "Flutter",
    shortCode: "FL",
    category: "Frontend & Mobile",
    craftRecipe: ["Dart", "Widgets", "Android & iOS"],
    accentColor: "#22D3EE",
  },
  {
    id: "state-management",
    name: "State Mgmt",
    shortCode: "SM",
    category: "Frontend & Mobile",
    craftRecipe: ["UI State", "API Sync", "Widgets"],
    accentColor: "#34D399",
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortCode: "ND",
    category: "Backend & APIs",
    craftRecipe: ["JavaScript", "REST", "Realtime"],
    accentColor: "#4ADE80",
  },
  {
    id: "expressjs",
    name: "Express.js",
    shortCode: "EX",
    category: "Backend & APIs",
    craftRecipe: ["Node.js", "Routes", "Middleware"],
    accentColor: "#E2E8F0",
  },
  {
    id: "rest-apis",
    name: "RESTful APIs",
    shortCode: "API",
    category: "Backend & APIs",
    craftRecipe: ["JSON", "Endpoints", "Sync"],
    accentColor: "#60A5FA",
  },
  {
    id: "razorpay",
    name: "Razorpay",
    shortCode: "RZ",
    category: "Backend & APIs",
    craftRecipe: ["Gateway", "Checkout", "Webhooks"],
    accentColor: "#38BDF8",
  },
  {
    id: "street-map",
    name: "Street Map API",
    shortCode: "MAP",
    category: "Backend & APIs",
    craftRecipe: ["Geodata", "Tracking", "Routes"],
    accentColor: "#FB923C",
  },
  {
    id: "auth",
    name: "JWT & Google Auth",
    shortCode: "JWT",
    category: "Backend & APIs",
    craftRecipe: ["Tokens", "Google Sign-In", "OAuth"],
    accentColor: "#A78BFA",
  },
  {
    id: "firebase",
    name: "Firebase",
    shortCode: "FB",
    category: "Cloud & Tools",
    craftRecipe: ["Auth", "Messaging", "Hosting"],
    accentColor: "#F59E0B",
  },
  {
    id: "firestore",
    name: "Cloud Firestore",
    shortCode: "FS",
    category: "Cloud & Tools",
    craftRecipe: ["NoSQL", "Realtime", "Sync"],
    accentColor: "#FBBF24",
  },
  {
    id: "mysql",
    name: "MySQL",
    shortCode: "SQL",
    category: "Cloud & Tools",
    craftRecipe: ["Tables", "Queries", "Relations"],
    accentColor: "#60A5FA",
  },
  {
    id: "git",
    name: "Git & GitHub",
    shortCode: "GIT",
    category: "Cloud & Tools",
    craftRecipe: ["Workflows", "Reviews", "CI"],
    accentColor: "#F43F5E",
  },
  {
    id: "postman",
    name: "Postman",
    shortCode: "PM",
    category: "Cloud & Tools",
    craftRecipe: ["Requests", "JSON", "Debugging"],
    accentColor: "#FB923C",
  },
  {
    id: "android-studio",
    name: "Android Studio",
    shortCode: "AS",
    category: "Cloud & Tools",
    craftRecipe: ["Emulators", "Builds", "SDLC"],
    accentColor: "#34D399",
  },
];
