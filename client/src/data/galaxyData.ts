// Warhammer 40K Galaxy Data
// Based on Black Library sources and canonical lore
// Coordinates are normalized to a ~2000x1200 galaxy view (roughly matching segmentum layout)

export interface Planet {
  id: string;
  name: string;
  x: number; // normalized 0-1 across galaxy width
  y: number; // normalized 0-1 across galaxy height
  segmentum: string;
  size: number; // 0.5-2.0 scale factor
  color: string; // hex color for the planet sphere
  description: string;
  type: 'hive' | 'forge' | 'death' | 'shrine' | 'agri' | 'feral' | 'fortress' | 'maiden' | 'craftworld' | 'daemon' | 'tombworld' | 'other';
}

export interface Faction {
  id: string;
  name: string;
  color: string;
  secondaryColor: string;
  emblemPath: string; // SVG path data for the emblem
  description: string;
}

export interface FactionPresence {
  factionId: string;
  planetId: string;
  startEra: number; // era index
  endEra: number; // era index (-1 for ongoing)
  strength: 'major' | 'minor' | 'contested';
}

export interface Era {
  id: number;
  name: string;
  year: string;
  description: string;
  color: string;
}

// Major eras/story arcs from the Black Library
export const eras: Era[] = [
  { id: 0, name: "War in Heaven", year: "~65M years ago", description: "The Necrontyr wage war against the Old Ones. The C'tan are shattered. The Necrons enter the Great Sleep.", color: "#4a9e5c" },
  { id: 1, name: "Age of Terra", year: "M1-M15", description: "Humanity's early expansion from Terra. The Dark Age of Technology begins.", color: "#6b8cce" },
  { id: 2, name: "Dark Age of Technology", year: "M15-M25", description: "Humanity reaches its technological zenith. STCs created. Men of Iron rebellion.", color: "#4a7ab5" },
  { id: 3, name: "Age of Strife", year: "M25-M30", description: "Warp storms isolate human worlds. Psykers emerge. The Eldar Fall births Slaanesh. The Eye of Terror opens.", color: "#8b3a62" },
  { id: 4, name: "Great Crusade", year: "~798.M30-005.M31", description: "The Emperor unites Terra, creates the Primarchs, and launches the Great Crusade to reunite humanity.", color: "#d4a843" },
  { id: 5, name: "Horus Heresy", year: "005.M31-014.M31", description: "Warmaster Horus turns against the Emperor. Half the Legions fall to Chaos. The Imperium is torn asunder.", color: "#c73030" },
  { id: 6, name: "The Scouring", year: "014.M31-021.M31", description: "Loyalist forces drive traitors into the Eye of Terror. The Codex Astartes is written. Legions become Chapters.", color: "#b8860b" },
  { id: 7, name: "Age of the Imperium", year: "M31-M41", description: "Ten thousand years of endless war. The Imperium endures through faith and firepower.", color: "#8b7355" },
  { id: 8, name: "First War for Armageddon", year: "444.M41", description: "Angron leads a daemonic invasion of Armageddon. The Grey Knights banish the daemon Primarch.", color: "#a0522d" },
  { id: 9, name: "Second War for Armageddon", year: "941.M41", description: "Ghazghkull Thraka's massive WAAAGH! descends on Armageddon. Commissar Yarrick leads the defense.", color: "#556b2f" },
  { id: 10, name: "Gothic War", year: "139-160.M41", description: "Abaddon the Despoiler launches the 12th Black Crusade. The Blackstone Fortresses are contested.", color: "#483d8b" },
  { id: 11, name: "Third War for Armageddon", year: "998.M41", description: "Ghazghkull returns with an even larger WAAAGH! Multiple Space Marine Chapters respond.", color: "#556b2f" },
  { id: 12, name: "13th Black Crusade", year: "999.M41", description: "Abaddon's greatest assault. Cadia falls. The Great Rift tears the galaxy in two.", color: "#8b0000" },
  { id: 13, name: "Era Indomitus", year: "~000.M42-present", description: "Roboute Guilliman returns. The Indomitus Crusade launches. Primaris Marines deployed across the galaxy.", color: "#2060a0" },
];

