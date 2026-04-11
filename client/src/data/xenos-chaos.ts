// ============================================================
// Warhammer 40,000 — Xenos & Chaos Sub-Faction Data
// Compiled from Warhammer 40k Wiki (Fandom), Black Library lore,
// and Games Workshop publications.
// ============================================================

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

export type ParentFaction =
  | 'chaos'
  | 'orks'
  | 'eldar'
  | 'dark_eldar'
  | 'tau'
  | 'necrons'
  | 'tyranids'
  | 'votann'
  | 'mechanicus'
  | 'dark_mechanicum';

export interface SubFaction {
  id: string;
  name: string;
  parentFaction: ParentFaction;
  leader: string;
  baseLocation: string;
  baseX: number;
  baseY: number;
  combatDoctrine: string;
  knownFor: string;
  personnel: Personnel[];
  battles: Battle[];
  strengths: string[];
  weaknesses: string[];
  color: string;
  description: string;
}

// ============================================================
// CHAOS WARBANDS
// Eye of Terror approx x ~0.38, y ~0.32
// Maelstrom (Ultima Segmentum): x ~0.68, y ~0.42
// ============================================================

export const chaosWarbands: SubFaction[] = [
  {
    id: 'red_corsairs',
    name: 'Red Corsairs',
    parentFaction: 'chaos',
    leader: 'Huron Blackheart (Lufgt Huron)',
    baseLocation: 'New Badab, the Maelstrom, Ultima Segmentum',
    baseX: 0.67,
    baseY: 0.43,
    combatDoctrine:
      'Piratical raiding warfare; combined arms assaults from void superiority. Heavy use of Chaos Bikers ("Hounds of Huron"), boarding actions, and swift planetary strikes to capture gene-seed, slaves, and materiel. Chaos Undivided — no single patron god.',
    knownFor:
      'Operating the largest Chaos pirate empire outside the Eye of Terror, rivalling the Traitor Legions in scale. Founded from the surviving Astral Claws after the Badab War.',
    personnel: [
      {
        name: 'Huron Blackheart',
        role: 'Chaos Lord, "Tyrant of Badab"',
        description:
          'Former Chapter Master of the Astral Claws and Imperial Governor of Badab Primaris. Critically wounded at the end of the Badab War, he was rebuilt with extensive bionic augmetics and leads the Red Corsairs from his capital New Badab. Wields "The Tyrant\'s Claw" and the "Hamadrya," a psychic familiar. Gifted a Blackstone Fortress by Abaddon before the 13th Black Crusade.',
      },
      {
        name: 'Garreon the Brazen',
        role: 'Master of the Fleet',
        description:
          'Senior lieutenant of Huron Blackheart responsible for coordinating the Red Corsairs\' vast pirate fleet operations across the Maelstrom Zone.',
      },
      {
        name: 'Huntmaster Galvaron',
        role: 'Huntmaster',
        description:
          'One of Huron\'s chosen heralds of terror, Galvaron commands the Hounds of Huron biker warbands and answers only to Blackheart himself.',
      },
      {
        name: 'Coron Soulreaver',
        role: 'Champion',
        description:
          'One of the most feared fighters within the Red Corsairs, a veteran warrior whose face is said to never have been seen by any living Red Corsair.',
      },
    ],
    battles: [
      {
        name: 'Badab War',
        date: '901–912.M41',
        description:
          'The Astral Claws, under Lufgt Huron, seceded from the Imperium and were ultimately defeated by a coalition of Loyalist Space Marine Chapters. The surviving ~200 Astral Claws fled to the Maelstrom and became the Red Corsairs.',
      },
      {
        name: 'Fall of Vilamus',
        date: '999.M41',
        description:
          'Huron Blackheart and a Night Lords warband raided the Marines Errant Chapter fortress monastery of Vilamus to steal large quantities of Astartes gene-seed, replenishing his warband\'s depleted numbers.',
      },
      {
        name: 'Maelstrom Threat — Siege of Chogoris',
        date: '980–999.M41',
        description:
          'A vast Red Corsairs fleet besieged the Chogoris, Kaelas, and Sessec Systems. Imperial reports described Huron\'s force as Legion-sized. The White Scars ultimately repelled the assault after Stormseers banished the daemonic allies.',
      },
      {
        name: 'Capture of Primarch Guilliman',
        date: 'ca. 999.M41',
        description:
          'The Red Corsairs ambushed Roboute Guilliman\'s Terran Crusade fleet, taking the Primarch captive aboard their gifted Blackstone Fortress. He was later freed by Cypher and allied Harlequins.',
      },
    ],
    strengths: [
      'Largest independent Chaos warband force outside the Eye of Terror',
      'Vast fleet capable of void superiority and rapid planetary assault',
      'Maelstrom base is nigh-impregnable to Imperial assault',
      'Constantly recruiting renegades from across the galaxy',
      'Access to a Blackstone Fortress (gifted by Abaddon)',
      'Flexible Chaos Undivided allegiance allows broad coalition-building',
    ],
    weaknesses: [
      'Internally unstable — held together only by Blackheart\'s force of will',
      'Constant attrition from raiding reduces veteran numbers',
      'Gene-seed scarcity limits new Astartes production',
      'Dependent on the Maelstrom for sanctuary — cannot hold extended territory',
      'Competing warlords within the Maelstrom challenge Huron\'s authority',
    ],
    color: '#8B0000',
    description:
      'Born from the ashes of the Badab War, the Red Corsairs are a piratical Chaos warband led by the infamous Huron Blackheart. Operating from New Badab within the Maelstrom — a vast Warp rift in the Ultima Segmentum — they command a sprawling empire of corsairs, renegades, and Traitor Marines. Dedicated to Chaos Undivided, the Red Corsairs raid Imperial shipping, steal gene-seed, and build their strength to challenge the Traitor Legions of the Eye of Terror itself.',
  },
  {
    id: 'crimson_slaughter',
    name: 'Crimson Slaughter',
    parentFaction: 'chaos',
    leader: 'Kranon the Relentless (formerly Sevastus Kranon)',
    baseLocation: 'Eye of Terror / roaming warbands, Segmentum Obscurus',
    baseX: 0.38,
    baseY: 0.32,
    combatDoctrine:
      'Frenzied assault warfare driven by a compulsive need to silence the psychic voices of their slain. They favour overwhelming close-quarters violence and relentless pursuit. Dedicated to Chaos Undivided, though Khorne cursed them and they are constantly drawn to slaughter.',
    knownFor:
      'Being cursed by Khorne to hear the voices of all those they have slain, silenceable only through further bloodshed. Originally the Loyalist Chapter "Crimson Sabres," possibly of the mysterious 13th (Dark) Founding.',
    personnel: [
      {
        name: 'Kranon the Relentless',
        role: 'Chaos Lord',
        description:
          'Once Chapter Master Sevastus Kranon of the Crimson Sabres, he led his Chapter into the Eye of Terror seeking death and honour. Corrupted by Chaos, he renamed himself Kranon the Relentless and now leads the Crimson Slaughter in an unending quest for slaughter to silence the haunting voices.',
      },
      {
        name: 'Xymrael the Deatheater',
        role: 'Daemon Prince ally',
        description:
          'A Daemon Prince whose destruction was demanded by Kranon as a precondition for the Crimson Slaughter joining the 13th Black Crusade alongside the Black Legion.',
      },
      {
        name: 'Morskar',
        role: 'Helbrute',
        description:
          'Once a loyal Captain of the Crimson Sabres, Morskar is now a Helbrute — a Twisted Abomination of flesh and machinery, fused with his Dreadnought shell after resisting the initial fall of his Chapter.',
      },
      {
        name: 'Skarr the Haunted',
        role: 'Warband champion',
        description:
          'A warband leader of the Crimson Slaughter, formerly a veteran sergeant of the Crimson Sabres. He embraced eternal damnation alongside his Chapter and eventually turned to worship the Ruinous Powers.',
      },
    ],
    battles: [
      {
        name: 'Genocide on Umidia',
        date: 'Late M41',
        description:
          'The Crimson Sabres purged the entire population of the Jungle World of Umidia to combat Khornate cults. This act resulted in their Excommunicate Traitoris declaration, as the Inquisition subsequently discovered the cults were genuinely attempting to summon a Khorne Daemon.',
      },
      {
        name: '13th Black Crusade — Assault on Regales',
        date: '999.M41',
        description:
          'The Crimson Slaughter joined Abaddon\'s 13th Black Crusade, striking the Hive World of Regales. Kranon vowed to join the crusade only on condition that the Daemon Xymrael was his to kill.',
      },
      {
        name: 'The Damore Campaign',
        date: '999.M41',
        description:
          'The Crimson Slaughter allied with Black Legion Sorcerer Zoras in the Damore Campaign, combining their relentless assault style with Zoras\' arcane power.',
      },
    ],
    strengths: [
      'Unrelenting aggression — never willingly retreat while the voices drive them forward',
      'Highly experienced fighters hardened by constant warfare since the Fall',
      'Access to Fabius Bile\'s gene-seed crafting for replenishing Astartes numbers',
      'Fear-inducing reputation — entire populations flee at their approach',
      'Alliance with Black Legion grants access to wider Chaos resources',
    ],
    weaknesses: [
      'Psychic curse creates instability and forces constant warfare regardless of strategic value',
      'Difficult to maintain long-term strategy when compelled toward slaughter',
      'Cannot sustain themselves without external supply — reliant on Fabius Bile',
      'Internal tensions from the curse cause friction among war leaders',
      'Excommunication makes them targets for both Imperial and rival Chaos forces',
    ],
    color: '#6B0000',
    description:
      'Formerly the Loyalist Crimson Sabres, the Crimson Slaughter are a Chaos warband cursed by Khorne himself to hear the screaming voices of all they have slain — silenced only by yet more killing. Chapter Master Sevastus Kranon led his warriors into the Eye of Terror seeking a glorious death, but emerged as Kranon the Relentless, Chaos Lord of a warband trapped in an unending cycle of violence. They allied with the Black Legion for the 13th Black Crusade and have since carved bloody paths of destruction across the galaxy.',
  },
  {
    id: 'the_purge',
    name: 'The Purge',
    parentFaction: 'chaos',
    leader: 'Unknown supreme leader; multiple Chaos Lords',
    baseLocation: 'Uncertain post-Vraks; formerly active in Segmentum Obscurus',
    baseX: 0.39,
    baseY: 0.29,
    combatDoctrine:
      'Systematic genocidal extermination using biological weapons, poison gas, lethal toxins, and pestilences. They advance with implacable, methodical hatred, prioritising maximum casualties in minimum time over military glory. Devoted entirely to Nurgle.',
    knownFor:
      'Waging an avowed genocidal war against ALL life — human, alien, and Chaos alike. Have killed over 14 billion Imperial citizens in the Vaxhallian Genocides alone. Believe the only salvation lies in the sterility of death.',
    personnel: [
      {
        name: 'Morsaviour Ghonst',
        role: 'Chaos Lord',
        description:
          'One of the few named members of The Purge, a senior Chaos Lord whose history within the warband dates back many centuries. His exact deeds are lost to classified Inquisitorial records.',
      },
    ],
    battles: [
      {
        name: 'Vaxhallian Genocides',
        date: '926.M41',
        description:
          'The Purge descended on the Vhalia system, stripping the planet of all life in little more than a month. Over 14 billion Imperial citizens were annihilated through a combination of plague, toxins, and atmospheric poisoning — one of the single largest mass-casualty events by a Chaos warband in recorded history.',
      },
      {
        name: 'Vraks Campaign',
        date: '813–830.M41',
        description:
          'Elements of The Purge participated in the protracted siege of Fortress World Vraks, deploying their arsenal of chemical and biological weapons against Imperial defenders and rival Chaos forces alike.',
      },
    ],
    strengths: [
      'Vast arsenal of biological, chemical, and pestilential weapons capable of planetary-scale death',
      'No moral restraint — will target allies, civilians, and ecosystems indiscriminately',
      'Nurgle\'s blessings grant extraordinary resilience to their warriors',
      'Methodical advance impervious to morale-breaking tactics',
      'Self-sustaining through Nurgle\'s gifts — disease spreads faster than they can be hunted',
    ],
    weaknesses: [
      'Low mobility and slow advance leaves them vulnerable to rapid-strike enemies',
      'Nihilistic philosophy limits strategic objective-setting beyond pure destruction',
      'Offer no quarter and take no slaves — denies them resources and converts',
      'Universally despised even by other Chaos warbands',
      'Leadership structure is obscure — command succession is unclear',
    ],
    color: '#4A6B2A',
    description:
      'The Purge are a Nurgle-devoted Chaos Space Marine warband whose only goal is the total extermination of all life in the galaxy. In existence since late M36, they believe the galaxy is hopelessly corrupt and that only sterile death offers salvation. They advance with steady, implacable hatred, unleashing poison gas and lethal toxins without distinction between enemy and ally. Their Vaxhallian Genocides, which killed over 14 billion souls in a single campaign, stand as one of the most catastrophic single atrocities in modern Imperial history.',
  },
  {
    id: 'the_scourged',
    name: 'The Scourged',
    parentFaction: 'chaos',
    leader: 'Unknown supreme lord; formerly the "Truth Seekers" Chapter Master',
    baseLocation: 'Eye of Terror / Eastern Segmentum Obscurus',
    baseX: 0.37,
    baseY: 0.33,
    combatDoctrine:
      'Psychic warfare and information-based operations. The Scourged possess the "gift" of total truth-perception from Tzeentch — every warrior can hear the thoughts, lies, and secrets of those around them. They exploit this in battle to anticipate enemy movements and expose hidden weaknesses. Tzeentch-devoted.',
    knownFor:
      'Being cursed/gifted by Tzeentch with the ability to discern all truth from lies — including the lies of the Imperium itself. Their constant battle cry is "The lies...the lies...the lies..." The sensation of hearing every deception drives them to madness.',
    personnel: [
      {
        name: 'The Arch-Confessor',
        role: 'de facto spiritual leader',
        description:
          'An ancient warrior-priest whose name has been consumed by the warband\'s collective madness, the Arch-Confessor coordinates the Scourged\'s campaigns of revelation and punishment against those they judge as liars.',
      },
    ],
    battles: [
      {
        name: 'Origins — Inquisitorial Purges',
        date: 'Unknown M41',
        description:
          'The Truth Seekers Chapter was used by the Inquisition to purge largely innocent populations, believing them tainted. Driven to despair, their Chapter Master prayed for the ability to discern innocence from guilt. Tzeentch answered, granting them perception of all truth — and revealing the Empire\'s myriad lies.',
      },
      {
        name: 'Campaigns of Revelation',
        date: 'M41 onwards',
        description:
          'Having turned renegade upon learning the scope of the Imperium\'s deceptions, the Scourged wage war against the lies of the Ruinous Powers and the Emperor alike, driven by a maddening chorus of perceived truths that never silences.',
      },
    ],
    strengths: [
      'Psychic gift allows perfect anticipation of enemy strategies and deceptions',
      'Can identify hidden loyalties, psykers, and daemon-touched individuals by sight',
      'Tzeentch\'s favour grants access to potent sorcery and mutation',
      'Psychologically terrifying — enemies feel exposed and known',
      'Relentless — madness makes them impervious to fear and conventional morale tactics',
    ],
    weaknesses: [
      'The curse of total truth-perception drives warriors toward madness',
      'Cannot function as a cohesive, long-term army — internal instability is constant',
      'Hearing every lie simultaneously makes battlefield communication chaotic',
      'Relatively small warband compared to major Chaos forces',
      'Their nihilistic madness limits strategic planning',
    ],
    color: '#2C5F8A',
    description:
      'Originally the Loyalist Space Marine Chapter known as the Truth Seekers, the Scourged were driven to Chaos by an act of Inquisitorial cruelty. Their Chapter Master prayed for the power to tell innocent from heretic, and Tzeentch answered — granting every member of the warband the ability to perceive all truth, to hear every lie, every hidden thought. This "gift" revealed the depths of Imperial deception and drove them irrevocably mad. Now they roam the galaxy screaming "the lies...the lies...", seeking to punish all who deceive, ally and enemy alike.',
  },
  {
    id: 'the_flawless_host',
    name: 'The Flawless Host',
    parentFaction: 'chaos',
    leader: 'Unknown supreme Chaos Lord; formerly "The Shining Blades" Chapter',
    baseLocation: 'Eye of Terror, Segmentum Obscurus',
    baseX: 0.36,
    baseY: 0.31,
    combatDoctrine:
      'Lightning-fast assault operations and void warfare. Masters of large-scale void assault using flotillas of assault craft and rapid boarding actions. Demand absolute perfection from every warrior — any failure or disfigurement is cause for execution. Devoted to Slaanesh.',
    knownFor:
      'Obsessive pursuit of flawless, perfect victory. Their armour must be immaculate after battle; any warrior who shows a blemish or imperfection is killed by their own kin. Formerly the "Shining Blades" Space Marine Chapter; turned to Slaanesh through overweening pride.',
    personnel: [
      {
        name: 'The Perfect One',
        role: 'Chaos Lord',
        description:
          'The anonymous supreme leader of the Flawless Host, whose identity is kept secret even within the warband to maintain the illusion of ideal perfection. Clad in immaculate armour, he fights without taking a visible wound.',
      },
    ],
    battles: [
      {
        name: 'Mass Void Assault Revelation',
        date: '309.M41',
        description:
          'The Flawless Host demonstrated a previously unsuspected expertise in conducting mass void assaults, deploying large flotillas of assault craft and Reavers in coordinated attacks that overwhelmed unprepared Imperial defence stations.',
      },
      {
        name: 'War against the Red Scorpions',
        date: 'M41',
        description:
          'After declaring themselves the "Flawless Host," the warband engaged in a bitter war with the Red Scorpions Space Marine Chapter, who had vowed to punish their act of hubris for the "Shining Blades" declaration of self-proclaimed perfection.',
      },
    ],
    strengths: [
      'Extraordinary combat skill honed through obsessive self-perfection',
      'Expert void assault forces — among the best boarding action specialists in Chaos',
      'Slaanesh\'s gifts grant supernatural speed and sensory enhancement',
      'Terrifying psychological warfare — the pursuit of perfection creates an unnerving aura',
      'Unwilling to accept defeat — will sacrifice everything to achieve a "flawless" victory',
    ],
    weaknesses: [
      'Pathological obsession with perfection leads to strategic rigidity',
      'Will execute their own warriors for showing imperfection, depleting ranks',
      'Internal purges of "imperfect" warriors reduce overall numbers continuously',
      'Slaanesh devotion creates overconfidence and recklessness',
      'Cannot accept tactical retreat even when strategically necessary',
    ],
    color: '#9B59B6',
    description:
      'Once the noble Shining Blades Space Marine Chapter, the Flawless Host succumbed to Slaanesh through the sin of pride — believing themselves utterly perfect warriors. Declaring themselves the "Flawless Host," they drew the ire of the Red Scorpions and fell irrevocably to Chaos, their armour gleaming and unblemished even as corruption rotted their souls beneath. They are masters of void assault and demand perfect victory in every engagement, executing any warrior who shows a blemish from battle. Their war flotillas are feared throughout the Segmentum Obscurus.',
  },
];

// ============================================================
// ORK CLANS
// Orks are spread across the galaxy; positions approximate
// major population centres and notable WAAAGH! origins
// ============================================================

