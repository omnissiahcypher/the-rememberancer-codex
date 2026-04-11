// Consolidated sub-faction data for the SubFactionPanel
// Bridges the research data files into the panel's expected format

import type { SubFaction } from "../components/SubFactionPanel";

// We'll import the raw data and transform it
// Using dynamic structure to avoid circular type issues

import { legions } from "./legions";
import { allSubFactions as xenosChaosData } from "./xenos-chaos";

// Transform Space Marine Legions into SubFaction format
const legionSubFactions: SubFaction[] = legions.map(legion => ({
  id: legion.id,
  name: legion.name,
  parentFaction: "imperium",
  type: "legion" as const,
  leader: legion.personnel[0]?.name,
  primarch: legion.primarch,
  legionNumber: legion.legionNumber,
  homeworld: legion.homeworld,
  baseLocation: legion.homeworld,
  baseX: legion.homeworldX,
  baseY: legion.homeworldY,
  segmentum: legion.segmentum,
  combatDoctrine: legion.combatDoctrine,
  knownFor: legion.knownFor,
  description: `${legion.name} — Legion ${legion.legionNumber}. Primarch: ${legion.primarch}. ${legion.knownFor}`,
  color: legion.color,
  loyalty: legion.loyalty,
  chaosGod: legion.chaosGod,
  personnel: legion.personnel,
  battles: legion.battles,
  strengths: legion.strengths,
  weaknesses: legion.weaknesses,
  successorChapters: legion.successorChapters,
}));

// Transform xenos/chaos data
const xenosSubFactions: SubFaction[] = xenosChaosData.map(sf => ({
  id: sf.id,
  name: sf.name,
  parentFaction: sf.parentFaction,
  type: getTypeForFaction(sf.parentFaction),
  leader: sf.leader,
  baseLocation: sf.baseLocation,
  baseX: sf.baseX,
  baseY: sf.baseY,
  combatDoctrine: sf.combatDoctrine,
  knownFor: sf.knownFor,
  description: sf.description,
  color: sf.color,
  personnel: sf.personnel,
  battles: sf.battles,
  strengths: sf.strengths,
  weaknesses: sf.weaknesses,
}));

function getTypeForFaction(parentFaction: string): SubFaction["type"] {
  switch (parentFaction) {
    case "chaos": return "warband";
    case "orks": return "clan";
    case "eldar": return "craftworld";
    case "dark_eldar": return "kabal";
    case "tau": return "sept";
    case "necrons": return "dynasty";
    case "tyranids": return "hive_fleet";
    default: return "warband";
  }
}

// Combine all
export const allSubFactions: SubFaction[] = [
  ...legionSubFactions,
  ...xenosSubFactions,
];

export default allSubFactions;
