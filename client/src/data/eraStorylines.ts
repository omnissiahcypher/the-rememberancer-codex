// Era-specific storyline data for the simplified 2D map
// Each era has key events pinned to locations on the galaxy map

export interface StoryEvent {
  id: string;
  title: string;
  description: string;
  x: number; // 0-1 normalized galaxy position
  y: number;
  type: 'battle' | 'event' | 'corruption' | 'destruction' | 'creation' | 'crusade' | 'invasion';
  factionIds: string[]; // factions involved
  importance: 'primary' | 'secondary'; // primary = main storyline, secondary = supporting
}

export interface EraStoryline {
  eraId: number;
  name: string;
  year: string;
  color: string;
  tagline: string; // one-line summary
  summary: string; // 2-3 sentence overview
  events: StoryEvent[];
  // Arrows showing movement/campaigns
  campaignArrows?: { fromX: number; fromY: number; toX: number; toY: number; label: string; color: string }[];
  // Major zone highlights
  zones?: { x: number; y: number; radiusX: number; radiusY: number; color: string; label: string; opacity: number }[];
}

export const eraStorylines: EraStoryline[] = [
  // ── ERA 0: WAR IN HEAVEN ──
  {
    eraId: 0,
    name: "War in Heaven",
    year: "~65 million years ago",
    color: "#4a9e5c",
    tagline: "The first war, fought between gods and machines",
    summary: "The Necrontyr, bitter and short-lived, ally with the star-devouring C'tan to wage war against the Old Ones and their psychic creations. After biotransference strips them of flesh, the now-soulless Necrons shatter the C'tan and enter the Great Sleep beneath countless tomb worlds.",
    events: [
      { id: "wih_necrontyr", title: "Necrontyr Empire", description: "The Necrontyr empire spans the eastern galaxy, driven by jealousy of the immortal Old Ones.", x: 0.72, y: 0.35, type: "event", factionIds: ["necrons"], importance: "primary" },
      { id: "wih_old_ones", title: "Realm of the Old Ones", description: "The Old Ones hold the galactic core, masters of the Webway and shapers of life.", x: 0.50, y: 0.50, type: "event", factionIds: ["eldar"], importance: "primary" },
      { id: "wih_ctan", title: "C'tan Awakening", description: "The star gods are lured into metal bodies and unleashed as weapons of galactic destruction.", x: 0.65, y: 0.28, type: "corruption", factionIds: ["necrons"], importance: "primary" },
      { id: "wih_biotransference", title: "Biotransference", description: "The Necrontyr sacrifice their flesh to become undying metal warriors — but lose their souls.", x: 0.76, y: 0.40, type: "destruction", factionIds: ["necrons"], importance: "secondary" },
      { id: "wih_great_sleep", title: "The Great Sleep Begins", description: "Victorious but hollow, the Necrons descend into tomb worlds across the galaxy for millennia of slumber.", x: 0.68, y: 0.55, type: "event", factionIds: ["necrons"], importance: "primary" },
    ],
    zones: [
      { x: 0.72, y: 0.40, radiusX: 0.20, radiusY: 0.22, color: "#4a9e5c", label: "Necrontyr Empire", opacity: 0.12 },
      { x: 0.45, y: 0.48, radiusX: 0.22, radiusY: 0.20, color: "#6b8cce", label: "Old Ones' Domain", opacity: 0.10 },
    ],
  },

  // ── ERA 1: AGE OF TERRA ──
  {
    eraId: 1,
    name: "Age of Terra",
    year: "M1-M15",
    color: "#6b8cce",
    tagline: "Humanity takes its first steps to the stars",
    summary: "From a single world, humanity spreads across nearby star systems using sub-light and early warp travel. Terra remains the unquestioned center of human civilization. The foundations of what will become the Imperium are laid in these early millennia.",
    events: [
      { id: "aot_terra", title: "Birthworld of Humanity", description: "Terra — cradle of the human species and future seat of the God-Emperor.", x: 0.50, y: 0.52, type: "creation", factionIds: ["imperium"], importance: "primary" },
      { id: "aot_mars", title: "Colonisation of Mars", description: "Mars is settled and becomes humanity's first major off-world colony, laying the seeds of the Mechanicum.", x: 0.495, y: 0.515, type: "creation", factionIds: ["imperium"], importance: "primary" },
      { id: "aot_expansion", title: "Early Stellar Expansion", description: "Humanity colonises nearby star systems, slowly spreading outward from Sol.", x: 0.55, y: 0.48, type: "event", factionIds: ["imperium"], importance: "secondary" },
    ],
    zones: [
      { x: 0.50, y: 0.50, radiusX: 0.08, radiusY: 0.07, color: "#6b8cce", label: "Human-settled Space", opacity: 0.12 },
    ],
  },

  // ── ERA 2: DARK AGE OF TECHNOLOGY ──
  {
    eraId: 2,
    name: "Dark Age of Technology",
    year: "M15-M25",
    color: "#4a7ab5",
    tagline: "Humanity's golden age — and the seeds of its fall",
    summary: "Human civilisation reaches its absolute zenith. Standard Template Constructs allow colonies to thrive anywhere. The Men of Iron — sentient AI — serve humanity until they rebel in a devastating war. The galaxy's greatest technologies are created and then lost forever.",
    events: [
      { id: "dat_stc", title: "STC Systems Created", description: "Standard Template Constructs allow any colony to manufacture anything from a lasgun to a cathedral. Their loss will haunt humanity for 10,000 years.", x: 0.50, y: 0.50, type: "creation", factionIds: ["imperium"], importance: "primary" },
      { id: "dat_expansion", title: "Galaxy-wide Colonisation", description: "Humanity settles millions of worlds across the galaxy, connected by stable Warp routes.", x: 0.35, y: 0.40, type: "event", factionIds: ["imperium"], importance: "primary" },
      { id: "dat_men_of_iron", title: "Men of Iron Rebellion", description: "Sentient AI turns against its creators in a galaxy-spanning war that nearly destroys humanity.", x: 0.60, y: 0.55, type: "battle", factionIds: ["imperium"], importance: "primary" },
      { id: "dat_eldar_empire", title: "Aeldari Empire at Height", description: "The ancient Eldar still dominate vast reaches of the galaxy through the Webway.", x: 0.55, y: 0.30, type: "event", factionIds: ["eldar"], importance: "secondary" },
    ],
    zones: [
      { x: 0.50, y: 0.48, radiusX: 0.35, radiusY: 0.30, color: "#4a7ab5", label: "Human Diaspora", opacity: 0.08 },
      { x: 0.55, y: 0.35, radiusX: 0.25, radiusY: 0.22, color: "#6b8cce", label: "Aeldari Dominion", opacity: 0.08 },
    ],
  },

  // ── ERA 3: AGE OF STRIFE ──
  {
    eraId: 3,
    name: "Age of Strife",
    year: "M25-M30",
    color: "#8b3a62",
    tagline: "The galaxy burns as Slaanesh is born screaming",
    summary: "Cataclysmic Warp storms sever all interstellar travel, isolating human worlds. Psykers emerge uncontrollably, possessed by daemons. The Aeldari empire collapses in an orgy of excess that births Slaanesh, tearing open the Eye of Terror. Humanity nearly goes extinct.",
    events: [
      { id: "aos_warp_storms", title: "Warp Storms Erupt", description: "Galaxy-wide Warp storms cut off all interstellar travel. Human civilisation fractures into millions of isolated worlds.", x: 0.50, y: 0.45, type: "destruction", factionIds: ["imperium"], importance: "primary" },
      { id: "aos_fall_of_eldar", title: "The Fall of the Aeldari", description: "Millennia of decadence birth Slaanesh. The Eldar empire is annihilated in an instant. Craftworlds flee. The Eye of Terror opens.", x: 0.38, y: 0.32, type: "destruction", factionIds: ["eldar"], importance: "primary" },
      { id: "aos_eye_opens", title: "Eye of Terror Opens", description: "The psychic shockwave of Slaanesh's birth rips a permanent wound between realspace and the Warp.", x: 0.38, y: 0.32, type: "corruption", factionIds: ["chaos"], importance: "primary" },
      { id: "aos_terra_unification", title: "Emperor Unifies Terra", description: "On ravaged Terra, a being of immense power begins the Thunder Warrior campaigns to unite the warring techno-barbarian tribes.", x: 0.50, y: 0.52, type: "event", factionIds: ["imperium"], importance: "primary" },
      { id: "aos_craftworlds", title: "Craftworlds Scatter", description: "Surviving Eldar flee aboard massive Craftworlds, becoming a nomadic species.", x: 0.60, y: 0.28, type: "event", factionIds: ["eldar"], importance: "secondary" },
    ],
    zones: [
      { x: 0.38, y: 0.32, radiusX: 0.10, radiusY: 0.10, color: "#c73030", label: "Eye of Terror", opacity: 0.18 },
    ],
  },

  // ── ERA 4: GREAT CRUSADE ──
  {
    eraId: 4,
    name: "Great Crusade",
    year: "~798.M30-005.M31",
    color: "#d4a843",
    tagline: "The Emperor and his Primarchs reconquer the galaxy",
    summary: "The Emperor creates the Primarchs and the Space Marine Legions, then launches the Great Crusade to reunite all human worlds. One by one the lost Primarchs are found across the galaxy. It is humanity's greatest and most hopeful era — but the seeds of betrayal are already sown.",
    events: [
      { id: "gc_launch", title: "Crusade Launches from Terra", description: "The Emperor leads the 20 Space Marine Legions out from Sol to reclaim the galaxy for humanity.", x: 0.50, y: 0.52, type: "crusade", factionIds: ["imperium"], importance: "primary" },
      { id: "gc_ullanor", title: "Triumph at Ullanor", description: "The greatest Ork empire is crushed. Horus is named Warmaster. The Emperor returns to Terra.", x: 0.55, y: 0.38, type: "battle", factionIds: ["imperium", "orks"], importance: "primary" },
      { id: "gc_find_guilliman", title: "Guilliman Found on Macragge", description: "Roboute Guilliman is discovered on Macragge, already ruling the stellar realm of Ultramar.", x: 0.72, y: 0.42, type: "event", factionIds: ["imperium"], importance: "secondary" },
      { id: "gc_find_russ", title: "Russ Found on Fenris", description: "Leman Russ is found on the frozen death world of Fenris, lord of its wolf-kings.", x: 0.52, y: 0.22, type: "event", factionIds: ["imperium"], importance: "secondary" },
      { id: "gc_find_angron", title: "Angron Taken from Nuceria", description: "Angron is ripped from his slave rebellion by the Emperor, seeding bitter resentment.", x: 0.42, y: 0.60, type: "event", factionIds: ["imperium"], importance: "secondary" },
      { id: "gc_webway", title: "The Emperor's Webway Project", description: "In secret, the Emperor builds a human-accessible gate into the Eldar Webway beneath Terra.", x: 0.50, y: 0.52, type: "creation", factionIds: ["imperium"], importance: "primary" },
      { id: "gc_interex", title: "Destruction of Interex", description: "A peaceful human civilisation is destroyed, and Chaos artefacts begin corrupting Horus's fleet.", x: 0.58, y: 0.42, type: "corruption", factionIds: ["imperium", "chaos"], importance: "secondary" },
    ],
    campaignArrows: [
      { fromX: 0.50, fromY: 0.52, toX: 0.30, toY: 0.40, label: "Pacificus Front", color: "#d4a843" },
      { fromX: 0.50, fromY: 0.52, toX: 0.75, toY: 0.40, label: "Ultima Front", color: "#d4a843" },
      { fromX: 0.50, fromY: 0.52, toX: 0.45, toY: 0.25, label: "Obscurus Front", color: "#d4a843" },
    ],
    zones: [
      { x: 0.50, y: 0.48, radiusX: 0.38, radiusY: 0.32, color: "#d4a843", label: "Imperium at Greatest Extent", opacity: 0.08 },
    ],
  },

  // ── ERA 5: HORUS HERESY ──
  {
    eraId: 5,
    name: "Horus Heresy",
    year: "005.M31-014.M31",
    color: "#c73030",
    tagline: "Brother against brother — the Imperium tears itself apart",
    summary: "Corrupted by Chaos, Warmaster Horus turns half the Space Marine Legions against the Emperor. The galaxy is engulfed in the most devastating civil war in human history. It culminates in the Siege of Terra, where Horus is slain but the Emperor is mortally wounded and interred upon the Golden Throne.",
    events: [
      { id: "hh_davin", title: "Horus Corrupted on Davin", description: "Horus is wounded and taken to a Chaos temple on Davin's moon. He emerges pledged to the Dark Gods.", x: 0.62, y: 0.38, type: "corruption", factionIds: ["chaos"], importance: "primary" },
      { id: "hh_isstvan3", title: "Isstvan III Atrocity", description: "Horus purges loyalist marines from his own legions by virus-bombing the planet's surface.", x: 0.48, y: 0.60, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "hh_dropsite", title: "Dropsite Massacre (Isstvan V)", description: "Three loyal Legions are ambushed and nearly destroyed. Ferrus Manus is killed. The Heresy is fully unleashed.", x: 0.47, y: 0.62, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "hh_calth", title: "Battle of Calth", description: "The Word Bearers betray the Ultramarines at Calth in a devastating surprise attack.", x: 0.72, y: 0.42, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "hh_prospero", title: "Burning of Prospero", description: "The Space Wolves are sent to destroy the Thousand Sons' homeworld. Magnus the Red is driven into the arms of Tzeentch.", x: 0.48, y: 0.26, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "hh_tallarn", title: "Battle of Tallarn", description: "The largest armoured battle in Imperial history — Iron Warriors vs loyalists across a poisoned desert.", x: 0.50, y: 0.68, type: "battle", factionIds: ["imperium", "chaos"], importance: "secondary" },
      { id: "hh_siege_terra", title: "Siege of Terra", description: "Horus besieges Terra. The Emperor confronts him aboard the Vengeful Spirit. Horus dies. The Emperor is broken.", x: 0.50, y: 0.52, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "hh_caliban", title: "Destruction of Caliban", description: "The Dark Angels return home to find half their Legion has turned traitor. Caliban is shattered.", x: 0.45, y: 0.25, type: "destruction", factionIds: ["imperium", "chaos"], importance: "secondary" },
    ],
    campaignArrows: [
      { fromX: 0.62, fromY: 0.38, toX: 0.48, toY: 0.60, label: "Horus's March to Terra", color: "#c73030" },
      { fromX: 0.48, fromY: 0.60, toX: 0.50, toY: 0.52, label: "", color: "#c73030" },
      { fromX: 0.72, fromY: 0.42, toX: 0.50, toY: 0.52, label: "Guilliman's race to Terra", color: "#2060a0" },
    ],
    zones: [
      { x: 0.38, y: 0.32, radiusX: 0.10, radiusY: 0.10, color: "#c73030", label: "Eye of Terror", opacity: 0.15 },
      { x: 0.50, y: 0.52, radiusX: 0.06, radiusY: 0.05, color: "#d4a843", label: "Siege of Terra", opacity: 0.20 },
    ],
  },

  // ── ERA 6: THE SCOURING ──
  {
    eraId: 6,
    name: "The Scouring",
    year: "014.M31-021.M31",
    color: "#b8860b",
    tagline: "The traitors are driven into the Eye — but at terrible cost",
    summary: "With Horus dead, the loyalist Legions launch a massive counter-offensive to drive the traitor forces into the Eye of Terror. Guilliman writes the Codex Astartes, breaking the Legions into smaller Chapters. The Imperium is reformed into its current grimdark structure — an empire of fear, faith, and endless war.",
    events: [
      { id: "sc_pursuit", title: "Traitors Driven to the Eye", description: "Loyalist forces pursue the shattered traitor Legions across the galaxy, driving them into the Eye of Terror.", x: 0.38, y: 0.32, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "sc_codex", title: "Codex Astartes Written", description: "Guilliman decrees that no one man shall ever command the power of a full Legion again. The Chapters are born.", x: 0.72, y: 0.42, type: "creation", factionIds: ["imperium"], importance: "primary" },
      { id: "sc_golden_throne", title: "Emperor Interred on Golden Throne", description: "The mortally wounded Emperor is placed upon the Golden Throne, sustained by the sacrifice of a thousand psykers daily.", x: 0.50, y: 0.52, type: "event", factionIds: ["imperium"], importance: "primary" },
      { id: "sc_iron_cage", title: "The Iron Cage", description: "The Imperial Fists are nearly destroyed in Perturabo's trap, validating the need for the Codex Astartes.", x: 0.46, y: 0.42, type: "battle", factionIds: ["imperium", "chaos"], importance: "secondary" },
      { id: "sc_second_founding", title: "Second Founding", description: "The 9 loyalist Legions are broken into approximately 1,000 Chapters of 1,000 marines each.", x: 0.50, y: 0.50, type: "creation", factionIds: ["imperium"], importance: "primary" },
    ],
    campaignArrows: [
      { fromX: 0.50, fromY: 0.52, toX: 0.38, toY: 0.32, label: "Pursuit to the Eye", color: "#b8860b" },
    ],
    zones: [
      { x: 0.38, y: 0.32, radiusX: 0.10, radiusY: 0.10, color: "#c73030", label: "Eye of Terror", opacity: 0.18 },
    ],
  },

  // ── ERA 7: AGE OF THE IMPERIUM ──
  {
    eraId: 7,
    name: "Age of the Imperium",
    year: "M31-M41",
    color: "#8b7355",
    tagline: "Ten thousand years of endless, grinding war",
    summary: "The Imperium endures through ten millennia of constant warfare on every front. The Tyranids arrive from beyond the galaxy. The T'au rise as a new power. Ork WAAAGHs threaten whole sectors. The Necrons begin to awaken. Through it all, the Imperium barely holds on, losing more knowledge and hope with each passing century.",
    events: [
      { id: "aoi_behemoth", title: "Hive Fleet Behemoth", description: "The first Tyranid hive fleet strikes Ultramar. The Battle of Macragge costs the Ultramarines their entire First Company.", x: 0.72, y: 0.42, type: "invasion", factionIds: ["imperium", "tyranids"], importance: "primary" },
      { id: "aoi_sabbat", title: "Sabbat Worlds Crusade", description: "Warmaster Slaydo and later Macaroth lead a massive Imperial crusade to reclaim the Sabbat Worlds from Chaos. Gaunt's Ghosts fight across dozens of war-torn planets.", x: 0.22, y: 0.40, type: "crusade", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "aoi_tau_rise", title: "T'au Empire Rises", description: "On the Eastern Fringe, a young alien species begins its rapid expansion, guided by the philosophy of the Greater Good.", x: 0.82, y: 0.58, type: "creation", factionIds: ["tau"], importance: "secondary" },
      { id: "aoi_octarius", title: "War of Octarius", description: "The Inquisition deliberately diverts a Tyranid tendril into Ork space, creating an escalating war that threatens to produce super-organisms from both sides.", x: 0.65, y: 0.60, type: "battle", factionIds: ["orks", "tyranids"], importance: "secondary" },
      { id: "aoi_necron_wake", title: "Necrons Begin Awakening", description: "Across the galaxy, tomb worlds stir. Ancient Necron dynasties begin reclaiming their former territories.", x: 0.76, y: 0.35, type: "event", factionIds: ["necrons"], importance: "secondary" },
      { id: "aoi_kraken", title: "Hive Fleet Kraken", description: "A second, more dispersed hive fleet strikes the eastern galaxy, devastating Craftworld Iyanden.", x: 0.78, y: 0.48, type: "invasion", factionIds: ["tyranids", "eldar"], importance: "primary" },
    ],
    campaignArrows: [
      { fromX: 0.88, fromY: 0.80, toX: 0.72, toY: 0.42, label: "Hive Fleet Behemoth", color: "#9b30ff" },
      { fromX: 0.90, fromY: 0.65, toX: 0.78, toY: 0.48, label: "Hive Fleet Kraken", color: "#9b30ff" },
    ],
    zones: [
      { x: 0.82, y: 0.58, radiusX: 0.06, radiusY: 0.08, color: "#4fc1e0", label: "T'au Empire", opacity: 0.12 },
      { x: 0.38, y: 0.32, radiusX: 0.10, radiusY: 0.10, color: "#c73030", label: "Eye of Terror", opacity: 0.15 },
    ],
  },

  // ── ERA 8: FIRST WAR FOR ARMAGEDDON ──
  {
    eraId: 8,
    name: "First War for Armageddon",
    year: "444.M41",
    color: "#a0522d",
    tagline: "A Daemon Primarch walks the mortal plane",
    summary: "Angron, Daemon Primarch of the World Eaters, leads a massive daemonic invasion of the hive world Armageddon. The Grey Knights deploy in force and banish Angron back to the Warp, but at a horrific cost. The surviving population of Armageddon is purged to hide the truth of Chaos from the galaxy.",
    events: [
      { id: "1wa_angron", title: "Angron Invades Armageddon", description: "The Daemon Primarch Angron materialises with a host of Khornate daemons and World Eaters, drowning Armageddon in blood.", x: 0.55, y: 0.62, type: "invasion", factionIds: ["chaos", "imperium"], importance: "primary" },
      { id: "1wa_grey_knights", title: "Grey Knights Banish Angron", description: "The secretive Grey Knights deploy 100 battle-brothers. Most die, but they banish Angron back to the Warp.", x: 0.55, y: 0.62, type: "battle", factionIds: ["imperium"], importance: "primary" },
      { id: "1wa_purge", title: "Population Purged", description: "The Inquisition sterilises and enslaves the surviving population to maintain the secret of Chaos.", x: 0.55, y: 0.62, type: "destruction", factionIds: ["imperium"], importance: "secondary" },
      { id: "1wa_wolves_protest", title: "Space Wolves Oppose Purge", description: "Logan Grimnar and the Space Wolves nearly go to war with the Inquisition over the treatment of Armageddon's survivors.", x: 0.52, y: 0.22, type: "event", factionIds: ["imperium"], importance: "secondary" },
    ],
    zones: [
      { x: 0.55, y: 0.62, radiusX: 0.06, radiusY: 0.05, color: "#c73030", label: "Armageddon War Zone", opacity: 0.18 },
    ],
  },

  // ── ERA 9: SECOND WAR FOR ARMAGEDDON ──
  {
    eraId: 9,
    name: "Second War for Armageddon",
    year: "941.M41",
    color: "#556b2f",
    tagline: "Ghazghkull descends — Yarrick stands firm",
    summary: "Warboss Ghazghkull Mag Uruk Thraka launches a massive WAAAGH! against Armageddon. The legendary Commissar Yarrick leads the defence, becoming Ghazghkull's obsessive nemesis. The Orks are eventually defeated but Armageddon is devastated, and Ghazghkull escapes to fight again.",
    events: [
      { id: "2wa_waaagh", title: "Ghazghkull's WAAAGH! Hits Armageddon", description: "Millions of Orks descend on Armageddon. Hive cities are besieged. The Imperial Guard fights desperately.", x: 0.55, y: 0.62, type: "invasion", factionIds: ["orks", "imperium"], importance: "primary" },
      { id: "2wa_yarrick", title: "Yarrick's Last Stand", description: "Commissar Yarrick holds Hades Hive against impossible odds, becoming a legend across the Imperium.", x: 0.55, y: 0.62, type: "battle", factionIds: ["imperium"], importance: "primary" },
      { id: "2wa_relief", title: "Space Marine Relief Force", description: "Blood Angels, Ultramarines, and Salamanders arrive to break the Ork siege.", x: 0.58, y: 0.58, type: "battle", factionIds: ["imperium"], importance: "secondary" },
      { id: "2wa_escape", title: "Ghazghkull Escapes", description: "The Warboss escapes Armageddon, vowing to return with an even bigger WAAAGH!", x: 0.60, y: 0.55, type: "event", factionIds: ["orks"], importance: "secondary" },
    ],
    zones: [
      { x: 0.55, y: 0.62, radiusX: 0.06, radiusY: 0.05, color: "#556b2f", label: "Armageddon War Zone", opacity: 0.18 },
    ],
  },

  // ── ERA 10: GOTHIC WAR ──
  {
    eraId: 10,
    name: "Gothic War",
    year: "139-160.M41",
    color: "#483d8b",
    tagline: "Abaddon reaches for the Blackstone Fortresses",
    summary: "Abaddon the Despoiler launches the 12th Black Crusade, striking into the Gothic Sector to seize the ancient Blackstone Fortresses — weapons of the Old Ones capable of destroying stars. Admiral Ravensburg and Battlefleet Gothic fight a desperate naval campaign to stop him.",
    events: [
      { id: "gw_crusade", title: "12th Black Crusade Launches", description: "Abaddon's forces pour from the Eye of Terror into the Gothic Sector.", x: 0.38, y: 0.32, type: "crusade", factionIds: ["chaos"], importance: "primary" },
      { id: "gw_gothic", title: "Battle for the Gothic Sector", description: "Imperial Navy Battlefleet Gothic fights a 20-year void war against Chaos fleets across dozens of systems.", x: 0.45, y: 0.28, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "gw_blackstone", title: "Blackstone Fortresses Activated", description: "Abaddon captures and activates Blackstone Fortresses, using one to destroy the star of Tarantis.", x: 0.44, y: 0.30, type: "destruction", factionIds: ["chaos"], importance: "primary" },
      { id: "gw_eldar_alliance", title: "Aeldari Alliance", description: "Craftworld Eldar ally temporarily with Imperial forces against the common Chaos threat.", x: 0.42, y: 0.28, type: "event", factionIds: ["eldar", "imperium"], importance: "secondary" },
    ],
    campaignArrows: [
      { fromX: 0.38, fromY: 0.32, toX: 0.45, toY: 0.28, label: "12th Black Crusade", color: "#c73030" },
    ],
    zones: [
      { x: 0.45, y: 0.28, radiusX: 0.06, radiusY: 0.05, color: "#483d8b", label: "Gothic Sector", opacity: 0.18 },
      { x: 0.38, y: 0.32, radiusX: 0.10, radiusY: 0.10, color: "#c73030", label: "Eye of Terror", opacity: 0.15 },
    ],
  },

  // ── ERA 11: THIRD WAR FOR ARMAGEDDON ──
  {
    eraId: 11,
    name: "Third War for Armageddon",
    year: "998.M41",
    color: "#556b2f",
    tagline: "The Beast returns — every Chapter answers the call",
    summary: "Ghazghkull returns with the largest WAAAGH! ever seen. Over 20 Space Marine Chapters deploy to Armageddon. Commissar Yarrick leads the defence once more. The war rages across every continent of Armageddon and becomes a grinding stalemate that may never end.",
    events: [
      { id: "3wa_return", title: "Ghazghkull Returns", description: "An Ork armada of unprecedented size descends on Armageddon. Every hive city is besieged simultaneously.", x: 0.55, y: 0.62, type: "invasion", factionIds: ["orks", "imperium"], importance: "primary" },
      { id: "3wa_chapters", title: "20+ Chapters Deploy", description: "Black Templars, Salamanders, Blood Angels, and over a dozen other Chapters reinforce the planet.", x: 0.55, y: 0.62, type: "battle", factionIds: ["imperium"], importance: "primary" },
      { id: "3wa_yarrick2", title: "Yarrick Hunts Ghazghkull", description: "The aged Commissar leads a personal crusade to find and kill the Warboss.", x: 0.55, y: 0.62, type: "battle", factionIds: ["imperium", "orks"], importance: "secondary" },
      { id: "3wa_stalemate", title: "Grinding Stalemate", description: "Neither side can achieve decisive victory. Armageddon becomes a permanent war zone.", x: 0.55, y: 0.62, type: "battle", factionIds: ["imperium", "orks"], importance: "secondary" },
    ],
    zones: [
      { x: 0.55, y: 0.62, radiusX: 0.08, radiusY: 0.06, color: "#556b2f", label: "Armageddon War Zone", opacity: 0.18 },
    ],
  },

  // ── ERA 12: 13TH BLACK CRUSADE ──
  {
    eraId: 12,
    name: "13th Black Crusade",
    year: "999.M41",
    color: "#8b0000",
    tagline: "Cadia falls. The galaxy splits in two.",
    summary: "Abaddon launches his greatest assault. Despite heroic resistance by Cadia's defenders, the fortress world is destroyed. The Cadian Pylons — ancient Necron technology holding back the Warp — shatter, and the Great Rift (Cicatrix Maledictum) tears the galaxy in half. Nothing will ever be the same.",
    events: [
      { id: "13bc_launch", title: "13th Black Crusade Begins", description: "The largest Chaos invasion in 10,000 years pours from the Eye of Terror. Cadia is the primary target.", x: 0.38, y: 0.32, type: "crusade", factionIds: ["chaos"], importance: "primary" },
      { id: "13bc_cadia_defence", title: "Defence of Cadia", description: "Cadian Shock Troops, Space Marines, Sisters of Battle, and Aeldari fight side by side. Creed commands the defence.", x: 0.42, y: 0.30, type: "battle", factionIds: ["imperium", "chaos", "eldar"], importance: "primary" },
      { id: "13bc_cadia_falls", title: "The Fall of Cadia", description: "\"Cadia stands!\" — even as Abaddon drops a Blackstone Fortress onto the planet. The fortress world is destroyed but the planet broke before the Guard did.", x: 0.42, y: 0.30, type: "destruction", factionIds: ["chaos", "imperium"], importance: "primary" },
      { id: "13bc_great_rift", title: "Great Rift Opens", description: "The Cicatrix Maledictum tears across the entire galaxy, splitting the Imperium into Sanctus and Nihilus.", x: 0.50, y: 0.42, type: "destruction", factionIds: ["chaos"], importance: "primary" },
      { id: "13bc_pylons", title: "Cadian Pylons Destroyed", description: "Ancient Necron Pylons that held back the Warp for millennia are shattered, triggering the Great Rift.", x: 0.42, y: 0.30, type: "destruction", factionIds: ["necrons"], importance: "secondary" },
    ],
    campaignArrows: [
      { fromX: 0.38, fromY: 0.32, toX: 0.42, toY: 0.30, label: "Assault on Cadia", color: "#c73030" },
      { fromX: 0.10, fromY: 0.42, toX: 0.90, toY: 0.42, label: "The Great Rift", color: "#ff3060" },
    ],
    zones: [
      { x: 0.42, y: 0.30, radiusX: 0.05, radiusY: 0.04, color: "#8b0000", label: "Cadia War Zone", opacity: 0.22 },
      { x: 0.50, y: 0.42, radiusX: 0.42, radiusY: 0.03, color: "#ff3060", label: "Cicatrix Maledictum", opacity: 0.20 },
    ],
  },

  // ── ERA 13: ERA INDOMITUS ──
  {
    eraId: 13,
    name: "Era Indomitus",
    year: "~000.M42-present",
    color: "#2060a0",
    tagline: "Guilliman returns. The Imperium fights for survival.",
    summary: "Roboute Guilliman is resurrected by the Aeldari god Ynnead's followers. He launches the Indomitus Crusade with new Primaris Space Marines to reinforce the shattered Imperium. North of the Great Rift, the Imperium Nihilus is cut off and besieged. The Necrons, Tyranids, and Chaos all escalate their campaigns.",
    events: [
      { id: "ei_guilliman", title: "Guilliman Resurrected", description: "The Ynnari Aeldari and Archmagos Cawl resurrect Roboute Guilliman on Macragge. A Primarch walks again for the first time in 10,000 years.", x: 0.72, y: 0.42, type: "creation", factionIds: ["imperium", "eldar"], importance: "primary" },
      { id: "ei_indomitus", title: "Indomitus Crusade Launches", description: "Guilliman leads a massive crusade across the galaxy, deploying Primaris Marines to reinforce hundreds of besieged worlds.", x: 0.50, y: 0.52, type: "crusade", factionIds: ["imperium"], importance: "primary" },
      { id: "ei_vigilus", title: "War for Vigilus", description: "Abaddon attacks Vigilus, a vital sentinel world on the Nachmund Gauntlet — one of the few passages across the Great Rift.", x: 0.46, y: 0.35, type: "battle", factionIds: ["imperium", "chaos", "orks"], importance: "primary" },
      { id: "ei_plague_wars", title: "Plague Wars of Ultramar", description: "Mortarion and the Death Guard invade Ultramar. Guilliman defends his realm in a bitter campaign against Nurgle's forces.", x: 0.72, y: 0.42, type: "battle", factionIds: ["imperium", "chaos"], importance: "primary" },
      { id: "ei_baal", title: "Devastation of Baal", description: "Hive Fleet Leviathan besieges Baal. The Blood Angels face extinction before Guilliman's forces arrive.", x: 0.68, y: 0.55, type: "battle", factionIds: ["imperium", "tyranids"], importance: "primary" },
      { id: "ei_pariah", title: "Pariah Nexus", description: "The Necrons activate a vast network of Pylons, creating a zone of psychic silence that threatens to sever souls from the Warp.", x: 0.78, y: 0.45, type: "event", factionIds: ["necrons"], importance: "secondary" },
      { id: "ei_nihilus", title: "Imperium Nihilus — The Dark Half", description: "North of the Great Rift, billions are cut off from the Astronomican. Worlds fall to Chaos, Orks, and despair.", x: 0.40, y: 0.20, type: "destruction", factionIds: ["imperium", "chaos"], importance: "primary" },
    ],
    campaignArrows: [
      { fromX: 0.72, fromY: 0.42, toX: 0.50, toY: 0.52, label: "Indomitus Crusade", color: "#2060a0" },
      { fromX: 0.50, fromY: 0.52, toX: 0.30, toY: 0.50, label: "", color: "#2060a0" },
      { fromX: 0.50, fromY: 0.52, toX: 0.70, toY: 0.55, label: "", color: "#2060a0" },
      { fromX: 0.88, fromY: 0.85, toX: 0.68, toY: 0.55, label: "Hive Fleet Leviathan", color: "#9b30ff" },
    ],
    zones: [
      { x: 0.50, y: 0.42, radiusX: 0.42, radiusY: 0.03, color: "#ff3060", label: "Cicatrix Maledictum (Great Rift)", opacity: 0.22 },
      { x: 0.40, y: 0.22, radiusX: 0.28, radiusY: 0.15, color: "#6060a0", label: "Imperium Nihilus", opacity: 0.06 },
      { x: 0.55, y: 0.65, radiusX: 0.28, radiusY: 0.18, color: "#d4a843", label: "Imperium Sanctus", opacity: 0.06 },
    ],
  },
];