// Major factions
export const factions: Faction[] = [
  {
    id: "imperium",
    name: "Imperium of Man",
    color: "#d4a843",
    secondaryColor: "#8b7355",
    emblemPath: "M12 2L14.5 8 21 9.5 16 14 17.5 21 12 17.5 6.5 21 8 14 3 9.5 9.5 8Z", // Aquila star
    description: "The galaxy-spanning empire of humanity, ruled from Holy Terra"
  },
  {
    id: "chaos",
    name: "Chaos",
    color: "#c73030",
    secondaryColor: "#8b0000",
    emblemPath: "M12 2L15 9H22L16 13.5L18 21L12 17L6 21L8 13.5L2 9H9Z", // Eight-pointed star
    description: "The Ruinous Powers and their mortal servants"
  },
  {
    id: "orks",
    name: "Orks",
    color: "#4a9e3f",
    secondaryColor: "#2d6b27",
    emblemPath: "M12 3C8 3 5 7 5 11C5 15 8 19 12 21C16 19 19 15 19 11C19 7 16 3 12 3Z", // Skull shape
    description: "The brutal greenskin hordes, driven by an insatiable love of war"
  },
  {
    id: "eldar",
    name: "Aeldari",
    color: "#6b8cce",
    secondaryColor: "#3d5a80",
    emblemPath: "M12 2L14 8L12 14L10 8Z M8 6L12 10L16 6 M6 12H18", // Rune shape
    description: "The ancient Eldar race, scattered across Craftworlds and hidden paths"
  },
  {
    id: "tau",
    name: "T'au Empire",
    color: "#4fc1e0",
    secondaryColor: "#267a8c",
    emblemPath: "M12 3V11M8 7H16M12 11L7 19M12 11L17 19", // Tau symbol
    description: "The young and expansionist T'au Empire, believers in the Greater Good"
  },
  {
    id: "necrons",
    name: "Necrons",
    color: "#4a9e5c",
    secondaryColor: "#2d8040",
    emblemPath: "M12 3L16 8V16L12 21L8 16V8Z", // Ankh-like
    description: "Ancient machine-beings awakening from aeons of slumber"
  },
  {
    id: "tyranids",
    name: "Tyranids",
    color: "#9b30ff",
    secondaryColor: "#6a0dad",
    emblemPath: "M12 2C10 5 8 8 6 12C8 14 10 17 12 21C14 17 16 14 18 12C16 8 14 5 12 2Z", // Bio-form
    description: "Extragalactic swarms consuming all biomass in their path"
  },
  {
    id: "dark_eldar",
    name: "Drukhari",
    color: "#7b2d8b",
    secondaryColor: "#4a1a54",
    emblemPath: "M12 2L16 8L14 14L18 20H6L10 14L8 8Z", // Barbed shape
    description: "The Dark Eldar of Commorragh, raiders and slavers"
  },
  {
    id: "mechanicus",
    name: "Adeptus Mechanicus",
    color: "#c74420",
    secondaryColor: "#8a2e10",
    emblemPath: "M12 2L16 6L20 8L18 12L20 16L16 18L12 22L8 18L4 16L6 12L4 8L8 6Z", // Cog Mechanicum
    description: "The Priesthood of Mars, keepers of the Omnissiah's sacred technology"
  },
  {
    id: "dark_mechanicum",
    name: "Dark Mechanicum",
    color: "#8b2252",
    secondaryColor: "#5a1035",
    emblemPath: "M12 2L16 6L20 8L18 12L20 16L16 18L12 22L8 18L4 16L6 12L4 8L8 6Z", // Corrupted Cog
    description: "The traitor forge worlds, fusing daemonology with forbidden technology"
  },
  {
    id: "votann",
    name: "Leagues of Votann",
    color: "#c98d3e",
    secondaryColor: "#8a6020",
    emblemPath: "M12 3L18 7V13L12 21L6 13V7Z M9 9H15V13H9Z", // Cog/rune shape
    description: "The Kin — ancient abhuman clones guided by their Ancestor Cores, the Votann"
  },
];

