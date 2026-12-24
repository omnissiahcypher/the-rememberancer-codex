// Battles & Campaigns — typed static lore for The Rememberancer Codex.
// Positions use the same 0–1 frame as galaxyData.ts:
//   x: 0 = galactic west (Pacificus), 1 = galactic east (Ultima)
//   y: 0 = galactic north (Obscurus), 1 = galactic south (Tempestus)
// Markers are placed by segmentum. They are not a survey chart.
//
// sortYear orders the timeline. When a single Imperial year is known,
// use millennium * 1000 + year (005.M31 → 31005, 745.M41 → 41745).
// A decimal is only a tie-break inside the same year. It is not a day.
// If the year itself is disputed, say so in chronologyNote and still pick
// a sortYear that puts the battle in the right place in the sequence.

export type BattleEraId =
  | "great_crusade"
  | "horus_heresy"
  | "the_scouring"
  | "war_of_the_beast"
  | "age_of_apostasy"
  | "time_of_ending"
  | "era_indomitus";

export type Segmentum = "Solar" | "Obscurus" | "Ultima" | "Tempestus" | "Pacificus";

export type BattleOutcome =
  | "imperial_victory"
  | "chaos_victory"
  | "xenos_victory"
  | "renegade_victory"
  | "pyrrhic"
  | "stalemate"
  | "inconclusive"
  | "ongoing";

export interface BattleEra {
  id: BattleEraId;
  name: string;
  /** Short date span shown on the timeline. */
  year: string;
  color: string;
  /** Index into galaxyData.eras, so the existing galaxy backdrop matches the period. */
  galaxyEra: number;
  summary: string;
}

export interface BattleCommander {
  /** Use Character.name from characterLibrary.ts when a dossier exists. */
  name: string;
  factionId: string;
  role?: string;
}

export interface Battle {
  id: string;
  name: string;
  /** What the card shows. Do not invent a day when the sources do not give one. */
  dateLabel: string;
  /** See the file header. Ordering key, not a day-accurate timestamp. */
  sortYear: number;
  eraId: BattleEraId;
  /** Null when the battle is not part of a multi-battle campaign. */
  campaignId: string | null;
  /** 1-based order along the campaign arc. Null when campaignId is null. */
  campaignOrder: number | null;
  segmentum: Segmentum;
  location: string;
  x: number;
  y: number;
  /** Optional id from galaxyData.planets. */
  planetId?: string;
  /**
   * True when even the segmentum is weakly attested.
   * The panel already says every marker is schematic.
   */
  positionApproximate?: boolean;
  factions: string[];
  commanders: BattleCommander[];
  outcome: BattleOutcome;
  /** 1 = notable, 5 = galaxy-shaping. Drives marker size. */
  significance: 1 | 2 | 3 | 4 | 5;
  /** Why it mattered. Two to four sentences. No invented quotations. */
  significanceText: string;
  /** Book, codex, or campaign publication. */
  source: string;
  /** Set when a date or a famous detail is disputed or has been retold. */
  chronologyNote?: string;
  /** Overrides BattleEra.galaxyEra for the map backdrop (the Great Rift, territories). */
  galaxyEra?: number;
}

export interface Campaign {
  id: string;
  name: string;
  eraId: BattleEraId;
  color: string;
  summary: string;
}

export const battleEras: BattleEra[] = [
  {
    id: "great_crusade",
    name: "Great Crusade",
    year: "M30–005.M31",
    color: "#d4a843",
    galaxyEra: 4,
    summary: "The Emperor reunites humanity and names Horus Warmaster.",
  },
  {
    id: "horus_heresy",
    name: "Horus Heresy",
    year: "005–014.M31",
    color: "#c73030",
    galaxyEra: 5,
    summary: "Half the Legions turn on the Emperor. The war ends at Terra.",
  },
  {
    id: "the_scouring",
    name: "The Scouring",
    year: "M31",
    color: "#b8860b",
    galaxyEra: 6,
    summary: "Loyalists drive the Traitors into the Eye. The Legions are broken into Chapters.",
  },
  {
    id: "war_of_the_beast",
    name: "War of the Beast",
    year: "544–546.M32",
    color: "#6a8f3a",
    galaxyEra: 7,
    summary: "The greatest Ork Waaagh! since Ullanor strikes at Terra itself.",
  },
  {
    id: "age_of_apostasy",
    name: "Age of Apostasy",
    year: "M36",
    color: "#8b3a62",
    galaxyEra: 7,
    summary: "Goge Vandire's Reign of Blood, and the birth of the Adepta Sororitas.",
  },
  {
    id: "time_of_ending",
    name: "Time of Ending",
    year: "M41",
    color: "#c4843c",
    galaxyEra: 7,
    summary: "The classic 41st-millennium wars, ending as Cadia falls.",
  },
  {
    id: "era_indomitus",
    name: "Era Indomitus",
    year: "After the Rift",
    color: "#2060a0",
    galaxyEra: 13,
    summary: "Guilliman returns. The dates of this age are themselves in dispute.",
  },
];

export const campaigns: Campaign[] = [
  {
    id: "road_to_heresy",
    name: "Road to the Heresy",
    eraId: "great_crusade",
    color: "#e6c36a",
    summary: "The Triumph that made Horus Warmaster, and the wound on Davin that undid him. Two episodes of one fall, not one marching army.",
  },
  {
    id: "horus_heresy",
    name: "Horus Heresy",
    eraId: "horus_heresy",
    color: "#c73030",
    summary: "From Prospero and the Isstvan massacres through Calth, Signus, and the long road to the Siege of Terra.",
  },
  {
    id: "war_of_the_beast",
    name: "War of the Beast",
    eraId: "war_of_the_beast",
    color: "#6a8f3a",
    summary: "The Beast's blow at Terra, and the counter-attack that returned to Ullanor.",
  },
  {
    id: "gothic_war",
    name: "Gothic War",
    eraId: "time_of_ending",
    color: "#7a6bb5",
    summary: "Abaddon's 12th Black Crusade in the Gothic Sector. The Battlefleet Gothic war.",
  },
  {
    id: "macharian_conquests",
    name: "Macharian Conquests",
    eraId: "time_of_ending",
    color: "#e0c36a",
    summary: "Lord Solar Macharius's seven-year drive to the halo rim, and the collapse that followed his death.",
  },
  {
    id: "armageddon_wars",
    name: "Wars for Armageddon",
    eraId: "time_of_ending",
    color: "#d4a843",
    summary: "Three great wars for the hive world, and the defence of Hive Helsreach inside the third.",
  },
  {
    id: "damocles_gulf",
    name: "Damocles Gulf Crusades",
    eraId: "time_of_ending",
    color: "#4fc1e0",
    summary: "The 742.M41 crusade to Dal'yth, and the much later war for Mu'gulath Bay. Same region, centuries apart.",
  },
  {
    id: "tyrannic_wars",
    name: "Tyrannic Wars",
    eraId: "time_of_ending",
    color: "#9b30ff",
    summary: "Behemoth at Macragge, Kraken at Iyanden and Ichar IV, Leviathan at Baal.",
  },
  {
    id: "badab_war",
    name: "Badab War",
    eraId: "time_of_ending",
    color: "#c47b4a",
    summary: "Lufgt Huron's secession and the fall of the Palace of Thorns.",
  },
  {
    id: "sabbat_worlds",
    name: "Sabbat Worlds Crusade",
    eraId: "time_of_ending",
    color: "#c9a06a",
    summary: "Warmaster Slaydo's reconquest, decided in blood at Balhaut.",
  },
  {
    id: "siege_of_vraks",
    name: "Siege of Vraks",
    eraId: "time_of_ending",
    color: "#8a8478",
    summary: "Seventeen years of Krieg siegecraft on an armoury world that ended Perdita.",
  },
  {
    id: "thirteenth_black_crusade",
    name: "13th Black Crusade",
    eraId: "time_of_ending",
    color: "#ff4040",
    summary: "Abaddon's assault on the Cadian Gate, and the death of Cadia that opened the Great Rift.",
  },
  {
    id: "indomitus_crusade",
    name: "Indomitus Crusade",
    eraId: "era_indomitus",
    color: "#3d8fd4",
    summary: "Guilliman's return to Terra and the crusade he launched to hold a broken Imperium together.",
  },
  {
    id: "plague_wars",
    name: "Plague Wars",
    eraId: "era_indomitus",
    color: "#6a9a4a",
    summary: "Mortarion's invasion of Ultramar, ended when Guilliman faced him on Iax.",
  },
];

export const outcomeLabels: Record<BattleOutcome, string> = {
  imperial_victory: "Imperial victory",
  chaos_victory: "Chaos victory",
  xenos_victory: "Xenos victory",
  renegade_victory: "Renegade victory",
  pyrrhic: "Pyrrhic",
  stalemate: "Stalemate",
  inconclusive: "Inconclusive",
  ongoing: "Unresolved",
};

export const outcomeColors: Record<BattleOutcome, string> = {
  imperial_victory: "#d4a843",
  chaos_victory: "#c73030",
  xenos_victory: "#c084fc",
  renegade_victory: "#c47b4a",
  pyrrhic: "#e08a3c",
  stalemate: "#8a8f98",
  inconclusive: "#a0a4ad",
  ongoing: "#6b8cce",
};

const INDOMITUS_DATING =
  "Dark Imperium first set these wars about a century into M42. Later publications pulled the early Indomitus era much closer to the opening of the Great Rift, and treat the official dates as disputed even inside the Imperium. The year on this card is a sequence, not a settled date.";