export const orkClans: SubFaction[] = [
  {
    id: 'goffs',
    name: 'Goffs',
    parentFaction: 'orks',
    leader: 'Ghazghkull Mag Uruk Thraka (most famous Goff Warboss)',
    baseLocation: 'Scattered; prominent in Armageddon and Segmentum Solar border regions',
    baseX: 0.54,
    baseY: 0.49,
    combatDoctrine:
      'Pure, overwhelming melee assault. Goffs are the most aggressive and brutal of the Ork clans, favouring massive Boy infantry charges and close-quarters butchery over tactics or finesse. They produce the most Meganobz and Nobz of any clan.',
    knownFor:
      'Being the archetypal Ork fighting clan — black-armoured, brutal, and obsessed with close combat. Home clan of Ghazghkull Thraka, the greatest Warboss in the 41st Millennium.',
    personnel: [
      {
        name: 'Ghazghkull Mag Uruk Thraka',
        role: 'Great Warboss, Prophet of the WAAAGH!',
        description:
          'The single most influential Ork in the galaxy, Ghazghkull is the self-proclaimed Prophet of Gork and Mork. He led both the Second and Third Wars for Armageddon, fought Ragnar Blackmane, survived decapitation, and is now gathering the Great WAAAGH! that could drown the galaxy in war.',
      },
      {
        name: 'Mad Dok Grotsnik',
        role: 'Dok (Mad Ork Surgeon)',
        description:
          'The insane Ork surgeon responsible for implanting an adamantium skull-plate in the young Ghazghkull after a devastating head wound — inadvertently creating the galaxy\'s greatest Warboss. Grotsnik has since followed Ghazghkull\'s WAAAGH! across the galaxy.',
      },
      {
        name: 'Ugrak',
        role: 'Goff Warlord (sworn to Ghazghkull)',
        description:
          'A hulking Goff champion and Nobz leader who was defeated by Ghazghkull in personal combat on Urk and subsequently pledged eternal allegiance to the Great WAAAGH!.',
      },
    ],
    battles: [
      {
        name: 'Second War for Armageddon',
        date: '941.M41',
        description:
          'Ghazghkull led the largest Ork WAAAGH! seen in centuries against the industrial Hive World of Armageddon. Though ultimately repulsed, the war cost the Imperium enormously and created the legendary rivalry between Ghazghkull and Commissar Yarrick.',
      },
      {
        name: 'Third War for Armageddon',
        date: '998.M41',
        description:
          'Ghazghkull returned to Armageddon with an even larger WAAAGH!, arriving aboard a massive Space Hulk. The war has never truly ended — Armageddon remains a perpetual cauldron of bloody battle.',
      },
      {
        name: 'Battle for Octarius',
        date: 'M42',
        description:
          'Ghazghkull reappeared in the Octarius Sector where Orks were being devoured by Hive Fleet Leviathan. He declared victory, recruited fresh Ork troops and departed, further swelling the Great WAAAGH!.',
      },
    ],
    strengths: [
      'Unmatched close-combat ferocity — the best melee fighters in the Ork race',
      'Sheer weight of numbers in Boys mobs',
      'Extraordinary resilience and pain tolerance even by Ork standards',
      'Produce the greatest Warbosses — leadership quality is highest of all clans',
      'WAAAGH! energy amplified by their aggression',
    ],
    weaknesses: [
      'Minimal interest in shooting or subtlety — will always charge to melee',
      'Lack of speed compared to Evil Sunz',
      'Can be outmaneuvered by mobile enemies who refuse to engage in melee',
      'Leadership vacuum when the Warboss dies — internal squabbling erupts',
    ],
    color: '#1A1A1A',
    description:
      'The Goffs are the most brutal and aggressive of the Ork Great Clans, armoured in black and driven by an all-consuming love of melee combat. They care nothing for the "flash" of other clans, viewing shootiness and speed as secondary to the joy of beating an enemy to death with bare fists. The Goffs produce the greatest Warbosses and are the home clan of Ghazghkull Mag Uruk Thraka — the Prophet of the WAAAGH! himself, who is gathering a galaxy-consuming crusade in the name of Gork and Mork.',
  },
  {
    id: 'evil_sunz',
    name: 'Evil Sunz',
    parentFaction: 'orks',
    leader: 'Grand Speedboss Shazfrag (noted Warboss); various clan chiefs',
    baseLocation: 'Dispersed across multiple sectors; concentrated in Ultima Segmentum',
    baseX: 0.70,
    baseY: 0.38,
    combatDoctrine:
      'Maximum speed at all times. Evil Sunz favour vehicles, Bikers, Wartraks, and Deff Dreads — anything that goes fast. Their battle cry is "Red Ones Go Fasta!" and they paint everything red to make it faster. Rapid encirclement, shock assaults, and pursuit of fleeing enemies.',
    knownFor:
      'Being the speed-obsessed Ork clan. Their conviction that red paint makes things move faster is somehow backed by the WAAAGH! field — and it actually works. Their vehicle formations are the fastest in the Ork Waaagh!.',
    personnel: [
      {
        name: 'Grand Speedboss Shazfrag',
        role: 'Warlord of the Evil Sunz on Urk',
        description:
          'The fastest Ork on the planet Urk, Shazfrag led the Evil Sunz until he was famously defeated in a one-on-one speed duel by Ghazghkull Thraka — an event witnessed as divine intervention. He then pledged his clan to the Great WAAAGH!.',
      },
    ],
    battles: [
      {
        name: 'Speed Duel on Urk',
        date: 'Pre-998.M41',
        description:
          'Ghazghkull Thraka, needing the Evil Sunz for his Great WAAAGH!, challenged Grand Speedboss Shazfrag to a one-on-one speed race. Despite Ghazghkull\'s bulk, he won — witnesses declared it a miracle of Gork and Mork — and the Evil Sunz joined the crusade.',
      },
      {
        name: 'Third War for Armageddon — Biker Assault',
        date: '998.M41',
        description:
          'Evil Sunz Biker mobs formed the vanguard of Ghazghkull\'s assault formations, racing ahead of the main WAAAGH! to encircle Imperial defenders and cut off supply lines before the infantry arrived.',
      },
    ],
    strengths: [
      'Fastest Ork forces in the galaxy — unmatched vehicle and biker mobility',
      'Excellent at rapid encirclement and cutting off retreating enemies',
      'The red-paint WAAAGH! effect genuinely accelerates their vehicles',
      'Highly aggressive pursuit ensures enemies cannot escape once routed',
    ],
    weaknesses: [
      'Speed-obsession leads to reckless charges into prepared killzones',
      'Weaker in sustained attritional combat compared to Goffs',
      'Vehicle-dependent — vulnerable to anti-armour and terrain denial',
      'Internal rivalry over who has the fastest ride constantly causes disputes',
    ],
    color: '#CC2200',
    description:
      'The Evil Sunz are the speed-mad Ork clan who paint everything red — because everyone knows red ones go fasta. Their armies consist almost entirely of vehicles, Bikers, and anything else that can move at reckless speed. To an Evil Sunz Ork, the joy of battle is in the wind rushing past your face and the crunch of an enemy beneath your tracks. They form the fast-moving vanguard of major WAAAGH!s, racing ahead to encircle and pin the enemy before the main mass of greenskin infantry crashes into them.',
  },
  {
    id: 'bad_moons',
    name: 'Bad Moons',
    parentFaction: 'orks',
    leader: 'Warboss Snazzdakka (noted Bad Moon Warboss); Nazdreg Ug Urdgrub',
    baseLocation: 'Ultima Segmentum and Segmentum Solar fringes',
    baseX: 0.60,
    baseY: 0.46,
    combatDoctrine:
      'Wealth-backed firepower supremacy. Bad Moons have the fastest-growing teef (Ork teeth, the currency) and therefore the most money. They equip their forces with the best weapons available — Deffguns, Kannons, and Lootas — and bring overwhelming firepower to bear while showing off their wealth.',
    knownFor:
      'Being the wealthiest Ork clan by far. Their teeth grow faster than those of other Orks, making them naturally richer and better-equipped. Flash Gitz — mercenary Orks with outlandishly upgraded guns — are a Bad Moon staple.',
    personnel: [
      {
        name: 'Warboss Snazzdakka',
        role: 'Bad Moon Warboss on Urk',
        description:
          'Leader of the Bad Moons on the Ork homeworld of Urk. His yellow Battlewagon brigade was one of the most feared mobile forces on the planet until Ghazghkull Thraka outmanoeuvred him through sabotage and smoke, forcing him into the Great WAAAGH!.',
      },
      {
        name: 'Nazdreg Ug Urdgrub',
        role: 'Infamous Bad Moon Warboss and Fleet Admiral',
        description:
          'One of the most famous Bad Moon Warbosses of M41. Nazdreg teamed up with Ghazghkull Thraka to attack Armageddon, contributing his massive fleet and wealth of firepower to the Second War for Armageddon.',
      },
    ],
    battles: [
      {
        name: 'Second War for Armageddon — Bad Moon Firepower',
        date: '941.M41',
        description:
          'Nazdreg\'s Bad Moon fleet and ground forces contributed enormous firepower to Ghazghkull\'s WAAAGH!, engaging Imperial Navy vessels and providing supporting bombardment for the Goff infantry assaults on Armageddon\'s Hive Cities.',
      },
    ],
    strengths: [
      'Wealthiest clan — can field the best-equipped Ork armies in the galaxy',
      'Flash Gitz with Snazzguns provide exceptional firepower',
      'Can hire mercenaries and Freebooterz with ease',
      'Battlewagon brigades are among the most mobile armoured forces Orks can field',
    ],
    weaknesses: [
      'Arrogance from wealth creates internal friction and poor inter-clan relations',
      'Less close-combat focused than Goffs or Deathskulls',
      'Dependence on expensive equipment makes them harder to replace losses',
      'More interested in showing off than achieving tactical objectives',
    ],
    color: '#FFD700',
    description:
      'The Bad Moons are the wealthiest of the Ork clans, their natural advantage being faster-growing teeth — the universal Ork currency. This wealth lets them field the most lavishly equipped armies in the greenskin race: Lootas with salvaged heavy weapons, Flash Gitz with custom Snazzguns, and Battlewagon brigades that can break armoured lines with massed firepower. The Bad Moons are flash, loud, and rich, and they make sure everyone knows it — which makes every other Ork jealous of them.',
  },
  {
    id: 'blood_axes',
    name: 'Blood Axes',
    parentFaction: 'orks',
    leader: 'Various Kommandant-style Warbosses; no single unifying leader',
    baseLocation: 'Scattered — notable presence in Armageddon and surrounding systems',
    baseX: 0.57,
    baseY: 0.52,
    combatDoctrine:
      'Cunning military strategy, camouflage, and tactical retreat — concepts almost unheard of among Orks. Blood Axes have extensive contact with the Imperium of Man and have adopted human military concepts including tactics, uniforms, and the concept of "cover." They are the only Ork clan that regularly retreats strategically.',
    knownFor:
      'Being the most tactical and "un-Orky" of the clans. Other Orks distrust them for their Human-influenced ideas and use of camouflage, tactics, and retreating. Blood Axes are regarded with suspicion as being too cunning and too willing to deal with non-Orks.',
    personnel: [
      {
        name: 'Kaptin Badrukk',
        role: 'Freebooter Kaptin (Blood Axe-adjacent)',
        description:
          'Though technically a Freebooter, Badrukk represents the mercenary, deal-making style most associated with Blood Axes, willing to take pay from anyone and fight against almost anything for the right price.',
      },
    ],
    battles: [
      {
        name: 'Armageddon — Kommando Operations',
        date: '998.M41',
        description:
          'During the Third War for Armageddon, Blood Axe Kommandos infiltrated Imperial lines using camouflage and misdirection — tactics no other Ork clan would consider — to destroy supply lines, assassinate commanders, and create chaos before the main Goff assault.',
      },
    ],
    strengths: [
      'Only Ork clan with genuine tactical flexibility including strategic retreat',
      'Kommandos excel at infiltration, sabotage, and ambush',
      'Regular dealings with non-Orks makes them better at coalition warfare',
      'Cover use and camouflage makes them harder to kill than typical Orks',
    ],
    weaknesses: [
      'Other Ork clans distrust them, limiting their ability to build large WAAAGH!s alone',
      'Tactical sophistication slows the raw WAAAGH! energy that makes Ork armies devastating',
      'Smaller typical mob sizes than Goff or Evil Sunz armies',
      'Regarded as "un-Orky" which undermines their leadership authority among other greenskins',
    ],
    color: '#4A3520',
    description:
      'The Blood Axes are the most unusual of the Ork Great Clans — they actually use tactics. After extensive contact with the Imperium of Man, Blood Axes have absorbed human military concepts like camouflage, tactical retreat, and strategic command, concepts that other Orks find deeply suspicious and frankly un-Orky. Their Kommando squads are the finest infiltrators the greenskin race produces, capable of slipping through Imperial lines to cause devastation before a frontal assault. Other Orks tolerate their presence, but never quite trust them.',
  },
  {
    id: 'deathskulls',
    name: 'Deathskulls',
    parentFaction: 'orks',
    leader: 'Dregmek Blitzkart (notable Deathskulls Warlord); various clan leaders',
    baseLocation: 'Widespread looting expeditions throughout the galaxy',
    baseX: 0.63,
    baseY: 0.35,
    combatDoctrine:
      'Looting, scavenging, and battlefield salvage. Deathskulls are the great recyclers of the Ork race — they take anything not nailed down and incorporate it into their arsenal. Their lucky blue warpaint is a core part of their identity, and they field a chaotic assortment of cobbled-together weapons and vehicles.',
    knownFor:
      'Being the Ork clan most obsessed with looting and salvage. They will loot from enemies, allies, and each other mid-battle. Their blue warpaint is considered supremely lucky. They despise vehicles with a specialist\'s hatred — because vehicles can be looted.',
    personnel: [
      {
        name: 'Dregmek Blitzkart',
        role: 'Warlord of the Deathskulls',
        description:
          'A cobbled-together Deathskulls Warlord who led his clan on Urk until challenged by the young Ghazghkull Thraka. In the confrontation, Dregmek\'s enormous Kombi-weapon malfunctioned, and Ghazghkull walked through the fire unharmed — an event interpreted as divine favour.',
      },
    ],
    battles: [
      {
        name: 'WAAAGH! Ghazghkull — Assimilation of Urk Clans',
        date: 'Pre-998.M41',
        description:
          'Dregmek\'s Deathskulls were the first clan on Urk to be approached by the young Ghazghkull. When Dregmek\'s weapons failed to stop him, the Deathskulls interpreted it as a sign from Gork and Mork and fell in line behind the Great Warboss.',
      },
    ],
    strengths: [
      'Self-replenishing arsenal — can equip an army from battlefield salvage alone',
      'Blue warpaint provides genuine luck via the WAAAGH! field',
      'Innovative weapon configurations from salvaged parts',
      'Excellent Mekboys who can fix and modify almost any technology',
      'Highly adaptive — army composition changes based on what they have looted',
    ],
    weaknesses: [
      'Will stop mid-battle to loot — difficult to maintain discipline',
      'Cobbled-together equipment is unreliable and prone to spectacular failure',
      'Other Orks don\'t trust them around their belongings (with good reason)',
      'Less martial honour than Goffs or Snakebites — seen as thieves',
    ],
    color: '#2255AA',
    description:
      'The Deathskulls are the great scavengers and looters of the Ork race, their armies assembled from whatever they could steal, salvage, or snatch from the battlefield. Their blue warpaint is a symbol of their extraordinary luck — a fortune that seems to be genuine, given how often they walk away from situations that would kill other Orks. They are despised by other clans as thieves but tolerated because their Mekboys can fix almost anything. A Deathskulls army is unique every battle: a chaotic assortment of cobbled-together weapons, looted vehicles, and stolen ammunition.',
  },
  {
    id: 'snakebites',
    name: 'Snakebites',
    parentFaction: 'orks',
    leader: 'Warboss Grudbolg (noted Snakebite leader); traditional Warchief structure',
    baseLocation: 'Primitive Ork worlds across Ultima and Tempestus Segmentums',
    baseX: 0.65,
    baseY: 0.60,
    combatDoctrine:
      'Traditional Ork warfare using boar cavalry, squigs, and minimal technology. Snakebites shun advanced weaponry in favour of traditional melee arms, beast-riding, and the raw endurance that comes from ritual snake-biting (which grants Ork-like resilience even to Grotz).',
    knownFor:
      'Being the most traditionalist of the Ork clans, rejecting the obsession with technology that defines other clans. They ride giant boars into battle, keep squigs as weapons, and are considered primitive even by Ork standards — which they wear as a badge of pride.',
    personnel: [
      {
        name: 'Warboss Grudbolg',
        role: 'Snakebite Warboss on Urk',
        description:
          'A scarred old Snakebite monster, Grudbolg required Ghazghkull to decapitate him twice before conceding defeat. Even after losing his head (twice), his body kept fighting — testimony to the extraordinary toughness of Snakebite warriors.',
      },
    ],
    battles: [
      {
        name: 'Assimilation into WAAAGH! Ghazghkull',
        date: 'Pre-998.M41',
        description:
          'Ghazghkull had to fight for a full bloody week to subdue the Snakebites under Grudbolg. The Warboss had to be decapitated twice before accepting defeat, and even then Ghazghkull had to fight through the entire Nobz mob before the clan pledged loyalty.',
      },
    ],
    strengths: [
      'Extraordinary resilience — rituals and snake toxins make warriors nearly impervious to pain',
      'Beast cavalry creates a terrifying, unconventional assault force',
      'Self-sufficient — no dependency on fuel or advanced technology',
      'Massive squig beasts serve as living artillery and heavy assault units',
      'Immunity to poison and disease from their snake-biting rituals',
    ],
    weaknesses: [
      'Inferior firepower compared to other clans',
      'Reluctance to adopt technology places them at a disadvantage against armoured enemies',
      'Slower advance than vehicle-mounted clans',
      'Seen as primitive even by other Orks, reducing their political influence in a WAAAGH!',
    ],
    color: '#5C8A3C',
    description:
      'The Snakebites are the most traditionalist of the Ork Great Clans, viewing the obsession with technology shared by other clans as a weakness of character. They ride monstrous Ork boars into battle, wield traditional melee weapons, and practise the ritual of snake-biting — injecting Squig venom into themselves to build extraordinary toughness. Considered primitive even among greenskins, the Snakebites are in fact extraordinarily resilient warriors whose beast cavalry and sheer endurance make them formidable in any sustained engagement.',
  },
];

// ============================================================
// AELDARI CRAFTWORLDS
// Craftworlds travel the galaxy but have traditional locations
// ============================================================