// Major planets across the galaxy
// Coordinates mapped to approximate positions on the canonical galaxy map
// x: 0=galactic west (Pacificus), 1=galactic east (Ultima)
// y: 0=galactic north (Obscurus), 1=galactic south (Tempestus/Pacificus)
export const planets: Planet[] = [
  // SEGMENTUM SOLAR (center)
  { id: "terra", name: "Holy Terra", x: 0.50, y: 0.52, segmentum: "Solar", size: 2.0, color: "#d4a843", description: "Throneworld of the Imperium, seat of the God-Emperor", type: "hive" },
  { id: "mars", name: "Mars", x: 0.495, y: 0.515, segmentum: "Solar", size: 1.6, color: "#c74420", description: "Sacred forge world of the Adeptus Mechanicus", type: "forge" },
  { id: "luna", name: "Luna", x: 0.502, y: 0.525, segmentum: "Solar", size: 0.8, color: "#a0a0a0", description: "Home of the Selenar gene-cults, later a fortress", type: "fortress" },
  { id: "titan", name: "Titan", x: 0.51, y: 0.53, segmentum: "Solar", size: 0.9, color: "#7a7a9a", description: "Secret moon fortress of the Grey Knights", type: "fortress" },
  { id: "jupiter", name: "Jupiter", x: 0.515, y: 0.505, segmentum: "Solar", size: 1.0, color: "#c4956a", description: "Ship-building yards and void stations", type: "other" },

  // SEGMENTUM OBSCURUS (north/northwest)
  { id: "cadia", name: "Cadia", x: 0.42, y: 0.30, segmentum: "Obscurus", size: 1.8, color: "#708090", description: "Fortress world guarding the Eye of Terror. Destroyed during the 13th Black Crusade.", type: "fortress" },
  { id: "fenris", name: "Fenris", x: 0.52, y: 0.22, segmentum: "Obscurus", size: 1.3, color: "#4682b4", description: "Death world home of the Space Wolves", type: "death" },
  { id: "prospero", name: "Prospero", x: 0.48, y: 0.26, segmentum: "Obscurus", size: 1.0, color: "#b8860b", description: "Former home of the Thousand Sons, burned by the Space Wolves", type: "other" },
  { id: "medusa", name: "Medusa", x: 0.55, y: 0.28, segmentum: "Obscurus", size: 1.0, color: "#555555", description: "Harsh world, home of the Iron Hands", type: "death" },
  { id: "caliban", name: "Caliban", x: 0.45, y: 0.25, segmentum: "Obscurus", size: 1.1, color: "#2d5a27", description: "Destroyed homeworld of the Dark Angels", type: "other" },
  { id: "eye_of_terror", name: "Eye of Terror", x: 0.38, y: 0.32, segmentum: "Obscurus", size: 2.0, color: "#c73030", description: "Massive warp rift, birth-scream of Slaanesh, home to Chaos", type: "daemon" },
  { id: "agripinaa", name: "Agripinaa", x: 0.40, y: 0.34, segmentum: "Obscurus", size: 1.0, color: "#c74420", description: "Forge world near the Eye of Terror", type: "forge" },
  { id: "vigilius", name: "Vigilus", x: 0.46, y: 0.35, segmentum: "Obscurus", size: 1.2, color: "#8b7355", description: "Vital sentinel world on the Nachmund Gauntlet", type: "hive" },

  // SEGMENTUM ULTIMA (east/northeast)
  { id: "macragge", name: "Macragge", x: 0.72, y: 0.42, segmentum: "Ultima", size: 1.6, color: "#2060a0", description: "Home of the Ultramarines and capital of Ultramar", type: "fortress" },
  { id: "baal", name: "Baal", x: 0.68, y: 0.55, segmentum: "Ultima", size: 1.3, color: "#c73030", description: "Irradiated desert homeworld of the Blood Angels", type: "death" },
  { id: "ultramar", name: "Ultramar System", x: 0.74, y: 0.40, segmentum: "Ultima", size: 1.0, color: "#2060a0", description: "The stellar realm of the Ultramarines", type: "other" },
  { id: "tau_empire", name: "T'au", x: 0.82, y: 0.58, segmentum: "Ultima", size: 1.4, color: "#4fc1e0", description: "Homeworld of the T'au Empire in the Eastern Fringe", type: "other" },
  { id: "prandium", name: "Prandium", x: 0.70, y: 0.46, segmentum: "Ultima", size: 0.8, color: "#3d8040", description: "Garden world of Ultramar, devoured by Hive Fleet Behemoth", type: "agri" },
  { id: "ichar_iv", name: "Ichar IV", x: 0.75, y: 0.52, segmentum: "Ultima", size: 0.9, color: "#708090", description: "Contested world during the Tyrannic Wars", type: "hive" },
  { id: "sotha", name: "Sotha", x: 0.71, y: 0.48, segmentum: "Ultima", size: 0.8, color: "#5a5a8a", description: "Home of the Pharos, a Necron-made beacon", type: "other" },
  { id: "davin", name: "Davin", x: 0.62, y: 0.38, segmentum: "Ultima", size: 0.9, color: "#5a4a3a", description: "Where Horus was corrupted by Chaos", type: "other" },

  // SEGMENTUM TEMPESTUS (south/southeast)
  { id: "armageddon", name: "Armageddon", x: 0.55, y: 0.62, segmentum: "Tempestus", size: 1.6, color: "#556b2f", description: "Industrial hive world, site of three great wars", type: "hive" },
  { id: "tallarn", name: "Tallarn", x: 0.50, y: 0.68, segmentum: "Tempestus", size: 1.0, color: "#c4956a", description: "Desert world, site of the largest tank battle in Imperial history", type: "death" },
  { id: "isstvan_iii", name: "Isstvan III", x: 0.48, y: 0.60, segmentum: "Tempestus", size: 1.1, color: "#8b4513", description: "Where Horus purged loyalist elements from his own legions", type: "death" },
  { id: "isstvan_v", name: "Isstvan V", x: 0.47, y: 0.62, segmentum: "Tempestus", size: 1.1, color: "#5a2a0a", description: "Site of the Dropsite Massacre during the Heresy", type: "death" },
  { id: "krieg", name: "Krieg", x: 0.52, y: 0.65, segmentum: "Tempestus", size: 1.0, color: "#4a4a4a", description: "Irradiated death world, home of the Death Korps", type: "death" },
  { id: "nocturne", name: "Nocturne", x: 0.58, y: 0.58, segmentum: "Tempestus", size: 1.1, color: "#ff4500", description: "Volcanic death world, home of the Salamanders", type: "death" },

  // SEGMENTUM PACIFICUS (west/southwest)
  { id: "catachan", name: "Catachan", x: 0.25, y: 0.55, segmentum: "Pacificus", size: 1.1, color: "#228b22", description: "Death world covered in deadly jungle, home of the Catachan Jungle Fighters", type: "death" },
  { id: "hydraphur", name: "Hydraphur", x: 0.30, y: 0.50, segmentum: "Pacificus", size: 1.2, color: "#4682b4", description: "Fortress world, headquarters of Battlefleet Pacificus", type: "fortress" },
  { id: "sabbat_worlds", name: "Sabbat Worlds", x: 0.22, y: 0.40, segmentum: "Pacificus", size: 1.2, color: "#8b7355", description: "Region of the Sabbat Worlds Crusade (Gaunt's Ghosts)", type: "other" },
  { id: "tanith", name: "Tanith", x: 0.20, y: 0.42, segmentum: "Pacificus", size: 0.9, color: "#2d5a27", description: "Forest world destroyed by Chaos, home of the Tanith First-and-Only", type: "other" },

  // Craftworlds (mobile, but canonical positions)
  { id: "ulthwe", name: "Ulthwé", x: 0.40, y: 0.28, segmentum: "Obscurus", size: 1.2, color: "#2a2a5a", description: "Craftworld trapped near the Eye of Terror", type: "craftworld" },
  { id: "biel_tan", name: "Biel-Tan", x: 0.60, y: 0.35, segmentum: "Ultima", size: 1.1, color: "#2d8040", description: "The militant Craftworld, shattered after the Great Rift", type: "craftworld" },
  { id: "saim_hann", name: "Saim-Hann", x: 0.65, y: 0.30, segmentum: "Ultima", size: 1.0, color: "#c73030", description: "Wild Rider Craftworld", type: "craftworld" },
  { id: "iyanden", name: "Iyanden", x: 0.78, y: 0.48, segmentum: "Ultima", size: 1.1, color: "#d4a843", description: "Ghost-haunted Craftworld, devastated by Hive Fleet Kraken", type: "craftworld" },

  // Tomb Worlds
  { id: "mandragora", name: "Mandragora", x: 0.76, y: 0.35, segmentum: "Ultima", size: 1.0, color: "#4a9e5c", description: "Crown world of the Sautekh Dynasty", type: "tombworld" },
  { id: "solemnace", name: "Solemnace", x: 0.68, y: 0.32, segmentum: "Ultima", size: 0.8, color: "#3d8040", description: "Museum world of Trazyn the Infinite", type: "tombworld" },

  // More Imperium worlds
  { id: "vostroya", name: "Vostroya", x: 0.58, y: 0.30, segmentum: "Obscurus", size: 0.9, color: "#8b4513", description: "Forge-hive world, home of the Vostroyan Firstborn", type: "forge" },
  { id: "ophelia_vii", name: "Ophelia VII", x: 0.60, y: 0.55, segmentum: "Tempestus", size: 1.1, color: "#d4a843", description: "Holy shrine world of the Ecclesiarchy", type: "shrine" },
  { id: "necromunda", name: "Necromunda", x: 0.48, y: 0.48, segmentum: "Solar", size: 1.2, color: "#555555", description: "Massive hive world in Segmentum Solar", type: "hive" },
  { id: "inwit", name: "Inwit", x: 0.53, y: 0.35, segmentum: "Obscurus", size: 1.0, color: "#87ceeb", description: "Ice world, home of the Imperial Fists", type: "death" },
  { id: "chogoris", name: "Chogoris", x: 0.60, y: 0.25, segmentum: "Ultima", size: 1.0, color: "#90ee90", description: "Homeworld of the White Scars", type: "feral" },
  { id: "deliverance", name: "Deliverance", x: 0.43, y: 0.55, segmentum: "Tempestus", size: 0.9, color: "#2f2f2f", description: "Moon-fortress of the Raven Guard", type: "fortress" },
  { id: "olympia", name: "Olympia", x: 0.46, y: 0.42, segmentum: "Solar", size: 0.9, color: "#808080", description: "Destroyed homeworld of the Iron Warriors", type: "other" },
  { id: "colchis", name: "Colchis", x: 0.40, y: 0.45, segmentum: "Obscurus", size: 0.9, color: "#8b0000", description: "Homeworld of the Word Bearers, first Legion to turn traitor", type: "other" },
  { id: "barbarus", name: "Barbarus", x: 0.42, y: 0.50, segmentum: "Solar", size: 0.9, color: "#4a5a4a", description: "Toxic homeworld of the Death Guard", type: "death" },
  { id: "chemos", name: "Chemos", x: 0.38, y: 0.48, segmentum: "Solar", size: 0.8, color: "#9b59b6", description: "Decadent homeworld of the Emperor's Children", type: "other" },
  { id: "nostramo", name: "Nostramo", x: 0.35, y: 0.42, segmentum: "Obscurus", size: 0.9, color: "#1a1a2e", description: "Sunless homeworld of the Night Lords, destroyed", type: "other" },
  { id: "octarius", name: "Octarius", x: 0.65, y: 0.60, segmentum: "Tempestus", size: 1.0, color: "#556b2f", description: "Site of the great Ork-Tyranid war", type: "death" },
  { id: "badab", name: "Badab", x: 0.62, y: 0.50, segmentum: "Ultima", size: 0.9, color: "#708090", description: "Site of the Badab War, a Space Marine civil war", type: "other" },
  // ADEPTUS MECHANICUS / DARK MECHANICUM
  { id: "metalica", name: "Metalica", x: 0.55, y: 0.40, segmentum: "Ultima", size: 0.9, color: "#c74420", description: "Major forge world known for its Titan Legions and relentless war machines", type: "forge" },
  { id: "ryza", name: "Ryza", x: 0.60, y: 0.55, segmentum: "Ultima", size: 1.0, color: "#c74420", description: "Forge world renowned for plasma technology, besieged by Orks", type: "forge" },
  { id: "stygies_viii", name: "Stygies VIII", x: 0.38, y: 0.38, segmentum: "Obscurus", size: 0.8, color: "#c74420", description: "Secretive forge world accused of xenos tech-heresy", type: "forge" },
  { id: "xana_ii", name: "Xana II", x: 0.36, y: 0.34, segmentum: "Obscurus", size: 0.8, color: "#8b2252", description: "Dark Mechanicum forge world deep in the Eye of Terror", type: "forge" },
  // LEAGUES OF VOTANN
  { id: "core_kindred", name: "The Galactic Core", x: 0.48, y: 0.48, segmentum: "Solar", size: 1.2, color: "#c98d3e", description: "The Galactic Core, ancestral hold-worlds of the Kin and their Votann Ancestor Cores", type: "other" },
  { id: "ymyr_conglomerate", name: "Ymyr Conglomerate", x: 0.44, y: 0.46, segmentum: "Solar", size: 0.9, color: "#b87a2e", description: "Territory of the Greater Thurian League and Ymyr Conglomerate", type: "other" },
];

