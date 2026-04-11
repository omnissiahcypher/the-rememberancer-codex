// Warhammer 40K Space Marine Legions & Notable Successor Chapters
// Data compiled from Warhammer 40K Wiki (Fandom), Black Library sources,
// and supplemental codex material.
// Legions II and XI are excluded as the "Lost Legions" (expunged from Imperial records).
// Sources: https://warhammer40k.fandom.com, Black Library novels & codexes

export interface Personnel {
  name: string;
  role: string;
  description: string;
}

export interface Battle {
  name: string;
  date: string;
  description: string;
}

export interface SuccessorChapter {
  name: string;
  homeworld: string;
  specialty: string;
  color: string;
  knownFor: string;
  personnel: Personnel[];
  battles: Battle[];
}

export interface SpaceMarineLegion {
  id: string;
  name: string;
  legionNumber: string;
  primarch: string;
  homeworld: string;
  homeworldX: number;
  homeworldY: number;
  segmentum: string;
  combatDoctrine: string;
  knownFor: string;
  personnel: Personnel[];
  battles: Battle[];
  strengths: string[];
  weaknesses: string[];
  loyalty: 'loyal' | 'traitor';
  chaosGod: string | null;
  color: string;
  successorChapters: SuccessorChapter[];
}

export const legions: SpaceMarineLegion[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // I – DARK ANGELS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'dark-angels',
    name: 'Dark Angels',
    legionNumber: 'I',
    primarch: 'Lion El\'Jonson',
    homeworld: 'Caliban (destroyed) / The Rock (mobile fortress-monastery)',
    homeworldX: 0.42,
    homeworldY: 0.38,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Versatile combined-arms warfare with heavy emphasis on secrecy and dual specialised formations: the Deathwing (Terminator veterans) and the Ravenwing (fast-attack bikers and speeders). In the modern era, the Dark Angels maintain a hidden secondary mission to hunt the Fallen.',
    knownFor:
      'Being the first Legion; their terrible secret — the Fallen Angels, Dark Angels who turned to Chaos during the Horus Heresy; their clandestine organisation the Inner Circle; and their unceasing hunt for redeemable traitors.',
    personnel: [
      {
        name: 'Lion El\'Jonson',
        role: 'Primarch',
        description:
          'The Lion was discovered on the Death World of Caliban, already a master warrior who had cleared the planet of its great beasts. Returned from a mysterious sleep during the Era Indomitus, he now leads the rebuilt Dark Angels.'
      },
      {
        name: 'Azrael',
        role: 'Supreme Grand Master',
        description:
          'The 24th Supreme Grand Master and overall leader of the Dark Angels and all Unforgiven Chapters. Wields the Lion\'s Wrath plasma pistol and the Sword of Secrets.'
      },
      {
        name: 'Belial',
        role: 'Grand Master of the Deathwing',
        description:
          'Commander of the elite Deathwing Terminator companies; veteran of countless actions against the Fallen and the most powerful enemies of the Imperium.'
      },
      {
        name: 'Sammael',
        role: 'Grand Master of the Ravenwing',
        description:
          'Master of the Ravenwing fast-attack squadrons; rides the unique jetbike Corvex and leads the hunt for the Fallen from the air and at speed.'
      },
      {
        name: 'Ezekiel',
        role: 'Grand Master of Librarians',
        description:
          'The most powerful Librarian of the Dark Angels, keeper of the Book of Salvation and confessor to all Dark Angels who join the Inner Circle.'
      },
      {
        name: 'Asmodai',
        role: 'Master Interrogator-Chaplain',
        description:
          'The most feared Interrogator-Chaplain in the Dark Angels, renowned for his ability to break the will of even the most recalcitrant Fallen and extract confession.'
      }
    ],
    battles: [
      {
        name: 'Rangdan Xenocides',
        date: 'M30 (Great Crusade)',
        description:
          'The Dark Angels bore the brunt of three catastrophic campaigns against the alien Rangdan, suffering enormous casualties that fundamentally shaped their Chapter\'s character. Their pre-eminence as the first Legion was heavily eroded here.'
      },
      {
        name: 'Thramas Crusade',
        date: '006–013.M31 (Horus Heresy)',
        description:
          'Lion El\'Jonson led the Dark Angels against the Night Lords in a protracted war across the Thramas sector, tying down Konrad Curze\'s forces and preventing them from reinforcing Horus at Terra.'
      },
      {
        name: 'Fall of Caliban',
        date: '021.M31',
        description:
          'On returning to Caliban after the Heresy, the Lion discovered that Luther had turned much of the Legion garrison to Chaos. A catastrophic battle destroyed the planet; the Fallen were scattered across space and time by the Chaos Gods.'
      },
      {
        name: 'Battle of Piscina IV',
        date: '997.M41',
        description:
          'Dark Angels successfully defended Piscina IV from an Ork Waaagh! led by Ghazghkull Thraka; a key engagement involving both the Deathwing and Ravenwing.'
      },
      {
        name: 'Devastation of Baal (Second Founding assembly)',
        date: '999.M41',
        description:
          'The Dark Angels and Unforgiven Successor Chapters briefly assembled en masse during the Tyranid invasion of Baal, one of the rare occasions the secretive Legion-equivalent force revealed its true scale.'
      }
    ],
    strengths: [
      'Highly versatile tactical doctrine covering every battlefield role',
      'Deathwing Terminators rank among the finest heavy assault troops in the Imperium',
      'Ravenwing provides unmatched fast-attack and reconnaissance capability',
      'Large number of successor chapters (Unforgiven) that operate as a de-facto Legion',
      'Exemplary siege and fortification expertise inherited from Caliban warrior orders',
      'Deep reserves of ancient wargear and unique artefacts stored aboard The Rock'
    ],
    weaknesses: [
      'Obsessive secrecy hampers trust and cooperation with other Chapters and Imperial forces',
      'Resources regularly diverted from active campaigns to hunt the Fallen',
      'History of abandoning allies when a Fallen Angel is detected',
      'Organisational deception creates internal tension and occasional mission failure',
      'Loss of Caliban means they lack a stable recruitment world; The Rock must constantly relocate'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#1a3a2a',
    successorChapters: [
      {
        name: 'Angels of Absolution',
        homeworld: 'Csubtitle (location classified)',
        specialty: 'Inner Circle operations; hunting the Fallen with a doctrine of absolute absolution',
        color: '#d4c89a',
        knownFor:
          'Uniquely, the Angels of Absolution believe the Emperor has already absolved them of guilt for the Fallen. They wear bone-white armour to symbolise this belief, setting them apart among the Unforgiven.',
        personnel: [
          { name: 'Grand Master (unnamed in canon)', role: 'Supreme Commander', description: 'Member of the broader Unforgiven Inner Circle answerable to Azrael.' }
        ],
        battles: [
          { name: 'Siege of Vraks', date: '813–830.M41', description: 'Angels of Absolution participated in the grinding eighteen-year siege of the heretical fortress world of Vraks.' }
        ]
      },
      {
        name: 'Angels of Vengeance',
        homeworld: 'Unknown (operates from mobile fleet)',
        specialty: 'Shock assault and retributive strikes; extremely aggressive interpretation of the Unforgiven mandate',
        color: '#1a1a1a',
        knownFor:
          'The Angels of Vengeance wear near-black armour and are among the most ferocious of the Unforgiven. They are relentless hunters of the Fallen and pursue their prey with merciless zeal.',
        personnel: [
          { name: 'Grand Master (unnamed)', role: 'Chapter Master', description: 'Sits on the Inner Circle and coordinates with Azrael in the hunt for the Fallen.' }
        ],
        battles: [
          { name: 'Persecution of Archangel VII', date: 'M41', description: 'A classified engagement in which the Angels of Vengeance cornered and destroyed a significant warband of the Fallen.' }
        ]
      },
      {
        name: 'Angels of Redemption',
        homeworld: 'Unknown classified world, Segmentum Obscurus',
        specialty: 'Balanced combined-arms warfare; acts as strategic reserve for the Unforgiven',
        color: '#3a2a1a',
        knownFor:
          'One of the three original Second Founding successors of the Dark Angels, wearing dark red and bone heraldry. Like all Unforgiven, their inner circles hunt the Fallen ceaselessly.',
        personnel: [
          { name: 'Grand Master', role: 'Chapter Master', description: 'Inner Circle member, coordinates with Azrael.' }
        ],
        battles: [
          { name: 'War of Dakka', date: 'M41', description: 'Angels of Redemption joined a joint Unforgiven taskforce against Ork forces threatening a known Fallen location.' }
        ]
      },
      {
        name: 'Disciples of Caliban',
        homeworld: 'Baroda, Segmentum Obscurus',
        specialty: 'Combined arms warfare with particular emphasis on armoured vehicle support; Codex-compliant structure',
        color: '#2a4a2a',
        knownFor:
          'A later Founding Chapter that still maintains the Inner Circle tradition, though some Battle-Brothers are initially unaware of their Chapter\'s deeper purpose. Known for devotion to the memory of Caliban.',
        personnel: [
          { name: 'Chapter Master (unnamed)', role: 'Supreme Commander', description: 'A full Inner Circle member reporting to Azrael.' }
        ],
        battles: [
          { name: 'Defence of Baroda', date: 'M41', description: 'Successfully repelled a major Chaos warband from their homeworld, uncovering evidence of a Fallen Angel in the process.' }
        ]
      },
      {
        name: 'Guardians of the Covenant',
        homeworld: 'Halamar, Segmentum Pacificus',
        specialty: 'Long-range strike and void warfare; their inner circle equivalent is called the Secret Order',
        color: '#1a2a4a',
        knownFor:
          'Secretive even by Unforgiven standards, the Guardians of the Covenant are specialists in hidden operations and have developed their own terminology for the Inner Circle structure.',
        personnel: [
          { name: 'Grand Master of the Secret Order', role: 'Inner Circle Leader', description: 'Coordinates the Guardians\' hunt for the Fallen via the Secret Order hierarchy.' }
        ],
        battles: [
          { name: 'Cleansing of Halamar Secundus', date: '876.M41', description: 'Purged a Chaos cult that had been covertly aided by a Fallen Angel.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // III – EMPEROR'S CHILDREN
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'emperors-children',
    name: "Emperor's Children",
    legionNumber: 'III',
    primarch: 'Fulgrim (Daemon Prince of Slaanesh)',
    homeworld: 'Chemos (Segmentum Ultima) / Callax (Daemon World, Eye of Terror)',
    homeworldX: 0.72,
    homeworldY: 0.35,
    segmentum: 'Ultima',
    combatDoctrine:
      'Perfection-driven combined arms. Pre-Heresy: meticulous planning and flawless execution. Post-Heresy: hedonistic pursuit of sensation in combat through sonic weaponry, excessive violence, and Noise Marine shock-assault units.',
    knownFor:
      'Being the only Legion permitted to wear the Palatine Aquila (Emperor\'s personal emblem) before the Heresy; their catastrophic fall to Slaanesh through the influence of the Blade of the Laer; the creation of Noise Marines and sonic weaponry; Fulgrim\'s murder of Ferrus Manus.',
    personnel: [
      {
        name: 'Fulgrim',
        role: 'Primarch / Daemon Prince of Slaanesh',
        description:
          'Known as the Phoenician; once the most beautiful and accomplished of all the primarchs. Corrupted by the Blade of the Laer and a possessing Slaanesh daemon. Ascended to Daemonhood after the Heresy; resides on his Daemon World of Callax within the Eye of Terror.'
      },
      {
        name: 'Eidolon',
        role: 'Lord Commander (Primus) / Lord of the Kakophoni',
        description:
          'First Captain of the IIIrd Legion; killed and resurrected by the Apothecary Fabius Bile using gene-altered gene-seed. Became a central figure of the Emperor\'s Children warband in the 41st Millennium.'
      },
      {
        name: 'Lucius the Eternal',
        role: 'Champion of Slaanesh / Swordmaster',
        description:
          'Blessed with the ability to possess anyone who takes satisfaction in his death; one of the most feared swordsmen in the galaxy and Champion of Slaanesh.'
      },
      {
        name: 'Fabius Bile',
        role: 'Chief Apothecary / Primogenitor',
        description:
          'Called Clonefather and Primogenitor; the greatest gene-wright of the Age of Heresy. Continues to experiment on gene-seed and clone primarchs in the 41st Millennium.'
      },
      {
        name: 'Saul Tarvitz',
        role: 'Captain (Loyalist — Killed at Isstvan III)',
        description:
          'One of the few loyal Emperor\'s Children; warned the Loyalists of the virus bombing of Isstvan III. Killed during the ensuing massacre.'
      }
    ],
    battles: [
      {
        name: 'Conquest of Laeran',
        date: 'ca. 840s.M30',
        description:
          'Fulgrim conquered the serpentine Laer species in a single month. The discovery of the Blade of the Laer planted the seed of Slaaneshi corruption in Fulgrim\'s soul.'
      },
      {
        name: 'Isstvan III Atrocity',
        date: '005.M31',
        description:
          'The Emperor\'s Children participated in the virus-bombing betrayal at Isstvan III; loyalist elements, led by Captain Tarvitz, fought to the last against their traitorous brothers.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The IIIrd Legion ambushed the loyalist Iron Hands, Salamanders, and Raven Guard, inflicting catastrophic losses. Fulgrim slew Ferrus Manus, Primarch of the Iron Hands.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'Emperor\'s Children participated in the assault on the Imperial Palace, deploying Noise Marines and conducting atrocities across the Throneworld.'
      },
      {
        name: 'Battle of Thessala',
        date: '121.M31',
        description:
          'Fulgrim mortally wounded Roboute Guilliman with a poisoned blade, putting the Ultramarines Primarch into stasis for ten thousand years.'
      }
    ],
    strengths: [
      'Pre-Heresy: unmatched precision, planning and execution of complex battle plans',
      'Post-Heresy: Noise Marines and sonic weaponry are uniquely terrifying in combat',
      'Lucius the Eternal is functionally unkillable',
      'Fabius Bile provides advanced gene-seed manipulation and clone warriors',
      'High individual martial skill — each Astartes trained to be flawless'
    ],
    weaknesses: [
      'Post-Heresy: doctrine replaced by hedonistic excess, making tactical planning erratic',
      'Internal rivalries and pursuit of personal perfection undermine unit cohesion',
      'Fragmented into competing warbands following the Heresy',
      'Fulgrim is largely absent, pursuing his own Daemonic pleasures',
      'No stable homeworld or supply chain'
    ],
    loyalty: 'traitor',
    chaosGod: 'Slaanesh',
    color: '#9b1c8a',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // IV – IRON WARRIORS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'iron-warriors',
    name: 'Iron Warriors',
    legionNumber: 'IV',
    primarch: 'Perturabo (Daemon Prince of Chaos Undivided)',
    homeworld: 'Olympia (destroyed) / Medrengard (Daemon World, Eye of Terror)',
    homeworldX: 0.34,
    homeworldY: 0.30,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Siege warfare and fortification breaking. The Iron Warriors specialise in methodical, grinding attrition — deploying heavy artillery, demolition teams, trenches, and overwhelming fire superiority to reduce any fortification to rubble. They are also skilled constructors of their own impenetrable fortresses.',
    knownFor:
      'Being the supreme siege specialists of the Space Marine Legions; their bitter rivalry with the Imperial Fists; their cold, merciless treatment of their own warriors as expendable; the Iron Cage; Perturabo\'s ascension to Daemonhood; the Infinite Citadel.',
    personnel: [
      {
        name: 'Perturabo',
        role: 'Primarch / Daemon Prince of Chaos Undivided',
        description:
          'The Lord of Iron; the greatest military engineer and siege-master of the primarchs. Bitter, calculating, and ruthless. Ascended to Daemonhood after the Heresy; builds the ever-expanding Infinite Citadel on Medrengard.'
      },
      {
        name: 'Forrix',
        role: 'First Captain / Triarch',
        description:
          'One of the three Triarchs who led the Iron Warriors during the Heresy; a veteran of a thousand sieges and Perturabo\'s foremost lieutenant.'
      },
      {
        name: 'Kroeger',
        role: 'Captain / Triarch',
        description:
          'The most hot-headed of the Triarchs; drove ever deeper into the worship of Khorne\'s violence despite the Iron Warriors\' nominal allegiance to Chaos Undivided.'
      },
      {
        name: 'Berossus',
        role: 'Warsmith',
        description:
          'A senior Warsmith of the Iron Warriors; renowned for his inventive siege techniques and command of the Legion\'s heavy ordnance.'
      },
      {
        name: 'Honsou',
        role: 'Warsmith (41st Millennium)',
        description:
          'Half-blooded Warsmith of mixed Iron Warriors and Ultramarines gene-seed; instrumental in the sacking of Hydra Cordatus and the assault on Castellan Creed\'s forces in Ultramar.'
      }
    ],
    battles: [
      {
        name: 'Iron Cage',
        date: '021.M31 (post-Heresy)',
        description:
          'Perturabo constructed a labyrinthine fortress and lured Rogal Dorn\'s Imperial Fists into a suicidal siege to prove the Iron Warriors\' superiority. The Imperial Fists suffered devastating losses before Guilliman\'s Ultramarines intervened.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The Iron Warriors joined the other Traitor Legions in ambushing the loyalist reinforcements, annihilating vast swaths of the Iron Hands, Salamanders, and Raven Guard.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'The Iron Warriors\' expertise in siege warfare was crucial to the assault on the Imperial Palace; they directed the breach-cutting operations against Rogal Dorn\'s formidable defences.'
      },
      {
        name: 'Sack of Hydra Cordatus',
        date: 'ca. 997.M41',
        description:
          'Warsmith Honsou led a massive Iron Warriors assault on the fortified Chaos Bastion of Hydra Cordatus to steal a cache of Imperial Fists gene-seed.'
      },
      {
        name: 'Siege of Castellax',
        date: 'M41',
        description:
          'Iron Warriors turned the forge-world of Castellax into a slaved industrial hellhole; eventually destroyed from within by a slave revolt aided by surviving loyalists.'
      }
    ],
    strengths: [
      'Unmatched siege expertise — no fortification is beyond their ability to reduce',
      'Heavy artillery and Obliterator cults provide devastating ranged firepower',
      'Cold tactical intelligence under Perturabo; no emotional waste in battle',
      'Capable of constructing their own fortifications at astonishing speed',
      'Medrengard and the Infinite Citadel provide near-impregnable base of operations',
      'Chaos Undivided allegiance allows broader tactical and daemon support'
    ],
    weaknesses: [
      'Cold relationship between commanders and warriors erodes morale and initiative',
      'Attrition-based doctrine accepts high friendly casualties',
      'Rivalries among Warsmiths create frequent fragmentation into competing warbands',
      'Little regard for human lives — frequently use cultist hordes as expendable cannon fodder',
      'Hatred of the Imperial Fists can lead to costly pride-driven operations'
    ],
    loyalty: 'traitor',
    chaosGod: 'Chaos Undivided',
    color: '#4a4a4a',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // V – WHITE SCARS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'white-scars',
    name: 'White Scars',
    legionNumber: 'V',
    primarch: 'Jaghatai Khan (missing — last seen pursuing Dark Eldar into the Webway)',
    homeworld: 'Chogoris (Mundus Planus), Segmentum Pacificus',
    homeworldX: 0.22,
    homeworldY: 0.48,
    segmentum: 'Pacificus',
    combatDoctrine:
      'Lightning-fast hit-and-run cavalry warfare. The White Scars operate almost entirely via mounted assault: bikes, speeders, jump packs, and skimmers. They strike at weak points identified by probing attacks, shatter the enemy centre, then withdraw before a counter-attack can form. The greatest expression of their art is the "ordu" — the encircling attack.',
    knownFor:
      'Jaghatai Khan, the Warhawk; their steppe-nomad culture and ritual face-scarring; phenomenally swift combined arms strikes; mastery of terrain exploitation; the Stormseers (their Librarian tradition); their bitter grudge against the Drukhari.',
    personnel: [
      {
        name: 'Jaghatai Khan',
        role: 'Primarch (missing)',
        description:
          'The Warhawk; born on the plains of Chogoris and raised by the nomadic Talskara tribe. Undefeated general of hit-and-run warfare. Disappeared into the Webway in pursuit of Dark Eldar raiders after the Heresy.'
      },
      {
        name: 'Kor\'sarro Khan',
        role: 'Master of the Hunt / Captain, 3rd Brotherhood',
        description:
          'The most celebrated White Scars captain of the 41st Millennium; champion hunter of enemies of the Khan. Wields the blade Moonfang.'
      },
      {
        name: 'Stormseer Tulwar',
        role: 'Chief Stormseer (Librarian)',
        description:
          'One of the most powerful Stormseers, who blend traditional Chogorian shamanism with the Imperial Librarius tradition; guardians of the White Scars\' spiritual heritage.'
      },
      {
        name: 'Shiban Khan',
        role: 'Captain, Brotherhood of the Storm (Horus Heresy era)',
        description:
          'A champion of the loyalist White Scars during the Heresy; helped Jaghatai Khan defeat the internal traitor faction within the Legion led by Hasik Khan.'
      }
    ],
    battles: [
      {
        name: 'Chondax Campaign',
        date: 'ca. 005.M31',
        description:
          'White Scars pursued and destroyed a massive Ork Waaagh! across the Chondax System; their blockade by the Alpha Legion delayed their return to Terra.'
      },
      {
        name: 'Battle of Prospero (witness)',
        date: '004.M31',
        description:
          'Jaghatai Khan reached Prospero after its destruction by the Space Wolves; his questioning of the event deepened his suspicion of his brother Legions\' loyalties during the Heresy.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'The White Scars fought a critical flanking action during the Siege of Terra, routing several Traitor units and allowing loyalist forces to shorten their perimeter.'
      },
      {
        name: 'Scouring of the Drukhari (post-Heresy)',
        date: 'ca. 021–100.M31',
        description:
          'Jaghatai Khan led a sustained campaign against Dark Eldar raiders who had enslaved Chogorian citizens; the Khan\'s ultimate pursuit into the Webway led to his disappearance.'
      },
      {
        name: 'Assault on Voltoris',
        date: 'ca. 997.M41',
        description:
          'White Scars and allied forces struck the Chaos-held fortress world of Voltoris; Kor\'sarro Khan directed a classic encircling assault to shatter the defenders\' coherence.'
      }
    ],
    strengths: [
      'Unrivalled speed and mobility — no other Chapter consistently outpaces them',
      'Masters of targeting enemy weak points before delivering the killing blow',
      'Excellent psychological warfare through unpredictability',
      'Stormseers provide powerful psychic support integrated with combat operations',
      'Chogorian warrior culture breeds exceptional individual fighters'
    ],
    weaknesses: [
      'Low on heavy support; their light fast-attack doctrine is vulnerable to prepared defences',
      'Distrust of other Imperial forces leads to poor inter-operation coordination',
      'Small recruitment base on Chogoris limits Chapter size replenishment',
      'Loss of Jaghatai Khan means no primarch leadership in M41',
      'Cultural independent-mindedness can override strategic objectives'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#f0f0e8',
    successorChapters: [
      {
        name: 'Storm Lords',
        homeworld: 'Chogoris (Mundus Planus), Segmentum Pacificus',
        specialty: 'Fast-attack cavalry warfare identical to parent chapter; closest successors in doctrine',
        color: '#e8e8e0',
        knownFor:
          'The Storm Lords are the most direct expression of White Scars doctrine among the successors, emphasising mass bike charges and lightning assaults. They maintain close ties with Chogoris.',
        personnel: [
          { name: 'Chapter Master', role: 'Supreme Commander', description: 'Leads the Storm Lords from the front in the great tradition of Jaghatai Khan.' }
        ],
        battles: [
          { name: 'Defence of Chogoris', date: 'M41', description: 'Storm Lords helped repel a major Chaos incursion threatening the White Scars homeworld.' }
        ]
      },
      {
        name: 'Mantis Warriors',
        homeworld: 'Tranquility, Endymion Cluster, Segmentum Ultima',
        specialty: 'Stealth combined with speed; ambush tactics blending White Scars speed with unique camouflage doctrine',
        color: '#4a6a3a',
        knownFor:
          'The Mantis Warriors fought in the Badab War against the Imperium as part of the Secessionists; after their defeat and penitent crusade they returned to Imperial service. Their green-and-brown camouflage armour is unique among White Scars successors.',
        personnel: [
          { name: 'Lufgt Huron (era of Badab War — enemy)', role: 'Adversary', description: 'The Mantis Warriors allied with Huron Blackheart during the Badab War before defecting back to the Imperium.' }
        ],
        battles: [
          { name: 'Badab War', date: '901–912.M41', description: 'The Mantis Warriors fought for the Secessionist side before surrendering and embarking on a century-long Penitent Crusade.' }
        ]
      },
      {
        name: 'Marauders',
        homeworld: 'Unknown, Segmentum Obscurus',
        specialty: 'Rapid deep-strike raids; specialise in high-speed shock assaults against enemy command structures',
        color: '#c8a020',
        knownFor:
          'The Marauders carry the most aggressive interpretation of White Scars doctrine; they are known for charging directly at enemy leaders and command assets to decapitate enemy forces.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Leads from the forefront of every assault in the Chogorian tradition.' }
        ],
        battles: [
          { name: 'Multiple Segmentum Obscurus campaigns', date: 'M41', description: 'The Marauders have waged continuous anti-Chaos campaigns in the treacherous northern reaches of the galaxy.' }
        ]
      },
      {
        name: 'Rampagers',
        homeworld: 'Navus, Segmentum Obscurus',
        specialty: 'Extreme close-quarters assault; the most melee-focused of the White Scars successors',
        color: '#c03020',
        knownFor:
          'The Rampagers embrace the berserker aspect of Khan\'s steppe warrior heritage. They charge into melee with reckless abandon once the initial fast-attack phase has broken enemy cohesion.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'A fearsome close-quarters fighter who leads assault squads personally.' }
        ],
        battles: [
          { name: 'Ork Waaagh! suppression campaigns', date: 'M41', description: 'Rampagers have fought in numerous brutal anti-Ork campaigns where their close-quarters ferocity proved decisive.' }
        ]
      },
      {
        name: 'Solar Hawks',
        homeworld: 'Solarnus Prime, Segmentum Solar',
        specialty: 'Aerial cavalry; incorporate large numbers of fliers and skimmers into their fast-attack formations',
        color: '#e8c040',
        knownFor:
          'The Solar Hawks have adapted White Scars speed doctrine to air warfare. Their strike forces include unusually large numbers of Storm Talons, Storm Ravens, and jump infantry alongside their bike squadrons.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Commands from a personally marked Storm Raven gunship.' }
        ],
        battles: [
          { name: 'Defence of Solarnus', date: 'M41', description: 'Solar Hawks employed their aerial cavalry doctrine to devastating effect against a Tau invasion fleet\'s ground forces.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // VI – SPACE WOLVES
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'space-wolves',
    name: 'Space Wolves',
    legionNumber: 'VI',
    primarch: 'Leman Russ (missing — entered the Eye of Terror after the Heresy)',
    homeworld: 'Fenris, Segmentum Obscurus',
    homeworldX: 0.38,
    homeworldY: 0.22,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Pack-based aggression and ferocious close-quarters combat. The Space Wolves fight as individual warbands led by powerful Wolf Guard and Wolf Lords. They specialise in breaking enemy morale through savage assault, often using Fenrisian Wolf packs, Thunderwolf cavalry, and overwhelming personal combat skill.',
    knownFor:
      'The Emperor\'s executioners and instruments of censure; their Viking warrior culture; extreme resistance to the Codex Astartes; the Curse of the Wulfen; uniquely powerful gene-seed producing psychic Rune Priests and Beast-Touched Wulfen; Leman Russ\'s mysterious disappearance.',
    personnel: [
      {
        name: 'Leman Russ',
        role: 'Primarch (missing)',
        description:
          'The Wolf King; raised by Fenrisian wolves and discovered by the Emperor as a savage warlord. Tasked repeatedly as the Emperor\'s instrument of censure against other Legions. Disappeared into the Eye of Terror after the Heresy, promising to return at the "Wolftime."'
      },
      {
        name: 'Logan Grimnar',
        role: 'Great Wolf (Chapter Master)',
        description:
          'The High King of Fenris; the most venerated Space Wolves warrior of the 41st Millennium. Rides the sled Stormrider drawn by Thunderwolves into battle. Bearer of the Axe Morkai.'
      },
      {
        name: 'Bjorn the Fell-Handed',
        role: 'Ancient Dreadnought / First Great Wolf',
        description:
          'The oldest living Space Marine in the galaxy; the last warrior to have seen Leman Russ in person. Now entombed in a Dreadnought sarcophagus, awakened only for the direst battles.'
      },
      {
        name: 'Ulrik the Slayer',
        role: 'Wolf Priest',
        description:
          'The oldest active Wolf Priest and spiritual guardian of the Space Wolves; hunts to find worthy candidates for the gene-seed implantation process known as the Blooding.'
      },
      {
        name: 'Njal Stormcaller',
        role: 'Rune Priest (Chief Librarian equivalent)',
        description:
          'The greatest living Rune Priest; his mastery of the tempestuous psychic energies of the Immaterium rivals any Librarian in the Imperium. Accompanied by his familiar, the psyber-raven Nightwing.'
      }
    ],
    battles: [
      {
        name: 'Burning of Prospero',
        date: '004.M31',
        description:
          'Leman Russ led his Space Wolves Legion, Adeptus Custodes, and Sisters of Silence to destroy the Thousand Sons homeworld of Prospero, razing it to ash and breaking Magnus the Red across his knee.'
      },
      {
        name: 'Battle of the Alaxxes Nebula',
        date: '007.M31',
        description:
          'The battered Space Wolves Legion was ambushed by the Alpha Legion at the Alaxxes Nebula; the Wolves suffered grievous losses but fought their way through to continue toward Terra.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'The Space Wolves arrived during the Siege of Terra and fought their way through Traitor forces to defend the Imperial Palace.'
      },
      {
        name: 'Battle of the Fang',
        date: '592.M32',
        description:
          'Magnus the Red led the entire Thousand Sons Legion against The Fang, the Space Wolves\' fortress-monastery. The Wolves, massively outnumbered, held for months until reinforcements arrived.'
      },
      {
        name: 'War of the Fang / Months of Shame',
        date: '999.M41',
        description:
          'The Space Wolves clashed with the Grey Knights over the handling of Chaos-tainted civilians; Logan Grimnar struck Grand Master Stern with the Axe Morkai in what became known as the "Months of Shame."'
      }
    ],
    strengths: [
      'Among the finest close-quarters warriors in the Imperium',
      'Thunderwolf Cavalry provide a unique and devastating mounted assault capability',
      'Rune Priests are highly effective psykers with anti-Chaos specialisation',
      'Legendary resilience and willingness to fight to the last',
      'The Wulfen provide unpredictable but devastating shock assault',
      'Fenris produces exceptional recruits hardened by a savage environment'
    ],
    weaknesses: [
      'Gene-seed instability: risk of the Curse of the Wulfen — mutation into beast-form',
      'Anti-authoritarian culture leads to poor discipline and strategic coordination with other forces',
      'Refusal to follow the Codex Astartes limits inter-Chapter cooperation',
      'Only one confirmed stable successor Chapter (Wolf Brothers disbanded early due to mutation)',
      'Overconfidence and aggression can be exploited by patient or cunning enemies'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#6a7a8a',
    successorChapters: [
      {
        name: 'Wolfspear',
        homeworld: 'Sveria, Segmentum Obscurus',
        specialty: 'Fast assault in the tradition of Leman Russ; one of the few stable Space Wolves successors of the Ultima Founding',
        color: '#7a8a9a',
        knownFor:
          'Created from Primaris Space Marines during the Ultima Founding, the Wolfspear are the most significant and stable successor Chapter of the Space Wolves in the 41st Millennium. They incorporate the Fenrisian traditions while being fully Primaris-equipped.',
        personnel: [
          { name: 'Canis Lutren', role: 'Chapter Master / Great Wolf', description: 'Leader of the Wolfspear; fights in a manner indistinguishable from his forebears in the VI Legion.' }
        ],
        battles: [
          { name: 'Indomitus Crusade', date: '000.M42', description: 'The Wolfspear were forged and deployed during the Indomitus Crusade, immediately proving their worth against Chaos and Tyranid threats.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // VII – IMPERIAL FISTS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'imperial-fists',
    name: 'Imperial Fists',
    legionNumber: 'VII',
    primarch: 'Rogal Dorn (missing — presumed dead fighting Chaos in M31/32)',
    homeworld: 'Terra (formerly); The Phalanx (mobile fortress-monastery, orbit of Terra)',
    homeworldX: 0.50,
    homeworldY: 0.50,
    segmentum: 'Solar',
    combatDoctrine:
      'Fortification, siege defence, and methodical combined arms assault. The Imperial Fists are masters of both defence and offence in built-up areas. They never retreat from a position unless ordered to; their famous Iron Cage doctrine of purposeful self-sacrifice through suicidal assault was a Legion-defining ritual.',
    knownFor:
      'Defending the Imperial Palace during the Siege of Terra; the Phalanx (the largest Space Marine vessel in existence); the Last Wall Protocol; the Pain Glove ritual of penitence; Rogal Dorn\'s believed sacrifice against Chaos; bitter eternal rivalry with the Iron Warriors.',
    personnel: [
      {
        name: 'Rogal Dorn',
        role: 'Primarch (presumed dead/missing)',
        description:
          'The Praetorian of Terra; designer of the Imperial Palace\'s defences. After the Heresy, led his Legion in a penitent crusade. Believed to have died fighting Chaos aboard the Sword of Sacrilege; only his skeletal hand was recovered.'
      },
      {
        name: 'Sigismund',
        role: 'First Captain / First High Marshal of the Black Templars',
        description:
          'The greatest swordsman of the Great Crusade era; commanded the outer defences of Terra during the Siege. After the Second Founding, became the first High Marshal of the Black Templars.'
      },
      {
        name: 'Lysander',
        role: 'Captain, First Company',
        description:
          'Ancient and venerable Captain of the First Company; spent a century in stasis after being captured and escaping from Iron Warriors. Wields the Thunder Hammer Fist of Dorn.'
      },
      {
        name: 'Kantor (Pedro Kantor)',
        role: 'Chapter Master, Crimson Fists',
        description:
          'Chapter Master of the Crimson Fists who led his Chapter\'s survival and rebuilding after the near-destruction of their fortress-monastery on Rynn\'s World by Ork Waaagh! Snagrod.'
      }
    ],
    battles: [
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'Rogal Dorn designed and commanded the defences of the Imperial Palace against Horus\' Traitor Legions. The Imperial Fists held the walls until the Emperor slew Horus.'
      },
      {
        name: 'The Iron Cage',
        date: '021.M31',
        description:
          'Dorn led his Legion into Perturabo\'s fortified trap to provide a collective act of penitence and break the Legion\'s will against division. Survived only through Guilliman\'s intervention.'
      },
      {
        name: 'War of the Beast',
        date: '544.M32',
        description:
          'The Imperial Fists and their successors played a central role in the War of the Beast, the greatest Ork invasion in Imperial history, fighting the immense Ork called The Beast.'
      },
      {
        name: 'Invasion of Rynn\'s World',
        date: '989.M41',
        description:
          'Ork Waaagh! Snagrod devastated the Crimson Fists Chapter, destroying their fortress-monastery via misguided missile. Chapter Master Kantor held the line with handful of survivors.'
      },
      {
        name: 'Sentinels of Terra (War of Neroth)',
        date: 'M41',
        description:
          'The Imperial Fists faced a major Chaos incursion led by the Daemon-possessed warband, holding critical fortress-stations against overwhelming odds.'
      }
    ],
    strengths: [
      'Unmatched defensive warfare; can hold any position against virtually any force',
      'Exceptional siege-craft in both assault and defence roles',
      'The Phalanx provides an unequalled mobile fortress and staging base',
      'Large number of powerful successor Chapters operating under the Last Wall Protocol',
      'Individual Space Marines are among the most determined and stubborn fighters',
      'Deep relationship with Terra and the Adeptus Mechanicus provides unique wargear access'
    ],
    weaknesses: [
      'Stubborn refusal to withdraw can lead to unnecessary losses',
      'Cultural obsession with guilt and penitence after the Iron Cage creates psychological fragility',
      'Primarch believed dead; lack of primarch leadership in modern era',
      'Static defensive specialisation can be out-maneuvered by highly mobile enemies',
      'Pride and rivalry with Iron Warriors can override strategic thinking'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#d4a017',
    successorChapters: [
      {
        name: 'Black Templars',
        homeworld: 'No fixed homeworld; crusade fleet-based',
        specialty: 'Aggressive crusading warfare; the most zealously faithful Space Marine Chapter; no Librarians',
        color: '#1a1a1a',
        knownFor:
          'Founded by Sigismund after the Second Founding; the Black Templars have waged an unbroken crusade across the galaxy for ten thousand years. They are the largest non-First Founding Chapter. Their zeal for combat and hatred of psykers is legendary.',
        personnel: [
          { name: 'High Marshal Helbrecht', role: 'Chapter Master equivalent', description: 'Current leader of the Black Templars Eternal Crusade; a ferocious warrior who leads from the front of every charge.' },
          { name: 'Grimaldus', role: 'Reclusiarch', description: 'Hero of Hades Hive during the Third War for Armageddon; led surviving Black Templars in an impossible last stand.' }
        ],
        battles: [
          { name: 'Third War for Armageddon', date: '998.M41', description: 'Black Templars fought the Orks of Ghazghkull Thraka; Reclusiarch Grimaldus became the Hero of Hades Hive for an impossible last stand.' }
        ]
      },
      {
        name: 'Crimson Fists',
        homeworld: 'Rynn\'s World, Segmentum Ultima',
        specialty: 'Resilient defence and urban warfare; famous for fighting against overwhelming odds',
        color: '#8b1c2a',
        knownFor:
          'Nearly destroyed when their fortress-monastery was accidentally struck by a misfired missile during Waaagh! Snagrod. Pedro Kantor led fewer than 200 survivors to rebuild the Chapter; they are a legend of defiance against impossible odds.',
        personnel: [
          { name: 'Pedro Kantor', role: 'Chapter Master', description: 'Led the Chapter\'s survival and rebuilding after Rynn\'s World; a hero of the Imperial Fists lineage.' }
        ],
        battles: [
          { name: 'Invasion of Rynn\'s World', date: '989.M41', description: 'Chapter reduced to fewer than two hundred warriors; Kantor\'s defiance against Waaagh! Snagrod became legendary.' }
        ]
      },
      {
        name: 'Hammers of Dorn',
        homeworld: 'Gavreth, Segmentum Obscurus',
        specialty: 'Siege assault and boarding actions; carries the most direct parallel to classic Imperial Fists doctrine',
        color: '#c8920a',
        knownFor:
          'The Hammers of Dorn maintain the most traditional interpretation of Imperial Fists siege doctrine, specialising in breakthrough assaults against fortified positions.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Oversees the Chapter\'s constant campaign schedule along the northern frontier.' }
        ],
        battles: [
          { name: 'Siege of Gavreth IV', date: 'M41', description: 'Destroyed a heavily fortified Chaos stronghold through classic Imperial Fists siege doctrine.' }
        ]
      },
      {
        name: 'Fists Exemplar',
        homeworld: 'Eidolica, Segmentum Solar',
        specialty: 'Exemplary Codex-adherent combined arms; act as a model Chapter for the Imperium',
        color: '#b07820',
        knownFor:
          'The Fists Exemplar strive to be the perfect example of what a Space Marine Chapter should be, following the Codex Astartes to the letter while maintaining the Iron Fist legacy.',
        personnel: [
          { name: 'Chapter Master', role: 'Supreme Commander', description: 'Regarded as one of the finest tacticians among the sons of Dorn.' }
        ],
        battles: [
          { name: 'Raid on Darkholm', date: 'M41', description: 'Fists Exemplar shattered a Chaos cult uprising through textbook combined-arms assault.' }
        ]
      },
      {
        name: 'Excoriators',
        homeworld: 'Talus, Segmentum Solar',
        specialty: 'Penitent warfare and the Pain Glove tradition; among the most self-flagellating of all chapters',
        color: '#908040',
        knownFor:
          'The Excoriators maintain the Imperial Fists tradition of self-mortification through pain; their warriors undergo the Pain Glove ritual and emerge hardened beyond normal limits of endurance.',
        personnel: [
          { name: 'Zachariah Kersh', role: 'Corpus-Captain / Chapter Master (Badab War era)', description: 'Led the Excoriators during the Badab War; a fiercely dedicated warrior who exemplifies the Chapter\'s mortification doctrine.' }
        ],
        battles: [
          { name: 'Badab War', date: '901–912.M41', description: 'Excoriators fought on the loyalist side during the Badab War against the Astral Claws.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // VIII – NIGHT LORDS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'night-lords',
    name: 'Night Lords',
    legionNumber: 'VIII',
    primarch: 'Konrad Curze / Night Haunter (assassinated)',
    homeworld: 'Nostramo (destroyed by the Night Lords themselves)',
    homeworldX: 0.36,
    homeworldY: 0.25,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Terror warfare and psychological domination. The Night Lords wage war through fear: ambush, torture, mutilation of enemy dead displayed as warnings, destruction of civilian infrastructure, and exploitation of darkness and shadow. They prefer demoralising enemies into surrender or flight rather than pitched battle.',
    knownFor:
      'Konrad Curze, the Night Haunter — the most feared of all primarchs; their bat-winged armour heraldry; the destruction of their own homeworld Nostramo; operating without a unified chain of command post-Heresy; the Eternal Warrior series by Aaron Dembski-Bowden.',
    personnel: [
      {
        name: 'Konrad Curze (Night Haunter)',
        role: 'Primarch (assassinated)',
        description:
          'The Night Haunter; orphaned prophetic psychic who purged Nostramo of crime through terror. Cursed with visions of his own death, he welcomed his eventual assassination by an Imperial Callidus Temple assassin as the only fitting end for a monster.'
      },
      {
        name: 'Sevatar',
        role: 'First Captain / Prince of Crows',
        description:
          'The most feared warrior of the VIIIth Legion; commanded the Atramentar, Curze\'s elite Terminator bodyguard. Known for his utter contempt for the weak.'
      },
      {
        name: 'Talos Valcoran',
        role: 'Soul Hunter / Sergeant (41st Millennium)',
        description:
          'Protagonist of the Night Eternal series; one of the last warriors to have direct memories of Konrad Curze. Leads a warband called the First Claw of the Tenth Company.'
      },
      {
        name: 'Zso Sahaal',
        role: 'Talonmaster / Lord of the Night',
        description:
          'Claimed to be Konrad Curze\'s chosen heir and the Talonmaster of the VIIIth Legion; seeks Curze\'s artefact, the Corona Nox, to unite the Night Lords in the 41st Millennium.'
      }
    ],
    battles: [
      {
        name: 'Destruction of Nostramo',
        date: '984.M30',
        description:
          'Konrad Curze and the Night Lords fleet bombarded their own homeworld into destruction after it returned to lawlessness in their absence. This severed their last ethical tether.'
      },
      {
        name: 'Thramas Crusade (Night Lords vs. Dark Angels)',
        date: '006–013.M31',
        description:
          'The Night Lords fought a prolonged guerrilla war against Lion El\'Jonson\'s Dark Angels in the Thramas sector; their terror tactics and ambushes inflicted serious losses before the Dark Angels prevailed.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The Night Lords participated in the betrayal of the Loyalist Legions at Isstvan V, cutting down the retreating survivors with particular savagery.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'Night Lords conducted terror operations behind loyalist lines during the Siege, massacring civilian populations and spreading panic throughout the Throneworld.'
      },
      {
        name: 'Night Eternal (41st Millennium warband campaigns)',
        date: 'M41',
        description:
          'Night Lords warbands have fought across the Eye of Terror and Imperial space for ten thousand years, fragmented but ferocious; Talos Valcoran\'s warband campaigns are among the most documented.'
      }
    ],
    strengths: [
      'Psychological warfare is a force multiplier; enemies often break before combat is joined',
      'Exceptional individual warriors drawn from Nostramo\'s criminal elite',
      'Mastery of stealth, ambush, and night-fighting operations',
      'Lightning Claws and jump packs allow devastating surprise close-assault',
      'No reliance on Chaos Gods means clear tactical thinking is preserved'
    ],
    weaknesses: [
      'No centralised command structure — warbands operate entirely independently',
      'No loyalty to any Chaos power means no daemonic support and less warp-enhanced power',
      'Nihilism and internal violence erode unit cohesion',
      'Recruits drawn exclusively from criminals creates poor unit reliability',
      'No homeworld or supply infrastructure — entirely parasitic on raids'
    ],
    loyalty: 'traitor',
    chaosGod: null,
    color: '#1a1a3a',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // IX – BLOOD ANGELS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'blood-angels',
    name: 'Blood Angels',
    legionNumber: 'IX',
    primarch: 'Sanguinius (slain by Horus during the Siege of Terra)',
    homeworld: 'Baal (and its moons Baal Primus and Baal Secundus), Segmentum Ultima',
    homeworldX: 0.68,
    homeworldY: 0.52,
    segmentum: 'Ultima',
    combatDoctrine:
      'Aerial assault and melee supremacy. The Blood Angels favour drop pod assault and jump-pack infantry striking with devastating fury into close combat. Their psychic gifts and supreme physical beauty mask a dark inner nature — the Red Thirst (blood hunger) and the Black Rage (a psychic flashback to Sanguinius\'s death).',
    knownFor:
      'The winged Primarch Sanguinius — the most beloved of all primarchs; the Black Rage and the Death Company; the Red Thirst; extraordinary artistry and craftsmanship; Sanguinius\'s sacrifice against Horus during the Siege of Terra; their extraordinarily long lifespans.',
    personnel: [
      {
        name: 'Sanguinius',
        role: 'Primarch (martyr)',
        description:
          'The Great Angel; possessed of enormous white wings and unparalleled physical beauty. Held the portal of the Emperor\'s throne room against the Daemon Primarch Ka\'Bandha; sacrificed himself against Horus before the Emperor could act, his death weakening Horus sufficiently for the Emperor to slay him.'
      },
      {
        name: 'Commander Dante',
        role: 'Chapter Master',
        description:
          'At over 1,100 years old, the longest-serving Chapter Master in the Imperium; Lord of Baal and guardian of the Segmentum Solar\'s eastern reaches. Wields the Axe Mortalis and wears the Death Mask of Sanguinius.'
      },
      {
        name: 'Mephiston',
        role: 'Chief Librarian / Lord of Death',
        description:
          'The only Space Marine known to have overcome the Black Rage and emerged stronger; Mephiston is possibly the most powerful non-primarch psyker in the Space Marine Chapters.'
      },
      {
        name: 'Astorath the Grim',
        role: 'High Chaplain / Redeemer of the Lost',
        description:
          'The Chaplain whose duty is to administer the Emperor\'s Mercy to those Blood Angels and successor brothers lost fully to the Black Rage; an executioner of his own kin.'
      },
      {
        name: 'Lemartes',
        role: 'Guardian of the Lost / Death Company Chaplain',
        description:
          'Has fallen to the Black Rage but retains enough will to lead the Death Company into battle; the most effective Death Company warrior in living memory.'
      }
    ],
    battles: [
      {
        name: 'Signus Campaign',
        date: '005.M31',
        description:
          'The Blood Angels were diverted to the daemon world of Signus Prime by Horus; the entire Legion fell to the Red Thirst under Khorne\'s machinations before Sanguinius\'s psychic trauma restored them.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'Although not the primary target of the ambush, Blood Angels elements fought on the drop site and suffered losses alongside their brother Loyalist Legions.'
      },
      {
        name: 'Siege of Terra / Death of Sanguinius',
        date: '014.M31',
        description:
          'The Blood Angels defended the Imperial Palace alongside the Imperial Fists. Sanguinius broke through to the Vengeful Spirit alone and faced Horus; his death at Horus\'s hands weakened the Warmaster enough for the Emperor\'s intervention to succeed.'
      },
      {
        name: 'First Tyrannic War (Defence of Ultramar)',
        date: '745.M41',
        description:
          'Blood Angels fought in the First Tyrannic War, their aerial assault doctrine proving effective against Tyranid swarms, though at enormous cost.'
      },
      {
        name: 'Devastation of Baal',
        date: '999.M41',
        description:
          'Hive Fleet Leviathan invaded Baal; every Blood Angels successor Chapter assembled for the defence. They were on the edge of annihilation when Magnus the Red\'s actions in the Fenris system forced a Warp storm that destroyed the bulk of the Tyranid fleet.'
      }
    ],
    strengths: [
      'Unmatched close-combat capability, especially when augmented by the Red Thirst',
      'Death Company — warriors in the grip of the Black Rage are virtually unstoppable',
      'Mephiston and the Librarian cadre are among the most powerful in the Imperium',
      'Aerial assault expertise allows them to bypass defences other Chapters cannot',
      'Extraordinarily long-lived warriors accumulate centuries of combat experience',
      'Sanguinary Priests maintain the gene-seed and provide unique battlefield support'
    ],
    weaknesses: [
      'The Black Rage is an ever-present existential threat to the Chapter\'s survival',
      'The Red Thirst can cause loss of control at critical moments',
      'Small recruitment pool on Baal and its moons limits replenishment',
      'Each year, more battle-brothers succumb to gene-seed deterioration',
      'Heavy reliance on close assault makes them vulnerable to defensive prepared positions'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#8b0000',
    successorChapters: [
      {
        name: 'Flesh Tearers',
        homeworld: 'Cretacia, Segmentum Ultima',
        specialty: 'Extreme close-quarters assault; most heavily affected by the Black Rage of any successor',
        color: '#6b0000',
        knownFor:
          'The Flesh Tearers are the most brutal and most Black Rage-afflicted of the Blood Angels successors. Chapter Master Gabriel Seth fights with a chainblade of immense size. The Chapter was almost disbanded after their actions during multiple civilian incidents.',
        personnel: [
          { name: 'Gabriel Seth', role: 'Chapter Master', description: 'Hulking warrior who wields a massive eviscerator; has steered the Chapter away from outright excommunication through focused aggression against the Emperor\'s enemies.' }
        ],
        battles: [
          { name: 'Stromark Campaign', date: 'M41', description: 'Flesh Tearers ended a planetary rebellion in a single engagement through sheer ferocity, slaughtering tens of thousands of rebels.' },
          { name: 'Devastation of Baal', date: '999.M41', description: 'Flesh Tearers were first to answer Dante\'s call; fought valiantly against Hive Fleet Leviathan.' }
        ]
      },
      {
        name: 'Angels Encarmine',
        homeworld: 'Unknown, Segmentum Ultima',
        specialty: 'Assault-heavy combined arms; high love of combat and elevated casualty rates even by Blood Angels standards',
        color: '#c00010',
        knownFor:
          'The Angels Encarmine share their parent Chapter\'s deep crimson and black heraldry and are known for their almost compulsive drive into close combat. Their casualty rates are high, but so are their enemy casualty rates.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Leads every assault from the front in Sanguinius\'s tradition.' }
        ],
        battles: [
          { name: 'Stromark System', date: 'M41', description: 'Fought alongside the Flesh Tearers to end a planetary rebellion by storm assault.' }
        ]
      },
      {
        name: 'Lamenters',
        homeworld: 'Lost (homeworld destroyed)',
        specialty: 'Sacrifice and noble self-destruction; extraordinarily ill-fated Chapter',
        color: '#d4c020',
        knownFor:
          'The Lamenters are cursed; they suffer an almost supernatural run of catastrophe. Their yellow armour marked with bleeding heart devices is a symbol of ongoing tragedy. After the Badab War penitent crusade, they were devastated by Hive Fleet Kraken. Their gene-seed appears unusually resistant to the Black Rage.',
        personnel: [
          { name: 'Chapter Master (varies)', role: 'Commander', description: 'Successive Chapter Masters have led the Lamenters with nobility even in the face of impossible odds.' }
        ],
        battles: [
          { name: 'Badab War', date: '901–912.M41', description: 'Lamenters fought for the Secessionists before surrendering; embarked on a century-long penitent crusade directly into the path of Hive Fleet Kraken.' },
          { name: 'Salvation of Slaughterhouse III', date: 'ca. 990.M41', description: 'Lamenters sacrificed their entire fleet to save refugee civilians from Tyranids; a defining act of doomed nobility.' }
        ]
      },
      {
        name: 'Blood Drinkers',
        homeworld: 'San Guisuga, Segmentum Ultima',
        specialty: 'Vampire-adjacent rituals and the Rite of Holos; carefully controlled Red Thirst through ritual blood drinking',
        color: '#6b1010',
        knownFor:
          'The Blood Drinkers have developed elaborate rituals around the Red Thirst, using controlled blood consumption ceremonies to manage their gene-seed flaws. They are somewhat reclusive and their customs disturb other Imperial forces.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Oversees the secret rituals of the Rite of Holos that bind the Chapter together.' }
        ],
        battles: [
          { name: 'Campaigns in Segmentum Ultima', date: 'M41', description: 'Blood Drinkers have fought numerous campaigns in the eastern Imperium, their rituals keeping the Black Rage at bay.' }
        ]
      },
      {
        name: 'Angels Sanguine',
        homeworld: 'Unknown; operate with visored helmets at all times',
        specialty: 'Mystery and concealment; no battle-brother ever removes his helmet in the presence of outsiders',
        color: '#4a0000',
        knownFor:
          'The Angels Sanguine are one of the most secretive of all Chapters. Every warrior wears his helm at all times, even at rest. The reason is unknown; rumours suggest their warriors\' faces bear some mark of their affliction.',
        personnel: [
          { name: 'Unnamed Chapter Master', role: 'Commander', description: 'Always helmed; true face and identity a matter of deep mystery even to other Blood Angels successors.' }
        ],
        battles: [
          { name: 'Various classified engagements', date: 'M41', description: 'Angels Sanguine participate in major Imperial campaigns but release minimal information about their operations or losses.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // X – IRON HANDS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'iron-hands',
    name: 'Iron Hands',
    legionNumber: 'X',
    primarch: 'Ferrus Manus (slain by Fulgrim at Isstvan V)',
    homeworld: 'Medusa, Segmentum Tempestus',
    homeworldX: 0.54,
    homeworldY: 0.62,
    segmentum: 'Tempestus',
    combatDoctrine:
      'Machine-augmented attrition warfare. The Iron Hands replace their own flesh with bionics to remove weakness and emotion. They favour overwhelming mechanised firepower, Dreadnoughts, and armoured assault over close-quarters fighting. Their unique Iron Council governance structure distributes decision-making among clan leaders.',
    knownFor:
      'Replacing flesh with machine; "The Flesh is Weak"; the death of Ferrus Manus at Isstvan V; the Shattered Legions guerrilla war during the Heresy; the Iron Council; their brutal pragmatism and suppression of emotion; the Iron Father warrior-priest caste.',
    personnel: [
      {
        name: 'Ferrus Manus',
        role: 'Primarch (slain)',
        description:
          'The Gorgon; Primarch of the Iron Hands who had liquid metal necrodermis hands after a legendary fight with the creature Asirnoth. Slain by Fulgrim in single combat during the ambush at Isstvan V; the first primarch to die in the Horus Heresy.'
      },
      {
        name: 'Shadrak Meduson',
        role: 'Chapter Master / Shattered Legions Commander (Horus Heresy)',
        description:
          'Led the surviving Iron Hands, alongside remnants of the Salamanders and Raven Guard, in a brutal and effective guerrilla war against the Traitor Legions in the aftermath of Isstvan V.'
      },
      {
        name: 'Gabriel Santor',
        role: 'First Captain (Horus Heresy)',
        description:
          'Commander of the elite Morlock Terminators; severely wounded at Isstvan V. His actions defending Ferrus Manus influenced the survivors\' ethos.'
      },
      {
        name: 'Kardan Stronos',
        role: 'Chapter Master / Iron Father (41st Millennium)',
        description:
          'Current leader of the Iron Hands in the Era Indomitus; more mechanically enhanced than any of his predecessors; leads the campaign to reclaim Medusa from Chaos incursion.'
      }
    ],
    battles: [
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The most catastrophic day in Iron Hands history; Ferrus Manus led his Morlocks into the Traitor lines and was slain by Fulgrim. The Legion was shattered; survivors became the Shattered Legions.'
      },
      {
        name: 'Shattered Legions Guerrilla War',
        date: '006–014.M31',
        description:
          'Shadrak Meduson led the survivors of the Iron Hands, Salamanders, and Raven Guard in a devastating guerrilla campaign across dozens of systems, tying down significant Traitor Legion forces.'
      },
      {
        name: 'Battle of the Fist of Medusa',
        date: 'M41',
        description:
          'Iron Hands faced a massive Ork Waaagh! threatening Medusa; their methodical armoured response devastated the xenos forces with minimal losses through overwhelming firepower.'
      },
      {
        name: 'Taranis Campaign',
        date: '012.M42',
        description:
          'Iron Hands and successors fought alongside Guilliman\'s Indomitus Crusade to break Chaos forces at Taranis, their mechanised doctrine decimating the enemy before melee was ever joined.'
      }
    ],
    strengths: [
      'Extraordinary durability due to bionic replacement of flesh',
      'Among the greatest armoured assault capabilities of any Chapter',
      'Iron Fathers combine Space Marine combat prowess with Tech-Priest machine expertise',
      'Emotional suppression allows cold tactical decision-making under extreme stress',
      'Dreadnought reverence means heavily armoured veterans are preserved far longer'
    ],
    weaknesses: [
      'Suppression of emotion creates poor morale support and inflexible decision-making',
      'Small number of successor Chapters due to Isstvan V decimation',
      'Hatred of the Salamanders and Raven Guard (blaming their retreat at Isstvan V) damages inter-Chapter relations',
      'Over-reliance on mechanisation creates vulnerability to anti-tank or EMP tactics',
      'Near-total inability to adapt when their pre-planned strategic models fail'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#2a2a2a',
    successorChapters: [
      {
        name: 'Brazen Claws',
        homeworld: 'Unknown, Segmentum Ultima',
        specialty: 'Aggressive assault combined with Iron Hands bionic enhancement; slightly less doctrine-rigid than parent Chapter',
        color: '#c04020',
        knownFor:
          'Second Founding successors of the Iron Hands; the Brazen Claws maintain a slightly more aggressive assault doctrine while preserving the Iron Hands tradition of bionic augmentation.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Highly augmented warrior-leader in the tradition of Ferrus Manus.' }
        ],
        battles: [
          { name: 'Multiple Segmentum Ultima campaigns', date: 'M41', description: 'Brazen Claws have fought continuously in the eastern Imperium, often alongside the Ultramarines and their successors.' }
        ]
      },
      {
        name: 'Sons of Medusa',
        homeworld: 'Medusa (shared with Iron Hands) / Tarentus',
        specialty: 'Heavy armoured assault and fortification breaking; a schismatic Chapter from the Iron Hands with slightly more orthodox tactical flexibility',
        color: '#3a5a2a',
        knownFor:
          'The Sons of Medusa originated from a schism within the Iron Hands. They maintain the augmentation and machine-worship traditions but apply them with slightly more flexible tactics.',
        personnel: [
          { name: 'Iron Father Veritas', role: 'Chapter Master equivalent', description: 'Leads the Sons of Medusa in the tradition of Iron Hands doctrine.' }
        ],
        battles: [
          { name: 'Badab War', date: '901–912.M41', description: 'Sons of Medusa fought on the loyalist side during the Badab War, their heavy armour proving decisive.' }
        ]
      },
      {
        name: 'Red Talons',
        homeworld: 'Unknown, location classified',
        specialty: 'Extreme mechanisation; the most bionic-heavy chapter among Iron Hands successors',
        color: '#8b1010',
        knownFor:
          'The Red Talons take the Iron Hands philosophy of bionic replacement to extremes; some warriors are more machine than flesh. They are highly secretive even by Iron Hands standards.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'A heavily augmented warrior whose flesh is almost entirely replaced.' }
        ],
        battles: [
          { name: 'Classified engagements', date: 'M41', description: 'Red Talons operations are rarely reported; they are used in the most mechanically demanding siege and boarding operations.' }
        ]
      },
      {
        name: 'Iron Lords',
        homeworld: 'Imperius, Segmentum Obscurus',
        specialty: 'Heavy mechanised assault with particular focus on void warfare and ship-boarding',
        color: '#4a4a6a',
        knownFor:
          'The Iron Lords are fleet-based experts in void warfare, using the Iron Hands\' mechanical expertise in ship maintenance and boarding to devastating effect.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Commands from the bridge of the Chapter\'s Battle Barge as much as from a battlefield.' }
        ],
        battles: [
          { name: 'War against the Greenskin Fleets', date: 'M41', description: 'Iron Lords have waged sustained anti-Ork void campaigns in the northern Segmentum Obscurus.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XII – WORLD EATERS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'world-eaters',
    name: 'World Eaters',
    legionNumber: 'XII',
    primarch: 'Angron (Daemon Prince of Khorne)',
    homeworld: 'Nuceria (destroyed) / scattered Khornate daemon worlds',
    homeworldX: 0.62,
    homeworldY: 0.28,
    segmentum: 'Ultima',
    combatDoctrine:
      'Pure, unrestrained frontal assault. The World Eaters, enhanced by the Butcher\'s Nails cranial implants that suppress pain and reason while amplifying aggression, engage in close-quarters slaughter at all times. No siege, no ranged engagement, no strategy — only the charge and the kill.',
    knownFor:
      'The Butcher\'s Nails cranial implants; being the most feared close-assault Legion; Angron\'s tragic slave-gladiator backstory; the Night of the Wolf (when Leman Russ nearly put them down); their decimation of their own Librarius; Khârn the Betrayer.',
    personnel: [
      {
        name: 'Angron',
        role: 'Primarch / Daemon Prince of Khorne',
        description:
          'The Red Angel; a Nucerian slave-gladiator who led a doomed rebellion against the planet\'s overlords. Forced from his last stand by the Emperor against his will, forever filled with rage and grief. Implanted with the Butcher\'s Nails, he ascended to Daemonhood during the Heresy and now serves as Khorne\'s greatest avatar.'
      },
      {
        name: 'Khârn the Betrayer',
        role: 'Champion of Khorne / Equerry to Angron',
        description:
          'Once the most humane and level-headed of the World Eaters\' captains; after the Heresy, utterly consumed by Khorne\'s Blood Rage. His axe Gorechild and bolt pistol Krak\'argh are the most feared personal weapons in the Traitor Legions.'
      },
      {
        name: 'Skane',
        role: 'Librarius Commander (pre-Heresy, killed by Angron)',
        description:
          'Led the World Eaters\' Librarians; ordered by Angron to submit to the Butcher\'s Nails or die. Executed along with the entire Legion Librarius — one of the great acts of self-destruction in the pre-Heresy era.'
      }
    ],
    battles: [
      {
        name: 'Compliance of Ghenna',
        date: 'ca. 900s.M30',
        description:
          'Angron ordered all of Ghenna\'s population killed when they surrendered, sparking the Night of the Wolf where Leman Russ\'s Space Wolves confronted the World Eaters.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'World Eaters participated in the ambush of the Loyalist Legions, though their indiscriminate savagery made them nearly as dangerous to their Traitor allies.'
      },
      {
        name: 'Purge of Nuceria',
        date: '007.M31',
        description:
          'Angron and Lorgar returned to Nuceria; the World Eaters exterminated its entire population. Angron was slain here by the Ultramarines and ascended to Daemonhood as a reward from Khorne.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'The World Eaters were among the most feared assault troops at Terra; they broke through several sections of the Imperial Palace walls through sheer berserker ferocity.'
      },
      {
        name: 'First War for Armageddon',
        date: '444.M41',
        description:
          'Angron descended to Armageddon with a vast host; the Grey Knights Chapter Master Janus and 109 Grey Knights banished Angron back to the Warp at the cost of all but thirteen of their number.'
      }
    ],
    strengths: [
      'Absolute close-combat supremacy — no Space Marine force fights better in melee',
      'Butcher\'s Nails grant near-immunity to pain and suppression of fear',
      'Angron as a Daemon Prince is among the most powerful entities in the material realm',
      'Individual warrior ferocity is the highest of any Traitor Legion',
      'Khârn the Betrayer functions as a one-man army'
    ],
    weaknesses: [
      'Zero capacity for strategic planning — incapable of sieges, retreats, or subtlety',
      'Butcher\'s Nails are slowly killing the warriors who bear them',
      'Completely fragmented; no unified command structure below Angron',
      'Will attack allies as readily as enemies in the heights of blood frenzy',
      'No logistics, no fortification, no patience — only the charge'
    ],
    loyalty: 'traitor',
    chaosGod: 'Khorne',
    color: '#8b0000',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XIII – ULTRAMARINES
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'ultramarines',
    name: 'Ultramarines',
    legionNumber: 'XIII',
    primarch: 'Roboute Guilliman (returned — current Lord Commander of the Imperium)',
    homeworld: 'Macragge, Realm of Ultramar, Segmentum Ultima',
    homeworldX: 0.74,
    homeworldY: 0.44,
    segmentum: 'Ultima',
    combatDoctrine:
      'Comprehensive Codex Astartes-compliant combined arms. The Ultramarines are the archetypal balanced Space Marine force: expert in every battlefield role from infantry to armour to air support, with unparalleled logistics, command structure, and inter-arm coordination. They embody the ideal Space Marine in doctrine and practice.',
    knownFor:
      'Writing the Codex Astartes and dividing the Legions; the Realm of Ultramar; producing by far the largest number of successor Chapters; Roboute Guilliman\'s return in M41 and leadership of the Indomitus Crusade; the Battle of Calth against the Word Bearers; being the template for the modern Space Marine.',
    personnel: [
      {
        name: 'Roboute Guilliman',
        role: 'Primarch / Lord Commander of the Imperium',
        description:
          'The Avenging Son; statesman, general, and architect of the post-Heresy Imperium. Poisoned by Fulgrim in M31 and held in stasis for ten thousand years; reawakened by Belisarius Cawl and Ynnari intervention in M41. Now leads the Indomitus Crusade to rebuild the Imperium.'
      },
      {
        name: 'Marneus Calgar',
        role: 'Chapter Master / Master of Ultramar',
        description:
          'Lord of Macragge and Chapter Master of the Ultramarines; the first Space Marine to undergo Primaris conversion. Veteran of the Battle of Macragge and the Invasion of Ultramar.'
      },
      {
        name: 'Tigurius',
        role: 'Chief Librarian',
        description:
          'The most powerful Librarian among the Ultramarines and one of the greatest psykers in Space Marine ranks; his prophetic abilities saved Macragge during multiple critical engagements.'
      },
      {
        name: 'Uriel Ventris',
        role: 'Captain, Fourth Company',
        description:
          'One of the most celebrated Ultramarines Captains of the modern era; hero of multiple campaigns including the Tarsis Ultra campaign against Hive Fleet Leviathan.'
      },
      {
        name: 'Severus Agemman',
        role: 'First Captain / Regent of Ultramar',
        description:
          'Commander of the elite First Company Terminators; served as Regent of Ultramar during Guilliman\'s absence in stasis.'
      }
    ],
    battles: [
      {
        name: 'Battle of Calth',
        date: '007.M31',
        description:
          'The Word Bearers launched a treacherous surprise attack on Ultramarines forces assembled on Calth, bombarding the planet from orbit and deploying a daemonic army. The Ultramarines fought back and eventually drove the Word Bearers off, but Calth\'s sun was corrupted.'
      },
      {
        name: 'Purging of Nuceria',
        date: '007.M31',
        description:
          'Guilliman led the Ultramarines in vengeance for Calth; they caught up with Angron and the World Eaters above Nuceria. The battle resulted in Angron\'s first ascension to Daemonhood.'
      },
      {
        name: 'Battle of Macragge (First Tyrannic War)',
        date: '745.M41',
        description:
          'Hive Fleet Behemoth assaulted Macragge directly; the entire First Company was wiped out defending the polar fortresses. The war was won but at catastrophic cost. Marneus Calgar was near-killed.'
      },
      {
        name: 'Invasion of Ultramar (Plague Wars)',
        date: '111.M42',
        description:
          'The Death Guard under Mortarion invaded the Realm of Ultramar; Guilliman returned and led the defence, eventually driving the Death Guard back through combined arms warfare and personal combat.'
      },
      {
        name: 'Indomitus Crusade',
        date: '000–012.M42',
        description:
          'Guilliman led the largest Imperial Crusade since the Great Crusade to stabilise the Imperium after the Cicatrix Maledictum, deploying Primaris Space Marines across the galaxy.'
      }
    ],
    strengths: [
      'The most balanced and complete tactical doctrine of any Chapter',
      'Produces the largest number of successor Chapters of any Legion (~500 known)',
      'Roboute Guilliman\'s return gives them a living primarch to lead the Imperium',
      'The Realm of Ultramar provides extensive logistical support and stable recruitment',
      'Unmatched Codex Astartes expertise enables cooperation with any Imperial force',
      'Primaris Marine programme originated here under Belisarius Cawl\'s direction'
    ],
    weaknesses: [
      '"By the book" doctrine can be predictable to prepared enemies',
      'Individual warriors arguably less ferocious than those of more aggressive Chapters',
      'Massive number of successors means diluted direct authority and coordination',
      'Target of significant hatred from rival Chapters who resent their influence',
      'Over-reliance on Codex doctrine can fail in novel tactical situations'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#1a3a8b',
    successorChapters: [
      {
        name: 'Novamarines',
        homeworld: 'Honoria, Segmentum Ultima',
        specialty: 'Rapid strike and exploitation of breakthroughs; emphasises speed within the Codex framework',
        color: '#1a3a6b',
        knownFor:
          'Second Founding successors; the Novamarines honour both their Ultramarine heritage and the traditions of Honoria\'s warrior people. They are among the most frequently deployed of all Ultramarine successors.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Expert strategist trained in the Guilliman tradition of combined arms warfare.' }
        ],
        battles: [
          { name: 'Badab War', date: '901–912.M41', description: 'Novamarines were among the loyalist Chapters that fought to suppress the Astral Claws secession.' }
        ]
      },
      {
        name: 'Mortifactors',
        homeworld: 'Posul, Segmentum Ultima',
        specialty: 'Death cult; unique veneration of their war dead expressed in disturbing bone and skull iconography',
        color: '#3a1a3a',
        knownFor:
          'The Mortifactors have developed a death cult around the veneration of fallen warriors; their fortress-monastery holds tens of thousands of preserved Astartes remains. They are regarded as disturbing even by other Chapters.',
        personnel: [
          { name: 'Acheran', role: 'Chapter Master (referenced in Uriel Ventris novels)', description: 'Led the Mortifactors during the Tarsis Ultra campaign; deeply traditional and suspicious of outsiders.' }
        ],
        battles: [
          { name: 'Tarsis Ultra', date: 'M41', description: 'Fought alongside Fourth Company Ultramarines against Hive Fleet Leviathan splinter; their methods disturbed their Ultramarine allies.' }
        ]
      },
      {
        name: 'Genesis Chapter',
        homeworld: 'Ghoul Stars region, Segmentum Ultima',
        specialty: 'Pure Codex adherence; considered the most loyal inheritors of the Codex Astartes among all successors',
        color: '#2a4a1a',
        knownFor:
          'Founded directly from Ultramarine stock; the Genesis Chapter is considered by some to be the closest living inheritors of Guilliman\'s direct doctrine. They adhere to the Codex with a fervour that borders on religious devotion.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'A dedicated servant of the Codex Astartes; regarded as an exemplar of the Guilliman ideal.' }
        ],
        battles: [
          { name: 'Ghoul Stars Campaigns', date: 'M41', description: 'Genesis Chapter patrols the dangerous Ghoul Stars region, fighting against the alien horrors that lurk beyond known space.' }
        ]
      },
      {
        name: 'Howling Griffons',
        homeworld: 'Mancora, Segmentum Tempestus',
        specialty: 'Aggressive combined arms; known for their quartered red-and-yellow livery and tradition of Challenge combat',
        color: '#c8a000',
        knownFor:
          'The Howling Griffons are honoured for their courage and aggression, particularly in the Badab War and their long war against the Iron Warriors Warsmiths. Their Chapter Master traditionally challenges enemy leaders to single combat.',
        personnel: [
          { name: 'Lord Marshall Alvaro', role: 'Chapter Master (Badab War era)', description: 'Led the Howling Griffons during the Badab War; personally defeated an Iron Warriors Warsmith in single combat.' }
        ],
        battles: [
          { name: 'War against Warsmith Toramino\'s Iron Warriors', date: 'M41', description: 'Howling Griffons prosecuted a prolonged campaign against an Iron Warriors Chaos warband that had established a renegade domain in the Segmentum Tempestus.' }
        ]
      },
      {
        name: 'Aurora Chapter',
        homeworld: 'Firestorm, Segmentum Ultima',
        specialty: 'Mechanised assault; operate almost entirely in vehicles and are among the most armoured of Ultramarine successors',
        color: '#1a7a2a',
        knownFor:
          'The Aurora Chapter is famous for its mechanised doctrine and vast armour park; they field more tanks per capita than almost any other Chapter. Their green armour and rapid armoured advances recall the great tank battles of the Great Crusade.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Commands from a customised Predator or Land Raider; rarely dismounts during a campaign.' }
        ],
        battles: [
          { name: 'Invasion of Ultramar (aid to Guilliman)', date: '111.M42', description: 'Aurora Chapter contributed armoured spearheads to Guilliman\'s counter-invasion against the Death Guard.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XIV – DEATH GUARD
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'death-guard',
    name: 'Death Guard',
    legionNumber: 'XIV',
    primarch: 'Mortarion (Daemon Prince of Nurgle)',
    homeworld: 'Barbarus (destroyed) / the Plague Planet (Daemon World, Eye of Terror)',
    homeworldX: 0.30,
    homeworldY: 0.35,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Remorseless, grinding attrition. The Death Guard advance without haste, without pause, and without mercy. They specialise in chemical and biological warfare, the employment of plague weapons, and the resilience to outlast any enemy through sheer endurance. Nurgle\'s blessings make them functionally immune to pain, poison, and disease.',
    knownFor:
      'Their resilience and endurance under any conditions; Mortarion\'s bitter hatred of psykers; the Plague Marines and their festering, Nurgle-blessed armour; the Plague Wars against Ultramar; the Death Guard as Nurgle\'s favoured warriors.',
    personnel: [
      {
        name: 'Mortarion',
        role: 'Primarch / Daemon Prince of Nurgle',
        description:
          'The Death Lord; raised on the toxic death world of Barbarus, he grew to hate witches and psykers above all things. Pledged himself to Nurgle after being becalmed in the Warp with his Legion during the Heresy. Now leads the Death Guard from his Daemon World.'
      },
      {
        name: 'Typhus (Calas Typhon)',
        role: 'First Captain / Herald of Nurgle / Host of the Destroyer Hive',
        description:
          'The Herald of Nurgle and architect of the Death Guard\'s fall; it was Typhus who summoned the Destroyer Plague that transformed the XIVth Legion into Plague Marines. His body now hosts a swarm of Nurgle\'s plaguebearers.'
      },
      {
        name: 'Ignatius Grulgor',
        role: 'Second Captain (Horus Heresy)',
        description:
          'Commander of the Second Company; one of the earliest Death Guard to turn traitor and join the conspiracy with Typhus to doom the Legion.'
      },
      {
        name: 'Nathaniel Garro',
        role: 'Captain (Loyalist — fled to warn Terra)',
        description:
          'One of the few loyal Death Guard; commander of the frigate Eisenstein who escaped to Terra to warn of Horus\'s treachery, setting in motion the formation of the Grey Knights.'
      }
    ],
    battles: [
      {
        name: 'Isstvan III Atrocity',
        date: '005.M31',
        description:
          'The loyal Death Guard were among those infected with the virus bombs at Isstvan III; Captain Garro\s warning saved some loyalists but most perished.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'Death Guard participated in the ambush, their resilience making them particularly difficult opponents for the fleeing loyalists to shake off.'
      },
      {
        name: 'Becalming in the Warp / The Destroyer Plague',
        date: '010.M31',
        description:
          'The Death Guard fleet was becalmed in the Warp; Typhus and the Destroyer Plague transformed the Legion into the festering Plague Marines of Nurgle.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'Death Guard advanced methodically through the outer ring of Terra\'s defences; their endurance and plague weapons were instrumental in grinding down loyalist forces.'
      },
      {
        name: 'Plague Wars — Invasion of Ultramar',
        date: '111.M42',
        description:
          'Mortarion led a massive assault on the Realm of Ultramar; multiple worlds were corrupted before Guilliman\'s return and counter-offensive drove the Death Guard back.'
      }
    ],
    strengths: [
      'Functionally immune to all conventional biochemical weapons and most pain',
      'Remorseless advance — they do not retreat and cannot be broken by conventional means',
      'Plague and toxin weapons corrupt enemy equipment and demoralise survivors',
      'Nurgle\'s blessings provide a pseudo-supernatural durability',
      'Remain more intact as a Legion than almost any other Traitor Legion'
    ],
    weaknesses: [
      'Extremely slow-moving — their resilience comes at the cost of mobility',
      'Mortarion\'s hatred of psykers limits their psychic capability',
      'Over-reliance on Nurgle\'s gifts means tactical flexibility is poor',
      'Individual units are powerful but lack the speed to exploit breakthroughs',
      'Typhus\'s independent ambitions sometimes conflict with Mortarion\'s plans'
    ],
    loyalty: 'traitor',
    chaosGod: 'Nurgle',
    color: '#4a6a2a',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XV – THOUSAND SONS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'thousand-sons',
    name: 'Thousand Sons',
    legionNumber: 'XV',
    primarch: 'Magnus the Red (Daemon Primarch of Tzeentch)',
    homeworld: 'Prospero (destroyed) / the Planet of the Sorcerers (Sortiarius, moved to orbit above Prospero)',
    homeworldX: 0.52,
    homeworldY: 0.24,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Psychic warfare and arcane manipulation. The Thousand Sons are the most gifted psykers among all Space Marine Legions; their warriors employ sorcery as their primary weapon, supported by knowledge and foresight. Post-Heresy, most warriors are hollow suits of armour animated by Tzeentch\'s will, known as Rubric Marines.',
    knownFor:
      'The Rubric of Ahriman, which turned most of the Legion into dust-filled automata; Magnus the Red as the most powerful psyker-primarch; the Burning of Prospero by the Space Wolves; the Planet of the Sorcerers; their obsessive pursuit of forbidden knowledge.',
    personnel: [
      {
        name: 'Magnus the Red',
        role: 'Primarch / Daemon Primarch of Tzeentch',
        description:
          'The Crimson King; the most powerful psyker among the primarchs. His attempt to warn the Emperor of Horus\'s treachery via psychic projection destroyed the Emperor\'s Webway project and doomed his Legion. Broke Magnus across his knee, then flew Magnus to the Warp where Tzeentch claimed him.'
      },
      {
        name: 'Ahriman',
        role: 'Chief Librarian / Arch-Sorcerer',
        description:
          'The greatest sorcerer of the XVth Legion after Magnus; authored the Rubric of Ahriman that attempted to halt the Flesh-Change in the Legion. The Rubric catastrophically transformed most warriors into empty Rubricae. Banished by Magnus; wanders the galaxy seeking the Black Library of the Eldar.'
      },
      {
        name: 'Phosis T\'kar',
        role: 'Captain, Raptora Cult (Horus Heresy)',
        description:
          'Leader of the Raptora Psychic Cult, master of kinesis and telekinesis; died defending Prospero against the Space Wolves.'
      },
      {
        name: 'Uthizzar',
        role: 'Chief Librarian, Corvidae Cult (Horus Heresy)',
        description:
          'Master of foresight and psychic divination; his prophetic abilities foresaw the fall of Prospero but Magnus refused to heed his warnings.'
      }
    ],
    battles: [
      {
        name: 'Council of Nikaea',
        date: '001.M31',
        description:
          'The Emperor issued the Edict of Nikaea forbidding the use of Librarians and psykers in combat; Magnus\'s defiance of this edict was the formal cause of the Space Wolves\' sanction.'
      },
      {
        name: 'Magnus\'s Psychic Warning / Destruction of the Webway',
        date: '004.M31',
        description:
          'Magnus used an enormous, forbidden psychic working to send a message to the Emperor warning of Horus\'s treachery; the working shattered the Gellar field of the Emperor\'s secret Webway project, allowing daemons to flood in.'
      },
      {
        name: 'Burning of Prospero',
        date: '004.M31',
        description:
          'The Space Wolves, Custodes, and Sisters of Silence fell upon Prospero; Magnus stood down his Legion and allowed the destruction as penance. Leman Russ broke Magnus\'s spine; Tzeentch intervened to save Magnus and the survivors.'
      },
      {
        name: 'Rubric of Ahriman',
        date: 'ca. 021.M31',
        description:
          'Ahriman cast the Rubric to halt the Flesh-Change in surviving Thousand Sons; it worked but transformed most of the Legion into empty suits of armour, the Rubricae. Magnus banished Ahriman for this.'
      },
      {
        name: 'Battle of the Fang',
        date: '592.M32',
        description:
          'Magnus led his Legion in a revenge assault on the Space Wolves\' fortress-monastery The Fang; was ultimately repulsed but succeeded in his secret goal of moving the Planet of the Sorcerers into realspace.'
      }
    ],
    strengths: [
      'Peerless psychic power — unmatched in arcane warfare by any Space Marine force',
      'Rubric Marines are effectively immortal and oblivious to pain',
      'Sorcerers can manipulate fate, reality, and the Warp to devastating effect',
      'Magnus is one of the most powerful entities in the material universe',
      'Knowledge of forbidden lore provides tactical insights unavailable to any other force'
    ],
    weaknesses: [
      'The Rubric reduced effective fighting strength dramatically',
      'Rubric Marines lack initiative without a sorcerer to direct them',
      'Dependence on sorcery makes them vulnerable to null-aura anti-psychic forces',
      'Internal rivalries between Ahriman and Magnus create strategic fragmentation',
      'Tzeentch\'s plans rarely serve the Thousand Sons\' actual goals'
    ],
    loyalty: 'traitor',
    chaosGod: 'Tzeentch',
    color: '#2a4a8b',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XVI – SONS OF HORUS (formerly Luna Wolves)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'sons-of-horus',
    name: 'Sons of Horus (Luna Wolves / Black Legion)',
    legionNumber: 'XVI',
    primarch: 'Horus Lupercal (slain by the Emperor during the Siege of Terra)',
    homeworld: 'Cthonia (destroyed) / Maeleum (Eye of Terror, abandoned) / various Daemon Worlds',
    homeworldX: 0.44,
    homeworldY: 0.46,
    segmentum: 'Solar',
    combatDoctrine:
      'The Luna Wolves specialised in spearhead assault — fast, decisive strikes directly at the enemy\'s critical point. Post-Heresy as the Black Legion under Abaddon, they combine the assault doctrine with all other Chaos Legion capabilities, acting as supreme commanders of the Black Crusades.',
    knownFor:
      'Horus Lupercal — the greatest of all the primarchs and first Warmaster; the Horus Heresy itself; Abaddon the Despoiler and the Black Legion; the Black Crusades; the Siege of Terra; Horus\'s death at the Emperor\'s hands.',
    personnel: [
      {
        name: 'Horus Lupercal',
        role: 'Primarch / Warmaster (slain)',
        description:
          'The first and greatest Warmaster of the Imperium; the Emperor\'s most beloved son. Corrupted by Chaos after his wounding on Davin; led nine Traitor Legions in the Horus Heresy. Slain by the Emperor in a moment of psychic clarity at the Siege of Terra.'
      },
      {
        name: 'Ezekyle Abaddon',
        role: 'First Captain / Warmaster of Chaos / Despoiler',
        description:
          'After the death of Horus, rejected the resurrection of his primarch and led the Sons of Horus to become the Black Legion. Has led thirteen Black Crusades against the Imperium. In M42, broke through the Cadian Gate and tore open the Cicatrix Maledictum.'
      },
      {
        name: 'Horus Aximand (Little Horus)',
        role: 'Captain, Fifth Company',
        description:
          'One of the four Mournival brotherhood; identical in face to Horus, which caused him psychological torment throughout the Heresy. Killed Tarik Torgaddon at Isstvan III.'
      },
      {
        name: 'Garviel Loken',
        role: 'Captain, Tenth Company / Mournival (Loyalist)',
        description:
          'One of the greatest warriors in the Luna Wolves; survived Isstvan III and eventually became one of the Knights Errant under Malcador the Sigillite.'
      }
    ],
    battles: [
      {
        name: 'Ullanor Crusade',
        date: '000.M31',
        description:
          'Horus led the greatest campaign of the Great Crusade, destroying the largest Ork empire ever encountered. The Emperor named Horus Warmaster in the aftermath.'
      },
      {
        name: 'Isstvan III Atrocity',
        date: '005.M31',
        description:
          'Horus initiated the Heresy by virus-bombing the loyal elements of four Legions on Isstvan III, triggering the galactic civil war.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The Sons of Horus led the ambush that destroyed the Loyalist reinforcements, turning the Heresy decisively in favour of the Traitors.'
      },
      {
        name: 'Siege of Terra',
        date: '014.M31',
        description:
          'Horus led the assault on the Imperial Palace; he lowered his Geller fields in a final psychic challenge, allowing the Emperor to teleport aboard. Horus was slain; the Siege ended.'
      },
      {
        name: '13th Black Crusade (Fall of Cadia)',
        date: '999.M41',
        description:
          'Abaddon\'s greatest Black Crusade; destroyed the fortress world of Cadia and opened the Cicatrix Maledictum, splitting the galaxy.'
      }
    ],
    strengths: [
      'The most experienced and best-led Chaos force in the galaxy under Abaddon',
      'Black Legion can command all other Chaos warbands through the Pact of Blood',
      'Horus established doctrines of combined arms assault that remain unmatched',
      'Black Crusades demonstrate unparalleled ability to coordinate massive Chaos forces',
      'Access to all Chaos God powers through Chaos Undivided allegiance'
    ],
    weaknesses: [
      'Horus\'s death created a leadership vacuum that took thousands of years to fill',
      'Internal power struggles between warlords weaken the Black Legion constantly',
      'Abaddon must manage rivalries between the other Chaos Legions and warbands',
      'Loss of Cthonia as homeworld removed their cultural identity',
      'Each Black Crusade has ultimately failed to achieve its total objective'
    ],
    loyalty: 'traitor',
    chaosGod: 'Chaos Undivided',
    color: '#1a1a1a',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XVII – WORD BEARERS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'word-bearers',
    name: 'Word Bearers',
    legionNumber: 'XVII',
    primarch: 'Lorgar Aurelian (Daemon Prince of Chaos Undivided)',
    homeworld: 'Colchis / Sicarus (Daemon World, Eye of Terror)',
    homeworldX: 0.34,
    homeworldY: 0.27,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Religious zealotry combined with daemonic possession and cultist mass assault. The Word Bearers are the most formally religious of all Chaos Legions; they organise as a church of war. They employ Chaos daemon-summoning, Dark Apostle orations to boost morale, and vast hordes of human cultists as expendable screen troops.',
    knownFor:
      'Being the first Space Marine Legion to turn to Chaos; inventing the Chaplain role (later adopted by loyalists); the Battle of Calth and destruction of Ultramar; their hatred of the Ultramarines; Dark Apostles; the Lorgar Pilgrimage; the Word Bearers\' role in orchestrating the Horus Heresy itself.',
    personnel: [
      {
        name: 'Lorgar Aurelian',
        role: 'Primarch / Daemon Prince of Chaos Undivided',
        description:
          'The Dark Apostle; the first of the primarchs to fall to Chaos. Lorgar was a scholar and poet who genuinely believed in the Emperor\'s divinity, then turned to Chaos when the Emperor publicly humiliated him at Monarchia. Now resides on Sicarus within the Eye of Terror.'
      },
      {
        name: 'Kor Phaeron',
        role: 'First Captain / Dark Apostle / Master of the Faith',
        description:
          'Lorgar\'s foster father on Colchis and the man who first secretly corrupted the XVIIth Legion to Chaos. Never received full Space Marine implants due to age; remains Lorgar\'s most devoted servant.'
      },
      {
        name: 'Erebus',
        role: 'First Chaplain / Dark Apostle',
        description:
          'The architect of the Horus Heresy\'s most critical moments; it was Erebus who stole the Anathame blade used to wound Horus on Davin and who initiated Lorgar\'s pilgrimage. Perhaps the most consequential single figure in triggering the Heresy.'
      },
      {
        name: 'Argel Tal',
        role: 'Captain, Serrated Sun Chapter (Horus Heresy)',
        description:
          'A tragic figure; the first Word Bearer to voluntarily merge with a Chaos daemon to create the Gal Vorbak (Blessed Sons). Killed by Khârn the Betrayer.'
      }
    ],
    battles: [
      {
        name: 'Destruction of Monarchia',
        date: '857.M30',
        description:
          'The Emperor ordered the Ultramarines to destroy Monarchia, the perfect city the Word Bearers had built in His honour, to teach Lorgar that he was not a god. This humiliation sent Lorgar to Chaos.'
      },
      {
        name: 'Battle of Calth',
        date: '007.M31',
        description:
          'The Word Bearers launched a devastating surprise assault on Ultramarines forces assembled on Calth, bombarding the planet and summoning a daemonic army. The Ultramarines eventually drove them off but Calth was blighted for millennia.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The Word Bearers participated in the ambush of the Loyalist Legions, their cultist hordes helping to overwhelm the outnumbered survivors.'
      },
      {
        name: 'Purge of Nuceria',
        date: '007.M31',
        description:
          'Word Bearers and World Eaters purged the entire population of Angron\'s homeworld Nuceria as a gift to Khorne and a catalyst for Angron\'s ascension.'
      },
      {
        name: 'First Siege of Vraks',
        date: 'M41',
        description:
          'Word Bearers participated in the massive Chaos offensive around the fortress world of Vraks, deploying large numbers of cultists and daemonic forces.'
      }
    ],
    strengths: [
      'Largest and most dedicated cultist support base of any Chaos Legion',
      'Dark Apostles provide powerful leadership and morale effects across entire armies',
      'Daemon-summoning gives unmatched access to Warp entities in battle',
      'Highly motivated by genuine religious faith rather than mere bloodlust',
      'Word Bearers remain relatively unified compared to other Traitor Legions'
    ],
    weaknesses: [
      'Religious zealotry can override strategic thinking',
      'Dependency on cultist hordes means quality of ground troops varies wildly',
      'Internal power struggles between Dark Apostles create tactical fragmentation',
      'Lorgar\'s withdrawal to Sicarus leaves the Legion without direct primarch leadership',
      'Obsessive hatred of Ultramarines can override strategically superior objectives'
    ],
    loyalty: 'traitor',
    chaosGod: 'Chaos Undivided',
    color: '#4a1a1a',
    successorChapters: []
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XVIII – SALAMANDERS
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'salamanders',
    name: 'Salamanders',
    legionNumber: 'XVIII',
    primarch: 'Vulkan (missing — last reliably placed in M32; immortal, may still roam the galaxy)',
    homeworld: 'Nocturne (with fortress-monastery on Prometheus, its moon), Segmentum Tempestus',
    homeworldX: 0.57,
    homeworldY: 0.65,
    segmentum: 'Tempestus',
    combatDoctrine:
      'Methodical combined arms warfare with emphasis on protecting civilian lives. The Salamanders advance with deliberate power, using flame and melta weapons as their signature tools. They refuse to leave civilians behind and regularly suspend tactical operations to ensure non-combatant survival.',
    knownFor:
      'Being the most humane and compassionate of all Space Marine Chapters; their obsidian-black skin and red eyes (from Nocturne\'s radiation); their extraordinary craftsmanship of weapons and armour; the Promethean Cult and the Nine Artefacts of Vulkan; their unique among Legions — not divided during Second Founding.',
    personnel: [
      {
        name: 'Vulkan',
        role: 'Primarch (missing)',
        description:
          'The Smith of Nocturne; discovered by the Emperor after a legendary contest involving slaying a Salamander beast. A master craftsman who made weapons with his own hands. Revealed to be a Perpetual — immortal, resurrecting after every death. Departed to guide the Imperium in M32 and has not been reliably seen since.'
      },
      {
        name: 'Tu\'Shan',
        role: 'Chapter Master / Regent of Prometheus (late M41)',
        description:
          'The Regent of Prometheus and Chapter Master of the Salamanders during the Third War for Armageddon and subsequent campaigns; a powerful warrior who embodies Vulkan\'s doctrine of protecting the innocent.'
      },
      {
        name: 'Forgefather Vulkan He\'stan',
        role: 'Forgefather',
        description:
          'The Forgefather is the Salamanders warrior tasked with seeking the Nine Artefacts of Vulkan scattered across the galaxy. He\'stan wields the Gauntlet of the Forge and spear Kesare\'s Mantle.'
      },
      {
        name: 'Numeon',
        role: 'Captain of the Pyre Guard (Horus Heresy)',
        description:
          'Commander of Vulkan\'s elite personal bodyguard; devoted to finding the missing primarch after the Heresy and eventually aided in his recovery from the underground prison of Macragge.'
      }
    ],
    battles: [
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The Salamanders were ambushed and decimated along with the Iron Hands and Raven Guard. Vulkan was captured by Curze; the survivors fought as the Shattered Legions.'
      },
      {
        name: 'Shattered Legions Guerrilla War',
        date: '006–014.M31',
        description:
          'Salamanders survivors joined Shadrak Meduson\'s guerrilla campaign against the Traitor Legions, fighting across dozens of star systems.'
      },
      {
        name: 'Third War for Armageddon',
        date: '998.M41',
        description:
          'The Salamanders fought in the grinding defence of Armageddon against Ghazghkull Thraka; their flame weapons were critical in the industrial hive fighting.'
      },
      {
        name: 'Devastation of Baal',
        date: '999.M41',
        description:
          'Salamanders answered Lord Commander Dante\'s call to defend Baal against Hive Fleet Leviathan; their tenacity and refusal to abandon the civilian population helped preserve Baal\'s population.'
      },
      {
        name: 'Defence of Heletine',
        date: 'M41',
        description:
          'Salamanders shielded a civilian evacuation from Tyranid forces for weeks, burning path after path through the alien swarm to allow complete civilian withdrawal before withdrawing themselves.'
      }
    ],
    strengths: [
      'Extraordinary resilience due to Nocturne\'s radiation-hardened gene-seed',
      'Master craftsmen — their weapons and armour are uniquely powerful artefacts',
      'Flame and melta weapon expertise makes them devastating at short range',
      'High loyalty and team cohesion due to their humanitarian values',
      'Unique Promethean Cult provides exceptional spiritual fortitude',
      'Vulkan as a Perpetual may return at humanity\'s greatest need'
    ],
    weaknesses: [
      'Civilian protection mandate can compromise tactical advantage',
      'Deliberate approach means they are slow to achieve decisive results',
      'Small Chapter numbers due to Nocturne\'s sparse population',
      'Post-Isstvan V, very few successor Chapters; limited force-projection capacity',
      'Primarch missing; no direct leadership from Vulkan in M41/42'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#1a4a1a',
    successorChapters: [
      {
        name: 'Black Dragons',
        homeworld: 'Dromart, Segmentum Tempestus',
        specialty: 'Close-quarters assault using unique osseous growths on warriors\' heads and arms as natural weapons',
        color: '#1a1a1a',
        knownFor:
          'The Black Dragons are a 21st Founding Chapter suspected to carry Salamanders gene-seed. Their warriors develop bony growths of extraordinarily hard matter on their heads and arms — "dragon claws" — which they sharpen into blades. Under Inquisitorial watch.',
        personnel: [
          { name: 'Chapter Master Dracos', role: 'Commander', description: 'Defends the Chapter\'s right to exist against Inquisitorial scrutiny; a fearsome close-combat warrior.' }
        ],
        battles: [
          { name: 'Third War for Armageddon', date: '998.M41', description: 'Black Dragons fought in the Armageddon campaign, their natural weapons proving devastatingly effective in close-quarters hive fighting.' }
        ]
      },
      {
        name: 'Storm Giants',
        homeworld: 'Cyclonus Prime, Segmentum Ultima',
        specialty: 'Storm assault and lightning warfare; the most aggressive of Salamander successors',
        color: '#2a3a4a',
        knownFor:
          'The Storm Giants have adapted the Salamanders\' methodical approach into a faster-paced storm assault doctrine, combining the resilience of their gene-heritage with a greater emphasis on speed.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Leads from the forefront of every assault, wielding a unique thunder hammer crafted in the Promethean tradition.' }
        ],
        battles: [
          { name: 'Eastern Fringe campaigns', date: 'M41', description: 'Storm Giants have fought numerous campaigns against Tyranid splinter fleets in the eastern Segmentum.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XIX – RAVEN GUARD
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'raven-guard',
    name: 'Raven Guard',
    legionNumber: 'XIX',
    primarch: 'Corvus Corax (missing — departed into the Eye of Terror)',
    homeworld: 'Deliverance (formerly Lycaeus), moon of Kiavahr, Segmentum Tempestus',
    homeworldX: 0.48,
    homeworldY: 0.67,
    segmentum: 'Tempestus',
    combatDoctrine:
      'Stealth, infiltration, sabotage, and precision strike. The Raven Guard attack only when they can guarantee surprise and maximum effect; they avoid attritional warfare, preferring to strike critical targets and withdraw before response arrives. Jump packs and stealth Wargear are core to their operations.',
    knownFor:
      'Corvus Corax\'s revolutionary background on Lycaeus; their shadow-black armour; near-annihilation at Isstvan V; the desperate Raptor transformation experiments; Corax\'s disappearance into the Eye of Terror; the guerrilla war conducted by the Shattered Legions.',
    personnel: [
      {
        name: 'Corvus Corax',
        role: 'Primarch (missing)',
        description:
          'The Raven Lord; led a slave uprising on Lycaeus against the Tech-Guild oppressors and won. Discovered by the Emperor after decades of brutal independence. After the failure of his desperate genetic experiments to rebuild his Legion, he wrote the single word "NEVERMORE" and departed into the Eye of Terror, his fate unknown.'
      },
      {
        name: 'Shadrak Meduson',
        role: 'Chapter Master / Shattered Legions Commander (Iron Hands, aided Raven Guard)',
        description:
          'While primarily an Iron Hands leader, Meduson\'s guerrilla campaigns benefited enormously from Raven Guard survivors\' stealth expertise.'
      },
      {
        name: 'Aloni Tyr',
        role: 'Captain (Horus Heresy)',
        description:
          'One of the senior Raven Guard officers who survived Isstvan V; helped Corax coordinate the Legion\'s rebuilding efforts and the Raptor programme.'
      },
      {
        name: 'Kayvaan Shrike',
        role: 'Chapter Master (41st Millennium)',
        description:
          'Current Chapter Master of the Raven Guard; a legendary Shadow Captain who uses custom Raven\'s Talons lightning claws. Has led the Raven Guard through the Era Indomitus.'
      }
    ],
    battles: [
      {
        name: 'Battle of Gate Forty-Two',
        date: 'ca. 004.M31',
        description:
          'Horus ordered the Raven Guard into a bloody frontal assault against Corax\'s recommendations; the Legion was reduced to 80,000 warriors and Corax swore never to serve under Horus again.'
      },
      {
        name: 'Drop Site Massacre, Isstvan V',
        date: '006.M31',
        description:
          'The Raven Guard was devastated alongside the Iron Hands and Salamanders; reduced from ~80,000 warriors to fewer than 3,000 survivors. Corax led the survivors in a fighting retreat.'
      },
      {
        name: 'Raptor Programme (Deliverance experiments)',
        date: '007.M31',
        description:
          'Corax received accelerated gene-seed from the Emperor to rebuild his Legion; the Alpha Legion sabotaged it, producing hideous mutant warriors. Corax was forced to destroy his own failed creations.'
      },
      {
        name: 'Perfect Fortress (assault)',
        date: '008.M31',
        description:
          'Corax led a successful assault on an Emperor\'s Children stronghold with only 4,000 warriors by luring the defenders out with a feint and striking from shadow.'
      },
      {
        name: 'Defence of Shrike\'s World',
        date: 'M41',
        description:
          'Chapter Master Shrike led the Raven Guard in the defence of a key Imperial world against Tyranid attack; their guerrilla tactics on the hive-world\'s structures kept the Tyranids off-balance long enough for reinforcements.'
      }
    ],
    strengths: [
      'Masters of stealth and concealment — can infiltrate virtually any position',
      'Jump pack expertise and shadow-walking abilities allow unprecedented battlefield mobility',
      'Psychological impact of unseen attackers striking from darkness is devastating',
      'Low collateral damage doctrine allows precision strikes impossible for other Chapters',
      'Excellent saboteurs — can destroy enemy strategic assets without pitched battle'
    ],
    weaknesses: [
      'Small Chapter numbers following Isstvan V; slow to rebuild due to small homeworld',
      'Avoid prolonged attritional conflict — can struggle in wars of endurance',
      'Dependent on surprise; when caught in the open, their lighter equipment is a liability',
      'Primarch\'s disappearance and the Raptor disaster leave a legacy of psychological trauma',
      'Stealth doctrine requires extensive planning; less effective in reactive engagements'
    ],
    loyalty: 'loyal',
    chaosGod: null,
    color: '#1a1a1a',
    successorChapters: [
      {
        name: 'Raptors',
        homeworld: 'Kohld, Segmentum Tempestus',
        specialty: 'Most pragmatic and aggressive of Raven Guard successors; bordering on willingness to use any means necessary',
        color: '#2a3a2a',
        knownFor:
          'The Raptors are considered more ruthless than their parent Chapter; they are willing to sacrifice civilians if it achieves the critical objective, and their doctrine of necessary pragmatism has occasionally brought them into conflict with the Inquisition.',
        personnel: [
          { name: 'Chapter Master Lias Issodon', role: 'Commander', description: 'Master of infiltration operations; wears unique prototype Mk VI armour with integrated disruption systems. Extremely pragmatic and results-driven.' }
        ],
        battles: [
          { name: 'Badab War', date: '901–912.M41', description: 'The Raptors fought on the loyalist side; Chapter Master Issodon\'s unconventional tactics and willingness to take civilian casualties to achieve military objectives drew Inquisitorial review.' }
        ]
      },
      {
        name: 'Revilers',
        homeworld: 'Unknown, Segmentum Tempestus',
        specialty: 'Void warfare and long-range strike; maintain the Raven Guard traditions while operating primarily from void assets',
        color: '#2a2a3a',
        knownFor:
          'Second Founding successors of the Raven Guard; the Revilers specialise in void operations and long-range precision strikes from their fleet.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'Directs operations from the Chapter\'s Battle Barge, coordinating simultaneous drop-pod and jump-pack strikes.' }
        ],
        battles: [
          { name: 'Multiple void engagements', date: 'M41', description: 'Revilers have fought extensively in the void between stars, striking enemy fleets and orbital installations.' }
        ]
      },
      {
        name: 'Black Guard',
        homeworld: 'Damnos, Segmentum Ultima',
        specialty: 'Fortification assault from shadow; counter-Necron specialists due to their homeworld\'s proximity to Tomb Worlds',
        color: '#1a1a2a',
        knownFor:
          'Second Founding successors; the Black Guard have developed unique anti-Necron tactics due to their homeworld\'s proximity to Necron Tomb Worlds. Their silent, shadow-based assault doctrine is highly effective against Necron phase-weaponry.',
        personnel: [
          { name: 'Chapter Master', role: 'Commander', description: 'A master of anti-Necron warfare; holds the record for most Necron Overlords personally slain in single combat.' }
        ],
        battles: [
          { name: 'Defence of Damnos', date: '974.M41', description: 'Black Guard fought alongside Ultramarines in multiple waves against the Necrons of Damnos, using their stealth expertise to strike behind Necron lines.' }
        ]
      },
      {
        name: 'Knights of the Raven',
        homeworld: 'Vimarax, Segmentum Obscurus',
        specialty: 'Blending Raven Guard stealth with knightly honour traditions; specialists in blade combat',
        color: '#2a2a1a',
        knownFor:
          'The Knights of the Raven have developed a distinctive warrior-monk culture that combines the stealth of their forebears with a rigid code of honour reminiscent of Dark Angels traditions.',
        personnel: [
          { name: 'Grand Master', role: 'Chapter Master equivalent', description: 'Leads the Chapter by example; a master swordsman who challenges enemies to single combat before strike operations begin.' }
        ],
        battles: [
          { name: 'Northern Crusade', date: 'M41', description: 'Knights of the Raven participated in multiple campaigns against Chaos forces in the Segmentum Obscurus.' }
        ]
      },
      {
        name: 'Raven Guard (Chapter itself)',
        homeworld: 'Deliverance, Segmentum Tempestus',
        specialty: 'Parent Chapter; maintains all original XIX Legion doctrines under Chapter Master Shrike',
        color: '#1a1a1a',
        knownFor:
          'The surviving successor of the original XIX Legion; Chapter Master Kayvaan Shrike is perhaps the most celebrated Shadow Captain in the Chapter\'s history. Has rebuilt to near-full strength using Primaris Space Marines.',
        personnel: [
          { name: 'Kayvaan Shrike', role: 'Chapter Master', description: 'The Shadow Captain; wields the Raven\'s Talons; leads the Raven Guard in the Era Indomitus.' }
        ],
        battles: [
          { name: 'Indomitus Crusade', date: '000–012.M42', description: 'Chapter Master Shrike led the Raven Guard in multiple critical strikes during the Indomitus Crusade, ensuring the Chapter was rebuilt with Primaris warriors.' }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // XX – ALPHA LEGION
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'alpha-legion',
    name: 'Alpha Legion',
    legionNumber: 'XX',
    primarch: 'Alpharius Omegon (Alpharius slain by Rogal Dorn; Omegon\'s fate unknown)',
    homeworld: 'Unknown (deliberately concealed)',
    homeworldX: 0.46,
    homeworldY: 0.35,
    segmentum: 'Obscurus',
    combatDoctrine:
      'Comprehensive deception, infiltration, and cell-based insurgency. The Alpha Legion never strikes directly when indirection serves; they infiltrate enemy organisations, seed Chaos cults, use operatives who look and act like ordinary humans, and strike only when the enemy is completely off-balance. Every Alpha Legionary is "Alpharius."',
    knownFor:
      'Their unique twin-primarch secret (Alpharius and Omegon); the motto "I am Alpharius"; being the last and most secretive Legion; potential secret loyalty to the Emperor (unresolved canon debate); their Cabal contact and knowledge that Horus\'s victory might end Chaos; their continued operation in the modern Imperium as both Chaos Space Marines and potential loyalists.',
    personnel: [
      {
        name: 'Alpharius',
        role: 'Primarch (public face, slain by Rogal Dorn)',
        description:
          'The public Primarch of the XXth Legion; identical twin to Omegon. Claimed to have been told by the alien Cabal that the Imperium\'s best chance against Chaos was for Horus to win. Slain by Rogal Dorn at Pluto — or claimed to have been; Alpha Legion doctrine makes certainty impossible.'
      },
      {
        name: 'Omegon',
        role: 'Secret Co-Primarch (fate unknown)',
        description:
          'The secret twin of Alpharius; became sole primarch after Alpharius\'s death. His fate in the 41st Millennium is completely unknown and hotly debated — he may be dead, operating in secret within the Imperium, or leading the Alpha Legion\'s continuing plots.'
      },
      {
        name: 'Kel Silonius',
        role: 'Harrowmaster (Horus Heresy)',
        description:
          'Led the Alpha Legion fleet assault on the Sol System\'s outer defences during the Heresy as part of the operation to blockade Terra.'
      }
    ],
    battles: [
      {
        name: 'Blockade of Chondax',
        date: '005–006.M31',
        description:
          'Alpha Legion forces blockaded the White Scars in the Chondax System, preventing Jaghatai Khan from learning of the Heresy and returning to Terra.'
      },
      {
        name: 'Battle of the Alaxxes Nebula',
        date: '007.M31',
        description:
          'The Alpha Legion ambushed the battered Space Wolves at Alaxxes Nebula; a prolonged battle that significantly delayed Leman Russ\'s return to Terra.'
      },
      {
        name: 'Solar Campaign / Battle of Pluto',
        date: '014.M31',
        description:
          'Alpha Legion conducted extensive sabotage operations throughout the Sol System and assaulted Pluto\'s defences under Alpharius\'s direct command. Alpharius was slain by Rogal Dorn during this engagement.'
      },
      {
        name: 'Maeleum Campaign (post-Heresy)',
        date: '021.M31',
        description:
          'Guilliman led the Ultramarines to destroy the Alpha Legion homeworld Maeleum in the Eye of Terror; the Alpha Legion scattered and dispersed throughout the galaxy, becoming even more difficult to identify and eliminate.'
      },
      {
        name: 'Ongoing Insurgency Operations (M41–M42)',
        date: 'M41–M42',
        description:
          'Alpha Legion warbands continue to seed Chaos cults and insurgencies throughout the Imperium. Unlike other Traitor Legions, the Alpha Legion operates across all of Imperial space without a fixed base, making them uniquely dangerous.'
      }
    ],
    strengths: [
      'Unmatched intelligence gathering and infiltration capabilities',
      'Can operate entire campaigns without the enemy knowing they are involved',
      'Cell-based structure means destroying one warband does not compromise others',
      'Every Alpha Legionary is trained to command and operate independently',
      'Potential secret Imperial loyalty makes them uniquely unpredictable even to Chaos'
    ],
    weaknesses: [
      'Decentralised structure means large-scale coordinated assaults are difficult',
      'Omegon\'s potential death or disappearance may have removed strategic direction',
      'Trust issues even between Alpha Legion cells make coordination at scale unreliable',
      'Long preparation time for infiltration operations reduces reactive capability',
      'The great secret of their dual primarch and potential loyalty is a strategic liability if exposed'
    ],
    loyalty: 'traitor',
    chaosGod: 'Chaos Undivided',
    color: '#1a3a4a',
    successorChapters: []
  }
];

export default legions;
