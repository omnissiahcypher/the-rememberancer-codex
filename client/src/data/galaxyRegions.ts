// Warhammer 40K Galaxy Regions & Territories
// Named region labels and faction territory polygons, keyed to era IDs from galaxyData.ts
// Coordinates normalized 0-1: x: 0=galactic west, 1=galactic east; y: 0=galactic north, 1=galactic south

// ─────────────────────────────────────────────────────────────
// INTERFACES
// ─────────────────────────────────────────────────────────────

export interface GalaxyRegion {
  id: string;
  name: string;
  x: number;           // 0-1 normalized
  y: number;           // 0-1 normalized
  fontSize: number;    // relative scale 0.5-1.5
  color: string;       // hex
  /** Era IDs during which this label is shown. Use [-1] for always visible. */
  showInEras: number[];
}

export interface FactionTerritory {
  factionId: string;                              // matches faction ids from galaxyData.ts
  eraRanges: { startEra: number; endEra: number }[]; // when this territory is active (-1 = ongoing)
  points: { x: number; y: number }[];            // polygon vertices (normalized 0-1)
  opacity: number;                                // 0-1
  label?: string;                                 // optional display override
}

// ─────────────────────────────────────────────────────────────
// NAMED GALAXY REGIONS
// showInEras: [-1] = always visible across all eras
// ─────────────────────────────────────────────────────────────