export const aeldariCraftworlds: SubFaction[] = [
  {
    id: 'ulthwe',
    name: 'Craftworld Ulthwé',
    parentFaction: 'eldar',
    leader: 'High Farseer Eldrad Ulthran (de facto; now with Ynnari); Council of Seers',
    baseLocation: 'Edge of the Eye of Terror, Segmentum Obscurus',
    baseX: 0.40,
    baseY: 0.30,
    combatDoctrine:
      'Psychic dominance and prophetic manipulation. Ulthwé fields the largest number of Warlocks and Farseers of any craftworld, using superior foresight to shape battlefields before combat begins. Their Black Guardians are elite standing armies — a rarity among craftworlds. Operations are driven by the Seer Council\'s visions.',
    knownFor:
      'Proximity to the Eye of Terror amplifies their psychic abilities but subjects them to constant daemonic threat. They covertly manipulate other races\' conflicts to benefit the Aeldari. High Farseer Eldrad Ulthran is the greatest living Farseer among the Asuryani.',
    personnel: [
      {
        name: 'Eldrad Ulthran',
        role: 'High Farseer',
        description:
          'The mightiest and most ancient Farseer of the Asuryani — arguably the most gifted psyker of his race since the Fall. He has guided Ulthwé for over ten thousand years, secretly manipulating galactic events to preserve the Aeldari. He ignited the Second War for Armageddon, warned Fulgrim before the Horus Heresy, and partially awakened the Aeldari death god Ynnead. Now banished from Ulthwé for making decisions for the entire species, he walks with the Ynnari.',
      },
      {
        name: 'Iyanna Arienal',
        role: 'Spiritseer',
        description:
          'The "Angel of Iyanden" — a noted Spiritseer who has worked alongside Ulthwé forces on multiple occasions, using her gifts to commune with the dead in the Infinity Circuit.',
      },
    ],
    battles: [
      {
        name: 'Igniting the Second War for Armageddon',
        date: '941.M41',
        description:
          'Eldrad Ulthran secretly orchestrated events to draw the Ork WAAAGH! of Ghazghkull toward Armageddon rather than toward an Aeldari world, sacrificing 10,000 Imperial lives to save a larger number of Asuryani. Considered one of his most consequential and controversial acts.',
      },
      {
        name: 'Battle of Port Demesnus',
        date: '999.M41',
        description:
          'Eldrad led the Crystal Seers and their allies in a ritual at the Battle of Port Demesnus — the event that partially awakened the Aeldari god of the dead, Ynnead, for the first time. This fractured the Aeldari consensus and led to the creation of the Ynnari.',
      },
      {
        name: 'Defence against Eye of Terror Daemonic Incursions',
        date: 'Ongoing, M41',
        description:
          'Ulthwé\'s position at the Eye of Terror requires constant vigilance against daemonic incursions. The craftworld\'s Seer Council has fought off hundreds of Chaos assaults over the millennia, always guided by the prophetic wisdom of Eldrad.',
      },
    ],
    strengths: [
      'Greatest concentration of Farseers and Warlocks of any craftworld',
      'Prophetic foreknowledge allows unparalleled battle preparation',
      'Black Guardians are the finest standing Aeldari infantry force',
      'Proximity to the Eye enhances psychic power beyond normal craftworld levels',
      'Massive intelligence network spanning the entire galaxy',
    ],
    weaknesses: [
      'Constant daemonic pressure from the Eye of Terror strains resources',
      'Proximity to the Eye makes the craftworld itself vulnerable to Chaos corruption',
      'Eldrad\'s banishment weakened the Seer Council\'s cohesion',
      'Their covert manipulations make them distrusted by other races and craftworlds',
    ],
    color: '#1A1A2E',
    description:
      'Ulthwé is trapped in the gravitational shadow of the Eye of Terror, orbiting the great Warp rift that threatens to consume the galaxy. This proximity has both cursed and blessed the craftworld — their Farseers and Warlocks are the most powerful of any craftworld, their psychic sight sharpened by millennia of exposure to the Warp\'s energies. Led for ten thousand years by High Farseer Eldrad Ulthran, Ulthwé has covertly shaped galactic history, sacrificing other races\' futures to ensure the Aeldari\'s survival.',
  },
  {
    id: 'biel_tan',
    name: 'Craftworld Biel-Tan',
    parentFaction: 'eldar',
    leader: 'The Seer Council of Biel-Tan; Avatar of Kaela Mensha Khaine',
    baseLocation: 'Galactic south — Segmentum Tempestus region',
    baseX: 0.50,
    baseY: 0.65,
    combatDoctrine:
      'Aggressive xenocide and total war. Biel-Tan fields the most Aspect Warriors of any craftworld, believing that the ancient Aeldari Empire can be reborn through the annihilation of lesser races that have "usurped" Aeldari worlds. They field Aspect Warriors in overwhelming numbers and are always looking to reclaim Maiden Worlds.',
    knownFor:
      'Being the most martial and aggressive craftworld. Their world-rune means "Rebirth of Ancient Days." They formed a long alliance with Iyanden to purge Chaos and Orks from the galaxy, and famously defeated ten Space Marine Chapters and two Sector Fleets simultaneously at the Battle of Rasilena. Shattered during the Fracture of Biel-Tan by daemonic assault and the partial awakening of Ynnead.',
    personnel: [
      {
        name: 'Yvraine',
        role: 'Daughter of Shades; High Priestess of the Ynnari',
        description:
          'A former Biel-Tan Aspect Warrior whose soul was shattered in the gladiatorial arenas of Commorragh. She was resurrected by the partially-awakened god Ynnead during the Night of Revelations and became the first prophet of the Ynnari. Her actions during the Fracture of Biel-Tan saved the craftworld from complete destruction.',
      },
      {
        name: 'The Visarch',
        role: 'Sword of Ynnead, Yvraine\'s champion',
        description:
          'Yvraine\'s silent guardian, once a Biel-Tan Exarch who gave up his name and identity to serve Ynnead as the Visarch — "The Sword of Ynnead." He is among the most skilled blade-wielders in the galaxy.',
      },
    ],
    battles: [
      {
        name: 'Battle of Rasilena',
        date: 'M41',
        description:
          'Biel-Tan forces single-handedly defeated ten Astartes Chapters and two entire Imperial Sector Fleets that had invaded Aeldari space — a testament to the craftworld\'s extraordinary military power at its peak.',
      },
      {
        name: 'Fracture of Biel-Tan',
        date: '999.M41',
        description:
          'During the 13th Black Crusade, a daemonic alliance of Slaanesh and Khorne forces assaulted Biel-Tan. The Masque of Slaanesh polluted the Infinity Circuit. The craftworld was saved only by the intervention of Yvraine and the Ynnari, but was shattered — the craftworld itself broke apart, its survivors scattered.',
      },
    ],
    strengths: [
      'Largest number of Aspect Warriors of any craftworld — maximum warrior specialisation',
      'Uncompromising martial culture produces the galaxy\'s finest Aeldari fighters',
      'Willing to take battlefield risks other craftworlds refuse — All or Nothing',
      'Chamber of Heroes allows consultation of fallen warriors\' spirits',
    ],
    weaknesses: [
      'Fractured after the Battle of Biel-Tan — massively reduced operational strength',
      'Xenocidal philosophy alienates potential allies including other Aeldari craftworlds',
      'Rigid martial code prevents adaptation to unconventional situations',
      'Lost former partner Iyanden over philosophical differences, weakening both',
    ],
    color: '#1A5C1A',
    description:
      'Biel-Tan is the most militant of the Aeldari craftworlds, consumed by the dream of restoring the ancient Aeldari Empire through the destruction of the lesser races that now inhabit former Aeldari space. Their world-rune means "Rebirth of Ancient Days" and they take that name seriously — relentlessly purging Orks and Humans from Maiden Worlds and Exodite colonies. At their height they could defeat Imperial fleets ten Chapters strong. The Fracture of Biel-Tan shattered the craftworld itself, scattering the survivors but also birthing the Ynnari and their prophet Yvraine.',
  },
  {
    id: 'saim_hann',
    name: 'Craftworld Saim-Hann',
    parentFaction: 'eldar',
    leader: 'Wild Rider Chieftains; Council of Wild Rider Clans',
    baseLocation: 'Segmentum Obscurus / border with Segmentum Solar',
    baseX: 0.44,
    baseY: 0.35,
    combatDoctrine:
      'Lightning-fast jetbike assaults and hit-and-run warfare. Saim-Hann is organised into independent Wild Rider Clans, each led by a chieftain who paints their face with hot blood on the eve of battle. They strike fast, pull back beyond reach, and strike again — the "serpent strike" doctrine. Clan loyalty is supreme, and clans may go to war independently without the full craftworld\'s consent.',
    knownFor:
      'The "wild" craftworld, considered primitive and honour-bound compared to more sophisticated Aeldari. Their Wild Rider Clans are the finest jetbike cavalry in the galaxy, their attacks so swift that enemies cannot properly respond before they withdraw. They left the Aeldari Empire before the Fall, making them the oldest surviving craftworld in terms of independence.',
    personnel: [
      {
        name: 'Nuadhu Fireheart',
        role: 'Wild Rider Chief',
        description:
          'One of the most renowned Wild Rider Chieftains of Saim-Hann, Nuadhu is famous for leading his clan in strikes so swift that Imperial tacticians initially believed they were fighting phantoms.',
      },
    ],
    battles: [
      {
        name: 'Defence against Nurgle Invasion',
        date: 'M41',
        description:
          'When a Wild Rider Clan was overwhelmed by a Nurgle invasion that corrupted their territory, Saim-Hann expelled the entire clan rather than risk the corruption spreading. The expelled clan was later permitted to find sanctuary elsewhere — a rare act of mercy that speaks to the conflict between pride and pragmatism.',
      },
    ],
    strengths: [
      'Unparalleled jetbike cavalry — the fastest Aeldari forces on the battlefield',
      'Hit-and-run tactics make them nearly impossible to pin down',
      'Independent clan structure allows rapid mobilisation without political consensus',
      'Ancient warrior traditions produce highly skilled individual fighters',
    ],
    weaknesses: [
      'Clan independence means unified strategy is difficult to achieve',
      'Seen as unsophisticated by other craftworlds — less psychic and seer capability',
      'Pride and honour codes lead them into unnecessary conflicts',
      'Lighter armoured forces are vulnerable to sustained firepower',
    ],
    color: '#CC1111',
    description:
      'Saim-Hann is the "wild" Aeldari craftworld, a confederation of fiercely independent warrior clans organised around the jetbike-mounted Wild Riders. Where other craftworlds deliberate, the clans of Saim-Hann act — launching jetbike assaults with the speed of a striking serpent, withdrawing before the enemy can respond, and striking again from an unexpected angle. Considered primitive and honour-bound by more sophisticated Aeldari, the people of Saim-Hann are nonetheless among the greatest individual warriors of their species, their pride as fierce as their attacks.',
  },
  {
    id: 'iyanden',
    name: 'Craftworld Iyanden',
    parentFaction: 'eldar',
    leader: 'Yriel of Iyanden (Prince); Seer Council; Spiritseers',
    baseLocation: 'Eastern Fringe — Ultima Segmentum',
    baseX: 0.82,
    baseY: 0.42,
    combatDoctrine:
      'Wraith-construct armies led by Spiritseers. Once the most populous craftworld, Iyanden was devastated by Hive Fleet Kraken, losing four out of five of their people. They now rely heavily on Ghost Warriors — souls of the dead recalled from the Infinity Circuit to animate Wraithlords, Wraithguard, and Wraithknights. Their armies are led by the living but fought mostly by the dead.',
    knownFor:
      'The "ghost craftworld" — haunted by its dead. They fought and won against Hive Fleet Kraken but at such devastating cost that they became permanently dependent on their Wraith constructs. The memory of the Tyranid invasion shapes every decision made on Iyanden.',
    personnel: [
      {
        name: 'Prince Yriel of Iyanden',
        role: 'Admiral and War Leader',
        description:
          'Once the greatest admiral of Iyanden, Yriel was exiled after refusing to protect an Exodite world during a critical moment. He returned when the craftworld was dying under Hive Fleet Kraken\'s assault and wielded the Spear of Twilight — a cursed weapon that drains his life — to drive off the Tyranid Hive Tyrant. Resurrected by Yvraine after dying from the spear\'s curse.',
      },
      {
        name: 'Mehlendri Silversoul',
        role: 'Senior Spiritseer',
        description:
          'One of the most powerful Spiritseers of Iyanden, Mehlendri communes with the dead in Iyanden\'s Infinity Circuit and coordinates the vast Wraith armies that now make up most of the craftworld\'s fighting strength.',
      },
    ],
    battles: [
      {
        name: 'Devastation of Iyanden — Hive Fleet Kraken',
        date: '992.M41',
        description:
          'Hive Fleet Kraken assaulted Iyanden, breaching the outer defences and tearing through the craftworld itself. Four out of five of all Iyanden\'s people were killed. The craftworld was saved only when Prince Yriel returned from exile and slew the Hive Tyrant leading the assault, using the cursed Spear of Twilight. The pyrrhic victory left Iyanden a shadow of its former self.',
      },
      {
        name: 'WAAAGH! Rekkfist Invasion',
        date: 'Post-992.M41',
        description:
          'Still recovering from the Tyranid assault, Iyanden was invaded by WAAAGH! Rekkfist. Overrun by the Orks, they were saved by the unexpected arrival of Dark Eldar from the Kabal of the Wraithkind who emerged from the Webway to drive off the greenskins — for their own inscrutable reasons.',
      },
    ],
    strengths: [
      'Wraith constructs are devastatingly powerful in close and medium-range combat',
      'Dead warriors can be recalled to fight again — effectively immortal army pool',
      'Spiritseer abilities allow communication with and direction of Wraith forces',
      'Exceptional fleet — Iyanden has always maintained a powerful naval arm',
    ],
    weaknesses: [
      'Desperately low living population — every mortal death is catastrophic',
      'Wraith constructs are slower and less responsive than living warriors',
      'Dragging souls from the Infinity Circuit disrupts the dead\'s rest — ethically fraught',
      'Still recovering from Hive Fleet Kraken — reduced strategic capacity',
      'Dependent on Spiritseers to coordinate Wraith forces effectively',
    ],
    color: '#FFD700',
    description:
      'Once the most populous and prosperous of the Aeldari craftworlds, Iyanden was nearly destroyed by Hive Fleet Kraken in 992.M41. Four in five of their people died in that catastrophic assault, leaving the craftworld dependent on their honoured dead — the souls of fallen warriors recalled from the Infinity Circuit to animate Wraith constructs. Now Iyanden\'s armies are mostly armies of ghosts: Wraithguard, Wraithlords, and Wraithknights fighting under the guidance of Spiritseers, the living vastly outnumbered by the honoured dead they command.',
  },
  {
    id: 'alaitoc',
    name: 'Craftworld Alaitoc',
    parentFaction: 'eldar',
    leader: 'Farseer Eldorath Starbane; rotating Seer Council',
    baseLocation: 'Eastern Ultima Segmentum — frontier of explored space',
    baseX: 0.80,
    baseY: 0.35,
    combatDoctrine:
      'Stealth, misdirection, and precision killing at range. Alaitoc fields more Rangers and Pathfinders than any other craftworld — elite snipers and infiltrators who can pick apart an enemy force without revealing themselves. Their strict adherence to the Path System produces more Exarchs than other craftworlds. Enemies describe fighting Alaitoc as "hunting ghosts."',
    knownFor:
      'Producing the galaxy\'s finest Rangers and Pathfinders ("Starstriders"). Their zealous attitude toward the Path System drives many citizens to become Outcasts, who paradoxically become the craftworld\'s greatest intelligence-gathering asset. They have sent agents further across the galaxy than any other craftworld.',
    personnel: [
      {
        name: 'Farseer Eldorath Starbane',
        role: 'Senior Farseer',
        description:
          'The greatest Farseer of Alaitoc at the time of the Defence of Betalis III. Starbane was instrumental in the alliance with the rediscovered Craftworld Mymeara, and led allied forces on Betalis III to recover the Phoenix Lord Irillyth\'s armour.',
      },
      {
        name: 'Illic Nightspear',
        role: 'Master Pathfinder',
        description:
          'The greatest Pathfinder of Alaitoc, Illic Nightspear is a legendary sniper who has roamed the galaxy for centuries. His custom longrifle, Voidbringer, can kill at distances that seem impossible even by Aeldari standards.',
      },
      {
        name: 'Maugan Ra',
        role: 'Phoenix Lord of the Dark Reapers',
        description:
          'The Phoenix Lord of the Dark Reapers Aspect Shrine aided in the defence of Alaitoc against an Imperial invasion, standing alongside Baharroth and Karandras to hold back the Astra Militarum assault.',
      },
    ],
    battles: [
      {
        name: 'Imperial Invasion of Alaitoc',
        date: 'M41',
        description:
          'After Aeldari pirates attacked Imperial shipping, the Imperium launched a massive punitive assault on Alaitoc. Despite Imperial forces penetrating deep into the craftworld, the Farseers had foreseen the defeat of the invasion. Phoenix Lords Baharroth, Maugan Ra, and Karandras helped drive back the Astartes, and the attack ultimately failed.',
      },
      {
        name: 'Defence of Betalis III',
        date: '894.M41',
        description:
          'Allied Alaitoc and Mymearan forces, along with Corsairs from the Void Dragons, Sky Raiders, and Sunblitz Brotherhood, assaulted the Ice World of Betalis III to recover the armour of Phoenix Lord Irillyth before it could be desecrated by Imperial miners.',
      },
    ],
    strengths: [
      'Best Rangers and Pathfinders of any craftworld — elite snipers and infiltrators',
      'Extensive intelligence network spanning the eastern galactic fringe',
      'High Exarch density creates exceptional Aspect Warrior specialists',
      'Enemies struggle to locate and engage forces that fight like phantoms',
    ],
    weaknesses: [
      'Strict Path System alienates many citizens who become Outcasts',
      'Ranger dependence means less direct combat mass than warrior-focused craftworlds',
      'Relations with the Imperium are particularly hostile due to piracy associations',
      'Deep frontier location means slower response from allied craftworlds',
    ],
    color: '#1A3A8B',
    description:
      'Alaitoc is the craftworld of shadows and long rifles, situated far out on the eastern frontier of the galaxy. Their zealous adherence to the Path System drives many citizens to become Rangers and Pathfinders — wandering Outcasts who nevertheless remain loyal to Alaitoc and serve as its eyes and ears across the galaxy. No craftworld has more Ranger-class warriors, and no enemy has successfully engaged Alaitoc forces in pitched battle without suffering catastrophic casualties. Their armies fight like ghosts: invisible, patient, and lethal.',
  },
  {
    id: 'mymeara',
    name: 'Craftworld Mymeara',
    parentFaction: 'eldar',
    leader: 'Unnamed Farseer of Mymeara; Council of Seers',
    baseLocation: 'Hidden in the Webway — near Alaitoc, Eastern Ultima Segmentum',
    baseX: 0.82,
    baseY: 0.33,
    combatDoctrine:
      'Stealth and swift destruction using the unique Shadow Spectres Aspect Warriors — heavy weapon-armed jump infantry who combine firepower with extreme mobility. Mymeara hides from the galaxy in the Webway, striking suddenly and withdrawing before a response can be organised. Their forces are small but precise.',
    knownFor:
      'Being a "lost" craftworld that spent millennia hidden in the Webway, avoiding contact with other Aeldari after some ancient trauma. Rediscovered by Alaitoc Rangers in M41. Home of the Shadow Spectres Aspect Shrine and Phoenix Lord Irillyth, whose armour was recovered from the ice world of Betalis III.',
    personnel: [
      {
        name: 'Irillyth',
        role: 'Phoenix Lord of the Shadow Spectres',
        description:
          'A disciple of Asurmen, Irillyth founded the Shadow Spectres shrine on Mymeara after receiving a vision of doom. He led a great war host to the distant world of Bethalmae to destroy a future threat to Mymeara, but never returned. His armour was discovered on the ice world of Betalis III in M41 and recovered by allied Mymearan and Alaitoc forces, allowing his resurrection.',
      },
    ],
    battles: [
      {
        name: 'Battle of Betalis III',
        date: '894.M41',
        description:
          'Allied Mymearan and Alaitoc forces, supported by Corsairs, assaulted the Imperial Ice World of Betalis III to recover Irillyth\'s armour from a cave system beneath the Aresta IV mining complex. Imperial forces were fought to a standstill across the icy Tormus Delta while the Mymearan Farseer retrieved their Phoenix Lord\'s remains.',
      },
    ],
    strengths: [
      'Shadow Spectres provide unique heavy firepower + jump infantry combination',
      'Hidden Webway position makes the craftworld itself nearly impossible to find',
      'Extreme stealth and surprise attack capability',
      'Access to Alaitoc\'s broader intelligence network through their alliance',
    ],
    weaknesses: [
      'Very small population compared to major craftworlds',
      'Limited military strength — cannot sustain a major campaign alone',
      'Isolation in the Webway means slower response to galactic threats',
      'Shadow Spectres Aspect Shrine was nearly extinct before Irillyth\'s recovery',
    ],
    color: '#3A6B8A',
    description:
      'Mymeara is the enigmatic "lost" craftworld — a survivor of some ancient catastrophe that chose to hide in the depths of the Webway rather than remain in contact with other Aeldari. Rediscovered by Alaitoc Rangers in M41, Mymeara emerged cautiously into a changed galaxy, forming an alliance with Alaitoc based on their cultural similarities. Their unique Shadow Spectres — heavy weapon-armed jump infantry of unmatched firepower — and the recovery of their Phoenix Lord Irillyth give them renewed hope for the future, even as a much-diminished people.',
  },
];

