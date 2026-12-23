export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  platform: "email" | "github" | "linkedin" | "phone";
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  breakdown?: string;
}

export interface ProfileConfig {
  name: string;
  role: string;
  greeting: string;
  headline: string;
  heroDescription: string;
  avatar: {
    name: string;
    title: string;
    imageUrl?: string;
    palette: {
      hair: string;
      skin: string;
      jacket: string;
      shirt: string;
      eyes: string;
      accent: string;
    };
  };
  about: {
    heading: string;
    summary: string;
    focusTags: string[];
    experience: ExperienceItem[];
  };
  contact: {
    headline: string;
    supportingText: string;
    closingLine: string;
    email: string;
    ctaLabel: string;
    socials: SocialLink[];
  };
}

/**
 * Centralized profile configuration populated from Rhythm Shesha's resume.
 */
export const profile: ProfileConfig = {
  name: "Rhythm Shesha",
  role: "Software Developer · Flutter & Dart",
  greeting: "HEY, I'M RHYTHM SHESHA",
  headline: "BUILDING DIGITAL WORLDS, ONE IDEA AT A TIME.",
  heroDescription:
    "Software Developer with 1.5+ years of experience building production cross-platform Android and iOS apps with Flutter, Dart, Firebase, and REST APIs.",
  avatar: {
    name: "Rhythm Shesha",
    title: "Indore, India",
    palette: {
      hair: "#1E1B2E",
      skin: "#F2C6A0",
      jacket: "#0F766E",
      shirt: "#E2E8F0",
      eyes: "#34D399",
      accent: "#38BDF8",
    },
  },
  about: {
    heading: "EVERY GREAT WORLD STARTS WITH A SINGLE BLOCK.",
    summary:
      "I'm a Software Developer from Indore, India with 1.5+ years of professional experience building production Flutter apps for Android and iOS with RESTful APIs, Razorpay payments, street map integrations, Firebase, and Node.js, backed by a B.Tech in CSE (2026) from Shri Vaishnav Vidyapeeth Vishwavidyalaya.",
    focusTags: ["Flutter & Dart", "REST APIs & Firebase", "Razorpay & Node.js"],
    experience: [
      {
        id: "niladri-tech",
        company: "Niladri Tech Solutions",
        role: "Software Developer",
        duration: "1 Year 1 Month",
        breakdown: "6 Months Software Developer Intern · 7 Months Full Time",
      },
      {
        id: "btspl-broom-boom",
        company: "BTSPL - Broom Boom",
        role: "Junior Application Developer",
        duration: "5 Months",
      },
    ],
  },
  contact: {
    headline: "EVERY WORLD HAS A NEXT ADVENTURE.",
    supportingText: "Have an idea or mobile app worth building? Let's connect.",
    closingLine: "CRAFTED WITH CREATIVITY. BUILT ONE BLOCK AT A TIME.",
    email: "rhythm.shesha@gmail.com",
    ctaLabel: "SEND EMAIL",
    socials: [
      {
        id: "email",
        label: "Email",
        handle: "rhythm.shesha@gmail.com",
        href: "mailto:rhythm.shesha@gmail.com?subject=Let's%20Connect",
        platform: "email",
      },
      {
        id: "github",
        label: "GitHub",
        handle: "github.com/rhythm100504",
        href: "https://github.com/rhythm100504",
        platform: "github",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/rhythm-shesha-a3a14b321",
        href: "https://www.linkedin.com/in/rhythm-shesha-a3a14b321",
        platform: "linkedin",
      },
      {
        id: "phone",
        label: "Phone",
        handle: "+91-99933-99926",
        href: "tel:+919993399926",
        platform: "phone",
      },
    ],
  },
};