export const galaxyRegions: GalaxyRegion[] = [
  // ── Major Warp Rifts ──────────────────────────────────────
  {
    id: "eye_of_terror",
    name: "Eye of Terror",
    x: 0.38,
    y: 0.32,
    fontSize: 1.2,
    color: "#c73030",
    showInEras: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "maelstrom",
    name: "The Maelstrom",
    x: 0.55,
    y: 0.45,
    fontSize: 1.0,
    color: "#a030a0",
    showInEras: [-1],
  },
  {
    id: "cicatrix_maledictum",
    name: "Cicatrix Maledictum",
    x: 0.50,
    y: 0.40,
    fontSize: 1.3,
    color: "#ff4040",
    showInEras: [12, 13],
  },

  // ── Strategic Corridors & Gates ───────────────────────────
  {
    id: "cadian_gate",
    name: "Cadian Gate",
    x: 0.42,
    y: 0.31,
    fontSize: 0.85,
    color: "#c8b870",
    showInEras: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "nachmund_gauntlet",
    name: "Nachmund Gauntlet",
    x: 0.46,
    y: 0.34,
    fontSize: 0.8,
    color: "#d4a843",
    showInEras: [12, 13],
  },

  // ── Segmentum-level regions ───────────────────────────────
  {
    id: "segmentum_solar",
    name: "Segmentum Solar",
    x: 0.50,
    y: 0.50,
    fontSize: 0.9,
    color: "#d4a843",
    showInEras: [-1],
  },
  {
    id: "imperium_nihilus",
    name: "Imperium Nihilus",
    x: 0.40,
    y: 0.18,
    fontSize: 1.1,
    color: "#6060a0",
    showInEras: [12, 13],
  },
  {
    id: "imperium_sanctus",
    name: "Imperium Sanctus",
    x: 0.55,
    y: 0.60,
    fontSize: 1.1,
    color: "#d4a843",
    showInEras: [12, 13],
  },

  // ── Named Sectors & Subsectors ────────────────────────────
  {
    id: "gothic_sector",
    name: "Gothic Sector",
    x: 0.45,
    y: 0.28,
    fontSize: 0.75,
    color: "#c8b870",
    showInEras: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "calixis_sector",
    name: "Calixis Sector",
    x: 0.35,
    y: 0.22,
    fontSize: 0.75,
    color: "#c8b870",
    showInEras: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "scarus_sector",
    name: "Scarus Sector",
    x: 0.40,
    y: 0.25,
    fontSize: 0.7,
    color: "#c8b870",
    showInEras: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "sabbat_worlds_region",
    name: "Sabbat Worlds",
    x: 0.22,
    y: 0.40,
    fontSize: 0.85,
    color: "#c8b870",
    showInEras: [7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "octarius_region",
    name: "Octarius Sector",
    x: 0.65,
    y: 0.60,
    fontSize: 0.85,
    color: "#aa6030",
    showInEras: [7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "damocles_gulf",
    name: "Damocles Gulf",
    x: 0.80,
    y: 0.55,
    fontSize: 0.75,
    color: "#4fc1e0",
    showInEras: [7, 8, 9, 10, 11, 12, 13],
  },

  // ── Aeldari Regions ───────────────────────────────────────
  {
    id: "webway",
    name: "The Webway",
    x: 0.52,
    y: 0.47,
    fontSize: 0.8,
    color: "#6b8cce",
    showInEras: [-1],
  },

  // ── Fringe Regions ────────────────────────────────────────
  {
    id: "halo_stars",
    name: "Halo Stars",
    x: 0.15,
    y: 0.60,
    fontSize: 0.8,
    color: "#8888aa",
    showInEras: [-1],
  },
  {
    id: "eastern_fringe",
    name: "Eastern Fringe",
    x: 0.85,
    y: 0.50,
    fontSize: 0.85,
    color: "#8888aa",
    showInEras: [-1],
  },
  {
    id: "ghoul_stars",
    name: "Ghoul Stars",
    x: 0.75,
    y: 0.18,
    fontSize: 0.8,
    color: "#8888cc",
    showInEras: [-1],
  },
  {
    id: "veiled_region",
    name: "Veiled Region",
    x: 0.60,
    y: 0.60,
    fontSize: 0.75,
    color: "#7788aa",
    showInEras: [-1],
  },
  {
    id: "storm_emperors_wrath",
    name: "Storm of the Emperor's Wrath",
    x: 0.30,
    y: 0.65,
    fontSize: 0.65,
    color: "#a0a0c0",
    showInEras: [-1],
  },

  // ── Major Faction Heartlands ──────────────────────────────
  {
    id: "ultramar_region",
    name: "Ultramar",
    x: 0.72,
    y: 0.42,
    fontSize: 1.0,
    color: "#2080d0",
    showInEras: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: "pariah_nexus",
    name: "Pariah Nexus",
    x: 0.78,
    y: 0.45,
    fontSize: 0.8,
    color: "#40c870",
    showInEras: [12, 13],
  },
  {
    id: "terra_label",
    name: "Terra",
    x: 0.50,
    y: 0.52,
    fontSize: 0.6,
    color: "#d4a843",
    showInEras: [-1],
  },
];

// ─────────────────────────────────────────────────────────────
// FACTION TERRITORIES
// Each entry is a polygon covering an approximate area of control.
// Multiple entries per faction represent different polygons
// (e.g., separate blobs for scattered territories).
// eraRanges: endEra: -1 means the territory persists indefinitely.
// ─────────────────────────────────────────────────────────────

export const factionTerritories: FactionTerritory[] = [

  // ════════════════════════════════════════════════════════════
  // IMPERIUM OF MAN
  // ════════════════════════════════════════════════════════════

  // Great Crusade era – vast unified empire
  {
    factionId: "imperium",
    label: "Great Crusade Imperium",
    eraRanges: [{ startEra: 4, endEra: 4 }],
    opacity: 0.30,
    points: [
      { x: 0.15, y: 0.20 },
      { x: 0.50, y: 0.12 },
      { x: 0.82, y: 0.18 },
      { x: 0.88, y: 0.38 },
      { x: 0.85, y: 0.62 },
      { x: 0.78, y: 0.78 },
      { x: 0.50, y: 0.82 },
      { x: 0.22, y: 0.78 },
      { x: 0.12, y: 0.60 },
      { x: 0.12, y: 0.38 },
    ],
  },

  // Horus Heresy – still large, but northern sectors contested
  {
    factionId: "imperium",
    label: "Heresy-Era Imperium",
    eraRanges: [{ startEra: 5, endEra: 5 }],
    opacity: 0.28,
    points: [
      { x: 0.18, y: 0.25 },
      { x: 0.44, y: 0.15 },
      { x: 0.78, y: 0.20 },
      { x: 0.86, y: 0.40 },
      { x: 0.84, y: 0.65 },
      { x: 0.75, y: 0.80 },
      { x: 0.50, y: 0.84 },
      { x: 0.25, y: 0.80 },
      { x: 0.14, y: 0.62 },
      { x: 0.15, y: 0.40 },
    ],
  },

  // Post-Scouring through Age of the Imperium – smaller, consolidated
  {
    factionId: "imperium",
    label: "Age of the Imperium",
    eraRanges: [{ startEra: 6, endEra: 11 }],
    opacity: 0.28,
    points: [
      { x: 0.20, y: 0.28 },
      { x: 0.48, y: 0.18 },
      { x: 0.76, y: 0.22 },
      { x: 0.84, y: 0.42 },
      { x: 0.82, y: 0.66 },
      { x: 0.72, y: 0.80 },
      { x: 0.50, y: 0.84 },
      { x: 0.28, y: 0.80 },
      { x: 0.16, y: 0.65 },
      { x: 0.16, y: 0.44 },
    ],
  },

  // Imperium Sanctus (south of Great Rift, Era 12-13)
  {
    factionId: "imperium",
    label: "Imperium Sanctus",
    eraRanges: [{ startEra: 12, endEra: -1 }],
    opacity: 0.30,
    points: [
      { x: 0.22, y: 0.52 },
      { x: 0.44, y: 0.46 },
      { x: 0.60, y: 0.44 },
      { x: 0.78, y: 0.46 },
      { x: 0.84, y: 0.60 },
      { x: 0.78, y: 0.80 },
      { x: 0.55, y: 0.86 },
      { x: 0.32, y: 0.82 },
      { x: 0.18, y: 0.70 },
    ],
  },

  // Imperium Nihilus (north of Great Rift, Era 12-13) – beleaguered
  {
    factionId: "imperium",
    label: "Imperium Nihilus",
    eraRanges: [{ startEra: 12, endEra: -1 }],
    opacity: 0.18,
    points: [
      { x: 0.20, y: 0.14 },
      { x: 0.48, y: 0.10 },
      { x: 0.75, y: 0.14 },
      { x: 0.82, y: 0.30 },
      { x: 0.78, y: 0.44 },
      { x: 0.60, y: 0.42 },
      { x: 0.44, y: 0.44 },
      { x: 0.22, y: 0.50 },
      { x: 0.14, y: 0.38 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // CHAOS / TRAITOR LEGIONS
  // ════════════════════════════════════════════════════════════

  // Eye of Terror – exists from Age of Strife onward
  {
    factionId: "chaos",
    label: "Eye of Terror",
    eraRanges: [{ startEra: 3, endEra: 11 }],
    opacity: 0.45,
    points: [
      { x: 0.30, y: 0.22 },
      { x: 0.40, y: 0.20 },
      { x: 0.48, y: 0.23 },
      { x: 0.50, y: 0.30 },
      { x: 0.48, y: 0.40 },
      { x: 0.42, y: 0.44 },
      { x: 0.34, y: 0.44 },
      { x: 0.28, y: 0.40 },
      { x: 0.26, y: 0.32 },
    ],
  },

  // Horus Heresy – Chaos expands dramatically, Isstvan systems fall
  {
    factionId: "chaos",
    label: "Heresy Chaos Expansion",
    eraRanges: [{ startEra: 5, endEra: 5 }],
    opacity: 0.40,
    points: [
      { x: 0.26, y: 0.18 },
      { x: 0.44, y: 0.16 },
      { x: 0.52, y: 0.20 },
      { x: 0.54, y: 0.34 },
      { x: 0.50, y: 0.46 },
      { x: 0.42, y: 0.52 },
      { x: 0.36, y: 0.54 },
      { x: 0.28, y: 0.50 },
      { x: 0.22, y: 0.40 },
      { x: 0.22, y: 0.28 },
    ],
  },

  // The Scouring – Traitors driven back, Eye of Terror formalised
  {
    factionId: "chaos",
    label: "Eye of Terror (Post-Heresy)",
    eraRanges: [{ startEra: 6, endEra: 11 }],
    opacity: 0.42,
    points: [
      { x: 0.30, y: 0.22 },
      { x: 0.40, y: 0.20 },
      { x: 0.48, y: 0.24 },
      { x: 0.50, y: 0.32 },
      { x: 0.48, y: 0.42 },
      { x: 0.42, y: 0.46 },
      { x: 0.34, y: 0.46 },
      { x: 0.27, y: 0.42 },
      { x: 0.25, y: 0.32 },
    ],
  },

  // 13th Black Crusade – Eye merges into Great Rift corridor
  {
    factionId: "chaos",
    label: "Eye of Terror / Great Rift",
    eraRanges: [{ startEra: 12, endEra: -1 }],
    opacity: 0.50,
    points: [
      { x: 0.28, y: 0.20 },
      { x: 0.42, y: 0.18 },
      { x: 0.58, y: 0.22 },
      { x: 0.74, y: 0.26 },
      { x: 0.80, y: 0.36 },
      { x: 0.76, y: 0.46 },
      { x: 0.62, y: 0.44 },
      { x: 0.48, y: 0.46 },
      { x: 0.38, y: 0.48 },
      { x: 0.28, y: 0.46 },
      { x: 0.22, y: 0.38 },
      { x: 0.22, y: 0.28 },
    ],
  },

  // Maelstrom – persistent Chaos warp rift (central)
  {
    factionId: "chaos",
    label: "The Maelstrom",
    eraRanges: [{ startEra: 3, endEra: -1 }],
    opacity: 0.35,
    points: [
      { x: 0.51, y: 0.40 },
      { x: 0.56, y: 0.38 },
      { x: 0.60, y: 0.42 },
      { x: 0.59, y: 0.50 },
      { x: 0.53, y: 0.52 },
      { x: 0.49, y: 0.48 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // NECRONS
  // ════════════════════════════════════════════════════════════

  // War in Heaven – the Necrontyr empire at its height
  {
    factionId: "necrons",
    label: "Necrontyr Empire (War in Heaven)",
    eraRanges: [{ startEra: 0, endEra: 0 }],
    opacity: 0.50,
    points: [
      { x: 0.55, y: 0.20 },
      { x: 0.72, y: 0.18 },
      { x: 0.86, y: 0.28 },
      { x: 0.88, y: 0.48 },
      { x: 0.82, y: 0.64 },
      { x: 0.68, y: 0.70 },
      { x: 0.55, y: 0.66 },
      { x: 0.48, y: 0.55 },
      { x: 0.50, y: 0.38 },
    ],
  },

  // Dormant tomb worlds – scattered pockets, eras 1-6 (dormant/minor)
  {
    factionId: "necrons",
    label: "Tomb World: Mandragora",
    eraRanges: [{ startEra: 1, endEra: 6 }],
    opacity: 0.20,
    points: [
      { x: 0.73, y: 0.31 },
      { x: 0.78, y: 0.30 },
      { x: 0.81, y: 0.34 },
      { x: 0.79, y: 0.39 },
      { x: 0.74, y: 0.40 },
      { x: 0.71, y: 0.36 },
    ],
  },
  {
    factionId: "necrons",
    label: "Tomb World: Eastern Cluster",
    eraRanges: [{ startEra: 1, endEra: 6 }],
    opacity: 0.20,
    points: [
      { x: 0.64, y: 0.26 },
      { x: 0.68, y: 0.24 },
      { x: 0.72, y: 0.28 },
      { x: 0.70, y: 0.33 },
      { x: 0.65, y: 0.34 },
      { x: 0.62, y: 0.30 },
    ],
  },

  // Tomb worlds awakening – Age of the Imperium (eras 7-11)
  {
    factionId: "necrons",
    label: "Sautekh Dynasty Territories",
    eraRanges: [{ startEra: 7, endEra: 11 }],
    opacity: 0.30,
    points: [
      { x: 0.70, y: 0.28 },
      { x: 0.80, y: 0.26 },
      { x: 0.86, y: 0.34 },
      { x: 0.84, y: 0.45 },
      { x: 0.78, y: 0.52 },
      { x: 0.70, y: 0.50 },
      { x: 0.65, y: 0.42 },
      { x: 0.66, y: 0.32 },
    ],
  },

  // Era Indomitus – Necrons resurgent, Pariah Nexus established
  {
    factionId: "necrons",
    label: "Necron Dynasties (Era Indomitus)",
    eraRanges: [{ startEra: 12, endEra: -1 }],
    opacity: 0.38,
    points: [
      { x: 0.68, y: 0.24 },
      { x: 0.82, y: 0.22 },
      { x: 0.90, y: 0.34 },
      { x: 0.88, y: 0.52 },
      { x: 0.80, y: 0.60 },
      { x: 0.70, y: 0.58 },
      { x: 0.63, y: 0.48 },
      { x: 0.63, y: 0.34 },
    ],
  },

  // Pariah Nexus – silent zone (Era Indomitus)
  {
    factionId: "necrons",
    label: "Pariah Nexus",
    eraRanges: [{ startEra: 13, endEra: -1 }],
    opacity: 0.45,
    points: [
      { x: 0.74, y: 0.38 },
      { x: 0.80, y: 0.36 },
      { x: 0.84, y: 0.42 },
      { x: 0.82, y: 0.50 },
      { x: 0.76, y: 0.52 },
      { x: 0.72, y: 0.48 },
      { x: 0.72, y: 0.41 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // AELDARI / ELDAR
  // ════════════════════════════════════════════════════════════

  // Pre-Fall Aeldari Empire – vast dominion (eras 0-2)
  {
    factionId: "eldar",
    label: "Aeldari Empire (Pre-Fall)",
    eraRanges: [{ startEra: 0, endEra: 2 }],
    opacity: 0.35,
    points: [
      { x: 0.35, y: 0.25 },
      { x: 0.55, y: 0.18 },
      { x: 0.78, y: 0.22 },
      { x: 0.88, y: 0.40 },
      { x: 0.84, y: 0.60 },
      { x: 0.72, y: 0.72 },
      { x: 0.55, y: 0.75 },
      { x: 0.38, y: 0.68 },
      { x: 0.28, y: 0.52 },
      { x: 0.30, y: 0.36 },
    ],
  },

  // Age of Strife – Aeldari empire crumbling (era 3)
  {
    factionId: "eldar",
    label: "Declining Aeldari Empire",
    eraRanges: [{ startEra: 3, endEra: 3 }],
    opacity: 0.25,
    points: [
      { x: 0.45, y: 0.24 },
      { x: 0.65, y: 0.20 },
      { x: 0.80, y: 0.28 },
      { x: 0.84, y: 0.48 },
      { x: 0.78, y: 0.64 },
      { x: 0.60, y: 0.72 },
      { x: 0.46, y: 0.68 },
      { x: 0.38, y: 0.55 },
      { x: 0.40, y: 0.38 },
    ],
  },

  // Craftworld paths – diffuse presence in eastern/central regions (era 4+)
  {
    factionId: "eldar",
    label: "Craftworld Paths (Eastern Fringe)",
    eraRanges: [{ startEra: 4, endEra: -1 }],
    opacity: 0.18,
    points: [
      { x: 0.58, y: 0.22 },
      { x: 0.72, y: 0.20 },
      { x: 0.82, y: 0.30 },
      { x: 0.84, y: 0.50 },
      { x: 0.78, y: 0.64 },
      { x: 0.66, y: 0.68 },
      { x: 0.56, y: 0.62 },
      { x: 0.52, y: 0.48 },
      { x: 0.54, y: 0.32 },
    ],
  },

  // Ulthwé sphere of influence – near Eye of Terror
  {
    factionId: "eldar",
    label: "Ulthwé Sphere",
    eraRanges: [{ startEra: 4, endEra: -1 }],
    opacity: 0.20,
    points: [
      { x: 0.36, y: 0.24 },
      { x: 0.44, y: 0.22 },
      { x: 0.50, y: 0.26 },
      { x: 0.50, y: 0.36 },
      { x: 0.44, y: 0.42 },
      { x: 0.36, y: 0.42 },
      { x: 0.30, y: 0.36 },
      { x: 0.30, y: 0.28 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // ORKS
  // ════════════════════════════════════════════════════════════

  // Scattered Ork presence since early ages – many small pockets
  // Galactic west pocket (Pacificus)
  {
    factionId: "orks",
    label: "Ork Pocket: Western Fringe",
    eraRanges: [{ startEra: 2, endEra: -1 }],
    opacity: 0.22,
    points: [
      { x: 0.12, y: 0.45 },
      { x: 0.18, y: 0.40 },
      { x: 0.24, y: 0.44 },
      { x: 0.22, y: 0.55 },
      { x: 0.15, y: 0.58 },
      { x: 0.10, y: 0.54 },
    ],
  },

  // Northern galactic Ork pocket
  {
    factionId: "orks",
    label: "Ork Pocket: Ghoul Stars fringe",
    eraRanges: [{ startEra: 2, endEra: -1 }],
    opacity: 0.20,
    points: [
      { x: 0.60, y: 0.18 },
      { x: 0.68, y: 0.15 },
      { x: 0.74, y: 0.18 },
      { x: 0.72, y: 0.26 },
      { x: 0.64, y: 0.28 },
      { x: 0.58, y: 0.24 },
    ],
  },

  // Octarius Sector WAAAGH! – major from mid-Age of Imperium onward
  {
    factionId: "orks",
    label: "Octarius WAAAGH!",
    eraRanges: [{ startEra: 7, endEra: -1 }],
    opacity: 0.38,
    points: [
      { x: 0.58, y: 0.54 },
      { x: 0.64, y: 0.50 },
      { x: 0.72, y: 0.52 },
      { x: 0.74, y: 0.60 },
      { x: 0.70, y: 0.68 },
      { x: 0.62, y: 0.70 },
      { x: 0.56, y: 0.65 },
      { x: 0.55, y: 0.57 },
    ],
  },

  // Armageddon region – from era 9 onward
  {
    factionId: "orks",
    label: "Armageddon WAAAGH!",
    eraRanges: [{ startEra: 9, endEra: -1 }],
    opacity: 0.30,
    points: [
      { x: 0.50, y: 0.58 },
      { x: 0.56, y: 0.56 },
      { x: 0.60, y: 0.60 },
      { x: 0.58, y: 0.68 },
      { x: 0.51, y: 0.70 },
      { x: 0.46, y: 0.66 },
      { x: 0.46, y: 0.60 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // T'AU EMPIRE
  // ════════════════════════════════════════════════════════════

  // Early T'au – small Sphere of Expansion (eras 7-9)
  {
    factionId: "tau",
    label: "T'au Empire (Early Spheres)",
    eraRanges: [{ startEra: 7, endEra: 9 }],
    opacity: 0.35,
    points: [
      { x: 0.78, y: 0.50 },
      { x: 0.84, y: 0.48 },
      { x: 0.88, y: 0.54 },
      { x: 0.86, y: 0.62 },
      { x: 0.80, y: 0.68 },
      { x: 0.74, y: 0.66 },
      { x: 0.72, y: 0.58 },
      { x: 0.74, y: 0.52 },
    ],
  },

  // Growing T'au Empire (eras 10-11)
  {
    factionId: "tau",
    label: "T'au Empire (Later Spheres)",
    eraRanges: [{ startEra: 10, endEra: 11 }],
    opacity: 0.38,
    points: [
      { x: 0.76, y: 0.46 },
      { x: 0.84, y: 0.44 },
      { x: 0.90, y: 0.52 },
      { x: 0.88, y: 0.64 },
      { x: 0.82, y: 0.72 },
      { x: 0.74, y: 0.72 },
      { x: 0.68, y: 0.65 },
      { x: 0.68, y: 0.54 },
    ],
  },

  // T'au – Era Indomitus (expanded after 4th/5th Spheres)
  {
    factionId: "tau",
    label: "T'au Empire (Era Indomitus)",
    eraRanges: [{ startEra: 12, endEra: -1 }],
    opacity: 0.40,
    points: [
      { x: 0.74, y: 0.44 },
      { x: 0.84, y: 0.40 },
      { x: 0.92, y: 0.48 },
      { x: 0.92, y: 0.64 },
      { x: 0.84, y: 0.76 },
      { x: 0.74, y: 0.78 },
      { x: 0.66, y: 0.70 },
      { x: 0.64, y: 0.58 },
      { x: 0.68, y: 0.48 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // TYRANIDS
  // ════════════════════════════════════════════════════════════

  // Hive Fleet Behemoth tendril – from galactic south-east (era 7)
  {
    factionId: "tyranids",
    label: "Hive Fleet Behemoth Tendril",
    eraRanges: [{ startEra: 7, endEra: 7 }],
    opacity: 0.35,
    points: [
      { x: 0.82, y: 0.90 },
      { x: 0.76, y: 0.80 },
      { x: 0.74, y: 0.68 },
      { x: 0.70, y: 0.55 },
      { x: 0.72, y: 0.44 },
      { x: 0.76, y: 0.42 },
      { x: 0.80, y: 0.46 },
      { x: 0.80, y: 0.58 },
      { x: 0.82, y: 0.70 },
      { x: 0.86, y: 0.82 },
    ],
  },

  // Hive Fleets Kraken & Leviathan – larger tendrils (eras 8-11)
  {
    factionId: "tyranids",
    label: "Hive Fleets Kraken & Leviathan",
    eraRanges: [{ startEra: 8, endEra: 11 }],
    opacity: 0.32,
    points: [
      { x: 0.88, y: 0.90 },
      { x: 0.80, y: 0.78 },
      { x: 0.74, y: 0.62 },
      { x: 0.68, y: 0.52 },
      { x: 0.64, y: 0.44 },
      { x: 0.68, y: 0.38 },
      { x: 0.74, y: 0.38 },
      { x: 0.78, y: 0.44 },
      { x: 0.78, y: 0.56 },
      { x: 0.80, y: 0.68 },
      { x: 0.84, y: 0.80 },
    ],
  },

  // Massive Tyranid presence Era Indomitus – multiple fleets
  {
    factionId: "tyranids",
    label: "Great Devourer (Era Indomitus)",
    eraRanges: [{ startEra: 12, endEra: -1 }],
    opacity: 0.38,
    points: [
      { x: 0.90, y: 0.92 },
      { x: 0.80, y: 0.82 },
      { x: 0.70, y: 0.72 },
      { x: 0.62, y: 0.60 },
      { x: 0.56, y: 0.50 },
      { x: 0.60, y: 0.42 },
      { x: 0.68, y: 0.40 },
      { x: 0.76, y: 0.44 },
      { x: 0.80, y: 0.54 },
      { x: 0.82, y: 0.66 },
      { x: 0.86, y: 0.78 },
    ],
  },

  // Leviathan southern tendril (burrowing up from galactic south)
  {
    factionId: "tyranids",
    label: "Hive Fleet Leviathan (Southern Tendril)",
    eraRanges: [{ startEra: 10, endEra: -1 }],
    opacity: 0.28,
    points: [
      { x: 0.44, y: 0.90 },
      { x: 0.50, y: 0.82 },
      { x: 0.54, y: 0.72 },
      { x: 0.56, y: 0.62 },
      { x: 0.52, y: 0.55 },
      { x: 0.46, y: 0.56 },
      { x: 0.42, y: 0.64 },
      { x: 0.40, y: 0.76 },
      { x: 0.40, y: 0.88 },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // DRUKHARI (DARK ELDAR)
  // ════════════════════════════════════════════════════════════

  // Commorragh – exists in the Webway, raiding throughout history
  // Represented as scattered raiding tendrils rather than a solid territory

  {
    factionId: "dark_eldar",
    label: "Commorragh Raid Corridors",
    eraRanges: [{ startEra: 3, endEra: -1 }],
    opacity: 0.15,
    points: [
      { x: 0.44, y: 0.30 },
      { x: 0.52, y: 0.28 },
      { x: 0.62, y: 0.32 },
      { x: 0.68, y: 0.44 },
      { x: 0.65, y: 0.58 },
      { x: 0.58, y: 0.62 },
      { x: 0.50, y: 0.58 },
      { x: 0.44, y: 0.48 },
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────────────────────────────────────────

/** Returns all region labels visible during the given era ID. */
export function getRegionsForEra(eraId: number): GalaxyRegion[] {
  return galaxyRegions.filter(r =>
    r.showInEras.includes(-1) || r.showInEras.includes(eraId)
  );
}

/** Returns all faction territory polygons active during the given era ID. */
export function getTerritoriesForEra(eraId: number): FactionTerritory[] {
  return factionTerritories.filter(t =>
    t.eraRanges.some(range => {
      if (range.startEra > eraId) return false;
      if (range.endEra === -1) return range.startEra <= eraId;
      return range.startEra <= eraId && range.endEra >= eraId;
    })
  );
}

/** Returns all territories for a specific faction in a given era. */
export function getTerritoriesByFactionAndEra(
  factionId: string,
  eraId: number
): FactionTerritory[] {
  return getTerritoriesForEra(eraId).filter(t => t.factionId === factionId);
}