// ============================================================
// DRUKHARI KABALS, WYCH CULTS & HAEMONCULUS COVENS
// All located in Commorragh (Webway — no fixed real-space position)
// Represented in Segmentum Solar (raids emanate from Webway portals)
// ============================================================

export const drukhari: SubFaction[] = [
  {
    id: 'kabal_black_heart',
    name: 'Kabal of the Black Heart',
    parentFaction: 'dark_eldar',
    leader: 'Asdrubael Vect, Supreme Overlord of Commorragh',
    baseLocation: 'High Commorragh, the Dark City (Webway)',
    baseX: 0.50,
    baseY: 0.50,
    combatDoctrine:
      'Supreme political manipulation and overwhelming force. Vect uses the Black Heart as a political instrument, engineering situations where rivals destroy each other while his forces move in to mop up. On the battlefield, they use "Agents of Vect" — the power to manipulate fate itself — to deny enemies any advantage. Raids are meticulous, maximising slave capture and psychological terror.',
    knownFor:
      'Being the supreme power in Commorragh — the most powerful Drukhari Kabal in existence. Asdrubael Vect rose from slavery to become the most devious being in the galaxy. He is believed to have personally witnessed the Fall of the Aeldari, making him possibly older than 10,000 years. He invented the Kabalite system of governance.',
    personnel: [
      {
        name: 'Asdrubael Vect',
        role: 'Supreme Overlord of Commorragh; Archon of the Black Heart',
        description:
          'Born a slave in Commorragh, Vect clawed his way to absolute supremacy over the Dark City through unmatched cunning and murderous ambition. He founded the Kabal of the Black Heart in M32 — the first organisation to openly call themselves "Dark Eldar" — and manipulated the Imperium\'s own forces into destroying rival noble houses during a Commorragh invasion. He faked his own death to purge usurpers and fights from atop his Dais of Destruction using Obsidian Orbs that steal enemy souls to heal his wounds.',
      },
    ],
    battles: [
      {
        name: 'War of the Sun and Moon — Rise to Power',
        date: 'M35',
        description:
          'When the Solar Cults controlling Commorragh\'s stolen suns declared war on the noble houses, Vect\'s Black Heart played both sides, ultimately emerging as the dominant power after the noble houses were destroyed. The Black Heart became the first true Kabal.',
      },
      {
        name: 'Commorragh Invasion — Imperial Purge',
        date: '932.M35',
        description:
          'Vect engineered an Imperial Space Marine invasion of Commorragh to destroy the rival noble houses. When the Imperials were finally repelled, the noble houses\' power had been shattered — and Vect\'s Kabal had replaced them as the supreme rulers of the Dark City.',
      },
      {
        name: 'The Great Wake',
        date: 'M42',
        description:
          'After faking his own death to lure out usurpers, Vect staged a spectacular return — slaughtering his rivals in the arenas and re-establishing absolute dominance over Commorragh in a massacre that became known as the Great Wake.',
      },
    ],
    strengths: [
      'Absolute political dominance over Commorragh — all other factions answer to Vect ultimately',
      '"Agents of Vect" stratagem is the most powerful political tool in Drukhari warfare',
      'Vect\'s unmatched intelligence can anticipate virtually any gambit',
      'Largest Kabal — near-infinite resources drawn from the Dark City\'s tribute',
      'Soul-stealing technology allows Vect to heal in combat',
    ],
    weaknesses: [
      'Vect\'s absolute power creates resentment — constant conspiracy against him',
      'Vect\'s personal style is more manipulation than direct force — vulnerable to straightforward overwhelming assault',
      'Overconfidence born from millennia of absolute rule',
      'The Ynnari represent an ideological challenge Vect cannot easily crush directly',
    ],
    color: '#0D0D0D',
    description:
      'The Kabal of the Black Heart is the supreme power in Commorragh — the Dark City of the Drukhari — and through it, Asdrubael Vect is the undisputed ruler of the Drukhari species. Born a slave, Vect has spent over ten thousand years accumulating power through a talent for cunning that rivals even Tzeentch. His Kabal is simultaneously a military force, an intelligence agency, and a political machine, operating on every level of Commorrite society. No one has ever successfully challenged Vect and lived to speak of it.',
  },
  {
    id: 'kabal_poisoned_tongue',
    name: 'Kabal of the Poisoned Tongue',
    parentFaction: 'dark_eldar',
    leader: 'Lady Aurelia Malys, Archon',
    baseLocation: 'Commorragh (Webway); operates throughout the galaxy via Webway portals',
    baseX: 0.50,
    baseY: 0.51,
    combatDoctrine:
      'Assassination, counterintelligence, infiltration, and poisoning. The Poisoned Tongue specialises in surgical strikes that remove key leaders and sow confusion before a main attack. Their poison weapons are the most refined in Commorragh. Lady Malys uses deception and misdirection so effectively that enemies never understand her true objectives until it is too late.',
    knownFor:
      'Being Commorragh\'s supreme masters of political intrigue and assassination. Lady Malys is Vect\'s most dangerous rival — and former consort. She replaced her own heart with a crystal shard given to her by a Chaos entity, making her immune to psychic powers. She is described as the "Starscream" of the Drukhari — constantly scheming to outlast and outmanoeuvre even Vect himself.',
    personnel: [
      {
        name: 'Lady Aurelia Malys',
        role: 'Archon of the Kabal of the Poisoned Tongue',
        description:
          'Former consort of Asdrubael Vect, Lady Malys was cast out of the Black Heart and made a bargain with a mysterious entity (widely believed to be a C\'tan or a fragment of the Deceiver) — trading her heart for a crystal that granted her immunity to psychic powers and unfathomable cunning. She reclaimed control of her Kabal, became patron of Yvraine\'s rise, and is possibly the only being in Commorragh capable of outmanoeuvring Vect long-term. She escaped Vect\'s Great Wake purge.',
      },
    ],
    battles: [
      {
        name: 'Rise of the Ynnari — Patronage of Yvraine',
        date: '999.M41',
        description:
          'Lady Malys acted as patron to Yvraine\'s rise within the Drukhari before the Night of Revelations. Her motivations remain unclear even to Vect, which is exactly how she prefers it — her backing helped the Ynnari gain crucial allies without triggering an immediate response from the Black Heart.',
      },
    ],
    strengths: [
      'Finest poison weapons in Commorragh — poisons that can bypass nearly any protection',
      'Lady Malys\' crystal heart makes her immune to all psychic powers',
      'Unmatched counterintelligence — the Kabal is nearly impossible to infiltrate',
      'Redeployment ability allows forces to shift across the battlefield mid-engagement',
      'Alliance-building across Drukhari, Craftworld, and Harlequin factions',
    ],
    weaknesses: [
      'Smaller than the Black Heart — cannot match Vect in raw force',
      'Lady Malys\' plans are long-term and indirect — slower to produce results',
      'Dependence on poison weapons means adversaries with immunities are problematic',
      'Constant cat-and-mouse with Vect drains resources',
    ],
    color: '#003366',
    description:
      'The Kabal of the Poisoned Tongue is led by Lady Aurelia Malys — former consort of Asdrubael Vect and possibly the only Drukhari cunning enough to consistently outmanoeuvre him. Having replaced her own heart with a crystal shard from a bargain with an unknown entity, Malys is immune to psychic powers and possessed of a tactical mind that even Vect\'s intelligence network struggles to predict. Her Kabal specialises in assassination, intrigue, and the finest poison weaponry in the Dark City — tools she uses to advance an agenda that stretches across centuries.',
  },
  {
    id: 'kabal_obsidian_rose',
    name: 'Kabal of the Obsidian Rose',
    parentFaction: 'dark_eldar',
    leader: 'Archon Yllithian (noted leader); succession of perfectionists',
    baseLocation: 'Commorragh (Webway); Eastern Segmentum raids',
    baseX: 0.50,
    baseY: 0.52,
    combatDoctrine:
      'Weapons-quality supremacy and extended-range devastation. The Obsidian Rose are perfectionists who manufacture — and use — the finest weapons in Commorragh. Their ranged weapons are upgraded to function at extreme distances and with unmatched precision. They are the foremost weapons manufacturers of Commorragh, and their warriors are always the best-armed on any battlefield.',
    knownFor:
      'Being the weapons-manufacturing powerhouse of the Drukhari — the "Iron Hands / Salamanders of the dark eldar" in terms of weapons quality. Every other Kabal buys from the Obsidian Rose. Their perfectionist philosophy means failure in any operation is punishable by death at the hands of one\'s own comrades.',
    personnel: [
      {
        name: 'Archon Yllithian',
        role: 'Former Archon; notable Obsidian Rose leader',
        description:
          'One of the noted Archons of the Obsidian Rose, Yllithian was involved in plots against Asdrubael Vect during the era following the Fracture of Biel-Tan. His fate after the Great Wake is unclear.',
      },
    ],
    battles: [
      {
        name: 'Weapons Supply Operations',
        date: 'Ongoing, M41',
        description:
          'The Obsidian Rose conduct raids not merely for slaves but to acquire raw materials and technology from across the galaxy to enhance their manufacturing operations. Their raids frequently target Imperial forge worlds and mechanised forces for their advanced materials.',
      },
    ],
    strengths: [
      'Best weapons quality in Commorragh — extended range and improved wounding',
      'Sell weapons to all other Kabals — financially dominant',
      'Warriors equipped to a standard unmatched by any rival Kabal',
      'Perfectionist philosophy drives continuous improvement in tactics and equipment',
    ],
    weaknesses: [
      'Perfectionism leads to execution of own warriors for perceived failures',
      'Less politically dominant than Black Heart or Poisoned Tongue',
      'Manufacturing dependency means raids must continuously supply materials',
      'Selling weapons to all Kabals means their equipment advantages are partially shared',
    ],
    color: '#8B0000',
    description:
      'The Kabal of the Obsidian Rose are the weapons-masters of Commorragh — perfectionists who manufacture and wield the finest armaments in the Dark City. Their warriors are never outgunned; their ranged weapons reach further and cut deeper than those of any rival Kabal, and their manufacturing operations supply the entire Drukhari war machine. Failures of any kind are not tolerated — warriors who fall short of perfection are executed by their own kin. It is a brutal standard that produces the best-equipped fighters in Commorragh.',
  },
  {
    id: 'wych_cult_of_strife',
    name: 'Wych Cult of Strife',
    parentFaction: 'dark_eldar',
    leader: 'Lelith Hesperax, Succubus',
    baseLocation: 'The Crucibael Arena, High Commorragh',
    baseX: 0.50,
    baseY: 0.50,
    combatDoctrine:
      'Speed over strength — the elevation of blade-work to high art. The Cult of Strife fights without the combat drugs that other Wych Cults use, relying instead on supernatural skill, speed, and precision. Lelith herself fights with only two simple weighted daggers. Their gladiatorial performances in the arena attract hundreds of thousands of spectators every night.',
    knownFor:
      'Being the most powerful Wych Cult in Commorragh, elevated to supremacy not through politics or treachery but through the pure, unmatched talent of Lelith Hesperax. Lelith is the personal favourite — and rumoured occasional consort — of Overlord Asdrubael Vect himself. She joined the Ynnari after the Night of Revelations and now leads her cult against Slaanesh.',
    personnel: [
      {
        name: 'Lelith Hesperax',
        role: 'Succubus, Queen of Knives',
        description:
          'The undisputed champion of the gladiatorial arenas of Commorragh and the finest blade-warrior of her species. Lelith fights without combat drugs — unprecedented among Drukhari arena fighters — relying purely on supernatural speed and precision with two simple daggers. After the Night of Revelations, she was defeated and subsequently joined forces with Yvraine and the Ynnari, seeking to use the Cult of Strife\'s skills against the forces of Slaanesh. Her personal obsession is capturing Lucius the Eternal for private study.',
      },
    ],
    battles: [
      {
        name: 'Night of Revelations — The Crucibael',
        date: '999.M41',
        description:
          'During the Night of Revelations in the Crucibael arena, Lelith battled Yvraine in the gladiatorial combat. The fight was interrupted by the partial awakening of Ynnead, which resurrected Yvraine as the god\'s prophet. After the battle, Lelith chose to align herself and the Cult of Strife with the Ynnari.',
      },
      {
        name: 'Campaigns against Slaanesh',
        date: 'M42',
        description:
          'Lelith and the Cult of Strife, allied with Craftworld forces and Harlequin troupes, fight alongside the Ynnari against Chaos hosts in the Imperium Nihilus. The Queen of Knives seeks to destroy Slaanesh\'s forces while hunting for the Chaos Lord Lucius the Eternal.',
      },
    ],
    strengths: [
      'Lelith Hesperax is among the most individually dangerous beings in the galaxy',
      'Speed-based combat makes the Cult virtually impossible to land a hit on in melee',
      'No combat drug dependency means no associated impairments or crashes',
      'Arena training produces the most technically skilled fighters in Commorragh',
    ],
    weaknesses: [
      'Lightly armoured — vulnerable to ranged weapons and heavy fire',
      'Small elite force — cannot match Kabals for numbers',
      'Lelith\'s allegiance to the Ynnari creates political enemies in Commorragh',
      'Arena-focused — less experienced in sustained military campaigns',
    ],
    color: '#6600CC',
    description:
      'The Cult of Strife is the apex predator of the Drukhari arena, the most powerful Wych Cult in Commorragh by virtue of one extraordinary being: Lelith Hesperax, the Queen of Knives. Unlike any other Wych Cult, the Cult of Strife does not use combat drugs — Lelith\'s creed is that true mastery requires pure skill alone. She fights with two simple daggers and has never been defeated in the arena. After the Night of Revelations transformed Commorragh\'s political landscape, Lelith aligned her Cult with the Ynnari, bringing her deadly warriors into a war against Slaanesh itself.',
  },
  {
    id: 'haemonculus_covens',
    name: 'Haemonculus Covens (Prophets of Flesh)',
    parentFaction: 'dark_eldar',
    leader: 'Urien Rakarth, Master Haemonculus',
    baseLocation: 'The Underbelly of Commorragh — hidden laboratories deep beneath the Dark City',
    baseX: 0.50,
    baseY: 0.53,
    combatDoctrine:
      'Flesh-science warfare using monstrous Wracks, Grotesques, and Cronos Parasite Engines. The Haemonculi fight from the rear, unleashing grotesque creations in waves while their laboratory-monsters soak up fire. They can regenerate fallen warriors from even the most ruined remains. On the battlefield, they combine extreme biological horror with master-crafted poisons and flesh-weapons.',
    knownFor:
      'Being the most terrifying faction within Drukhari society — even other Drukhari fear them. The Haemonculi are the custodians of Drukhari immortality, able to resurrect the dead from any remains. They are master torturers, flesh-sculptors, and poison-brewers who have lived in Commorragh for thousands — possibly tens of thousands — of years.',
    personnel: [
      {
        name: 'Urien Rakarth',
        role: 'Master Haemonculus; Sculptor of Suffering',
        description:
          'The most infamous Haemonculus in Commorragh, Urien Rakarth has deformed himself so thoroughly that he barely resembles an Aeldari any longer. He founded the Prophets of Flesh coven and is responsible for some of the most grotesque biological experiments in the history of the Dark City. Even Asdrubael Vect treats him with caution.',
      },
      {
        name: 'Croniarch Sekh',
        role: 'Haemonculus of the Prophets of Flesh',
        description:
          'A senior Haemonculus who became embroiled in a bitter feud with the Succubus Yctria Ghularis after she killed his favourite gladiator. Sekh is known for particularly creative punishments for those who cross the Prophets of Flesh.',
      },
    ],
    battles: [
      {
        name: 'A Hideous Beauty — Assault on Refusal',
        date: '569.M39',
        description:
          'The Prophets of Flesh turned their attention to the metal-skinned world of Refusal, targeting not only the Cadian garrison but the planet\'s unusual metallic ecosystem for study and experimentation.',
      },
      {
        name: 'Plague of Glass — Containment of Jalaxlar',
        date: '926.M36',
        description:
          'Covenites of the Hex contained and harnessed the catastrophic Glass Plague released by the sculptor-fraud Jalaxlar, demonstrating the Haemonculi\'s ability to weaponise even the most catastrophic biological disasters.',
      },
    ],
    strengths: [
      'Resurrection capability — any fallen Drukhari warrior can be returned to life',
      'Grotesque shock troops are nearly impossible to destroy by conventional means',
      'Weapons and poisons beyond the capability of any other faction to reproduce',
      'Their ancient knowledge of flesh-science grants biological solutions to any problem',
      'Not dependent on slaves for sustenance in the same way as other Drukhari',
    ],
    weaknesses: [
      'Haemonculi are ancient and physically fragile despite their personal power',
      'Their creations are slow and lumbering — vulnerable to fast-moving enemies',
      'Internal coven rivalries can be as destructive as external enemies',
      'Their services have a price — they must be carefully negotiated with',
      'Morally and psychologically alien even to other Drukhari',
    ],
    color: '#4A0066',
    description:
      'The Haemonculus Covens are the most ancient, terrifying, and indispensable faction within Drukhari society. Masters of flesh-science and torture beyond any other species\' comprehension, they are the custodians of Drukhari immortality — their ability to resurrect the dead from any remains is the only thing standing between the Drukhari and the soul-hunger that would consume them. The Prophets of Flesh, led by the infamous Urien Rakarth, represent the coven at its most grotesquely innovative, unleashing biological horrors that even other Haemonculi regard with professional admiration.',
  },
];

// ============================================================
// T'AU SEPTS
// T'au Empire: Eastern Fringe, Ultima Segmentum
// ============================================================

