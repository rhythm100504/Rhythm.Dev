export interface RedstoneExperiment {
  id: string;
  code: string;
  title: string;
  summary: string;
  techTags: string[];
  defaultPowered: boolean;
}

/**
 * Key production engineering integrations from Rhythm Shesha's experience.
 */
export const experiments: RedstoneExperiment[] = [
  {
    id: "razorpay-flows",
    code: "CIRCUIT-01",
    title: "Razorpay Payment Gateways",
    summary:
      "Third-party Razorpay checkout flows built for Broom Boom Cabs, Txigo, and client mobile apps.",
    techTags: ["Razorpay", "Flutter", "REST APIs"],
    defaultPowered: true,
  },
  {
    id: "street-map-tracking",
    code: "CIRCUIT-02",
    title: "Street Map & Live Trip Tracking",
    summary:
      "Real-time location tracking, booking updates, and route visuals powered by Street Map APIs.",
    techTags: ["Street Map API", "Dart", "Realtime"],
    defaultPowered: true,
  },
  {
    id: "firebase-auth-sync",
    code: "CIRCUIT-03",
    title: "Firebase Auth & Cloud Messaging",
    summary:
      "Email, Google Sign-In, JWT auth, Cloud Firestore sync, and push notifications across Android & iOS.",
    techTags: ["Firebase", "Firestore", "JWT"],
    defaultPowered: false,
  },
  {
    id: "admin-epaper-systems",
    code: "CIRCUIT-04",
    title: "Admin Panels & E-Paper Reader",
    summary:
      "Content review workflows, letterhead generation, ride/driver panels, and Syncfusion PDF e-paper viewing.",
    techTags: ["Node.js", "Flutter", "Syncfusion PDF"],
    defaultPowered: false,
  },
];