export const battles: Battle[] = [
  {
    id: "pacification-of-luna",
    name: "Pacification of Luna",
    dateLabel: "Early Great Crusade (year unfixed)",
    sortYear: 29750,
    eraId: "great_crusade",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Solar",
    location: "Luna",
    x: 0.508,
    y: 0.532,
    planetId: "luna",
    factions: ["imperium"],
    commanders: [{ name: "The Emperor of Mankind", factionId: "imperium", role: "Led the reconquest of the Sol System" }],
    outcome: "imperial_victory",
    significance: 3,
    significanceText:
      "Before the Great Crusade could leave Sol, Luna's gene-cults had to be broken. Their flesh-craft became part of the engine that built the Legiones Astartes. The pacification is the opening act of the Crusade in the Horus Heresy background: Terra unified, then Luna, then the stars.",
    source: "Horus Heresy Book I: Betrayal; early Great Crusade background",
  },
  {
    id: "destruction-of-monarchia",
    name: "Destruction of Monarchia",
    dateLabel: "Late M30 (year unfixed)",
    sortYear: 29910,
    eraId: "great_crusade",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Ultima",
    location: "Monarchia, Khur",
    x: 0.64,
    y: 0.47,
    positionApproximate: true,
    factions: ["imperium"],
    commanders: [
      { name: "Roboute Guilliman", factionId: "imperium", role: "Carried out the Emperor's judgement" },
      { name: "Lorgar Aurelian", factionId: "chaos", role: "Primarch of the Word Bearers, humiliated here" },
    ],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "The Emperor ordered the perfect city of Monarchia razed because Lorgar had been worshipping him instead of conquering in his name. Guilliman's Ultramarines did the burning, and the Word Bearers were forced to kneel in the ashes. The military result was total. The religious result was the Primarch who would bring Chaos into the heart of the Crusade.",
    source: "The First Heretic (Aaron Dembski-Bowden)",
    chronologyNote: "Khur's segmentum is thinly attested. The marker sits in Ultima, where this compliance is usually placed.",
  },
  {
    id: "rangdan-xenocides",
    name: "Rangdan Xenocides",
    dateLabel: "M30 (dates fragmentary)",
    sortYear: 29960,
    eraId: "great_crusade",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "Rangdan xenocides, northern marches",
    x: 0.3,
    y: 0.18,
    positionApproximate: true,
    factions: ["imperium"],
    commanders: [{ name: "Lion El'Jonson", factionId: "imperium", role: "The Dark Angels bore the brunt" }],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "The Rangdan xenocides were the Crusade's most terrible xenos wars, and the Dark Angels carried them. What survives is fragmentary: more than one campaign, losses the Imperium would not publish, and hints that weapons were authorised which later ages were not meant to remember. The Lion's reputation as the Emperor's exterminator was made here.",
    source: "Horus Heresy Book VII: Inferno; scattered Horus Heresy background",
    chronologyNote: "Sources do not agree how many xenocides were fought, or in which decades. The marker is regional, in the galactic north.",
  },
  {
    id: "triumph-of-ullanor",
    name: "Triumph of Ullanor",
    dateLabel: "000.M31",
    sortYear: 31000,
    eraId: "great_crusade",
    campaignId: "road_to_heresy",
    campaignOrder: 1,
    segmentum: "Ultima",
    location: "Ullanor",
    x: 0.66,
    y: 0.34,
    factions: ["imperium", "orks"],
    commanders: [{ name: "Horus Lupercal", factionId: "chaos", role: "Named Warmaster after the victory" }],
    outcome: "imperial_victory",
    significance: 5,
    significanceText:
      "Ullanor was the greatest Ork empire the Great Crusade ever faced, and the Emperor broke it in person. At the triumph he named Horus Warmaster, gave the Crusade into his hands, and returned to Terra to work in secret. Every later grievance of the Primarchs starts from that decision. The war was an ending, and the appointment was the beginning of the Heresy.",
    source: "Horus Rising (Dan Abnett); Horus Heresy background",
  },
  {
    id: "davin-campaign",
    name: "The Davin Campaign",
    dateLabel: "c.004.M31",
    sortYear: 31003,
    eraId: "great_crusade",
    campaignId: "road_to_heresy",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Davin and its moon",
    x: 0.62,
    y: 0.38,
    planetId: "davin",
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Horus Lupercal", factionId: "chaos", role: "Wounded, then turned" },
      { name: "Erebus", factionId: "chaos", role: "Architect of the lodge" },
    ],
    outcome: "pyrrhic",
    significance: 5,
    significanceText:
      "Horus was struck down on Davin's moon and carried into the Serpent Lodge to be healed. Erebus used that healing to turn the Warmaster against the Emperor. The campaign itself was a compliance, and what it cost was the loyalty of the man the Crusade had been given to. The Isstvan massacres follow from this wound.",
    source: "False Gods (Graham McNeill)",
    chronologyNote: "The novels place Davin in the last years of the Crusade, immediately before the Heresy. A single calendar day is not fixed.",
  },
  {
    id: "burning-of-prospero",
    name: "Burning of Prospero",
    dateLabel: "c.004.M31",
    sortYear: 31004,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 1,
    segmentum: "Obscurus",
    location: "Prospero",
    x: 0.48,
    y: 0.26,
    planetId: "prospero",
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Leman Russ", factionId: "imperium", role: "Led the censure fleet" },
      { name: "Magnus the Red", factionId: "chaos", role: "Primarch of the Thousand Sons" },
    ],
    outcome: "imperial_victory",
    significance: 5,
    significanceText:
      "The Space Wolves, with the Custodians and the Sisters of Silence, burned the Thousand Sons' home world. Magnus had already shattered the Emperor's webway by trying to warn him of Horus, and the censure host arrived believing the Sorcerer-King a traitor. Prospero died, and the Thousand Sons were driven into the arms of Tzeentch. The battle is a loyalist victory and one of the Heresy's worst strategic disasters.",
    source: "A Thousand Sons (Graham McNeill); Prospero Burns (Dan Abnett)",
    chronologyNote:
      "The Horus Heresy novels place the Burning at the opening of the war, before the Isstvan massacres. Older timelines have disagreed about that order. The year is commonly given as 004.M31.",
  },
  {
    id: "isstvan-iii",
    name: "Isstvan III Atrocity",
    dateLabel: "005.M31",
    sortYear: 31005,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Isstvan III",
    x: 0.76,
    y: 0.33,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Horus Lupercal", factionId: "chaos", role: "Ordered the virus-bombing" },
      { name: "Angron", factionId: "chaos", role: "Would not wait for the virus to finish it" },
      { name: "Fulgrim", factionId: "chaos" },
      { name: "Mortarion", factionId: "chaos" },
      { name: "Garviel Loken", factionId: "imperium", role: "Loyalist Luna Wolf, left to die" },
      { name: "Nathaniel Garro", factionId: "imperium", role: "Escaped aboard the Eisenstein" },
    ],
    outcome: "chaos_victory",
    significance: 5,
    significanceText:
      "Horus, Angron, Mortarion, and Fulgrim virus-bombed Isstvan III to kill the loyalists inside their own Legions. Saul Tarvitz carried a warning to the surface, and the survivors held out far longer than the Warmaster had planned. Angron's impatience turned a purge into a battle. Garro's flight on the Eisenstein carried proof of the betrayal to Terra, and the Heresy was no longer a secret.",
    source: "Galaxy in Flames (Ben Counter); Horus Heresy Book II: Massacre",
    chronologyNote: "The Isstvan system lies in Ultima Segmentum, far from Terra. The app's older planet dots put it further south; this marker follows the Ultima placement.",
  },
  {
    id: "dropsite-massacre",
    name: "Drop Site Massacre",
    dateLabel: "006.M31",
    sortYear: 31006,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 3,
    segmentum: "Ultima",
    location: "Isstvan V",
    x: 0.785,
    y: 0.355,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Ferrus Manus", factionId: "imperium", role: "Slain by Fulgrim" },
      { name: "Fulgrim", factionId: "chaos", role: "Killed his closest brother" },
      { name: "Vulkan", factionId: "imperium", role: "Captured" },
      { name: "Corvus Corax", factionId: "imperium", role: "Cut his way out with a remnant" },
      { name: "Horus Lupercal", factionId: "chaos" },
      { name: "Perturabo", factionId: "chaos" },
      { name: "Konrad Curze", factionId: "chaos" },
      { name: "Alpharius / Omegon", factionId: "chaos" },
      { name: "Lorgar Aurelian", factionId: "chaos" },
    ],
    outcome: "chaos_victory",
    significance: 5,
    significanceText:
      "Four Legions were sent to punish Horus, and three of them — the Night Lords, Iron Warriors, Alpha Legion, and Word Bearers — were already his. The Iron Hands, Salamanders, and Raven Guard were slaughtered on the drop site. Fulgrim beheaded Ferrus Manus, Vulkan was taken, and Corax escaped with a broken remnant of his Legion. After Isstvan V the Traitors had the initiative for the rest of the war.",
    source: "Fulgrim (Graham McNeill); Horus Heresy Book II: Massacre",
  },
  {
    id: "schism-of-mars",
    name: "Schism of Mars",
    dateLabel: "Early Heresy, c.006.M31",
    sortYear: 31006.5,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 4,
    segmentum: "Solar",
    location: "Mars",
    x: 0.488,
    y: 0.508,
    planetId: "mars",
    factions: ["mechanicus", "dark_mechanicum", "imperium"],
    commanders: [
      { name: "Kelbor-Hal", factionId: "dark_mechanicum", role: "Fabricator-General, opened Mars to Horus" },
      { name: "Koriel Zeth", factionId: "mechanicus", role: "Loyalist forge-mistress" },
    ],
    outcome: "chaos_victory",
    significance: 4,
    significanceText:
      "Kelbor-Hal threw the Fabricator-General's office behind Horus, and Mars tore itself apart between Mechanicum loyalists and the newborn Dark Mechanicum. The Traitors gained forges, Titans, and the industrial depth the Crusade had been built on. Terra would spend the rest of the Heresy with its armoury world in enemy hands. Loyalist Mars was recovered only after the war.",
    source: "Mechanicum (Graham McNeill)",
  },
  {
    id: "battle-of-phall",
    name: "Battle of Phall",
    dateLabel: "Early Heresy (year unfixed)",
    sortYear: 31006.8,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 5,
    segmentum: "Obscurus",
    location: "Phall system",
    x: 0.56,
    y: 0.28,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Perturabo", factionId: "chaos", role: "Brought the Iron Warriors fleet" },
    ],
    outcome: "pyrrhic",
    significance: 3,
    significanceText:
      "A Retribution Fleet of Imperial Fists under Captain Alexis Polux, becalmed at Phall, met Perturabo's fleet and beat it in a brutal void battle. Dorn's recall then arrived, ordering the Fists home to Terra. Polux obeyed, and the tactical victory was abandoned on the warp translation. Phall is remembered as the battle the loyalists won and then chose not to finish.",
    source: "The Crimson Fist (John French)",
    chronologyNote: "Phall's segmentum is not firmly charted. The marker sits in the northern Imperium.",
  },
  {
    id: "battle-of-calth",
    name: "Battle of Calth",
    dateLabel: "007.M31",
    sortYear: 31007,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 6,
    segmentum: "Ultima",
    location: "Calth, Ultramar",
    x: 0.735,
    y: 0.395,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Roboute Guilliman", factionId: "imperium" },
      { name: "Lorgar Aurelian", factionId: "chaos", role: "Ordered the betrayal, then departed" },
      { name: "Kor Phaeron", factionId: "chaos", role: "Left to finish Calth" },
      { name: "Aeonid Thiel", factionId: "imperium", role: "Loyalist captain, marked for censure, then indispensable" },
    ],
    outcome: "pyrrhic",
    significance: 5,
    significanceText:
      "Under cover of a muster against the orks, the Word Bearers turned on the Ultramarines at Calth. The Veridia star was poisoned, Calth's surface was killed, and the Ruinstorm began to cut Ultramar off from Terra. Guilliman's Legion survived and hunted Kor Phaeron's force into the underworld, so Calth itself was a loyalist recovery. The Shadow Crusade around it kept Guilliman away from the Siege.",
    source: "Know No Fear (Dan Abnett)",
  },
  {
    id: "battle-of-signus",
    name: "Battle of Signus Prime",
    dateLabel: "c.007–008.M31",
    sortYear: 31008,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 7,
    segmentum: "Ultima",
    location: "Signus Cluster",
    x: 0.8,
    y: 0.3,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [{ name: "Sanguinius", factionId: "imperium", role: "Refused the Rage" }],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Horus sent the Blood Angels to the Signus Cluster and into a trap built by daemons, chiefly Ka'Bandha and Kyriss. The Legion was pushed toward the Red Thirst and the Black Rage that would haunt it forever. Sanguinius broke the snare and refused daemonhood. Signus failed to turn the IX Legion, and it wounded them in a way ten thousand years did not heal.",
    source: "Fear to Tread (James Swallow)",
    chronologyNote: "The novel places Signus in the same broad season as the Shadow Crusade. It does not lock a single day. The cluster's chart position is regional, in northern Ultima.",
  },
  {
    id: "thramas-crusade",
    name: "Thramas Crusade",
    dateLabel: "Middle Heresy (overlaps other fronts)",
    sortYear: 31008.5,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 8,
    segmentum: "Ultima",
    location: "Thramas sector, eastern fringe",
    x: 0.86,
    y: 0.34,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Lion El'Jonson", factionId: "imperium" },
      { name: "Konrad Curze", factionId: "chaos" },
    ],
    outcome: "inconclusive",
    significance: 3,
    significanceText:
      "The Dark Angels and the Night Lords spent the middle of the Heresy tearing the Thramas sector apart. The Lion and Curze hunted each other through a war of ambush, fleet actions, and atrocities, and neither Legion reached Terra in time to decide the Siege. Thramas is why two of the most dangerous Primarchs were absent when Horus landed on Terra.",
    source: "Savage Weapons and Prince of Crows (Aaron Dembski-Bowden)",
    chronologyNote: "The crusade overlaps Calth, Signus, and later campaigns. It is placed here so the arc follows the war's middle years. The sector marker is regional.",
  },
  {
    id: "battle-of-tallarn",
    name: "Battle of Tallarn",
    dateLabel: "Mid-Heresy (a years-long campaign)",
    sortYear: 31010,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 9,
    segmentum: "Tempestus",
    location: "Tallarn",
    x: 0.5,
    y: 0.68,
    planetId: "tallarn",
    factions: ["imperium", "chaos"],
    commanders: [{ name: "Perturabo", factionId: "chaos", role: "Opened the battle with a virus-bombing" }],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Perturabo virus-bombed Tallarn, then found the world would not be taken from orbit. What followed was the largest armoured battle of the Heresy, fought in a poisoned desert by crews who could not open their hatches. The Iron Warriors never secured the planet. Tallarn survived as a wasteland, and its people as the Desert Raiders.",
    source: "Tallarn (John French); Legions Imperialis: The Devastation of Tallarn",
  },
  {
    id: "battle-of-molech",
    name: "Battle of Molech",
    dateLabel: "Mid-to-late Heresy",
    sortYear: 31011,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 10,
    segmentum: "Solar",
    location: "Molech",
    x: 0.58,
    y: 0.48,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [{ name: "Horus Lupercal", factionId: "chaos", role: "Entered the gate" }],
    outcome: "chaos_victory",
    significance: 4,
    significanceText:
      "Molech was a knight world where the Emperor had once passed through a warp gate and returned with power he never explained. Horus came back, broke the loyalist and knightly defence, and walked the same road. He came out of it far beyond the Warmaster who had started the war. The Siege of Terra is fought by the man who returned from Molech.",
    source: "Vengeful Spirit (Graham McNeill)",
    chronologyNote: "Molech is a knight world on the approaches to the Imperium's heart. Its published chart position is not fixed; the marker sits in Segmentum Solar.",
  },
  {
    id: "battle-of-trisolian",
    name: "Battle of Trisolian",
    dateLabel: "Late Heresy, before the Siege",
    sortYear: 31012,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 11,
    segmentum: "Solar",
    location: "Trisolian system",
    x: 0.54,
    y: 0.46,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Leman Russ", factionId: "imperium", role: "Boarded the Vengeful Spirit" },
      { name: "Horus Lupercal", factionId: "chaos", role: "Wounded, not slain" },
    ],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "Leman Russ gambled the Space Wolves on one boarding action against the Vengeful Spirit. With the Emperor's Spear he wounded Horus, and the wound never truly closed. Russ was broken in return and would not stand at the Siege. Trisolian is the battle that came closest to killing the Warmaster before Terra, and failed.",
    source: "Wolfsbane (Guy Haley)",
    chronologyNote: "Trisolian is on the road to Terra. The marker is a Solar-approach placement, not a fixed chart coordinate.",
  },
  {
    id: "battle-of-beta-garmon",
    name: "Battle of Beta-Garmon",
    dateLabel: "Eve of the Siege",
    sortYear: 31013.5,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 12,
    segmentum: "Solar",
    location: "Beta-Garmon Cluster",
    x: 0.53,
    y: 0.44,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Sanguinius", factionId: "imperium", role: "Commanded the loyalist host" },
      { name: "Horus Lupercal", factionId: "chaos" },
    ],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "Beta-Garmon was the gate complex on the road to Sol, and both sides spent Titan Legions there until the cluster was called a graveyard. Sanguinius held the loyalist command. The Traitors won the campaign and opened the last approach to Terra. The price in god-machines scarred the Collegia Titanica on both sides for the rest of the war.",
    source: "Titandeath (Guy Haley)",
    chronologyNote: "The cluster is the gateway to the Sol System in the Siege background. The marker sits on that approach rather than on a published coordinate.",
  },
  {
    id: "siege-of-terra",
    name: "Siege of Terra",
    dateLabel: "014.M31",
    sortYear: 31014,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 13,
    segmentum: "Solar",
    location: "Holy Terra and the Sol System",
    x: 0.5,
    y: 0.52,
    planetId: "terra",
    factions: ["imperium", "chaos", "mechanicus", "dark_mechanicum"],
    commanders: [
      { name: "Rogal Dorn", factionId: "imperium", role: "Praetorian of Terra" },
      { name: "Sanguinius", factionId: "imperium" },
      { name: "Jaghatai Khan", factionId: "imperium" },
      { name: "Vulkan", factionId: "imperium", role: "On Terra during the Siege" },
      { name: "Horus Lupercal", factionId: "chaos" },
      { name: "Perturabo", factionId: "chaos", role: "Master of the Traitor siege" },
      { name: "Mortarion", factionId: "chaos" },
      { name: "Angron", factionId: "chaos" },
      { name: "Fulgrim", factionId: "chaos" },
    ],
    outcome: "pyrrhic",
    significance: 5,
    significanceText:
      "Horus's host broke the Sol System and laid siege to the Imperial Palace. Dorn had prepared the defences, the Khan fought the mobile war, and Sanguinius held walls that should have fallen. The Emperor remained on the Golden Throne, holding the webway breach shut. The Traitors reached the Inner Palace and did not keep it, and the Siege ended as a loyalist survival and the death of the Emperor's reign.",
    source: "The Siege of Terra series, from The Solar War through The End and the Death",
    chronologyNote:
      "Older backgrounds date the Emperor's fall to 014.M31. The Siege novels stretch the last battles and do not fix a single day-count. Guilliman, the Lion, and Russ were not in the Palace for the final assault.",
  },
  {
    id: "vengeful-spirit",
    name: "Boarding of the Vengeful Spirit",
    dateLabel: "014.M31",
    sortYear: 31014.5,
    eraId: "horus_heresy",
    campaignId: "horus_heresy",
    campaignOrder: 14,
    segmentum: "Solar",
    location: "Above Terra, aboard the Vengeful Spirit",
    x: 0.516,
    y: 0.5,
    planetId: "terra",
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Sanguinius", factionId: "imperium", role: "Slain by Horus" },
      { name: "Horus Lupercal", factionId: "chaos", role: "Destroyed" },
      { name: "Rogal Dorn", factionId: "imperium", role: "Reached the ship and bore the Emperor back" },
    ],
    outcome: "pyrrhic",
    significance: 5,
    significanceText:
      "The Emperor, Sanguinius, and Dorn teleported to the Vengeful Spirit because the Palace could not endure another day. Sanguinius died at Horus's hand, the Emperor destroyed Horus and was himself left dying, and Dorn carried him back to the Golden Throne. Everything the Imperium is for the next ten thousand years — the Throne, the faith, the half-dead god — is this hour.",
    source: "The End and the Death (Dan Abnett); the older Siege of Terra background",
    chronologyNote:
      "The End and the Death expands the duel far past the older codex summary. This card keeps to what those accounts agree on: Sanguinius dead, Horus destroyed, the Emperor entombed.",
  },
  {
    id: "destruction-of-caliban",
    name: "Destruction of Caliban",
    dateLabel: "Early Scouring (year unfixed)",
    sortYear: 31020,
    eraId: "the_scouring",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "Caliban",
    x: 0.45,
    y: 0.25,
    planetId: "caliban",
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Lion El'Jonson", factionId: "imperium" },
      { name: "Luther", factionId: "chaos", role: "Castellan who turned" },
    ],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "The Lion returned to Caliban and found Luther in rebellion, half the Dark Angels with him. Their battle broke the planet: the Fallen were scattered through the warp, Luther was left raving, and the Lion was borne away by the Watchers in the Dark. The Rock is what remains of Caliban. The Dark Angels have kept the secret ever since.",
    source: "Codex: Dark Angels; Horus Heresy background, including Angels of Caliban",
    chronologyNote: "The Lion's return in the Era Indomitus, told in later books, confirms he survived. It does not fix the year Caliban broke.",
  },
  {
    id: "the-iron-cage",
    name: "The Iron Cage",
    dateLabel: "Early Scouring (year unfixed)",
    sortYear: 31030,
    eraId: "the_scouring",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "Sebastus IV",
    x: 0.46,
    y: 0.4,
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Rogal Dorn", factionId: "imperium" },
      { name: "Perturabo", factionId: "chaos" },
    ],
    outcome: "inconclusive",
    significance: 4,
    significanceText:
      "Perturabo built a fortress on Sebastus IV and invited the Imperial Fists to break it. Dorn obliged, and the Iron Cage became a grinding slaughter that both Legions claim as their victory. Guilliman's arrival ended the battle. The blood debt of the Cage is part of why the Fists accepted the Codex Astartes and the Second Founding, however bitterly.",
    source: "Index Astartes: Imperial Fists and Iron Warriors",
    chronologyNote: "Sebastus IV has no stable segmentum coordinate in these sources. The marker sits on the Solar–Obscurus approach. Both sides' victory claims are canonical; neither is settled.",
  },
  {
    id: "battle-of-thessala",
    name: "Battle of Thessala",
    dateLabel: "121.M31",
    sortYear: 31121,
    eraId: "the_scouring",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Ultima",
    location: "Thessala",
    x: 0.7,
    y: 0.5,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Roboute Guilliman", factionId: "imperium", role: "Wounded and placed in stasis" },
      { name: "Fulgrim", factionId: "chaos" },
    ],
    outcome: "chaos_victory",
    significance: 4,
    significanceText:
      "Fulgrim met Guilliman at Thessala and cut him down with a blade that would not let the wound close. The Ultramarines Primarch was set in a stasis field on Macragge, neither dead nor able to rule. The Imperium lost its most capable statesman for the rest of the Age. His return, ten millennia later, is the start of the Era Indomitus.",
    source: "Dark Imperium (Guy Haley); Codex: Space Marines background",
    chronologyNote: "121.M31 is the year Dark Imperium's background gives for the wound. It is the commonly repeated date.",
  },
  {
    id: "first-black-crusade",
    name: "First Black Crusade",
    dateLabel: "781.M31 (codex date)",
    sortYear: 31781,
    eraId: "the_scouring",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "The Eye of Terror",
    x: 0.39,
    y: 0.33,
    planetId: "eye_of_terror",
    positionApproximate: true,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Sigismund", factionId: "imperium", role: "High Marshal of the Black Templars, slain" },
      { name: "Ezekyle Abaddon", factionId: "chaos" },
    ],
    outcome: "chaos_victory",
    significance: 4,
    significanceText:
      "Abaddon's first Black Crusade is the start of the Long War as the codices tell it. Sigismund, first Emperor's Champion and High Marshal of the Black Templars, met him in the void and died. The Templar kept the oath to find the traitor and fight him, and he did not win the battle. Abaddon took from it the pattern of every crusade since.",
    source: "Codex: Chaos Space Marines; Black Legion (Aaron Dembski-Bowden)",
    chronologyNote:
      "Codex timelines date the First Black Crusade to 781.M31, centuries after the Scouring proper. The Black Legion novels tell Sigismund's death against Abaddon without locking that same year. The duel is placed at the Eye; it is a void battle, so the marker is regional.",
  },
  {
    id: "beast-attacks-terra",
    name: "The Beast Attacks Terra",
    dateLabel: "544.M32",
    sortYear: 32544,
    eraId: "war_of_the_beast",
    campaignId: "war_of_the_beast",
    campaignOrder: 1,
    segmentum: "Solar",
    location: "Holy Terra",
    x: 0.492,
    y: 0.5,
    planetId: "terra",
    factions: ["imperium", "orks"],
    commanders: [{ name: "Vulkan", factionId: "imperium", role: "Returned during the war" }],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "An Ork attack moon appeared over Terra, and the Imperial Fists were nearly destroyed trying to break the Waaagh!. The Last Wall called their successor chapters back together. A Proletarian Crusade of hastily armed civilians and PDF was thrown at the greenskins and massacred. Terra held, and the shame of how close the palace came is the point of the war.",
    source: "The Beast Arises series",
  },
  {
    id: "ullanor-the-beast",
    name: "Battle of Ullanor",
    dateLabel: "546.M32",
    sortYear: 32546,
    eraId: "war_of_the_beast",
    campaignId: "war_of_the_beast",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Ullanor",
    x: 0.678,
    y: 0.355,
    factions: ["imperium", "orks"],
    commanders: [{ name: "Vulkan", factionId: "imperium", role: "Lost in the killing of the Beast" }],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "The Imperium struck back at Ullanor, the Beast's capital, on the same world where the Emperor had once triumphed. Vulkan confronted the Beast and did not return. The prime-ork was killed and the attack moons failed. The Beast Arises series presents more than one prime-ork under that name, so the victory is real and the legend is messier than a single duel.",
    source: "The Beast Arises series",
  },
  {
    id: "fall-of-vandire",
    name: "Fall of Goge Vandire",
    dateLabel: "M36 (year disputed)",
    sortYear: 36300,
    eraId: "age_of_apostasy",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Solar",
    location: "Ecclesiarchal Palace, Holy Terra",
    x: 0.498,
    y: 0.535,
    planetId: "terra",
    factions: ["imperium"],
    commanders: [],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "High Lord Goge Vandire's Reign of Blood yoked the Administratum and the Ecclesiarchy into a tyranny preached as faith. Sebastian Thor's Confederation of Light rose against him. Alicia Dominica and the Brides of the Emperor, shown what Vandire truly was, executed him in his own palace. From the Brides came the Adepta Sororitas, and from the aftermath the Decree Passive, which forbade the Ecclesiarchy its own armies of men.",
    source: "Codex: Adepta Sororitas; Ecclesiarchy background",
    chronologyNote: "The Age of Apostasy is placed in M36. Published timelines do not agree on the exact years of Vandire's reign or of his death.",
  },
  {
    id: "battle-of-gethsemane",
    name: "Battle of Gethsemane",
    dateLabel: "151.M41",
    sortYear: 41151,
    eraId: "time_of_ending",
    campaignId: "gothic_war",
    campaignOrder: 1,
    segmentum: "Obscurus",
    location: "Gethsemane system, Gothic Sector",
    x: 0.46,
    y: 0.27,
    factions: ["imperium", "chaos", "eldar"],
    commanders: [],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "The Gothic War began in 139.M41 when Abaddon loosed the 12th Black Crusade, the Planet Killer, and captured Blackstone Fortresses on the Gothic Sector. For years Battlefleet Gothic was on the defensive. At Gethsemane in 151.M41 Lord Admiral Ravensburg, with Aeldari allies, finally destroyed a major Chaos fleet. It was the first great Imperial victory of the war, and the turn.",
    source: "Battlefleet Gothic rulebook",
  },
  {
    id: "battle-of-schindlegeist",
    name: "Battle of Schindlegeist",
    dateLabel: "151.M41",
    sortYear: 41151.5,
    eraId: "time_of_ending",
    campaignId: "gothic_war",
    campaignOrder: 2,
    segmentum: "Obscurus",
    location: "Schindlegeist, Gothic Sector",
    x: 0.44,
    y: 0.25,
    factions: ["imperium", "chaos", "eldar"],
    commanders: [{ name: "Ezekyle Abaddon", factionId: "chaos" }],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Abaddon brought his Blackstone Fortresses to Schindlegeist to murder the system's star, as he had already done at Tarantis. Imperial and Aeldari ships were waiting. Captain Abridal drove the battleship Flame of Purity into the fortresses' converging beams and broke the firing sequence at the cost of his ship. Abaddon fled with two fortresses, and the third, along with the other Blackstones in the sector, was destroyed.",
    source: "Battlefleet Gothic rulebook",
    chronologyNote:
      "Gethsemane and Schindlegeist are both placed in 151.M41. Some accounts date the Gothic War's final clearance of raiders to 160.M41. The war's end is not a single day.",
  },
  {
    id: "macharian-conquests",
    name: "Macharian Conquests",
    dateLabel: "392–399.M41",
    sortYear: 41392,
    eraId: "time_of_ending",
    campaignId: "macharian_conquests",
    campaignOrder: 1,
    segmentum: "Pacificus",
    location: "Segmentum Pacificus, the drive to the rim",
    x: 0.22,
    y: 0.48,
    factions: ["imperium"],
    commanders: [{ name: "Lord Solar Macharius", factionId: "imperium" }],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Lord Solar Macharius conquered a thousand worlds in seven years, the largest Imperial crusade since the founding of the Segmentae. He pushed through Segmentum Pacificus to the edge of the Astronomican's light, where Navigators could no longer be sure of the warp. The conquests are the high-water mark of M41 generalship. They were also too large for the Imperium to hold once the man himself was gone.",
    source: "Codex: Astra Militarum; Macharian Crusade background",
  },
  {
    id: "death-of-macharius",
    name: "Death of Macharius",
    dateLabel: "c.399–400.M41",
    sortYear: 41399,
    eraId: "time_of_ending",
    campaignId: "macharian_conquests",
    campaignOrder: 2,
    segmentum: "Pacificus",
    location: "The halo rim, Segmentum Pacificus",
    x: 0.12,
    y: 0.46,
    positionApproximate: true,
    factions: ["imperium"],
    commanders: [{ name: "Lord Solar Macharius", factionId: "imperium", role: "Died at the edge of his conquests" }],
    outcome: "pyrrhic",
    significance: 3,
    significanceText:
      "Macharius died as the conquests reached the rim, and his generals would not agree who should follow him. The Macharian Heresy burned through the worlds he had just taken. The Imperium spent decades winning back its own crusade. The marker is the rim itself: the campaign ended where the Astronomican failed, not on a single famous city.",
    source: "Codex: Astra Militarum; Macharian Crusade background",
    chronologyNote: "The conquests are dated 392–399.M41. Sources differ on whether his death falls in 399 or 400.M41.",
  },
  {
    id: "first-war-armageddon",
    name: "First War for Armageddon",
    dateLabel: "444.M41",
    sortYear: 41444,
    eraId: "time_of_ending",
    campaignId: "armageddon_wars",
    campaignOrder: 1,
    segmentum: "Solar",
    location: "Armageddon",
    x: 0.57,
    y: 0.4,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Angron", factionId: "chaos", role: "Banished" },
      { name: "Logan Grimnar", factionId: "imperium", role: "Great Wolf in the war's aftermath" },
    ],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Angron and a Word Bearers host invaded Armageddon and were met by the Grey Knights, who banished the daemon Primarch. The Space Wolves fought in the war, and the Inquisition's attempt to silence every witness afterwards became the Months of Shame, a quiet war between Wolves and the Ordo Malleus. Armageddon was saved. The people who saved it were not all allowed to remember.",
    source: "Codex: Armageddon; The Emperor's Gift (Aaron Dembski-Bowden)",
    chronologyNote: "Armageddon lies in Segmentum Solar. Later material adds further wars for the world in the Era Indomitus, including a Fourth War; those are outside this entry.",
  },
  {
    id: "dal-yth-prime",
    name: "Battle of Dal'yth Prime",
    dateLabel: "742.M41",
    sortYear: 41742,
    eraId: "time_of_ending",
    campaignId: "damocles_gulf",
    campaignOrder: 1,
    segmentum: "Ultima",
    location: "Dal'yth Prime, beyond the Damocles Gulf",
    x: 0.81,
    y: 0.57,
    positionApproximate: true,
    factions: ["imperium", "tau"],
    commanders: [],
    outcome: "stalemate",
    significance: 3,
    significanceText:
      "The Damocles Gulf Crusade crossed into the T'au Empire and reached the sept of Dal'yth. General Wendall Gauge's army found a major sept world, not a colony, and the advance stalled at Gel'bryn. The crusade withdrew under truce, and codex accounts tie that withdrawal to the news of Hive Fleet Behemoth. The Imperium had met the T'au in open war and had not beaten them.",
    source: "Codex: T'au Empire",
    chronologyNote: "The crusade is dated 742–745.M41. Dal'yth's marker sits on the Eastern Fringe near the T'au sept worlds.",
  },
  {
    id: "battle-of-macragge",
    name: "Battle of Macragge",
    dateLabel: "745.M41",
    sortYear: 41745,
    eraId: "time_of_ending",
    campaignId: "tyrannic_wars",
    campaignOrder: 1,
    segmentum: "Ultima",
    location: "Macragge",
    x: 0.72,
    y: 0.42,
    planetId: "macragge",
    factions: ["imperium", "tyranids"],
    commanders: [{ name: "Marneus Calgar", factionId: "imperium", role: "Wounded; the 1st Company was lost" }],
    outcome: "pyrrhic",
    significance: 5,
    significanceText:
      "Hive Fleet Behemoth fell on Ultramar and was met at Macragge. The Ultramarines' 1st Company died almost to the last battle-brother holding the polar fortresses. Calgar was grievously wounded and rose again in bionics. The hive fleet was broken, the first Tyrannic War was won, and the Imperium learned that the Tyranids had not sent their only fleet.",
    source: "Codex: Tyranids; Codex: Space Marines",
  },
  {
    id: "sabbat-worlds-opening",
    name: "Opening of the Sabbat Worlds Crusade",
    dateLabel: "755.M41",
    sortYear: 41755,
    eraId: "time_of_ending",
    campaignId: "sabbat_worlds",
    campaignOrder: 1,
    segmentum: "Pacificus",
    location: "The Sabbat Worlds",
    x: 0.2,
    y: 0.38,
    planetId: "sabbat_worlds",
    factions: ["imperium", "chaos"],
    commanders: [{ name: "Warmaster Slaydo", factionId: "imperium" }],
    outcome: "ongoing",
    significance: 3,
    significanceText:
      "Warmaster Slaydo opened a crusade to retake the Sabbat Worlds, a region of Segmentum Pacificus long fallen to Chaos. This entry is the launching of that war, not one field. It mattered because it committed the Imperium to a generation of reconquest, and because the soldiers who fought it — among them Ibram Gaunt's Tanith — become the way most readers meet the 41st millennium's ordinary wars.",
    source: "Sabbat Worlds Crusade background; Gaunt's Ghosts (Dan Abnett)",
  },
  {
    id: "battle-of-balhaut",
    name: "Battle of Balhaut",
    dateLabel: "765.M41",
    sortYear: 41765,
    eraId: "time_of_ending",
    campaignId: "sabbat_worlds",
    campaignOrder: 2,
    segmentum: "Pacificus",
    location: "Balhaut, Sabbat Worlds",
    x: 0.24,
    y: 0.42,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Warmaster Slaydo", factionId: "imperium", role: "Killed taking the victory" },
      { name: "Ibram Gaunt", factionId: "imperium" },
      { name: "Warmaster Macaroth", factionId: "imperium", role: "Succeeded Slaydo after the battle" },
    ],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Balhaut was the decisive battle of the crusade's first decade. Slaydo broke the Chaos host of Archon Nadzybar and died doing it. Macaroth inherited the Warmastery and a victory he then spent decades failing to finish cleanly. For the Ghosts, Balhaut is the battle their founder survived and their first Warmaster did not, and the crusade continued with its moral high point already behind it.",
    source: "Sabbat Worlds Crusade background; Gaunt's Ghosts (Dan Abnett)",
  },
  {
    id: "vraks-landings",
    name: "Siege of Vraks Begins",
    dateLabel: "813.M41",
    sortYear: 41813,
    eraId: "time_of_ending",
    campaignId: "siege_of_vraks",
    campaignOrder: 1,
    segmentum: "Obscurus",
    location: "Vraks Prime, Scarus Sector",
    x: 0.4,
    y: 0.27,
    factions: ["imperium", "chaos"],
    commanders: [],
    outcome: "ongoing",
    significance: 3,
    significanceText:
      "After a failed assassination of the apostate Cardinal Xaphan, the armoury world of Vraks rose in revolt. The Departmento Munitorum sent the 88th Siege Army, Death Korps of Krieg regiments under Lord Commander Zuehlke, to dig them out. The siege that began in 813.M41 was planned as a twelve-year attrition. It lasted seventeen, and it did not stay a purely human war.",
    source: "Imperial Armour Volumes 5–7: The Siege of Vraks",
  },
  {
    id: "fall-of-vraks",
    name: "Fall of Vraks",
    dateLabel: "830.M41",
    sortYear: 41830,
    eraId: "time_of_ending",
    campaignId: "siege_of_vraks",
    campaignOrder: 2,
    segmentum: "Obscurus",
    location: "The Citadel, Vraks Prime",
    x: 0.418,
    y: 0.255,
    factions: ["imperium", "chaos"],
    commanders: [{ name: "Azrael", factionId: "imperium", role: "Committed Dark Angels when the Alpha Legion revealed itself" }],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "By the siege's later years the Alpha Legion warlord Arkos and daemonic allies had turned a mutiny into a Chaos war. Azrael brought Dark Angels, the Ordo Malleus under Inquisitor Lord Hector Rex joined the endgame, and the Citadel finally fell. Imperial Armour records the cost at about fourteen million Guardsmen. Vraks was declared Perdita: the shells were back in Imperial hands, and the world that had stored them was dead.",
    source: "Imperial Armour Volumes 5–7: The Siege of Vraks",
  },
  {
    id: "badab-outbreak",
    name: "Outbreak of the Badab War",
    dateLabel: "901.M41",
    sortYear: 41901,
    eraId: "time_of_ending",
    campaignId: "badab_war",
    campaignOrder: 1,
    segmentum: "Ultima",
    location: "The Maelstrom Zone",
    x: 0.61,
    y: 0.49,
    factions: ["imperium"],
    commanders: [],
    outcome: "renegade_victory",
    significance: 3,
    significanceText:
      "Lufgt Huron, Tyrant of Badab and Chapter Master of the Astral Claws, destroyed an Imperial investigation fleet rather than answer for tithes he had withheld. Three other Chapters would side with him. The war is dated 901–912.M41, though open fighting across the Maelstrom Zone is often reckoned from 904.M41. A Space Marine civil war had begun inside the Imperium.",
    source: "Imperial Armour Volumes 9–10: The Badab War",
    chronologyNote: "Huron's name is spelled Lufgt in the Imperial Armour volumes. Other publications have used Lugft.",
  },
  {
    id: "fall-of-badab",
    name: "Fall of Badab",
    dateLabel: "912.M41",
    sortYear: 41912,
    eraId: "time_of_ending",
    campaignId: "badab_war",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Palace of Thorns, Badab",
    x: 0.63,
    y: 0.51,
    planetId: "badab",
    factions: ["imperium"],
    commanders: [],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "The Star Phantoms stormed the Palace of Thorns under orbital bombardment. In the vaults, the dying Captain Zhrukal Androcles put a combi-melta into Huron at point-blank range and destroyed the Tyrant's right side. Huron's body was not recovered. He escaped into the Maelstrom, was rebuilt, and returned as Huron Blackheart of the Red Corsairs, so Badab was retaken and its tyrant was not.",
    source: "Imperial Armour Volumes 9–10: The Badab War",
  },
  {
    id: "the-world-engine",
    name: "The World Engine",
    dateLabel: "926.M41",
    sortYear: 41926,
    eraId: "time_of_ending",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "The World Engine",
    x: 0.36,
    y: 0.22,
    positionApproximate: true,
    factions: ["imperium", "necrons"],
    commanders: [],
    outcome: "pyrrhic",
    significance: 3,
    significanceText:
      "A Necron World Engine, a tomb the size of a planet and shielded against bombardment, advanced through Imperial space. The Astral Knights rammed their battle-barge into it and fought a boarding war they did not survive. The World Engine was destroyed, and the Chapter died with it, struck from the rolls with honour. It is the starkest example in M41 of a Chapter spending itself to stop one Necron machine.",
    source: "The World Engine (Ben Counter); Codex: Space Marines",
    chronologyNote: "926.M41 is the date given in the chapter background. The Engine's path is placed in Segmentum Obscurus; the marker is regional.",
  },
  {
    id: "second-war-armageddon",
    name: "Second War for Armageddon",
    dateLabel: "941.M41",
    sortYear: 41941,
    eraId: "time_of_ending",
    campaignId: "armageddon_wars",
    campaignOrder: 2,
    segmentum: "Solar",
    location: "Armageddon",
    x: 0.6,
    y: 0.43,
    factions: ["imperium", "orks"],
    commanders: [
      { name: "Ghazghkull Mag Uruk Thraka", factionId: "orks" },
      { name: "Sebastian Yarrick", factionId: "imperium" },
      { name: "Commander Dante", factionId: "imperium", role: "Led the Blood Angels relief" },
    ],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Ghazghkull Thraka's first great Waaagh! hit Armageddon and made him the Ork the Imperium could not ignore. Commissar Yarrick, the Old Man, became the human face of the defence, and Dante brought the Blood Angels. Ghazghkull was beaten back and not killed, and he left promising a bigger war. The Second War is where that promise starts.",
    source: "Codex: Armageddon; Codex: Orks",
  },
  {
    id: "battle-of-rynns-world",
    name: "Battle of Rynn's World",
    dateLabel: "989.M41",
    sortYear: 41989,
    eraId: "time_of_ending",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Ultima",
    location: "Rynn's World, Loki Sector",
    x: 0.64,
    y: 0.58,
    factions: ["imperium", "orks"],
    commanders: [{ name: "Pedro Kantor", factionId: "imperium", role: "Led the survivors" }],
    outcome: "pyrrhic",
    significance: 3,
    significanceText:
      "Snagrod's Waaagh! fell on the Crimson Fists' home world. A defensive missile misfired and destroyed the fortress-monastery, killing most of the Chapter in a single blast. Pedro Kantor gathered what was left and fought a guerrilla war until relief came. Rynn's World held, and the Crimson Fists have been a shattered Chapter rebuilding itself ever since.",
    source: "Rynn's World (Steve Parker); Codex: Space Marines",
    chronologyNote: "989.M41 is the usual codex date. Some accounts spread the fighting through the late 980s.M41.",
  },
  {
    id: "defence-of-iyanden",
    name: "Defence of Iyanden",
    dateLabel: "c.992.M41",
    sortYear: 41992,
    eraId: "time_of_ending",
    campaignId: "tyrannic_wars",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Craftworld Iyanden",
    x: 0.78,
    y: 0.48,
    planetId: "iyanden",
    factions: ["eldar", "tyranids"],
    commanders: [{ name: "Prince Yriel", factionId: "eldar", role: "Returned from exile" }],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "Hive Fleet Kraken drove a tendril into Craftworld Iyanden and nearly consumed it. Prince Yriel, exiled for his piracy, came home, took up the Spear of Twilight, and broke the swarm's leadership in person. Iyanden survived as a ghost ship of wraithbone and wraithguard, its living population a remnant. A craftworld does not recover from Kraken in one generation.",
    source: "Codex: Craftworlds; Codex: Tyranids",
  },
  {
    id: "battle-of-ichar-iv",
    name: "Battle of Ichar IV",
    dateLabel: "992–993.M41",
    sortYear: 41993,
    eraId: "time_of_ending",
    campaignId: "tyrannic_wars",
    campaignOrder: 3,
    segmentum: "Ultima",
    location: "Ichar IV",
    x: 0.75,
    y: 0.52,
    planetId: "ichar_iv",
    factions: ["imperium", "tyranids"],
    commanders: [],
    outcome: "imperial_victory",
    significance: 3,
    significanceText:
      "Kraken's tendril at Ichar IV was met by the Ultramarines and a wider Imperial host, with Inquisitor Kryptman already the Imperium's grim authority on the Tyranids. The hive world was held and the tendril broken. Ichar IV showed that a hive fleet could be beaten on the ground if enough of the Imperium arrived in time. It did not show that the Imperium could be everywhere Kraken went.",
    source: "Codex: Tyranids; Codex: Space Marines",
  },
  {
    id: "octarius-war",
    name: "The Octarius War",
    dateLabel: "Late M41, still burning",
    sortYear: 41997,
    eraId: "time_of_ending",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Ultima",
    location: "Octarius Sector",
    x: 0.68,
    y: 0.58,
    planetId: "octarius",
    factions: ["orks", "tyranids", "imperium"],
    commanders: [],
    outcome: "ongoing",
    significance: 4,
    significanceText:
      "Inquisitor Kryptman, judged a radical for it, diverted a tendril of Hive Fleet Leviathan into the Ork empire of Octarius. He meant the two swarms to destroy each other. They fought, and both grew stronger. The war runs on into the Era Indomitus, where later campaign books bring Imperial armies into a storm Kryptman had hoped would stay someone else's problem.",
    source: "Codex: Tyranids; War Zone Octarius",
    chronologyNote: "The diversion belongs to the coming of Leviathan in the late 990s.M41. The war has no published end.",
  },
  {
    id: "third-war-armageddon",
    name: "Third War for Armageddon",
    dateLabel: "998.M41",
    sortYear: 41998,
    eraId: "time_of_ending",
    campaignId: "armageddon_wars",
    campaignOrder: 3,
    segmentum: "Solar",
    location: "Armageddon",
    x: 0.56,
    y: 0.46,
    factions: ["imperium", "orks"],
    commanders: [
      { name: "Ghazghkull Mag Uruk Thraka", factionId: "orks" },
      { name: "Sebastian Yarrick", factionId: "imperium" },
      { name: "Helbrecht", factionId: "imperium", role: "High Marshal of the Black Templars" },
    ],
    outcome: "stalemate",
    significance: 4,
    significanceText:
      "Ghazghkull returned with a Waaagh! large enough to draw dozens of Space Marine Chapters, Yarrick again, and High Marshal Helbrecht's Black Templars. The hives held in some places and fell in others, and Ghazghkull was not brought down. The Third War is the proof that Armageddon is not a world the Imperium wins so much as a world it refuses to stop fighting for.",
    source: "Codex: Armageddon",
    chronologyNote: "Later Armageddon books add a Fourth War and the Season of Blood in the Era Indomitus. Those are later wars, not a retelling of this one.",
  },
  {
    id: "battle-of-helsreach",
    name: "Battle of Helsreach",
    dateLabel: "998.M41",
    sortYear: 41998.2,
    eraId: "time_of_ending",
    campaignId: "armageddon_wars",
    campaignOrder: 4,
    segmentum: "Solar",
    location: "Hive Helsreach, Armageddon",
    x: 0.61,
    y: 0.455,
    factions: ["imperium", "orks"],
    commanders: [{ name: "Reclusiarch Grimaldus", factionId: "imperium", role: "Last of the Templars in the hive" }],
    outcome: "pyrrhic",
    significance: 3,
    significanceText:
      "Inside the Third War, Hive Helsreach was held by militia, Titans, and a hundred Black Templars under Reclusiarch Grimaldus. The hive's docks and temple district were fought for street by street. Helsreach endured, barely, and Grimaldus walked out of it the last of his company. The battle is one hive, and it is how the Third War feels from inside a wall.",
    source: "Helsreach (Aaron Dembski-Bowden)",
  },
  {
    id: "battle-of-mugulath",
    name: "Battle of Mu'gulath Bay",
    dateLabel: "999.M41 (day disputed)",
    sortYear: 41998.8,
    eraId: "time_of_ending",
    campaignId: "damocles_gulf",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Agrellan, renamed Mu'gulath Bay",
    x: 0.85,
    y: 0.63,
    positionApproximate: true,
    factions: ["tau", "imperium"],
    commanders: [
      { name: "O'Shaserra (Commander Shadowsun)", factionId: "tau" },
      { name: "O'Shovah (Commander Farsight)", factionId: "tau" },
      { name: "Kayvaan Shrike", factionId: "imperium" },
      { name: "Kor'sarro Khan", factionId: "imperium" },
    ],
    outcome: "xenos_victory",
    significance: 3,
    significanceText:
      "On the world the Imperium called Agrellan, Shadowsun's Third Sphere expansion broke an Imperial defence that included Shrike's Raven Guard and Kor'sarro Khan's White Scars. Farsight returned to fight beside an empire he had left. The T'au took the world and named it Mu'gulath Bay, and a later Imperial counter-attack burned what they could not hold. The first battle was a T'au victory.",
    source: "Codex: T'au Empire",
    chronologyNote:
      "The 6th edition codex dates the battle to 757.999.M41. The Blood Oath novella places it across 742–747.999.M41. Both are the last year of M41; they do not agree on the day. Ethereal Supreme Aun'Va's fate in this campaign is also retold in later books.",
  },
  {
    id: "cadian-gate",
    name: "13th Black Crusade",
    dateLabel: "999.M41",
    sortYear: 41999,
    eraId: "time_of_ending",
    campaignId: "thirteenth_black_crusade",
    campaignOrder: 1,
    segmentum: "Obscurus",
    location: "The Cadian Gate",
    x: 0.435,
    y: 0.29,
    galaxyEra: 12,
    factions: ["chaos", "imperium", "eldar"],
    commanders: [{ name: "Ezekyle Abaddon", factionId: "chaos" }],
    outcome: "ongoing",
    significance: 4,
    significanceText:
      "Abaddon's Thirteenth Black Crusade broke out of the Eye of Terror and fell on the Cadian Gate, the fortified corridor that had bottled Chaos up for millennia. This entry is the storm hitting the Gate: Chaos fleets, traitor Legions, and daemons against Cadia's standing defence and whoever could reach it. The Gate had held twelve crusades. It would not hold the thirteenth.",
    source: "Gathering Storm: Fall of Cadia",
  },
  {
    id: "fall-of-cadia",
    name: "Fall of Cadia",
    dateLabel: "999.M41",
    sortYear: 41999.4,
    eraId: "time_of_ending",
    campaignId: "thirteenth_black_crusade",
    campaignOrder: 2,
    segmentum: "Obscurus",
    location: "Cadia",
    x: 0.42,
    y: 0.3,
    planetId: "cadia",
    galaxyEra: 12,
    factions: ["chaos", "imperium", "necrons", "eldar"],
    commanders: [
      { name: "Ezekyle Abaddon", factionId: "chaos" },
      { name: "Saint Celestine", factionId: "imperium" },
      { name: "Belisarius Cawl", factionId: "mechanicus" },
      { name: "Trazyn the Infinite", factionId: "necrons" },
    ],
    outcome: "chaos_victory",
    significance: 5,
    significanceText:
      "Cadia stood under Ursarkar E. Creed while the pylon fields, tended in desperation by Belisarius Cawl and interfered with by Trazyn the Infinite, were the only thing still pinning the Eye shut. Abaddon drove the Blackstone Fortress Will of Eternity into the planet. Cadia broke, the Cicatrix Maledictum tore across the galaxy, and the Imperium as a single stellar realm ends here.",
    source: "Gathering Storm: Fall of Cadia",
  },
  {
    id: "devastation-of-baal",
    name: "Devastation of Baal",
    dateLabel: "999.M41, overlapping the Rift",
    sortYear: 41999.6,
    eraId: "time_of_ending",
    campaignId: "tyrannic_wars",
    campaignOrder: 4,
    segmentum: "Ultima",
    location: "Baal",
    x: 0.68,
    y: 0.55,
    planetId: "baal",
    galaxyEra: 12,
    factions: ["imperium", "tyranids"],
    commanders: [
      { name: "Commander Dante", factionId: "imperium" },
      { name: "Mephiston", factionId: "imperium" },
      { name: "Roboute Guilliman", factionId: "imperium", role: "Arrived with the relief" },
    ],
    outcome: "pyrrhic",
    significance: 5,
    significanceText:
      "Hive Fleet Leviathan fell on Baal as the Blood Angels and their successors stood under Commander Dante. The Great Rift opened during the siege and tore the sky apart. The Sons of Sanguinius held the Arx long enough to be nearly destroyed, and a storm of their own Rage answered the swarm. Guilliman's Indomitus fleet arrived to a world that had survived and a Chapter that barely had, and Baal is the hinge between the Tyrannic Wars and the new age.",
    source: "The Devastation of Baal (Guy Haley)",
    chronologyNote: "The siege overlaps the Fall of Cadia. No source fixes which hour of 999.M41 came first. The relief is an Indomitus event told at the end of a M41 battle.",
  },
  {
    id: "battle-of-luna",
    name: "Battle of Luna",
    dateLabel: "End of M41",
    sortYear: 41999.8,
    eraId: "era_indomitus",
    campaignId: "indomitus_crusade",
    campaignOrder: 1,
    segmentum: "Solar",
    location: "Luna",
    x: 0.512,
    y: 0.528,
    planetId: "luna",
    galaxyEra: 13,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Roboute Guilliman", factionId: "imperium" },
      { name: "Magnus the Red", factionId: "chaos" },
    ],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "Guilliman, restored, raced for Terra and found Magnus assaulting Luna. The two brothers fought above the moon that had once armed the Crusade. Magnus was cast down, and Guilliman reached the Throne. The audience that followed, a son before the thing on the Golden Throne, is the start of the Indomitus Crusade: the Emperor did not rise, and he sent Guilliman out anyway.",
    source: "Gathering Storm: Rise of the Primarch",
    chronologyNote: "Fought after Cadia's fall and before the crusade was declared. It belongs to the new age even though the calendars still say 999.M41.",
  },
  {
    id: "battle-of-raukos",
    name: "Battle of Raukos",
    dateLabel: "Era Indomitus (date revised)",
    sortYear: 42002,
    eraId: "era_indomitus",
    campaignId: "indomitus_crusade",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Raukos",
    x: 0.7,
    y: 0.36,
    positionApproximate: true,
    galaxyEra: 13,
    factions: ["imperium", "chaos"],
    commanders: [{ name: "Roboute Guilliman", factionId: "imperium", role: "Declared the opening phase complete" }],
    outcome: "imperial_victory",
    significance: 3,
    significanceText:
      "At Raukos, Guilliman broke a Chaos fleet and ceremonially closed the first phase of the Indomitus Crusade. Primaris Marines had been loosed across the Imperium, and the realms on the near side of the Rift had been shored up, not healed. Raukos matters because it is the crusade admitting it cannot be one endless campaign. The fighting did not stop, and the shape of it changed.",
    source: "Dark Imperium (Guy Haley)",
    chronologyNote: INDOMITUS_DATING,
  },
  {
    id: "plague-wars-invasion",
    name: "Invasion of Ultramar",
    dateLabel: "Era Indomitus (date revised)",
    sortYear: 42003,
    eraId: "era_indomitus",
    campaignId: "plague_wars",
    campaignOrder: 1,
    segmentum: "Ultima",
    location: "Ultramar",
    x: 0.7,
    y: 0.4,
    galaxyEra: 13,
    factions: ["chaos", "imperium"],
    commanders: [
      { name: "Mortarion", factionId: "chaos" },
      { name: "Ku'Gath Plaguefather", factionId: "chaos" },
      { name: "Roboute Guilliman", factionId: "imperium" },
    ],
    outcome: "chaos_victory",
    significance: 4,
    significanceText:
      "Mortarion and the Death Guard, with Nurgle's daemons and Ku'Gath among them, invaded Ultramar itself. Worlds Guilliman had built were rotted from the inside, and a garden of plague was seeded in his realm. The opening of the Plague Wars is a Traitor success: the Death Guard got in, and Ultramar bled. Driving them out took the rest of the war.",
    source: "Dark Imperium; Plague War; Godblight (Guy Haley)",
    chronologyNote: INDOMITUS_DATING,
  },
  {
    id: "battle-of-iax",
    name: "Battle of Iax",
    dateLabel: "Era Indomitus (date revised)",
    sortYear: 42004,
    eraId: "era_indomitus",
    campaignId: "plague_wars",
    campaignOrder: 2,
    segmentum: "Ultima",
    location: "Iax, the garden world of Ultramar",
    x: 0.745,
    y: 0.43,
    galaxyEra: 13,
    factions: ["imperium", "chaos"],
    commanders: [
      { name: "Roboute Guilliman", factionId: "imperium" },
      { name: "Mortarion", factionId: "chaos", role: "Banished" },
    ],
    outcome: "imperial_victory",
    significance: 4,
    significanceText:
      "On Iax, which Nurgle's servants had tried to make into a garden, Guilliman faced Mortarion in person. He banished his brother with the Emperor's Sword. The Plague Wars did not end every infection in Ultramar, and they did not redeem Mortarion. They did end the idea that the Death Guard could take Guilliman's realm while he still carried that blade.",
    source: "Godblight (Guy Haley)",
    chronologyNote: INDOMITUS_DATING,
  },
  {
    id: "war-of-beasts",
    name: "War of Beasts",
    dateLabel: "Era Indomitus (year unfixed)",
    sortYear: 42005,
    eraId: "era_indomitus",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "Vigilus, Nachmund Gauntlet",
    x: 0.46,
    y: 0.35,
    planetId: "vigilius",
    galaxyEra: 13,
    factions: ["imperium", "chaos", "orks"],
    commanders: [
      { name: "Marneus Calgar", factionId: "imperium" },
      { name: "Ezekyle Abaddon", factionId: "chaos" },
    ],
    outcome: "pyrrhic",
    significance: 4,
    significanceText:
      "After the Rift, Vigilus became the sentinel of the Nachmund Gauntlet, one of the few stable routes between the Imperium's two halves. Orks, Chaos, and a dozen other armies fell on it together. Calgar took command and was nearly killed, and Abaddon came in person. Vigilus stayed in Imperial hands and the Gauntlet stayed contested, which is the whole strategic argument of the Era Indomitus.",
    source: "Vigilus Defiant; Vigilus Ablaze",
  },
  {
    id: "pariah-nexus",
    name: "The Pariah Nexus",
    dateLabel: "Era Indomitus (year unfixed)",
    sortYear: 42006,
    eraId: "era_indomitus",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Ultima",
    location: "Nephilim Sector",
    x: 0.79,
    y: 0.38,
    positionApproximate: true,
    galaxyEra: 13,
    factions: ["necrons", "imperium", "eldar"],
    commanders: [{ name: "Szarekh", factionId: "necrons", role: "The Silent King, returned" }],
    outcome: "ongoing",
    significance: 4,
    significanceText:
      "The Silent King returned to a galaxy split by the Rift and began raising contra-empyric zones, the Pariah Nexus among them, where the warp itself is stifled. Szarekh's answer to Chaos is a region of space in which souls go quiet. Imperial and Aeldari forces have fought to break the nexus. It is still a war, and it is the clearest sign that the Necrons are no longer a local awakening.",
    source: "War Zone Nephilim: Pariah Nexus campaign",
    chronologyNote: "The Nephilim Sector lies in Ultima. The marker is regional. No stable Imperial year has been fixed.",
  },
  {
    id: "arks-of-omen",
    name: "Arks of Omen",
    dateLabel: "Era Indomitus (year unfixed)",
    sortYear: 42007,
    eraId: "era_indomitus",
    campaignId: null,
    campaignOrder: null,
    segmentum: "Obscurus",
    location: "The Rock, in the region of lost Caliban",
    x: 0.45,
    y: 0.22,
    positionApproximate: true,
    galaxyEra: 13,
    factions: ["chaos", "imperium"],
    commanders: [
      { name: "Ezekyle Abaddon", factionId: "chaos" },
      { name: "Azrael", factionId: "imperium" },
      { name: "Lion El'Jonson", factionId: "imperium", role: "Reappeared in this era" },
      { name: "Angron", factionId: "chaos", role: "Returned to realspace" },
    ],
    outcome: "inconclusive",
    significance: 4,
    significanceText:
      "The Arks of Omen books tell Abaddon's alliance with the daemon Vashtorr and a hunt for an ancient weapon-key. The Rock was breached, Angron manifested in realspace again, and the Lion reappeared in Imperium Nihilus. None of those threads has a published ending that closes the era. The marker sits where Caliban was because the Rock is mobile; it is the Dark Angels' fortress, not a star on a chart.",
    source: "Arks of Omen campaign books",
    chronologyNote: "Current-era narrative. Published sources do not fix a single Imperial year, and several of the consequences are still open.",
  },
];