export const tauSepts: SubFaction[] = [
  {
    id: 'sept_tau',
    name: "Sept T'au (T'au Prime)",
    parentFaction: 'tau',
    leader: "Ethereal Supreme Aun'Va (deceased); Ethereal High Council; Commander Shadowsun",
    baseLocation: "T'au — the T'au homeworld, Eastern Fringe",
    baseX: 0.83,
    baseY: 0.48,
    combatDoctrine:
      "The archetypal T'au sept — mass ranks of disciplined Fire Warriors supported by coordinated pulse weapon fire patterns. T'au Prime exemplifies the Greater Good philosophy in its purest form: combined arms teamwork, flexible response, and the Fire Caste working in perfect coordination with Air, Earth, and Water Castes.",
    knownFor:
      "Being the seat of the T'au Empire's spiritual and military power. Home of the Ethereals and the cradle of the Greater Good philosophy. The sept world T'au is the largest and most powerful military sept in the empire and commands the most sophisticated Fire Warrior formations.",
    personnel: [
      {
        name: "Commander Shadowsun (Shas'O Shaserra)",
        role: 'Supreme Commander of the Fire Caste',
        description:
          "The supreme military commander of the T'au Empire's Fire Caste following the disappearance of Commander Farsight. A student of the legendary Commander Puretide, Shadowsun is famed for her personal stealth systems and her ability to coordinate combined arms operations across vast distances. She led the Third Sphere of Expansion.",
      },
      {
        name: "Ethereal Supreme Aun'Va",
        role: 'Ethereal Supreme (deceased)',
        description:
          "The supreme spiritual leader of the T'au Empire for much of M41, Aun'Va was killed during the War of Dakka by the Ork warlord Grukk Face-Rippa, but his image continues to be projected by sophisticated holographic technology to maintain T'au morale.",
      },
    ],
    battles: [
      {
        name: 'Damocles Gulf Crusade',
        date: '742.M41',
        description:
          "The Imperium launched a massive crusade across the Damocles Gulf, penetrating deep into T'au space and nearly reaching T'au Prime itself. The crusade was ultimately repulsed — Dal'yth Sept's defensive tactics were central — and the failed invasion led to the Second Sphere of Expansion.",
      },
      {
        name: 'Third Sphere of Expansion',
        date: 'Mid M41',
        description:
          "Commander Shadowsun led the T'au Empire's Third Sphere of Expansion, a campaign that pushed Imperial forces back across the Damocles Gulf and established new septs including Ksi'm'yen and Mu'gulath Bay.",
      },
    ],
    strengths: [
      "Most powerful military sept — largest Fire Warrior formations in the T'au Empire",
      'Direct access to Ethereal High Council provides superior strategic guidance',
      'Greater Good philosophy maximises inter-caste cooperation',
      'Home sept for the most advanced Earth Caste manufacturing',
    ],
    weaknesses: [
      'Conservative tactics compared to aggressive septs like Viorla',
      'Heavy reliance on Ethereal guidance creates vulnerability if Ethereals are targeted',
      'Distance from frontier conflicts means response times can be slow',
    ],
    color: '#7AB8C8',
    description:
      "Sept T'au is the heart of the T'au Empire — home of the Ethereals, birthplace of the Greater Good, and the most powerful military sept in the T'au star system. Its Fire Warriors are the archetype of T'au combat doctrine: disciplined, coordinated, and supported by the most advanced battlesuits and supporting arms available. From T'au Prime, the Ethereal High Council directs the expansion of the empire across the Eastern Fringe, guided by the Greater Good and Commander Shadowsun's military genius.",
  },
  {
    id: 'sept_viorla',
    name: "Sept Vior'la",
    parentFaction: 'tau',
    leader: "Fire Caste Commanders; Shas'O Vior'la Shovah Kais Mont'yr (now Farsight Enclaves)",
    baseLocation: "Vior'la — volcanic world, Eastern Fringe",
    baseX: 0.84,
    baseY: 0.44,
    combatDoctrine:
      "Hot-blooded aggression. Vior'la Fire Warriors are renowned for being bold, brave, and daring — preferring aggressive fire tactics over static gun-lines. Their Earth Caste invented the legendary Onager Gauntlet. The sept is the birthplace of Commander Farsight and was his formative military environment, making their combat style aggressively forward-leaning.",
    knownFor:
      "Being the most aggressive and martially focused T'au sept. Known as 'hot-blooded' — their Fire Warriors advance where others would hold position. Home sept of Commander Farsight. Suffered significantly from a World Eaters Chaos Space Marine attack. The birthplace of some of the empire's most daring tactical innovations.",
    personnel: [
      {
        name: "Commander Farsight (Shas'O Vior'la Shovah Kais Mont'yr)",
        role: 'Born in Vior\'la; now leads Farsight Enclaves',
        description:
          "Farsight was Vior'la's most celebrated warrior before his self-imposed exile. His aggressive, close-combat-oriented T'au warfare style is a direct product of Vior'la's martial culture. He returned to his birth sept before establishing the Farsight Enclaves.",
      },
    ],
    battles: [
      {
        name: "World Eaters Assault on Vior'la",
        date: 'M41',
        description:
          "Vior'la was attacked by the World Eaters Chaos Space Marines in a devastating assault that significantly damaged the sept world. The attack hardened Vior'la's martial culture and created a generation of battle-experienced Fire Warriors.",
      },
    ],
    strengths: [
      'Most aggressive Fire Warrior formations in the empire — excel in rapid assault',
      'Produced Commander Farsight — the greatest individual T\'au military mind',
      'Bold Water Caste members who are hard bargainers and no-nonsense diplomats',
      'Earth Caste innovators — home of numerous T\'au technological breakthroughs',
    ],
    weaknesses: [
      'Aggressive style leads to higher casualties than defensive septs',
      "Loss of Commander Farsight to the Farsight Enclaves was a blow to Vior'la's prestige",
      'World Eaters attack left lasting damage to the sept\'s infrastructure',
      'Hot-blooded nature can lead to tactical overextension',
    ],
    color: '#CC3300',
    description:
      "Vior'la is the 'hot-blooded' sept — the most aggressive and martially daring T'au sept in the empire. Where other septs hold defensive lines and coordinate overlapping fire patterns, Vior'la Fire Warriors advance. Their Earth Caste is famously inventive, having created several of the most important T'au weapons systems, and their Water Caste produces hard-nosed diplomats rather than smooth courtiers. Vior'la is most famous as the birthplace of Commander Farsight, whose aggressive close-combat style reflects his sept's culture.",
  },
  {
    id: 'sept_dalyth',
    name: "Sept Dal'yth",
    parentFaction: 'tau',
    leader: "Sep Commander Dal'yth Shas'O; diplomatic Water Caste councils",
    baseLocation: "Dal'yth — Eastern Fringe, near Imperial border",
    baseX: 0.82,
    baseY: 0.50,
    combatDoctrine:
      "Stealth, infiltration, and diplomatic integration of alien auxiliaries. Dal'yth is the T'au Empire's most cosmopolitan sept, with the largest alien population of any sept world. Their Fire Warriors use cover and misdirection rather than direct confrontation. Sa'cea-style concealment is their battlefield specialty.",
    knownFor:
      "Being the most 'diplomatic' of the major T'au septs — home to the largest alien auxiliary populations. Dal'yth was the primary defensive sept during the Damocles Gulf Crusade, using stealth and delaying tactics to stop the Imperial invasion. Famous for its successful covert integration of alien species into T'au society.",
    personnel: [
      {
        name: "Commander Puretide",
        role: "Legendary T'au Commander — birthplace disputed but associated with Dal'yth region",
        description:
          "Commander Puretide is the most legendary T'au military mind in history, responsible for establishing the tactical doctrines that underpin all modern T'au warfare. His ghost is preserved in mind-imprint chips issued to promising commanders.",
      },
    ],
    battles: [
      {
        name: 'Damocles Gulf Crusade — Defence of Dal\'yth',
        date: '742.M41',
        description:
          "Dal'yth was directly threatened by the Imperial Damocles Gulf Crusade. The sept's defensive tactics — using stealth, alien auxiliaries, and delaying engagements — played a critical role in exhausting the Imperial advance before it could reach T'au Prime.",
      },
    ],
    strengths: [
      'Largest alien auxiliary forces of any sept — diverse combat capabilities',
      'Stealth and cover use makes their forces difficult to target',
      'Diplomatic sophistication allows coalition-building impossible for other septs',
      'Proximity to the Imperial border gives excellent real-world combat experience',
    ],
    weaknesses: [
      'Less pure firepower than more martial septs',
      'Diversity of forces can create coordination challenges',
      'Diplomatic focus sometimes leads to less decisive military action',
    ],
    color: '#5588AA',
    description:
      "Dal'yth is the diplomatic heart of the T'au Empire's Eastern Fringe — a sept world famous for its extraordinary cultural diversity, hosting the largest alien auxiliary population of any T'au sept. Their Fire Warriors favour stealth and misdirection over the direct confrontation preferred by Vior'la, using their alien allies as a force multiplier. Dal'yth bore the brunt of the Imperial Damocles Gulf Crusade and its successful defence shaped T'au strategic doctrine for the Second and Third Sphere Expansions.",
  },
  {
    id: 'sept_sacea',
    name: "Sept Sa'cea",
    parentFaction: 'tau',
    leader: "Shas'O Sa'cea — strong Fire Caste presence; large navy",
    baseLocation: "Sa'cea — Eastern Fringe",
    baseX: 0.85,
    baseY: 0.46,
    combatDoctrine:
      "Combined arms with a strong naval component. Sa'cea produces the largest proportion of the T'au Navy and has vast underground cities boasting one of the empire's most famous military establishments. Their Fire Warriors are disciplined and numerous — Sa'cea produces more Fire Warriors than almost any other sept.",
    knownFor:
      "Having the largest navy in the T'au Empire and vast underground cities. Sa'cea is the empire's primary naval power, its shipyards and orbital facilities producing the voidcraft that carry Fire Warrior armies across the stars. Their martial tradition is strong and their Earth Caste produces a significant portion of the empire's naval vessels.",
    personnel: [],
    battles: [
      {
        name: "Colonisation of Sa'cea",
        date: '502–956.M37 (First Sphere of Expansion)',
        description:
          "Sa'cea was among the septs established during the T'au Empire's First Sphere of Expansion. Its establishment required the Fire Caste to conduct a campaign of genocide against the world's native Predator species before it was safe to colonise — an operation that defined the sept's martial character.",
      },
    ],
    strengths: [
      "Largest navy in the T'au Empire — dominates void warfare",
      'Enormous Fire Warrior production capacity',
      'Vast underground cities provide strategic depth and survival against bombardment',
      'Strong Earth Caste manufacturing base',
    ],
    weaknesses: [
      'Naval focus means fewer ground-force innovations compared to other septs',
      'Heavy population density underground creates vulnerability to siege warfare',
      "Less tactical innovation than Vior'la or Dal'yth",
    ],
    color: '#5599BB',
    description:
      "Sa'cea is the naval powerhouse of the T'au Empire — its massive shipyards and orbital facilities produce the voidcraft that carry T'au armies across the Eastern Fringe. With vast underground cities and an enormous Fire Warrior establishment, Sa'cea contributes more to the T'au military in sheer numbers than almost any other sept. Their warriors are disciplined and numerous if somewhat conventional in tactical approach, relying on the empire's doctrines rather than independent innovation.",
  },
  {
    id: 'sept_borkan',
    name: "Sept Bork'an",
    parentFaction: 'tau',
    leader: "Earth Caste academies; Shas'O commanders",
    baseLocation: "Bork'an — mineral-rich Eastern Fringe world",
    baseX: 0.83,
    baseY: 0.52,
    combatDoctrine:
      "Technology supremacy and long-range firepower. Bork'an's rich mineral deposits and concentration of the finest Earth Caste minds makes it the centre of T'au weapons research. Their battlesuits are the most advanced in the empire and they are the first sept to field prototype weapons. Extended-range weapons and precision targeting are their hallmarks.",
    knownFor:
      "Being the technological and research hub of the T'au Empire. Bork'an attracts the brightest Earth Caste minds and produces the most advanced battlesuits, weapons systems, and experimental technology. The sept's white armour with jade markings reflects their scientific, detached approach to warfare.",
    personnel: [
      {
        name: "Earth Caste Grand Artificer (unnamed)",
        role: "Chief weapons designer",
        description:
          "Bork'an's most senior Earth Caste weapons designers are not individually named in Imperial records, but their collective output — including innovations in Pulse technology and Battlesuit engineering — has shaped T'au warfare across multiple Sphere Expansions.",
      },
    ],
    battles: [
      {
        name: "Weapons Development Campaigns",
        date: "M41 (multiple)",
        description:
          "Bork'an's warriors frequently accompany Earth Caste development teams into combat zones to field-test new weapons systems. These 'live fire research campaigns' produce the data that fuels the empire's continuous weapons advancement.",
      },
    ],
    strengths: [
      "Most technologically advanced sept — first access to prototype weapons",
      "Longest-range weapons in the T'au arsenal",
      "Cutting-edge Battlesuit development",
      "Attracts the best Earth Caste engineers — constant innovation",
    ],
    weaknesses: [
      "Research focus means fewer elite Fire Warriors than martial septs",
      "Prototype weapons can malfunction in combat conditions",
      "Bork'an depends on other septs for raw military manpower",
      "Detached academic culture can clash with front-line military realities",
    ],
    color: '#FFFFFF',
    description:
      "Bork'an is the scientific and technological heart of the T'au Empire — a sept whose extraordinary mineral wealth drew the finest Earth Caste minds in the empire and transformed it into the foremost weapons research centre of the T'au. Their warriors carry the most advanced pulse weapons available and pilot battlesuits still in prototype development elsewhere. Bork'an's contributions to T'au technology have been fundamental to every Sphere of Expansion, and their white-armoured Fire Warriors represent the cutting edge of T'au military science.",
  },
  {
    id: 'farsight_enclaves',
    name: 'Farsight Enclaves',
    parentFaction: 'tau',
    leader: "Commander Farsight (Shas'O Vior'la Shovah Kais Mont'yr)",
    baseLocation: 'Farsight Enclaves — far side of the Damocles Gulf, Eastern Fringe',
    baseX: 0.88,
    baseY: 0.50,
    combatDoctrine:
      "The Eight — Commander Farsight leads an elite command team of eight T'au Battlesuit commanders into direct combat, an approach radically opposed to mainstream T'au doctrine. The Enclaves emphasise close-quarters Battlesuit combat, personal heroism, and martial discipline divorced from Ethereal oversight. Bone-white and dark red armour colours — a reversal of Vior'la colours.",
    knownFor:
      "Being a breakaway T'au state that defied the Ethereal High Council. Commander Farsight established heavily-fortified T'au colonies on the far side of the Damocles Gulf, declared them independent of the Ethereals, and has survived there for over three centuries — far beyond the normal T'au lifespan. His Dawn Blade is rumoured to extend his life by drawing power from slain enemies.",
    personnel: [
      {
        name: "Commander Farsight (Shas'O Vior'la Shovah Kais Mont'yr)",
        role: "Supreme Commander of the Farsight Enclaves",
        description:
          "The 'Hero of Vior'la,' 'Protégé of Puretide,' and 'Renounced Traitor to the Greater Good.' A T'au Battlesuit commander of legendary tactical brilliance who led successful campaigns against the Orks, then defied orders to return and established the Farsight Enclaves. He has lived for at least three centuries, possibly sustained by the mysterious Dawn Blade — an ancient weapon whose origins the Ethereals consider too dangerous to investigate. He leads 'The Eight,' his personal command team.",
      },
      {
        name: "Commander Brightsword",
        role: "One of 'The Eight'",
        description:
          "A member of Commander Farsight's elite Eight Battlesuit command team, renowned for personal tactical acumen and ferocity in close-range Battlesuit combat.",
      },
    ],
    battles: [
      {
        name: 'Arkunasha War',
        date: 'ca. 742.M41',
        description:
          "Commander Farsight's greatest triumph before establishing the Enclaves — he led a successful campaign against an Ork invasion of the oxide deserts of Arkunasha while heavily outnumbered, demonstrating the tactical genius that made him the T'au Empire's most celebrated commander.",
      },
      {
        name: 'Establishment of the Farsight Enclaves',
        date: '760.M41',
        description:
          "Following the Damocles Crusade, Farsight led a massive expeditionary force across the Damocles Gulf. Instead of returning as ordered, he established four heavily fortified T'au colony worlds on the far side of the Gulf, declaring them independent of the T'au Ethereals. The T'au Empire declared him Renounced Traitor.",
      },
    ],
    strengths: [
      'Commander Farsight is possibly the greatest individual tactical mind in T\'au history',
      'The Eight provide devastatingly effective elite Battlesuit command',
      'Independent of Ethereal control — faster decision-making in crisis situations',
      'Highly fortified worlds — near-impregnable against assault',
      'Three centuries of constant warfare against Orks and Chaos has hardened every warrior',
    ],
    weaknesses: [
      "Isolated from the T'au Empire's full logistical support",
      "Considered traitors by the Ethereal High Council — no reinforcement from the main empire",
      'Smaller population than major septs means attrition is more costly',
      'Dawn Blade\'s true nature creates uncertainty about Farsight\'s long-term stability',
      'Internal tension about the Ethereal question creates philosophical divisions',
    ],
    color: '#8B0000',
    description:
      "The Farsight Enclaves are a breakaway T'au state — a collection of heavily-fortified worlds beyond the Damocles Gulf, ruled by the legendary Commander Farsight in defiance of the Ethereal High Council. For over three centuries Farsight has survived in isolation, fighting constant wars against Orks, Chaos, and anything else that threatens his people, while living far beyond the normal T'au lifespan through means that remain unexplained. The Enclaves represent a T'au Empire without the Ethereals — more martial, more individual-focused, and deeply controversial.",
  },
];

// ============================================================
// NECRON DYNASTIES
// Tomb Worlds scattered across the galaxy — primarily in the
// Segmentum Ultima and Tempestus (ancient territories predating human settlement)
// ============================================================