// Faction presence across eras
// Maps which factions control or are present on which planets during which eras
export const factionPresences: FactionPresence[] = [
  // IMPERIUM - present on most worlds from Great Crusade onward
  { factionId: "imperium", planetId: "terra", startEra: 1, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "mars", startEra: 1, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "luna", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "titan", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "cadia", startEra: 4, endEra: 12, strength: "major" },
  { factionId: "imperium", planetId: "fenris", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "macragge", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "baal", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "armageddon", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "necromunda", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "nocturne", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "inwit", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "chogoris", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "catachan", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "krieg", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "vostroya", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "ophelia_vii", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "tallarn", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "hydraphur", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "agripinaa", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "vigilius", startEra: 7, endEra: -1, strength: "contested" },
  { factionId: "imperium", planetId: "medusa", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "caliban", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "deliverance", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "prospero", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "sabbat_worlds", startEra: 7, endEra: -1, strength: "contested" },
  { factionId: "imperium", planetId: "tanith", startEra: 4, endEra: 7, strength: "major" },
  { factionId: "imperium", planetId: "isstvan_iii", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "isstvan_v", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "davin", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "badab", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "imperium", planetId: "prandium", startEra: 4, endEra: 7, strength: "major" },
  { factionId: "imperium", planetId: "ichar_iv", startEra: 4, endEra: -1, strength: "contested" },
  { factionId: "imperium", planetId: "olympia", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "colchis", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "barbarus", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "chemos", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "nostramo", startEra: 4, endEra: 5, strength: "major" },
  { factionId: "imperium", planetId: "octarius", startEra: 4, endEra: -1, strength: "contested" },
  { factionId: "imperium", planetId: "sotha", startEra: 4, endEra: -1, strength: "minor" },

  // CHAOS
  { factionId: "chaos", planetId: "eye_of_terror", startEra: 3, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "prospero", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "cadia", startEra: 12, endEra: 12, strength: "major" },
  { factionId: "chaos", planetId: "isstvan_iii", startEra: 5, endEra: 5, strength: "major" },
  { factionId: "chaos", planetId: "isstvan_v", startEra: 5, endEra: 5, strength: "major" },
  { factionId: "chaos", planetId: "davin", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "colchis", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "barbarus", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "chemos", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "nostramo", startEra: 5, endEra: 5, strength: "major" },
  { factionId: "chaos", planetId: "terra", startEra: 5, endEra: 5, strength: "contested" },
  { factionId: "chaos", planetId: "caliban", startEra: 5, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "armageddon", startEra: 8, endEra: 8, strength: "major" },
  { factionId: "chaos", planetId: "sabbat_worlds", startEra: 7, endEra: -1, strength: "contested" },
  { factionId: "chaos", planetId: "tanith", startEra: 7, endEra: -1, strength: "major" },
  { factionId: "chaos", planetId: "vigilius", startEra: 13, endEra: -1, strength: "contested" },
  { factionId: "chaos", planetId: "olympia", startEra: 5, endEra: -1, strength: "major" },

  // ORKS
  { factionId: "orks", planetId: "armageddon", startEra: 9, endEra: -1, strength: "major" },
  { factionId: "orks", planetId: "octarius", startEra: 7, endEra: -1, strength: "major" },
  { factionId: "orks", planetId: "catachan", startEra: 7, endEra: -1, strength: "minor" },
  { factionId: "orks", planetId: "vigilius", startEra: 13, endEra: -1, strength: "contested" },

  // AELDARI
  { factionId: "eldar", planetId: "ulthwe", startEra: 3, endEra: -1, strength: "major" },
  { factionId: "eldar", planetId: "biel_tan", startEra: 3, endEra: -1, strength: "major" },
  { factionId: "eldar", planetId: "saim_hann", startEra: 3, endEra: -1, strength: "major" },
  { factionId: "eldar", planetId: "iyanden", startEra: 3, endEra: -1, strength: "major" },
  { factionId: "eldar", planetId: "cadia", startEra: 12, endEra: 12, strength: "minor" },

  // T'AU
  { factionId: "tau", planetId: "tau_empire", startEra: 7, endEra: -1, strength: "major" },

  // NECRONS
  { factionId: "necrons", planetId: "mandragora", startEra: 0, endEra: 0, strength: "major" },
  { factionId: "necrons", planetId: "solemnace", startEra: 0, endEra: 0, strength: "major" },
  { factionId: "necrons", planetId: "mandragora", startEra: 7, endEra: -1, strength: "major" },
  { factionId: "necrons", planetId: "solemnace", startEra: 7, endEra: -1, strength: "major" },
  { factionId: "necrons", planetId: "sotha", startEra: 13, endEra: -1, strength: "minor" },

  // TYRANIDS (arrive in late M41)
  { factionId: "tyranids", planetId: "macragge", startEra: 7, endEra: 7, strength: "major" },
  { factionId: "tyranids", planetId: "prandium", startEra: 7, endEra: -1, strength: "major" },
  { factionId: "tyranids", planetId: "baal", startEra: 13, endEra: 13, strength: "major" },
  { factionId: "tyranids", planetId: "iyanden", startEra: 7, endEra: 7, strength: "major" },
  { factionId: "tyranids", planetId: "ichar_iv", startEra: 7, endEra: 7, strength: "major" },
  { factionId: "tyranids", planetId: "octarius", startEra: 7, endEra: -1, strength: "major" },

  // DRUKHARI
  { factionId: "dark_eldar", planetId: "octarius", startEra: 7, endEra: -1, strength: "minor" },

  // ADEPTUS MECHANICUS
  { factionId: "mechanicus", planetId: "mars", startEra: 1, endEra: -1, strength: "major" },
  { factionId: "mechanicus", planetId: "agripinaa", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "mechanicus", planetId: "metalica", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "mechanicus", planetId: "ryza", startEra: 4, endEra: -1, strength: "major" },
  { factionId: "mechanicus", planetId: "stygies_viii", startEra: 4, endEra: -1, strength: "major" },

  // DARK MECHANICUM (formed during the Heresy, fled to the Eye of Terror)
  { factionId: "dark_mechanicum", planetId: "mars", startEra: 5, endEra: 5, strength: "contested" },
  { factionId: "dark_mechanicum", planetId: "xana_ii", startEra: 5, endEra: -1, strength: "major" },

  // LEAGUES OF VOTANN (have existed since before the Age of the Imperium, revealed in Era Indomitus)
  { factionId: "votann", planetId: "core_kindred", startEra: 2, endEra: -1, strength: "major" },
  { factionId: "votann", planetId: "ymyr_conglomerate", startEra: 2, endEra: -1, strength: "major" },
];