export function getEra(id: BattleEraId): BattleEra {
  const era = battleEras.find((e) => e.id === id);
  if (!era) throw new Error(`Unknown battle era: ${id}`);
  return era;
}

export function getCampaignById(id: string): Campaign | undefined {
  return campaigns.find((c) => c.id === id);
}

export function getBattleById(id: string): Battle | undefined {
  return battles.find((b) => b.id === id);
}

export function orderedBattles(list: Battle[] = battles): Battle[] {
  return [...list].sort((a, b) => a.sortYear - b.sortYear || a.name.localeCompare(b.name));
}

export function galaxyEraFor(battle: Battle): number {
  return battle.galaxyEra ?? getEra(battle.eraId).galaxyEra;
}

/** Battles of a campaign in arc order, optionally restricted to a visible id set. */
export function campaignPath(campaignId: string, visibleIds?: Set<string>): Battle[] {
  return battles
    .filter((b) => b.campaignId === campaignId && (visibleIds ? visibleIds.has(b.id) : true))
    .sort((a, b) => (a.campaignOrder ?? 0) - (b.campaignOrder ?? 0));
}

export function validateBattleData(): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const eraIds = new Set(battleEras.map((e) => e.id));
  const campaignIds = new Set(campaigns.map((c) => c.id));
  const orderSeen = new Map<string, Set<number>>();

  if (battles.length < 40 || battles.length > 70) {
    errors.push(`expected roughly 40–60 battles, found ${battles.length}`);
  }

  for (const b of battles) {
    if (ids.has(b.id)) errors.push(`duplicate id ${b.id}`);
    ids.add(b.id);
    if (!eraIds.has(b.eraId)) errors.push(`${b.id}: unknown era`);
    if (b.campaignId && !campaignIds.has(b.campaignId)) errors.push(`${b.id}: unknown campaign`);
    if (b.campaignId && (b.campaignOrder == null || b.campaignOrder < 1)) {
      errors.push(`${b.id}: campaign battle needs campaignOrder`);
    }
    if (!b.campaignId && b.campaignOrder != null) errors.push(`${b.id}: order set without campaign`);
    if (b.campaignId && b.campaignOrder != null) {
      const set = orderSeen.get(b.campaignId) ?? new Set<number>();
      if (set.has(b.campaignOrder)) errors.push(`${b.id}: duplicate campaign order`);
      set.add(b.campaignOrder);
      orderSeen.set(b.campaignId, set);
    }
    if (b.x < 0 || b.x > 1 || b.y < 0 || b.y > 1) errors.push(`${b.id}: coordinates out of range`);
    if (!b.factions.length) errors.push(`${b.id}: no factions`);
    if (!b.source.trim()) errors.push(`${b.id}: no source`);
    const sentences = b.significanceText
      .replace(/Waaagh!/g, "Waaagh")
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.trim().length > 0);
    if (sentences.length < 2 || sentences.length > 4) {
      errors.push(`${b.id}: significanceText has ${sentences.length} sentences`);
    }
    if (b.significance < 1 || b.significance > 5) errors.push(`${b.id}: bad significance`);
  }

  for (const c of campaigns) {
    const members = battles.filter((b) => b.campaignId === c.id);
    if (members.length < 2) errors.push(`campaign ${c.id} has ${members.length} battles`);
  }

  return errors;
}