export const necronDynasties: SubFaction[] = [
  {
    id: 'szarekhan_dynasty',
    name: 'Szarekhan Dynasty',
    parentFaction: 'necrons',
    leader: 'Szarekh, the Silent King',
    baseLocation: 'Mobile — formerly Segmentum Tempestus; now roaming the galaxy to unite Necron dynasties',
    baseX: 0.58,
    baseY: 0.65,
    combatDoctrine:
      'Supreme strategic authority and technological mastery. The Szarekhan wield some of the most powerful Necron weapons available, including Gauss weaponry refined to extraordinary standards and unique Blackstone-based defences against Warp corruption. Their forces act as both conquerors and arbiters, reshaping Necron unity across the galaxy.',
    knownFor:
      'Being the royal dynasty of the Silent King himself — the last Phaeron of the Szarekhan line led the Necrons through biotransference, betrayed the C\'tan, and ordered the Great Sleep. The Szarekhan woke to find their dynasty persecuted by rivals, but now wield the Silent King\'s returned authority to unite all Necrons against the Tyranid threat.',
    personnel: [
      {
        name: 'Szarekh, the Silent King',
        role: 'Phaeron of the Szarekhan Dynasty; Last Silent King of the Necrontyr',
        description:
          'The supreme ruler of the ancient Necrontyr Empire who made the terrible decision to accept biotransference from the C\'tan. Immediately regretting his choice upon seeing its effects, he waited until the C\'tan were weakened, then shattered them into Shards. He ordered the Great Sleep and exiled himself to the intergalactic void for 60 million years, returning when he detected the Tyranid threat. He is now working to unite all Necron dynasties, carrying his terrible guilt as he marshals his people for one final war.',
      },
      {
        name: 'Tholep',
        role: 'Emissary of the Silent King',
        description:
          'The primary diplomatic representative of the Silent King, dispatched to Necron tomb worlds to negotiate — or impose — the Szarekhan agenda of unification.',
      },
    ],
    battles: [
      {
        name: 'The War in Heaven',
        date: 'Prehistory (60+ million years ago)',
        description:
          'The Szarekhan led the Necrons in the ancient war against the Old Ones, ultimately defeating them with the help of the C\'tan — then turning on and shattering their C\'tan allies. The war ended with the Necrons ordering the Great Sleep, retreating to their Tomb Worlds.',
      },
      {
        name: 'Unification Campaigns (Era Indomitus)',
        date: 'M42',
        description:
          'Since the Great Rift tore the galaxy, the Silent King has led the Szarekhan in a series of unification campaigns — part diplomacy, part conquest — to bring other Necron dynasties under coordinated leadership against the Tyranid threat.',
      },
    ],
    strengths: [
      'Supreme political authority over all Necron dynasties — the Silent King\'s word carries ultimate weight',
      'Blackstone integration into standard infantry provides exceptional Warp protection',
      'Most prestigious and knowledgeable dynasty — access to pre-biotransference information',
      'Gauss weaponry refined to the highest standard of any dynasty',
    ],
    weaknesses: [
      'Were persecuted during the Great Sleep — substantially fewer forces than at their height',
      'Many dynasties resent the Silent King\'s millennia of absence',
      'The burden of the Great Sleep and biotransference guilt may affect Szarekh\'s judgment',
      'Rebuilding from a diminished position while simultaneously unifying the Necrons',
    ],
    color: '#888888',
    description:
      'The Szarekhan Dynasty is the royal bloodline of Szarekh, the Silent King — the last ruler of the ancient Necrontyr Empire, whose decision to accept biotransference from the C\'tan transformed his people into the immortal, soulless Necrons. After shattering the C\'tan Shards in revenge and ordering the Great Sleep, Szarekh exiled himself to the intergalactic void for 60 million years. He returned when he discovered the approaching Tyranid swarms — a threat that could deny the Necrons the organic bodies they need to reverse biotransference. Now he marshals the Szarekhan and all other dynasties for a final war that will determine the fate of the galaxy.',
  },
  {
    id: 'sautekh_dynasty',
    name: 'Sautekh Dynasty',
    parentFaction: 'necrons',
    leader: 'Imotekh the Stormlord, Phaeron',
    baseLocation: 'Mandragora (crown world), Segmentum Ultima',
    baseX: 0.72,
    baseY: 0.45,
    combatDoctrine:
      'Overwhelming strategic superiority and mobility. The Sautekh are the most powerful active Necron dynasty and have the unusual trait of being highly mobile — their forces advance and shoot simultaneously, maintaining offensive pressure while claiming ground. Imotekh is one of the finest military minds in the galaxy, and his lightning attacks frequently disable enemy power grids and communications.',
    knownFor:
      'Being the largest and most powerful active Necron dynasty — the dominant military force among awakened Necrons. Phaeron Imotekh the Stormlord considers himself the rightful ruler of the galaxy. The dynasty controls multiple solar systems and is engaged in systematic galactic reconquest.',
    personnel: [
      {
        name: 'Imotekh the Stormlord',
        role: 'Phaeron of the Sautekh Dynasty',
        description:
          'One of the most powerful and militarily brilliant Necrons to have awakened, Imotekh commands the Sautekh Dynasty with absolute authority. He is a cold, calculating conqueror who studies every enemy exhaustively before striking. His lightning storms — generated by his personal gauntlet — disable enemy technology before the main assault. He has defeated Space Marine Chapters, Imperial Guard armies, and Ork hordes alike, and views himself as the rightful ruler of the galaxy.',
      },
      {
        name: 'Neshkafar',
        role: 'Overlord, Sautekh Dynasty',
        description:
          'A senior Sautekh Overlord serving under Imotekh, commanding the dynasty\'s forces in systematic campaigns of reconquest across the Ultima Segmentum.',
      },
    ],
    battles: [
      {
        name: 'Conquest of the Gehenna System',
        date: 'M41',
        description:
          'Imotekh led a systematic campaign to reclaim the Gehenna System from human colonisation, stripping the star system\'s populated worlds of their defenders before consuming their resources.',
      },
      {
        name: 'War against the Tau Empire',
        date: 'M41',
        description:
          'The Sautekh Dynasty clashed with the expanding T\'au Empire on multiple occasions, with Imotekh personally leading campaigns to halt T\'au advances into former Necron territory.',
      },
    ],
    strengths: [
      'Largest active Necron dynasty — near-limitless warriors through Reanimation Protocols',
      'Imotekh is arguably the finest military commander in the galaxy',
      'Lightning technology disrupts enemy power grids and communications before battle',
      'High mobility for a Necron dynasty — can advance and fire simultaneously',
      'Control of multiple star systems provides vast strategic depth',
    ],
    weaknesses: [
      'Imotekh\'s arrogance occasionally leads to underestimating specific enemies',
      'Still awakening from the Great Sleep — not yet at full strength',
      'Reanimation Protocols can be disabled by certain weapon types (psychic, radiation)',
      'Conflict with other dynasties over territorial reconquest creates internal friction',
    ],
    color: '#2C8540',
    description:
      'The Sautekh Dynasty is the most powerful and ambitious of the active Necron dynasties, led by the brilliant and ruthless Phaeron Imotekh the Stormlord. Their crown world of Mandragora serves as the heart of a growing galactic empire, as Imotekh systematically reconquers systems that were colonised by younger races during the Necrons\' 60-million-year sleep. He considers himself the rightful ruler of the galaxy, and his methodical, lightning-backed campaigns of reconquest suggest he may eventually have the military power to make that claim credible.',
  },
  {
    id: 'nihilakh_dynasty',
    name: 'Nihilakh Dynasty',
    parentFaction: 'necrons',
    leader: 'Phaeron Zandrakh; Overlord Nemesor Zahndrekh (notable)',
    baseLocation: 'Nihilakh (crown world); Segmentum Ultima',
    baseX: 0.75,
    baseY: 0.35,
    combatDoctrine:
      'Territorial defence and ostentatious wealth display. The Nihilakh are obsessed with the possessions and territories they accumulated before the Great Sleep, and fight with extraordinary ferocity to defend them. Their crown world is filled with sprawling palaces and golden splendour. They combine heavy firepower with impenetrable defensive formations around their treasured holdings.',
    knownFor:
      'Being the most status-obsessed and territorial of the active dynasties. Their crown world is a monument to Necron grandeur. They consider themselves the most prestigious dynasty and look down on all others as arrogant and decadent — which is the pot calling the kettle black, in most other dynasties\' view.',
    personnel: [
      {
        name: 'Nemesor Zahndrekh',
        role: 'Overlord; senior commander',
        description:
          'A Nihilakh Overlord who has suffered significant cognitive degradation from the Great Sleep, still believing himself to be fighting the wars of the ancient Necrontyr Empire rather than the 41st Millennium. His tactical instincts remain extraordinary despite his confused perception of who his enemies are.',
      },
      {
        name: 'Vargard Obyron',
        role: 'Bodyguard and aide to Zahndrekh',
        description:
          'Zahndrekh\'s loyal bodyguard who has protected the Overlord for millions of years and quietly manages the consequences of his master\'s confused battlefield decisions, redirecting his attacks toward appropriate targets.',
      },
    ],
    battles: [
      {
        name: 'Defence of Nihilakh Territories',
        date: 'M41 onwards',
        description:
          'The Nihilakh have fought numerous campaigns to reclaim territories occupied by human colonists during the Great Sleep, treating each world as rightfully theirs and responding to "trespassers" with disproportionate but highly effective military force.',
      },
    ],
    strengths: [
      'Extraordinary defensive capabilities around their territorial holdings',
      'Wealth translates to exceptional equipment and fortification',
      'Territorial obsession means they will never surrender ground they claim as theirs',
      'Nemesor Zahndrekh\'s instinctive tactical genius (despite cognitive issues)',
    ],
    weaknesses: [
      'Territorial focus limits ability to project power beyond their holdings',
      'Zahndrekh\'s cognitive degradation creates unpredictable command situations',
      'Arrogance toward other dynasties limits coalition-building',
      'Wealth obsession can lead to defending strategically unimportant but "prestigious" ground',
    ],
    color: '#DAA520',
    description:
      'The Nihilakh Dynasty is the wealthiest and most status-conscious of the major Necron dynasties, their crown world a monument to the grandeur of the ancient Necrontyr Empire. Golden palaces and sprawling monuments to their own glory fill the Nihilakh worlds, and they fight with absolute ferocity to defend every inch of territory they consider their rightful inheritance. Other dynasties view them as arrogant and decadent — which is accurate — but the Nihilakh\'s territorial obsession also makes them among the most capable defensive fighters in the Necron pantheon.',
  },
  {
    id: 'mephrit_dynasty',
    name: 'Mephrit Dynasty',
    parentFaction: 'necrons',
    leader: 'Phaeron of Mephrit; various Overlords',
    baseLocation: 'Mephrit (crown world); Segmentum Ultima, closer to the galactic core',
    baseX: 0.68,
    baseY: 0.55,
    combatDoctrine:
      'Short-range annihilation and extermination without mercy. The Mephrit are ruled by Overlords who see no value in diplomacy — only destruction. Their Gauss weapons are calibrated for extraordinary close-range devastation, and their forces advance to point-blank range before unleashing devastating volleys that can strip armour from any target. A Mephrit invasion means total extermination.',
    knownFor:
      'Being the most ruthless and exterminationist of the major dynasties. They have no interest in enslaving or subjugating — they simply destroy. The Imperium has categorised Mephrit contacts as among the most strategically dangerous Necron encounters due to the dynasty\'s complete absence of negotiating position.',
    personnel: [],
    battles: [
      {
        name: 'Reclamation of the Mephrit Territories',
        date: 'M41',
        description:
          'Upon awakening, Mephrit forces immediately began systematic extermination of all non-Necron life in their reclaimed territories, offering no quarter and taking no prisoners — a pattern that Imperial strategists classify as "total war" in every engagement.',
      },
    ],
    strengths: [
      'Short-range Gauss weapons are devastatingly effective against any target type',
      'No diplomatic hesitation — commitment to extermination creates decisive battlefield pressure',
      'Forces advance relentlessly — no concept of tactical retreat',
      'High concentration of heavy weapons per unit compared to other dynasties',
    ],
    weaknesses: [
      'Diplomatic incapacity means opportunities for alliance are missed',
      'Close-range focus makes them vulnerable to enemies who maintain distance',
      'Extermination doctrine denies them the intelligence that could be gathered from prisoners',
      'Other Necron dynasties find them difficult to coordinate with due to their absolutist approach',
    ],
    color: '#FF6600',
    description:
      'The Mephrit Dynasty has a simple philosophy: everything that is not Necron must be destroyed. Their Overlords have no interest in diplomacy, no capacity for negotiation, and no strategic objective beyond total extermination of any life forms that occupy what they consider their territories. Their Gauss weapons are calibrated for maximum close-range devastation, and their forces advance into point-blank range before unleashing volleys that can strip armour from battle tanks. An Mephrit invasion is not a territorial dispute — it is an extinction event.',
  },
  {
    id: 'novokh_dynasty',
    name: 'Novokh Dynasty',
    parentFaction: 'necrons',
    leader: 'Phaeron of Novokh; Destroyer Cults prominent',
    baseLocation: 'Novokh (crown world); Segmentum Tempestus',
    baseX: 0.55,
    baseY: 0.63,
    combatDoctrine:
      'Melee combat and close-assault tactics — extremely unusual for Necrons. The Novokh have a legendary reputation for ruthless legions specialising in melee, their warriors closing to combat range as rapidly as possible. Red-stained warriors bearing the mark of the Novokh fight with a ferocity that belies their mechanical nature.',
    knownFor:
      'Being the "melee dynasty" — the Necron dynasty most focused on close-combat rather than the ranged Gauss weapons that define most Necron warfare. Their red colouration, from staining their bodies with the blood of fallen enemies, makes them immediately recognisable and deeply feared.',
    personnel: [],
    battles: [
      {
        name: 'Novokh Territorial Wars',
        date: 'M41',
        description:
          'The Novokh\'s campaigns to reclaim their territories are notable for the speed at which they close to melee range with enemies — abandoning the typical Necron preference for ranged engagement in favour of devastating hand-to-hand combat.',
      },
    ],
    strengths: [
      'Devastating in close combat — the finest Necron melee warriors',
      'Red staining and ferocious reputation creates powerful psychological warfare',
      'Rapid advance to melee prevents enemies from exploiting Necron ranged vulnerabilities',
      'Reanimation Protocols still function even in close-combat situations',
    ],
    weaknesses: [
      'Abandoning ranged weapons removes one of the Necron race\'s greatest tactical advantages',
      'More vulnerable to ranged enemy forces during approach to melee',
      'Melee focus limits engagement ranges and strategic flexibility',
      'Ferocity can border on the irrational, reducing tactical efficiency',
    ],
    color: '#880000',
    description:
      'The Novokh Dynasty has earned a fearsome reputation among the younger races for their bloody battlefield tradition — their warriors stain themselves red with the blood of enemies, and they fight in melee rather than at range. This makes them unique among Necron dynasties, as the typical Necron preference for Gauss-weapon fire is abandoned in favour of close assault. Their fearsome reputation precedes them, and their ability to close to melee range at surprising speed has broken many an army that expected the patient, long-range warfare typical of other Necron forces.',
  },
  {
    id: 'nephrekh_dynasty',
    name: 'Nephrekh Dynasty',
    parentFaction: 'necrons',
    leader: 'Phaeron of Nephrekh',
    baseLocation: 'Nephrekh (crown world); Segmentum Tempestus / Segmentum Solar border',
    baseX: 0.52,
    baseY: 0.58,
    combatDoctrine:
      'Solar firepower and translocational assaults. The Nephrekh Dynasty harnesses solar energy in their weapons and armour, granting their warriors abilities to phase through matter and teleport across battlefields. Their forces appear and disappear at will, striking from unexpected angles, then phasing away before the enemy can respond effectively.',
    knownFor:
      'Harnessing solar power in their weapons and technology. Nephrekh warriors can phase through matter — walking through walls, dissolving into light, and reforming on the other side of a defended position. Their golden forms shimmer with solar energy, making them distinctive among Necron dynasties.',
    personnel: [],
    battles: [
      {
        name: 'Solar Reclamation Campaigns',
        date: 'M41',
        description:
          'Nephrekh forces have conducted systematic campaigns across the Segmentum Tempestus, their phase-through-matter abilities allowing them to bypass planetary defences entirely and strike at the heart of settlements before defenders can organise a response.',
      },
    ],
    strengths: [
      'Phasing ability bypasses all conventional fortifications and defensive lines',
      'Solar weapons are extremely powerful against most target types',
      'Ability to appear and disappear makes them nearly impossible to pin down tactically',
      'Translocational movement grants strategic mobility far exceeding most Necron dynasties',
    ],
    weaknesses: [
      'Solar energy dependency could be a vulnerability in environments with limited stellar energy',
      'Phase abilities require precise timing — misjudged phasing can have catastrophic results',
      'Less raw firepower than Mephrit when fighting in conventional ranged engagements',
      'Still awakening from Great Sleep — full phase capabilities not yet restored in all warriors',
    ],
    color: '#FFD700',
    description:
      'The Nephrekh Dynasty has mastered the power of stars themselves — their warriors shimmer with harnessed solar energy, their weapons draw on the power of distant suns, and their most extraordinary ability allows them to phase through solid matter as if it were light. Nephrekh forces can walk through fortress walls, teleport across battlefields, and strike from positions that should be physically impossible. Their golden, gleaming warriors represent some of the most visually distinctive — and tactically unpredictable — forces in the Necron pantheon.',
  },
];

// ============================================================
// TYRANID HIVE FLEETS
// Tyranids approach from outside the galaxy — positions represent
// their invasion vectors into the Milky Way
// ============================================================