// Segmentum boundary data for rendering the green boundary lines
export const segmentumBoundaries = [
  { name: "Segmentum Solar", centerX: 0.50, centerY: 0.50, radiusX: 0.12, radiusY: 0.10, color: "#3a5a3a" },
  { name: "Segmentum Obscurus", centerX: 0.47, centerY: 0.30, radiusX: 0.28, radiusY: 0.22, color: "#3a5a3a" },
  { name: "Segmentum Ultima", centerX: 0.70, centerY: 0.45, radiusX: 0.22, radiusY: 0.30, color: "#3a5a3a" },
  { name: "Segmentum Tempestus", centerX: 0.53, centerY: 0.65, radiusX: 0.22, radiusY: 0.18, color: "#3a5a3a" },
  { name: "Segmentum Pacificus", centerX: 0.28, centerY: 0.50, radiusX: 0.20, radiusY: 0.25, color: "#3a5a3a" },
];

export function getActivePresences(eraId: number): FactionPresence[] {
  return factionPresences.filter(p => {
    if (p.startEra > eraId) return false;
    if (p.endEra === -1) return p.startEra <= eraId;
    return p.startEra <= eraId && p.endEra >= eraId;
  });
}

export function getFactionById(id: string): Faction | undefined {
  return factions.find(f => f.id === id);
}

export function getPlanetById(id: string): Planet | undefined {
  return planets.find(p => p.id === id);
}
