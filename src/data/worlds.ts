export interface WorldStop {
  id: string;
  navLabel: string;
  islandName: string;
  biomeLabel: string;
  coords: string;
  skyFrom: string;
  skyTo: string;
  accentColor: string;
  showInNav: boolean;
}

export const worldStops: WorldStop[] = [
  {
    id: "spawn",
    navLabel: "Home",
    islandName: "Spawn Island",
    biomeLabel: "Sky Overworld · Dawn",
    coords: "0 · 128 · 0",
    skyFrom: "#0B1D3A",
    skyTo: "#1E5B88",
    accentColor: "#34D399",
    showInNav: true,
  },
  {
    id: "about",
    navLabel: "About",
    islandName: "Home Island",
    biomeLabel: "Golden Sunset Meadow",
    coords: "140 · 116 · -80",
    skyFrom: "#1E1B3A",
    skyTo: "#7C3E2A",
    accentColor: "#F59E0B",
    showInNav: true,
  },
  {
    id: "skills",
    navLabel: "Skills",
    islandName: "Crafting Island",
    biomeLabel: "Artisan Sky Forge",
    coords: "290 · 134 · 45",
    skyFrom: "#0F223D",
    skyTo: "#1E4E68",
    accentColor: "#38BDF8",
    showInNav: true,
  },
  {
    id: "projects",
    navLabel: "Projects",
    islandName: "Creative Islands",
    biomeLabel: "Floating Archipelago",
    coords: "460 · 148 · -120",
    skyFrom: "#0B162C",
    skyTo: "#1B3B5A",
    accentColor: "#22D3EE",
    showInNav: true,
  },
  {
    id: "redstone",
    navLabel: "Experiments",
    islandName: "Redstone Island",
    biomeLabel: "High-Voltage Tech Lab",
    coords: "640 · 108 · 90",
    skyFrom: "#1A0D18",
    skyTo: "#3B1522",
    accentColor: "#F43F5E",
    showInNav: true,
  },
  {
    id: "achievements",
    navLabel: "Achievements",
    islandName: "Achievement Island",
    biomeLabel: "Aurora Trophy Hall",
    coords: "810 · 162 · -30",
    skyFrom: "#0D1B2A",
    skyTo: "#1A3644",
    accentColor: "#FACC15",
    showInNav: true,
  },
  {
    id: "nether",
    navLabel: "Featured",
    islandName: "Nether Island",
    biomeLabel: "Crimson Portal Dimension",
    coords: "1024 · 72 · 666",
    skyFrom: "#16060E",
    skyTo: "#4C0A24",
    accentColor: "#FB7185",
    showInNav: false,
  },
  {
    id: "contact",
    navLabel: "Contact",
    islandName: "End Island",
    biomeLabel: "Starlit Void Frontier",
    coords: "1280 · 64 · 0",
    skyFrom: "#070410",
    skyTo: "#1B0B36",
    accentColor: "#C084FC",
    showInNav: true,
  },
];