export const tyranidHiveFleets: SubFaction[] = [
  {
    id: 'hive_fleet_behemoth',
    name: 'Hive Fleet Behemoth',
    parentFaction: 'tyranids',
    leader: 'The Hive Mind; the Swarmlord (primary synapse bioform)',
    baseLocation: 'Consumed — Eastern Fringe approach vector; destroyed at Battle of Macragge (745.M41)',
    baseX: 0.88,
    baseY: 0.42,
    combatDoctrine:
      'The Juggernaut — a single overwhelming wave of bio-forms that never retreats, never stops. Behemoth smashed through the Eastern Fringe like a battering ram, consuming everything in its path. No feints, no flanking — pure overwhelming bio-mass applied in a single unstoppable spear. First Hive Fleet encountered by the Imperium.',
    knownFor:
      'Being the first Tyranid Hive Fleet encountered by the Imperium of Man, responsible for the First Tyrannic War. Destroyed the world of Tyran (giving the species their name), devoured countless worlds, and nearly consumed the Ultramarines\' fortress world of Macragge. The Swarmlord manifested during Behemoth, fighting Marneus Calgar and removing both his arms.',
    personnel: [
      {
        name: 'The Swarmlord',
        role: 'Supreme Synapse Bioform; Ultimate Tyranid warrior-mind',
        description:
          'The most powerful living weapon the Hive Mind can produce — a unique bioform that embodies the Hive Mind\'s tactical genius in a single, devastating physical form. The Swarmlord is killed and reborn repeatedly across different Hive Fleets, retaining all memories of previous battles. At Macragge, it fought and severely wounded Chapter Master Marneus Calgar, severing both his arms before being slain.',
      },
      {
        name: 'Old One Eye',
        role: 'Unique Carnifex bioform',
        description:
          'A legendary Carnifex that survived the destruction of Hive Fleet Behemoth and continues to stalk the galaxy, killing repeatedly. Old One Eye is the most famous surviving bioform of Behemoth and has been killed and regenerated multiple times.',
      },
    ],
    battles: [
      {
        name: 'Consumption of Tyran',
        date: 'Early M41',
        description:
          'Hive Fleet Behemoth\'s first confirmed contact with the Imperium was the complete consumption of the world of Tyran. The planet was stripped of all biomass within weeks, and its astropathic distress call was the first warning anyone received of the Tyranid threat.',
      },
      {
        name: 'Battle of Macragge — First Tyrannic War',
        date: '745.M41',
        description:
          'The apocalyptic confrontation between Hive Fleet Behemoth and the Ultramarines Chapter on their homeworld of Macragge. The entire First Tyrannic War ended here. The Swarmlord fought Chapter Master Calgar and removed both his arms before being slain. The Ultramarines eventually destroyed Behemoth through desperate defence and the sacrifice of their entire Polar Defence Force.',
      },
    ],
    strengths: [
      'First fleet — encountered no prepared defences or accumulated Tyranid-fighting knowledge',
      'Overwhelming single-axis assault is unstoppable against unprepared defenders',
      'Produced the Swarmlord — the Hive Mind\'s finest tactical bioform',
      'Pure biomass waves can overwhelm any fixed defensive position through attrition',
    ],
    weaknesses: [
      'Single-axis approach vector allowed defenders to concentrate all forces',
      'No adaptability or flanking — predictable attack pattern',
      'Destroyed at Macragge — single decisive battle ended the entire fleet',
      'Left the Imperium with hard-won knowledge of Tyranid weaknesses',
    ],
    color: '#0000AA',
    description:
      'Hive Fleet Behemoth was the first Tyranid invasion of the Milky Way known to the Imperium, and it announced the Tyranid threat with apocalyptic clarity. Sweeping in from the Eastern Fringe in an unstoppable wave, Behemoth consumed world after world before crashing against the Ultramarines\' fortress world of Macragge. The First Tyrannic War ended with Behemoth destroyed at Macragge, but at terrible cost — the Ultramarines lost entire companies, Marneus Calgar lost both arms to the Swarmlord, and the galaxy learned that something far worse than any Chaos incursion was coming from beyond the stars.',
  },
  {
    id: 'hive_fleet_kraken',
    name: 'Hive Fleet Kraken',
    parentFaction: 'tyranids',
    leader: 'The Hive Mind; multiple Hive Tyrant nodes',
    baseLocation: 'Eastern Fringe — multiple tendrils approach; responsible for Second Tyrannic War',
    baseX: 0.85,
    baseY: 0.55,
    combatDoctrine:
      'The Hydra — Kraken learned from Behemoth\'s single-vector defeat and evolved to strike in multiple simultaneous tendrils across a broad front. Each tendril is independently deadly; cutting one does not stop the others. Speed and infiltration through Genestealer Cults preparing target worlds before the fleet arrives. Kraken broke the Eastern Fringe with this approach.',
    knownFor:
      'The Second Tyrannic War. Kraken\'s multi-tendril assault methodology was fundamentally different from Behemoth and took the Imperium completely by surprise. Kraken nearly consumed Craftworld Iyanden, reducing the once-greatest Aeldari craftworld to a devastated shadow. It spawned Hive Fleet Gorgon as a splinter fleet.',
    personnel: [
      {
        name: 'Hive Tyrant (multiple)',
        role: 'Synaptic command bioforms',
        description:
          'Kraken did not produce a notable singular champion like the Swarmlord of Behemoth, instead distributing synaptic control across multiple independent Hive Tyrant nodes — making the fleet nearly impossible to decapitate through the destruction of a single command bioform.',
      },
    ],
    battles: [
      {
        name: 'Devastation of Iyanden',
        date: '992.M41',
        description:
          'A Kraken tendril struck Craftworld Iyanden, breaking through the craftworld\'s outer defences and killing four in five of all Aeldari aboard. Prince Yriel returned from exile and slew the Hive Tyrant leading the assault with the cursed Spear of Twilight, driving off the remainder of the tendril — but Iyanden was left a ghost craftworld.',
      },
      {
        name: 'Battle of Ichar IV',
        date: '993.M41',
        description:
          'The Ultramarines and allied forces broke the back of Hive Fleet Kraken\'s main invasion at the Battle of Ichar IV, officially ending the Second Tyrannic War — though splinter fleets continued to threaten worlds for years afterwards.',
      },
    ],
    strengths: [
      'Multi-tendril assault cannot be stopped by defending a single chokepoint',
      'Advanced Genestealer Cult infiltration weakens worlds before the fleet arrives',
      'Speed of advance across a broad front overwhelms coordinated Imperial response',
      'Splinter fleets continue the threat even after the main fleet is destroyed',
    ],
    weaknesses: [
      'Distributed command makes coordination more complex',
      'Broad front advances reduce biomass concentration at any single point',
      'Aeldari of Iyanden successfully fought off their assault despite terrible losses',
      'Main body destroyed at Ichar IV — lost the war of biomass attrition',
    ],
    color: '#AA4400',
    description:
      'Hive Fleet Kraken was the evolution of the Tyranid threat — the Hive Mind learned from Behemoth\'s defeat and struck the galaxy with multiple simultaneous tendrils across a wide front, making it impossible to concentrate defences effectively. Kraken\'s assault defined the Second Tyrannic War, devastating thousands of worlds across the Eastern Fringe. Its most infamous act was the near-destruction of Craftworld Iyanden, which was reduced from the most populous Aeldari craftworld to a haunted shell dependent on its own dead to fill its armies.',
  },
  {
    id: 'hive_fleet_leviathan',
    name: 'Hive Fleet Leviathan',
    parentFaction: 'tyranids',
    leader: 'The Hive Mind; the Swarmlord (multiple manifestations)',
    baseLocation: 'Approached from galactic south (Segmentum Tempestus); now encircling from Segmentum Pacificus',
    baseX: 0.52,
    baseY: 0.68,
    combatDoctrine:
      'Two-pronged encirclement and psychic shadow dominance. Leviathan approached from galactic south while a secondary arm came from the galactic north, threatening to encircle the entire galaxy. Its unique Shadow in the Warp ability is the most powerful of any fleet — completely blocking astropathic communication and psychic powers across entire sectors. The Third and Fourth Tyrannic Wars.',
    knownFor:
      'The largest and most powerful Tyranid Hive Fleet ever encountered. Responsible for the Third Tyrannic War (997.M41) and the ongoing Fourth Tyrannic War (M42). Nearly destroyed Baal — the Blood Angels\' home world. A rogue Inquisitor redirected it toward the Octarius Sector, where it fought Orks and grew even larger.',
    personnel: [
      {
        name: 'The Swarmlord',
        role: 'Supreme Synapse Bioform',
        description:
          'Reborn into Leviathan after previous deaths in other fleets, the Swarmlord has fought Marneus Calgar multiple times across the Tyrannic Wars, their encounters becoming one of the defining rivalries of the 41st Millennium.',
      },
    ],
    battles: [
      {
        name: 'Devastation of Baal — Third Tyrannic War',
        date: 'ca. 999.M41',
        description:
          'The largest tendril of Leviathan assaulted Baal — home world of the Blood Angels. The entire Sanguinary Brotherhood mobilised to defend it, aided by Khornate Daemons under Ka\'Bandha. The siege ended only when Roboute Guilliman\'s Indomitus Crusade fleet arrived, and the combined forces exterminated the tendril — but Baal and its moons were left devastated.',
      },
      {
        name: 'Octarius War',
        date: 'M41–M42',
        description:
          'Inquisitor Kryptman redirected a Leviathan tendril into the Ork-dominated Octarius Sector, hoping the two forces would destroy each other. Instead, both grew stronger — the Orks evolved through constant Tyranid warfare, and Leviathan\'s tendril consumed the biomass of billions of Orks. Ghazghkull\'s arrival eventually turned the tide.',
      },
    ],
    strengths: [
      'Largest Hive Fleet ever encountered — virtually limitless biomass reserves',
      'Most powerful Shadow in the Warp — blocks astropathy and psykers across entire sectors',
      'Two-pronged galactic encirclement is tactically unprecedented',
      'Constant evolution through combat — grows stronger from every battle it fights',
    ],
    weaknesses: [
      'Enormous size makes coordinated Hive Mind direction more complex across vast distances',
      'Rogue Inquisitor diversion to Octarius temporarily diverted resources',
      'Main tendril destroyed at Baal — though the wider fleet remains',
      'Now faces the combined opposition of a more prepared, post-Guilliman Imperium',
    ],
    color: '#6600AA',
    description:
      'Hive Fleet Leviathan is the greatest threat the galaxy has ever faced — the largest Tyranid invasion in recorded history, approaching from below the galactic plane in a two-pronged assault designed to encircle the entire Milky Way. Its Shadow in the Warp is so powerful that it silences astropathic communication across entire sectors, isolating its targets before the bioships even arrive. The Third and now Fourth Tyrannic Wars are fought in its shadow, and despite defeats at Baal and elsewhere, Leviathan remains a colossal, living threat that has adapted and evolved from every battle it has fought.',
  },
  {
    id: 'hive_fleet_hydra',
    name: 'Hive Fleet Hydra',
    parentFaction: 'tyranids',
    leader: 'The Hive Mind; distributed Hive Tyrant network',
    baseLocation: 'Eastern Fringe — approaches from galactic northeast',
    baseX: 0.87,
    baseY: 0.38,
    combatDoctrine:
      'Cannibalisation and genetic assimilation. Hydra is notorious for consuming other Tyranid splinter fleets and failed bioforms, rapidly assimilating their genetic material to evolve new bioforms at an astonishing rate. It attacks with swarms of numerous small organisms while simultaneously deploying Genestealer Cults to fracture target worlds from within.',
    knownFor:
      'Being the "cannibal" Hive Fleet — uniquely willing to consume failed or isolated Tyranid bioforms from other fleets to accelerate its own evolution. This makes Hydra exceptionally adaptable and growing at a rate other fleets cannot match. Its Genestealer Cult infiltration is among the most sophisticated deployed by any fleet.',
    personnel: [],
    battles: [
      {
        name: 'Assimilation of Splinter Fleets',
        date: 'M41 onwards',
        description:
          'Hydra\'s most distinctive behaviour is consuming isolated splinter fleets and failed bioform variants from Leviathan, Kraken, and other fleets, dramatically accelerating its evolution timeline and creating unique hybrid bioforms seen in no other fleet.',
      },
    ],
    strengths: [
      'Extraordinarily rapid evolution through cannibalisation of other Tyranid bioforms',
      'Adaptive — fields bioforms seen nowhere else due to unique assimilation history',
      'Overwhelming Genestealer Cult infiltration precedes main fleet',
      'Sheer numbers of small organisms overwhelm defenders through attrition',
    ],
    weaknesses: [
      'Consumption of other fleets creates potential for internal Hive Mind confusion',
      'Still smaller than Leviathan — less total biomass',
      'The cannibalism that accelerates evolution also creates genetic instability in some bioforms',
    ],
    color: '#3366AA',
    description:
      'Hive Fleet Hydra is the cannibal fleet — a Tyranid Hive Fleet that has evolved the unique strategy of consuming other Tyranid bioforms and failed splinter fleets to dramatically accelerate its own evolution. This makes Hydra the most adaptable of all active Hive Fleets, capable of fielding unique hybrid bioforms that no other fleet possesses. Combined with particularly sophisticated Genestealer Cult infiltration networks, Hydra represents an exceptionally complex threat that cannot be countered by weapons knowledge accumulated from fighting other fleets.',
  },
  {
    id: 'hive_fleet_gorgon',
    name: 'Hive Fleet Gorgon',
    parentFaction: 'tyranids',
    leader: 'The Hive Mind; hyper-adaptive Hive Tyrant command nodes',
    baseLocation: 'Eastern Fringe — Tau Empire border; splinter of Behemoth destroyed in M41',
    baseX: 0.84,
    baseY: 0.58,
    combatDoctrine:
      'Hyper-adaptation in real-time. Gorgon was smaller than other major Hive Fleets but compensated through extraordinary adaptability — generating new mutations mid-battle in response to enemy weapons. It produced bizarre and unique bioforms never seen before or since. Every battle it fought was different as it rapidly evolved countermeasures to whatever killed its bioforms.',
    knownFor:
      'Being the most adaptable Hive Fleet ever encountered — a "living grab-bag of horrors" that evolved new mutations at a rate no other fleet matched. It threatened the T\'au Empire directly and was ultimately destroyed through the combined efforts of the T\'au and Astra Militarum, though three bioships escaped carrying Gorgon\'s genetic memory.',
    personnel: [],
    battles: [
      {
        name: "Invasion of the T'au Empire",
        date: 'M41',
        description:
          'Gorgon struck directly at T\'au Empire space, threatening several septs. The T\'au\'s sophisticated technology initially proved effective, but Gorgon adapted rapidly to counter each weapon system — forcing the T\'au to continuously develop new countermeasures in an accelerating arms race.',
      },
      {
        name: 'Final Destruction of Gorgon',
        date: 'M41',
        description:
          'A combined T\'au Empire and Astra Militarum effort ultimately destroyed the main body of Gorgon, but three Hive Ships escaped into the void carrying the fleet\'s genetic memory — leaving the possibility of Gorgon\'s return open.',
      },
    ],
    strengths: [
      'Fastest evolutionary adaptation of any Hive Fleet — counters new weapons within battles',
      'Produces unique bioforms no defender has ever encountered or trained against',
      'Real-time mutation means no accumulated tactical doctrine remains valid against it',
      'Genetic memory preserved in escaped bioships ensures eventual return',
    ],
    weaknesses: [
      'Smaller than major fleets like Leviathan',
      'Hyper-adaptation requires biomass resources to fuel constant mutation',
      'Main body destroyed — remaining bioships are isolated and diminished',
      'Adaptation speed, while extraordinary, still has limits against coordinated overwhelming force',
    ],
    color: '#558800',
    description:
      'Hive Fleet Gorgon was the great adaptor — a fleet smaller than Behemoth or Leviathan but terrifyingly more flexible. Where other fleets apply overwhelming force, Gorgon evolved in real-time to counter whatever killed its bioforms, generating strange and unprecedented mutations mid-battle. Its invasion of T\'au space forced a technological arms race that tested the T\'au Empire as nothing before had. Though ultimately destroyed by T\'au and Imperial combined forces, three bioships escaped into the void, carrying Gorgon\'s genetic memory and the terrifying potential for its eventual return.',
  },
  {
    id: 'hive_fleet_jormungandr',
    name: 'Hive Fleet Jormungandr',
    parentFaction: 'tyranids',
    leader: 'The Hive Mind; underground Norn-Queen command nodes',
    baseLocation: 'Northeastern Ultima Segmentum fringe; burrowed deep into many worlds',
    baseX: 0.83,
    baseY: 0.32,
    combatDoctrine:
      'Underground assault from below. Jormungandr buries its Norn-Queens deep beneath target world surfaces and delivers bioforms via underground tunnel networks. Entire swarms erupt from beneath defensive lines rather than descending from orbit — catching defenders completely off-guard. The fleet holds bioships back from orbital range, launching asteroid-bombardment attacks before the underground hordes emerge.',
    knownFor:
      'Being the fleet that attacks from underground. Jormungandr first identified worlds with sparse defences, burrowed Norn-Queens into them, and used the underground tunnel networks to emerge within enemy defensive lines. It devastated the entire Thalassi Sector over two years, consuming hundreds of worlds. Unique among Hive Fleets for creating permanent underground tunnel networks on consumed worlds.',
    personnel: [],
    battles: [
      {
        name: 'Devastation of the Thalassi Sector',
        date: '993–995.M41',
        description:
          'Jormungandr consumed the entire Thalassi Sector within two years, its underground approach preventing the Shadow in the Warp from alerting other systems in time. Hundreds of worlds were stripped of biomass, some so thoroughly that even Mechanicus terraforming could not restore them.',
      },
      {
        name: 'Battle of the Black Nebula',
        date: 'M41',
        description:
          'A united front of Imperial and Xenos forces succeeded in destroying a significant Jormungandr tendril at the Battle of the Black Nebula — one of the fleet\'s few notable military defeats. The battle demonstrated that underground strategy could be overcome by anticipatory orbital sealing.',
      },
      {
        name: 'Assault on the Sephrax Forge World',
        date: '995.M41',
        description:
          'Jormungandr struck the strategic Forge World of Sephrax, its underground assault forcing both Loyalist and Traitor Astartes forces on the surface into a temporary truce. The alliance proved ineffective against the scale of the assault, and Sephrax fell.',
      },
    ],
    strengths: [
      'Underground approach completely negates all orbital and surface defences',
      'Can establish permanent tunnel networks that allow indefinite return to consumed worlds',
      'Asteroid bombardment before the main assault devastates defensive concentrations',
      'Forces defenders to protect underground as well as orbital and surface approaches',
    ],
    weaknesses: [
      'Underground approach requires longer preparation time than orbital assault',
      'Once the underground strategy is identified, orbital sealing of tunnel entrances is effective',
      'Fleet held back from orbit reduces immediate space superiority',
      'Main body destroyed by Admiral Hanroth\'s combined fleet — significantly weakened',
    ],
    color: '#AA8800',
    description:
      'Hive Fleet Jormungandr attacks from below. While other fleets descend from orbit, Jormungandr buries its Norn-Queens deep beneath target world surfaces, creating underground tunnel networks through which entire swarms erupt within defensive lines. The fleet holds its bioships far back from orbital range, instead raining asteroid bombardments on defenders before the underground hordes emerge from every direction simultaneously. Jormungandr devastated the entire Thalassi Sector using this approach, and the tunnel networks it leaves behind on consumed worlds are a lasting testament to its strategy — children of Jormungandr may yet stir in the deep places of the galaxy.',
  },
];

// ============================================================
// LEAGUES OF VOTANN
// The Galactic Core: x ~0.48, y ~0.48
// ============================================================

export const votannLeagues: SubFaction[] = [
  {
    id: 'greater-thurian-league',
    name: 'Greater Thurian League',
    parentFaction: 'votann',
    leader: 'Kâhl Ûthar the Destined',
    baseLocation: 'The Galactic Core',
    baseX: 0.48,
    baseY: 0.47,
    combatDoctrine: 'Combined arms warfare emphasizing heavy firepower, tactical flexibility, and the use of advanced technology. The Thurian League fields massive Hekaton Land Fortresses and sophisticated void craft.',
    knownFor: 'The largest and most influential of all the Leagues. The Greater Thurian League serves as the diplomatic center of Kin civilization, hosting the thing-councils where Leagues negotiate and settle disputes. Their Votann Ancestor Core is among the most intact.',
    personnel: [
      { name: 'Kâhl Ûthar the Destined', role: 'High Kâhl', description: 'A legendary war leader whose tactical genius is guided by the Votann, favored by fate itself. He leads the Thurian kinbands with unwavering determination.' },
      { name: 'Grimnyr Ymyr-Sage', role: 'Grimnyr (Living Ancestor)', description: 'An ancient Grimnyr whose connection to the Warp allows communion with the Votann at depths few others dare.' },
    ],
    battles: [
      { name: 'Defense of the Core', date: 'Late M41', description: 'Repelled an Ork WAAAGH! that penetrated to the edge of the galactic core holds.' },
      { name: 'The Ymyr Reclamation', date: 'M42', description: 'A massive campaign to retake hold-worlds lost to Tyranid incursion during the opening of the Great Rift.' },
    ],
    strengths: ['Superior technology', 'Heavily armored vehicles', 'Votann strategic guidance', 'Industrial output', 'Diplomatic influence among Kin'],
    weaknesses: ['Slow to mobilize', 'Low population growth', 'Over-reliance on Votann calculations', 'Conservative decision-making'],
    color: '#c98d3e',
    description: 'The Greater Thurian League is the preeminent political body among the Kin, hosting the great thing-councils that govern inter-League relations. Their hold-worlds sit deep in the galactic core where gravitational anomalies and stellar radiation keep most outsiders at bay. The Thurians are master miners, void-farers, and warriors whose technology rivals or exceeds that of the Mechanicus — though they would never say as much, lest it draw unwanted attention. Their Votann Ancestor Core guides them with the accumulated wisdom of millennia.',
  },
  {
    id: 'ymyr-conglomerate',
    name: 'Ymyr Conglomerate',
    parentFaction: 'votann',
    leader: 'The Forge Councils',
    baseLocation: 'The Ymyr Sub-sectors',
    baseX: 0.44,
    baseY: 0.46,
    combatDoctrine: 'Overwhelming firepower from heavily fortified positions. The Ymyr favor Hekaton Land Fortresses and massed beam weaponry, grinding enemies to dust beneath relentless volleys.',
    knownFor: 'The most technologically advanced of the Leagues, specializing in the construction of weapons and vehicles. The Ymyr Conglomerate produces the finest Kin equipment, including the devastating conversion beamers.',
    personnel: [
      { name: 'Forge-Master Kordal', role: 'Forge Council Leader', description: 'Master of the Ymyr war-forges, responsible for equipping hundreds of kinbands across multiple Leagues.' },
    ],
    battles: [
      { name: 'The Forge War', date: 'M38', description: 'Defended the Ymyr foundries against a Necron dynasty seeking to reclaim technology the Kin had excavated from tomb worlds.' },
    ],
    strengths: ['Unmatched technological prowess', 'Superior weaponry production', 'Conversion beamer technology', 'Dense fortifications'],
    weaknesses: ['Insular even by Kin standards', 'Trade-focused mentality can slow military response', 'Jealously guard technology'],
    color: '#b87a2e',
    description: 'The Ymyr Conglomerate is the industrial heart of Kin civilization, their forge-holds churning out the most advanced weaponry and vehicles the Leagues possess. Where other Leagues mine and fight, the Ymyr build and trade. Their conversion beamers are feared by every species that has encountered them, and their Hekaton Land Fortresses are virtually indestructible mobile bastions. The Conglomerate trades freely with other Leagues but guards its technological secrets ferociously.',
  },
  {
    id: 'trans-hyperian-alliance',
    name: 'Trans-Hyperian Alliance',
    parentFaction: 'votann',
    leader: 'Alliance High Command',
    baseLocation: 'The Galactic Core Fringe',
    baseX: 0.50,
    baseY: 0.45,
    combatDoctrine: 'Swift void-strikes and rapid deployment. The Trans-Hyperians excel at boarding actions and hit-and-run tactics using their advanced void craft.',
    knownFor: 'The most outward-looking of the Leagues, the Trans-Hyperian Alliance maintains the most contact with the wider galaxy. They are the League most likely to trade with or fight alongside Imperial forces.',
    personnel: [
      { name: 'Void Admiral Hekri', role: 'Fleet Commander', description: 'Commands the largest Kin void fleet, ranging far beyond the galactic core in search of resources.' },
    ],
    battles: [
      { name: 'The Hyperian Exodus', date: 'M36', description: 'Evacuated seventeen hold-worlds threatened by an expanding warp storm, relocating millions of Kin in a vast fleet operation.' },
      { name: 'First Contact Wars', date: 'Late M41', description: 'Clashed with Imperium forces who encroached on Kin mining claims in the galactic fringe.' },
    ],
    strengths: ['Superior void warfare', 'Galactic exploration expertise', 'Diplomatic flexibility', 'Fast strike capability'],
    weaknesses: ['Spread thin across vast territories', 'Less fortified holds', 'Sometimes make questionable deals with outsiders'],
    color: '#d4a050',
    description: 'The Trans-Hyperian Alliance is the explorer-League, sending kinbands and prospecting fleets far beyond the core into territories claimed by the Imperium, Orks, and worse. They maintain more contact with the galaxy at large than any other League, and their void-farers have mapped gravitational anomalies, warp currents, and mineral deposits across vast stretches of space. While other Leagues view outsiders with suspicion, the Trans-Hyperians see opportunity — and profit.',
  },
  {
    id: 'kronos-hegemony',
    name: 'Kronus Hegemony',
    parentFaction: 'votann',
    leader: 'Hegemonic Council',
    baseLocation: 'Deep Galactic Core',
    baseX: 0.46,
    baseY: 0.49,
    combatDoctrine: 'Relentless offensive warfare. The Kronus Hegemony fights with grim determination, viewing combat as a necessary transaction — the cost of survival in a hostile galaxy.',
    knownFor: 'The most militant of the major Leagues, the Kronus Hegemony maintains the largest standing military force among the Kin. They pursue grudges with cold, calculated fury.',
    personnel: [
      { name: 'Kâhl Drekki Blackhand', role: 'War Kâhl', description: 'The foremost military leader of the Kronus Hegemony, known for his relentless prosecution of wars of reclamation.' },
    ],
    battles: [
      { name: 'The Grudge of Ryza', date: 'M41', description: 'Launched a devastating strike against an Ork empire that had overrun Kin mining claims near Ryza.' },
    ],
    strengths: ['Massive military reserves', 'Fanatical determination', 'Experienced warriors', 'Grudge-driven morale'],
    weaknesses: ['Aggression leads to costly wars', 'Slower economic growth', 'Rigid command structure'],
    color: '#a07028',
    description: 'The Kronus Hegemony is the iron fist of the Leagues of Votann. Where other Leagues prefer trade and diplomacy, the Kronus Hegemony answers every slight with overwhelming force. Their kinbands are the most battle-hardened among the Kin, and their Votann is said to calculate the precise cost of vengeance down to the last round of ammunition. The Hegemony keeps meticulous records of grudges — debts of blood that must be paid, no matter how many centuries it takes.',
  },
  {
    id: 'urani-surtr-regulates',
    name: 'Urani-Surtr Regulates',
    parentFaction: 'votann',
    leader: 'The Regulators',
    baseLocation: 'Galactic Core Rim',
    baseX: 0.52,
    baseY: 0.50,
    combatDoctrine: 'Methodical siege warfare and defensive operations. The Urani-Surtr specialize in holding territory against all comers.',
    knownFor: 'Known for their fierce independence and their mastery of gravitational manipulation technology. Their Cthonian Beserks are among the most feared close-quarters fighters in the galaxy.',
    personnel: [
      { name: 'Regulator-Prime Azkan', role: 'Chief Regulator', description: 'Oversees the defense of Urani-Surtr territories with methodical precision, treating warfare as a regulatory problem to be solved.' },
    ],
    battles: [
      { name: 'Siege of Hold-Surtr', date: 'M40', description: 'Defended their primary hold against a Drukhari raiding force for three years without yielding a single level.' },
    ],
    strengths: ['Gravitational manipulation tech', 'Unbreakable defensive positions', 'Cthonian Beserks elite units', 'Methodical planning'],
    weaknesses: ['Extremely slow to act offensively', 'Bureaucratic decision chains', 'Limited fleet projection'],
    color: '#b89040',
    description: 'The Urani-Surtr Regulates govern their holds with the precision of accountants and the stubbornness of mountains. Every aspect of their society is regulated, measured, and optimized — from resource allocation to ammunition expenditure in battle. Their Cthonian Beserks, Kin who willingly submit to augmetic enhancement and controlled rage, are their most terrifying weapon: unstoppable close-quarters fighters who charge into the densest enemy formations.',
  },
];

// ============================================================
// COMBINED EXPORT — ALL SUB-FACTIONS
// ============================================================

// ============================================================
// ADEPTUS MECHANICUS — FORGE WORLDS
// ============================================================

export const mechanicusForgeWorlds: SubFaction[] = [
  {
    id: 'mars',
    name: 'Mars — Forge World Primus',
    parentFaction: 'mechanicus',
    leader: 'Fabricator-General',
    baseLocation: 'Mars, Sol System',
    baseX: 0.47,
    baseY: 0.46,
    combatDoctrine: 'As the first and greatest Forge World, Mars deploys the full breadth of Mechanicus military might — Titan Legions, Skitarii maniples, and Electro-Priests in overwhelming combined-arms assaults.',
    knownFor: 'Birthplace of the Cult Mechanicus and seat of the Fabricator-General. Holds the largest repositories of Standard Template Constructs in the Imperium.',
    personnel: [
      { name: 'Belisarius Cawl', role: 'Archmagos Dominus', description: 'Ten-thousand-year-old genius responsible for the Primaris Space Marines and the Cawl Inferior.' },
      { name: 'Fabricator-General', role: 'Head of the Adeptus Mechanicus', description: 'Supreme leader of the Mechanicus and permanent member of the High Lords of Terra.' },
    ],
    battles: [
      { name: 'Schism of Mars', date: '005.M31', description: 'Civil war between loyalist and traitor Mechanicum forces during the Horus Heresy. Kelbor-Hal turned Mars to Horus, devastating the Forge World.' },
      { name: 'Defence of Mars', date: 'M42', description: 'Repelled daemonic incursions during the Great Rift\'s opening, with Belisarius Cawl activating ancient defensive protocols.' },
    ],
    strengths: ['Greatest concentration of Titans in the Imperium', 'Unmatched STC archives', 'Political power as High Lords member', 'Belisarius Cawl\'s innovations'],
    weaknesses: ['Internal political factions constantly scheme', 'Dogmatic adherence to ritual slows adaptation', 'Reliance on ancient technology not fully understood'],
    color: '#c74420',
    description: 'Mars is the Red Planet, the first and most powerful Forge World in the Imperium. It is the seat of the Fabricator-General and the spiritual heart of the Cult Mechanicus. Beneath its rust-red surface lie continent-spanning manufactoria, data-vaults containing irreplaceable STC fragments, and the sacred precincts of the Omnissiah. During the Horus Heresy, Mars was torn apart by civil war as Kelbor-Hal sided with Horus, and the scars of that schism remain to this day.',
  },
  {
    id: 'metalica',
    name: 'Metalica',
    parentFaction: 'mechanicus',
    leader: 'Fabricator Locum',
    baseLocation: 'Metalica, Ultima Segmentum',
    baseX: 0.62,
    baseY: 0.38,
    combatDoctrine: 'Renowned for aggressive, forward-deploying Skitarii legions and sonic weaponry. Metalica\'s forces advance in relentless waves, preceded by deafening sonic bombardment.',
    knownFor: 'One of the most militarily aggressive Forge Worlds. Their blank white livery and use of sonic weapons make them distinctive on any battlefield.',
    personnel: [
      { name: 'Fabricator Locum Hessk-11', role: 'Forge Master', description: 'Oversees Metalica\'s vast military output and crusade contributions.' },
    ],
    battles: [
      { name: 'War of Confessors', date: 'M36', description: 'Metalica\'s Skitarii fought alongside the Ecclesiarchy during the Age of Apostasy, deploying sonic weapons that shattered enemy morale.' },
    ],
    strengths: ['Vast Skitarii legions', 'Sonic weaponry specialization', 'Aggressive military doctrine', 'High industrial output'],
    weaknesses: ['Overextension due to aggressive posture', 'Less politically influential than Mars', 'Limited Titan complement'],
    color: '#c7c7c7',
    description: 'Metalica is one of the most militant Forge Worlds in the Imperium. Its legions of white-clad Skitarii are feared across the galaxy for their relentless advance and devastating sonic weaponry. The Forge World\'s vast manufactoria produce weapons and war materiel at a prodigious rate, fueling crusades across multiple segmentums.',
  },
  {
    id: 'ryza',
    name: 'Ryza',
    parentFaction: 'mechanicus',
    leader: 'Fabricator Locum',
    baseLocation: 'Ryza, Ultima Segmentum',
    baseX: 0.58,
    baseY: 0.52,
    combatDoctrine: 'Plasma weapon specialists. Ryza\'s forces field more plasma weaponry per capita than any other Forge World, from infantry plasma calivers to plasma-armed Kastelan Robots.',
    knownFor: 'Second only to Mars in plasma technology expertise. Their orange-clad Skitarii wield devastating plasma weaponry with unmatched skill.',
    personnel: [
      { name: 'Magos Plasma-Dominus Xanthia', role: 'Chief Plasma Researcher', description: 'Leads Ryza\'s plasma containment field innovations.' },
    ],
    battles: [
      { name: 'Siege of Ryza', date: 'M42', description: 'Ryza was besieged by massive Ork WAAAGH! forces. The Forge World\'s plasma weaponry turned the tide, vaporizing entire Ork formations.' },
    ],
    strengths: ['Unmatched plasma technology', 'High-energy weapons output', 'Experienced in sustained defensive warfare'],
    weaknesses: ['Plasma weapon instability risks', 'Constant Ork raids deplete resources', 'Narrow technological focus'],
    color: '#e87030',
    description: 'Ryza is the Imperium\'s foremost center of plasma technology, second only to Mars itself. The Forge World\'s Tech-Priests have devoted millennia to perfecting plasma containment and focusing, producing weapons of extraordinary destructive power. Under near-constant threat from Ork invasions, Ryza\'s Skitarii have become hardened veterans who wield their distinctive plasma weaponry with deadly precision.',
  },
  {
    id: 'graia',
    name: 'Graia',
    parentFaction: 'mechanicus',
    leader: 'Fabricator Locum',
    baseLocation: 'Graia, Segmentum Tempestus',
    baseX: 0.40,
    baseY: 0.60,
    combatDoctrine: 'Fanatical devotion to the Omnissiah drives Graia\'s warriors to fight with unwavering determination. Their Skitarii are known for refusing to retreat under any circumstances.',
    knownFor: 'Extreme dogmatism even by Mechanicus standards. Graia\'s Tech-Priests are among the most religiously devoted to the Machine God.',
    personnel: [
      { name: 'Magos Dogmaticus Verilund', role: 'Chief Doctrinaire', description: 'Enforces the strictest interpretation of the Cult Mechanicus across Graia\'s forge-fanes.' },
    ],
    battles: [
      { name: 'Battle for Graia', date: 'M41', description: 'Graia was invaded by Orks, and the fanatical Skitarii defenders held every shrine and forge-fane with suicidal determination until relief arrived.' },
    ],
    strengths: ['Unbreakable morale', 'Fanatical devotion', 'Strong defensive fortifications'],
    weaknesses: ['Inflexible tactical doctrine', 'Extreme dogmatism limits innovation', 'High casualty rates from refusal to retreat'],
    color: '#886644',
    description: 'Graia is a Forge World renowned for the fanatical devotion of its Tech-Priests and Skitarii to the Cult Mechanicus. Their religious fervor surpasses even Mars, and their warriors are known for fighting to the last with absolute conviction in the Omnissiah\'s protection. This makes them terrifying defensive fighters but sometimes costly on the offensive.',
  },
  {
    id: 'stygies_viii',
    name: 'Stygies VIII',
    parentFaction: 'mechanicus',
    leader: 'Fabricator Locum',
    baseLocation: 'Stygies VIII, Segmentum Obscurus',
    baseX: 0.35,
    baseY: 0.32,
    combatDoctrine: 'Infiltration and information warfare. Stygies VIII employs stealth technology, xenos-derived innovations, and covert operations that would horrify more orthodox Forge Worlds.',
    knownFor: 'Secretly studies and reverse-engineers xenos technology despite the Mechanicus prohibition. Known as the "Xenarite" Forge World.',
    personnel: [
      { name: 'Magos Xenobiologis Dhar-Cyvek', role: 'Chief Xenarite', description: 'Leads forbidden research into xenos technology integration, operating in Stygies VIII\'s hidden laboratories.' },
    ],
    battles: [
      { name: 'Xenarite Purge', date: 'M37', description: 'Survived a near-purge by the Inquisition when their xenos technology research was partially exposed. Managed to hide the true extent of their heretical studies.' },
    ],
    strengths: ['Advanced stealth technology', 'Xenos tech reverse-engineering', 'Covert operations expertise', 'Adaptive innovation'],
    weaknesses: ['Heretical practices risk Inquisitorial purge', 'Secretive nature limits alliances', 'Xenos contamination risks'],
    color: '#445566',
    description: 'Stygies VIII is the most controversial Forge World in the Imperium, secretly practicing the forbidden art of xenos technology study. Their Tech-Priests, known as Xenarites, reverse-engineer alien devices to create uniquely advanced weapons and stealth systems. This heresy is hidden behind a facade of orthodoxy, but the Inquisition has long harboured suspicions about Stygies VIII\'s true activities.',
  },
  {
    id: 'lucius',
    name: 'Lucius',
    parentFaction: 'mechanicus',
    leader: 'Fabricator Locum',
    baseLocation: 'Lucius, Segmentum Solar',
    baseX: 0.44,
    baseY: 0.42,
    combatDoctrine: 'Lucius is a hollow world — its forges are built within the planet\'s interior. Their forces specialize in subterranean and close-quarters warfare, and their manufacturing is largely self-contained.',
    knownFor: 'A hollow Forge World with forges built inside the planet itself. Lucius produces some of the Imperium\'s finest augmetic limbs and bionic enhancements.',
    personnel: [
      { name: 'Fabricator Locum Myros-Eta', role: 'Forge Master', description: 'Manages the labyrinthine interior forges of Lucius with meticulous efficiency.' },
    ],
    battles: [
      { name: 'Defence of the Interior', date: 'M41', description: 'Repelled a Dark Eldar raiding force that attempted to infiltrate Lucius through forgotten access tunnels, fighting a brutal subterranean battle.' },
    ],
    strengths: ['Self-contained manufacturing', 'Naturally fortified hollow world', 'Expert augmetics production', 'Subterranean warfare expertise'],
    weaknesses: ['Limited surface presence', 'Vulnerable to planet-scale weapons', 'Claustrophobic environments limit vehicle deployment'],
    color: '#997744',
    description: 'Lucius is unique among Forge Worlds — it is a hollow planet, its entire surface a barren shell while continent-spanning manufactoria operate within its cavernous interior. The world\'s Tech-Priests have turned this geological quirk into an advantage, building forge-fanes of staggering scale protected by thousands of kilometers of rock. Lucius is renowned for producing the finest augmetic replacements and bionic enhancements in the Imperium.',
  },
];

// ============================================================
// DARK MECHANICUM — HELL-FORGES
// ============================================================

export const darkMechanicumForges: SubFaction[] = [
  {
    id: 'xana_ii',
    name: 'Xana II — Hell-Forge Primus',
    parentFaction: 'dark_mechanicum',
    leader: 'Arch-Heretek Council',
    baseLocation: 'Xana II, Eye of Terror',
    baseX: 0.30,
    baseY: 0.34,
    combatDoctrine: 'Daemon-engine production and warp-infused technology. Xana II\'s forces field vast numbers of daemon engines, possessed vehicles, and warp-corrupted automata.',
    knownFor: 'The greatest Hell-Forge in the Eye of Terror. Produces daemon engines, corrupted Titans, and forbidden weapons for the Chaos Legions.',
    personnel: [
      { name: 'Arch-Heretek Draykavac', role: 'Forge Lord', description: 'One of the original traitor Magos who turned to Horus during the Heresy. Now a twisted amalgamation of flesh, machine, and warp energy.' },
    ],
    battles: [
      { name: 'The Binding of Xana', date: '007.M31', description: 'Xana II was brought into Horus\'s rebellion through a combination of bribery and daemonic coercion, its forges turned to producing weapons for the traitor legions.' },
    ],
    strengths: ['Daemon engine mass production', 'Warp-infused technology', 'No ethical constraints on innovation', 'Vast corrupted manufactoria'],
    weaknesses: ['Warp corruption makes technology unpredictable', 'Internal power struggles', 'Dependence on warp energy sources'],
    color: '#8b2252',
    description: 'Xana II is the most infamous Hell-Forge in the Eye of Terror, a nightmare mirror of Mars where the Dark Mechanicum practices forbidden techno-sorcery without restraint. Its continent-spanning forges churn out daemon engines, warp-corrupted automata, and weapons that blend technology with bound daemonic entities. The Forge World turned traitor during the Horus Heresy and has spent ten millennia perfecting the art of melding machine and daemon.',
  },
  {
    id: 'sarum',
    name: 'Sarum',
    parentFaction: 'dark_mechanicum',
    leader: 'Magos Reductor Cabal',
    baseLocation: 'Sarum, Warp Rift',
    baseX: 0.28,
    baseY: 0.42,
    combatDoctrine: 'Siege warfare using corrupted ordinatus engines and warp-powered siege weapons. Sarum specializes in the destruction of fortified positions using overwhelming, reality-warping firepower.',
    knownFor: 'Former Forge World of the Word Bearers\' home system. Specializes in corrupted siege engines and Ordinatus-class war machines.',
    personnel: [
      { name: 'Magos Reductor Inar Satarael', role: 'Master of Ordnance', description: 'Commands the hell-forges of Sarum, producing daemonically-enhanced siege weaponry for the Long War.' },
    ],
    battles: [
      { name: 'Fall of Sarum', date: '005.M31', description: 'The Word Bearers corrupted Sarum\'s Mechanicum contingent, turning the Forge World into a bastion of dark industry during the Heresy.' },
    ],
    strengths: ['Corrupted Ordinatus engines', 'Siege warfare expertise', 'Word Bearers alliance', 'Warp-enhanced ordnance'],
    weaknesses: ['Limited production versatility', 'Dependent on Word Bearers patronage', 'Siege focus limits mobility'],
    color: '#6b1040',
    description: 'Sarum was once a loyalist Forge World in the Colchis system before the Word Bearers turned it to Chaos. Now it is a Hell-Forge dedicated to the production of siege weapons of terrifying power. Its Magos Reductors blend daemonic possession with macro-ordnance technology, creating world-breaking weapons that can crack fortress walls across dimensions.',
  },
  {
    id: 'cyclothrathe',
    name: 'Cyclothrathe',
    parentFaction: 'dark_mechanicum',
    leader: 'Council of Hereteks',
    baseLocation: 'Cyclothrathe, Eye of Terror',
    baseX: 0.26,
    baseY: 0.30,
    combatDoctrine: 'Warp-spawned energy weapons and experimental techno-sorcery. Cyclothrathe\'s forces use prototype weapons that blur the line between technology and sorcery.',
    knownFor: 'Notorious for developing the most experimental and unstable warp-technology weapons. Their creations are feared even by other Dark Mechanicum forges.',
    personnel: [
      { name: 'Arch-Heretek Umbraxa', role: 'Chief Experimenter', description: 'Leads Cyclothrathe\'s research into warp-technology fusion, producing weapons that defy the laws of physics.' },
    ],
    battles: [
      { name: 'The Reality Tear Incident', date: 'M38', description: 'A weapons test on Cyclothrathe tore a permanent hole in reality, creating a minor warp rift that the Dark Mechanicum now uses as an energy source.' },
    ],
    strengths: ['Cutting-edge warp-tech weapons', 'Reality-manipulating technology', 'No restraints on experimentation'],
    weaknesses: ['Extreme instability of creations', 'High casualty rates from experiments', 'Other factions distrust their volatile technology'],
    color: '#5a1850',
    description: 'Cyclothrathe is the most experimental and dangerous of the Dark Mechanicum\'s Hell-Forges. Its Hereteks push the boundaries of warp-technology fusion further than any other forge, creating weapons that manipulate reality itself. The cost of this innovation is catastrophic — entire forge-fanes are regularly consumed by warp breaches caused by failed experiments. Yet the weapons that survive testing are among the most devastating in the galaxy.',
  },
];

export const allSubFactions: SubFaction[] = [
  ...chaosWarbands,
  ...orkClans,
  ...aeldariCraftworlds,
  ...drukhari,
  ...tauSepts,
  ...necronDynasties,
  ...tyranidHiveFleets,
  ...votannLeagues,
  ...mechanicusForgeWorlds,
  ...darkMechanicumForges,
];

export default allSubFactions;
