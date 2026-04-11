// ============================================================
// WARHAMMER 40K — EXPANDED CHARACTER DOSSIER LIBRARY
// ============================================================

export interface CharacterRelationship {
  characterName: string;
  relationship: string;
  description: string;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  factionId: string;
  subfaction: string;
  founding?: string;
  era: string;
  status: 'alive' | 'dead' | 'missing' | 'daemon' | 'entombed' | 'unknown';
  description: string;
  detailedBackground: string;
  notableDeeds: string[];
  relationships: CharacterRelationship[];
  imageUrl?: string;
  category: 'primarch' | 'chapter_master' | 'captain' | 'librarian' | 'chaplain' | 'champion' | 'warboss' | 'farseer' | 'ethereal' | 'overlord' | 'hive_mind' | 'archon' | 'daemon_prince' | 'sorcerer' | 'commissar' | 'inquisitor' | 'general' | 'other';
}

export const characters: Character[] = [

  // ============================================================
  // PRIMARCHS — Part 1 (I through X)
  // ============================================================
  {
    id: 'primarch-lion-eljonson',
    name: "Lion El'Jonson",
    title: 'Primarch of the Dark Angels, First Among Equals',
    factionId: 'imperium',
    subfaction: 'Dark Angels',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, Era Indomitus',
    status: 'alive',
    description: "Primarch of the I Legion, a peerless tactician and master of secrets who has returned in the Era Indomitus.",
    detailedBackground: `Lion El'Jonson was discovered on the death world of Caliban, where he had survived alone in its lethal forests since infancy. Raised among lethal beasts and psychic horrors, he became the greatest warrior of the knightly Order, eventually becoming its Grand Master and purging Caliban of the Great Beasts. When the Emperor arrived, the Lion was reunited with his Legion and led the Dark Angels on a campaign of devastating conquest across the galaxy.

During the Horus Heresy, the Lion remained loyal but was plagued by political maneuvering and the secret treachery of his trusted lieutenant Luther. His Legion was fractured from within — Luther and a cadre of warriors who would become the Fallen had turned to Chaos. In the final confrontation at the Siege of Caliban, Luther struck the Lion down with sorcerous power, shattering the planet itself. The Watchers in the Dark spirited the comatose Primarch deep beneath the asteroid fortress known as The Rock.

For ten thousand years the Lion slept, guarded by the enigmatic Watchers, while his sons hunted the Fallen across time and space. In the Era Indomitus, he has at last awakened — changed, perhaps humbled, and burning with purpose. He now fights across the Imperium Nihilus, a demigod returned to a galaxy far darker than the one he left behind.`,
    notableDeeds: [
      'Led the Dark Angels Legion during the Great Crusade, conquering hundreds of worlds',
      'Defeated the Chaos-corrupted Luther and the Fallen Angels at the Battle of Caliban',
      'Returned to the Imperium in the Era Indomitus, fighting in the Imperium Nihilus',
      'Established the Hexagrammaton, the secret inner orders of the Dark Angels',
      'Slew countless Great Beasts of Caliban single-handedly before the Emperor found him',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Rival', description: "The Lion and Guilliman have always competed for supremacy. Both are master strategists, but their methods differ profoundly — Guilliman builds empires while the Lion destroys threats in shadow." },
      { characterName: 'Luther', relationship: 'Nemesis', description: "Once the Lion's closest mentor and adopted father on Caliban, Luther's jealousy and Chaos corruption led to the betrayal that shattered their world and defined the Dark Angels' eternal shame." },
      { characterName: 'Leman Russ', relationship: 'Rival', description: "The Wolf King and the Lion clashed famously at their first meeting, and their rivalry endured throughout the Great Crusade. Both respected the other's prowess but neither would ever admit it." },
      { characterName: 'Azrael', relationship: 'Successor', description: "Azrael led the Dark Angels for centuries in the Lion's absence, guarding the Chapter's darkest secrets. The Lion's return has fundamentally altered the power dynamic within the Chapter." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-lost-ii',
    name: 'The II Primarch',
    title: 'Lost Primarch of the Second Legion',
    factionId: 'imperium',
    subfaction: 'Unknown (Expunged)',
    founding: 'First Founding',
    era: 'Great Crusade (presumed)',
    status: 'unknown',
    description: "The identity, deeds, and fate of the Second Primarch have been deliberately expunged from all Imperial records.",
    detailedBackground: `The identity of the Second Primarch represents one of the most profound mysteries of the Imperium. All records pertaining to this individual — their name, their homeworld, their deeds, and the fate of their Legion — have been so thoroughly purged from Imperial archives that not even the most powerful of the Inquisition's data-savants can recover a single fragment. The erasure was performed with such precision and completeness that it could only have been authorized by the Emperor Himself.

What little can be inferred comes from oblique references by other Primarchs during the Great Crusade. The surviving brothers occasionally alluded to a shared trauma or cautionary lesson, suggesting that whatever befell the Second Primarch served as a grim warning. Some scholars theorize the Second and Eleventh Primarchs were destroyed for genetic instability; others believe they committed acts so heretical that memory itself was deemed dangerous.

The warriors of the Second Legion were reportedly absorbed into the Ultramarines and possibly other Legions, their identities scrubbed and their oaths resworn. The completeness of the erasure — across millions of worlds, billions of data-stacks, and the minds of the Primarchs themselves — speaks to an act of will so absolute that only a being of the Emperor's power could have accomplished it.`,
    notableDeeds: [
      'All records expunged from Imperial archives by order of the Emperor',
      'Legion disbanded and warriors absorbed into other Legions',
      'Fate and deeds remain one of the greatest mysteries of the Imperium',
    ],
    relationships: [
      { characterName: 'The XI Primarch', relationship: 'Unknown', description: "Both Lost Primarchs were expunged simultaneously or in close succession, suggesting their fates may be linked in some way unknown to Imperial scholars." },
      { characterName: 'Roboute Guilliman', relationship: 'Unknown', description: "The Ultramarines Legion swelled dramatically in size around the time of the Lost Legions' erasure, leading to persistent theories that their warriors were folded into Guilliman's command." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-fulgrim',
    name: 'Fulgrim',
    title: "Primarch of the Emperor's Children, The Phoenician, Daemon Prince of Slaanesh",
    factionId: 'chaos',
    subfaction: "Emperor's Children",
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'daemon',
    description: "The perfectionist Primarch whose obsessive quest for excellence led him to damnation and Daemonhood under Slaanesh.",
    detailedBackground: `Fulgrim was the most physically perfect of the Primarchs, a being of transcendent beauty and consummate martial skill. Raised on the dying world of Chemos, he single-handedly revitalized its failing civilization through sheer will and ingenuity, earning the name 'The Phoenician' for his ability to create splendor from ruin. His Emperor's Children Legion embodied his philosophy of absolute perfection in all things — warfare, art, music, and philosophy.

His downfall began with the discovery of a Slaaneshi daemon blade on the world of Laer. The weapon's whispered promises of perfection beyond mortal limits slowly corroded Fulgrim's already obsessive nature. By the time of the Isstvan V Dropsite Massacre, he had fallen completely — murdering his closest brother Ferrus Manus with the cursed blade in a moment of daemonic possession. The act shattered what remained of Fulgrim's original soul; he surrendered himself willingly to Slaanesh's embrace.

As a Daemon Prince, Fulgrim is a being of horrifying beauty and limitless cruelty. His serpentine form commands the Emperor's Children in endless pursuits of sensation and excess. He wounded Roboute Guilliman with a poisoned blade at the Battle of Thessala, nearly killing the Lord of Ultramar. He dwells now in a palace of pleasures within the Eye of Terror, an immortal monument to what happens when the pursuit of perfection becomes an end unto itself.`,
    notableDeeds: [
      'Slew his closest brother Ferrus Manus at the Dropsite Massacre on Isstvan V',
      'Ascended to become a Daemon Prince of Slaanesh',
      'Dueled and gravely wounded Roboute Guilliman at the Battle of Thessala',
      'Led the assault on the Imperial Palace during the Siege of Terra',
      'Rebuilt the dying world of Chemos into a thriving civilization before the Emperor found him',
    ],
    relationships: [
      { characterName: 'Ferrus Manus', relationship: 'Brother / Victim', description: "Fulgrim and Ferrus Manus were the closest of all Primarch pairings, bonding over their shared love of craftsmanship. Fulgrim's murder of Ferrus was the ultimate corruption of that bond." },
      { characterName: 'Roboute Guilliman', relationship: 'Nemesis', description: "Fulgrim struck Guilliman down with a poisoned blade at Thessala, placing him in stasis for ten millennia. Their enmity transcends mortal hatred." },
      { characterName: 'Lucius the Eternal', relationship: 'Champion', description: "Lucius serves as the foremost swordsman of the Emperor's Children, embodying Slaanesh's gift of eternal combat — anyone who slays him becomes him." },
      { characterName: 'Horus Lupercal', relationship: 'Ally', description: "Fulgrim was among the first Primarchs Horus corrupted, his pride and obsession making him an easy target for the Warmaster's manipulation." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'primarch-perturabo',
    name: 'Perturabo',
    title: 'Primarch of the Iron Warriors, Lord of Iron, Daemon Prince of Chaos Undivided',
    factionId: 'chaos',
    subfaction: 'Iron Warriors',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'daemon',
    description: "The embittered master siege-engineer whose resentment toward the Emperor and his brothers drove him to Chaos.",
    detailedBackground: `Perturabo was a genius of fortification and destruction without equal, a Primarch whose brilliance was matched only by the depth of his bitterness. Raised on the world of Olympia, he was adopted by a tyrant and never loved, developing a brooding, paranoid temperament. He could design and dismantle any fortress, calculate any trajectory, and outthink any siege — yet the Emperor assigned him only the most grueling, thankless garrison duties while brothers like Dorn received glory and praise.

His resentment festered across decades of grinding sieges and decimation orders. When Horus offered him a chance to tear down everything the Emperor had built, Perturabo accepted with cold fury. His first act of rebellion was the decimation of his own homeworld Olympia, slaughtering its population when they rose against him. During the Heresy, he orchestrated some of the most devastating sieges in human history, and his rivalry with Rogal Dorn reached its apex at the Iron Cage — a trap that nearly destroyed the Imperial Fists.

After the Heresy, Perturabo retreated to the daemon world of Medrengard within the Eye of Terror, where he ascended to Daemonhood. His iron citadels span the Warp, impossibly vast constructions of malice and genius. He remains one of the most dangerous beings in the galaxy — a Daemon Primarch with the tactical brilliance of a master engineer and the immortal patience of a being who has eternity to plan his revenge.`,
    notableDeeds: [
      'Defeated Rogal Dorn\'s Imperial Fists at the Iron Cage, nearly destroying the Chapter',
      'Masterminded the siege of the Imperial Palace during the Horus Heresy',
      'Ascended to Daemonhood as a Daemon Prince of Chaos Undivided',
      'Destroyed his own homeworld of Olympia in a rage-fueled massacre',
      'Built the fortress world of Medrengard in the Eye of Terror',
    ],
    relationships: [
      { characterName: 'Rogal Dorn', relationship: 'Nemesis', description: "The rivalry between Perturabo and Dorn defined both Primarchs. Perturabo saw Dorn as the favored son who received praise for lesser work; Dorn saw Perturabo as a bitter, dangerous malcontent." },
      { characterName: 'Horus Lupercal', relationship: 'Ally', description: "Horus exploited Perturabo's resentment masterfully, offering recognition and purpose that the Emperor never had. Perturabo served Horus's rebellion with cold efficiency." },
      { characterName: 'Warsmith Honsou', relationship: 'Subordinate', description: "Honsou is one of the most notorious of Perturabo's Warsmiths, a half-breed warrior of Iron Warriors and Imperial Fists gene-seed who wages war with savage cunning." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'primarch-jaghatai-khan',
    name: 'Jaghatai Khan',
    title: 'Primarch of the White Scars, Great Khan, Warhawk of Chogoris',
    factionId: 'imperium',
    subfaction: 'White Scars',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'missing',
    description: "The swift and wild Primarch who mastered lightning warfare and vanished into the Webway pursuing Dark Eldar.",
    detailedBackground: `Jaghatai Khan was raised on the wind-swept steppes of Chogoris, where he united the warring tribes through speed, cunning, and an indomitable will. His White Scars Legion reflected his philosophy perfectly — they were the fastest, most mobile force in the Emperor's armies, masters of the lightning strike and the pursuit. The Khan cared nothing for politics or empire-building; he lived for the hunt, the ride, and the freedom of the open steppe translated to the void between stars.

During the Horus Heresy, the Khan's loyalty was uncertain for a time — both sides courted him, and his fierce independence made his allegiance unpredictable. When he finally declared for the Emperor, he did so with characteristic decisiveness, racing to Terra's defense and playing a critical role in breaking the traitor siege lines at the Eternity Gate. His White Scars fought with savage grace, their hit-and-run tactics devastating Mortarion's Death Guard at the Lion's Gate spaceport.

After the Heresy, the Khan grew restless. When Dark Eldar raiders struck at the Imperium, he pursued them into the Webway — that labyrinthine dimension between realspace and the Warp. He has not been seen since. The White Scars believe he still rides somewhere within that impossible realm, hunting the enemies of humanity in the spaces between worlds, and that he will return when his people need him most.`,
    notableDeeds: [
      'Defended the Lion\'s Gate spaceport during the Siege of Terra against Mortarion\'s Death Guard',
      'Led the pivotal White Scars attack that broke the traitor siege lines around the Imperial Palace',
      'Developed and mastered lightning-fast hit-and-run warfare that defined his Legion',
      'Pursued Dark Eldar into the Webway after the Heresy, vanishing from Imperial records',
      'United the warring tribes of Chogoris through speed, cunning, and martial supremacy',
    ],
    relationships: [
      { characterName: 'Mortarion', relationship: 'Nemesis', description: "The Khan and Mortarion clashed repeatedly during the Siege of Terra. Their opposing philosophies — speed versus endurance, freedom versus inevitability — made them natural enemies." },
      { characterName: 'Magnus the Red', relationship: 'Friend', description: "Despite their differences, the Khan and Magnus shared a surprising bond. The Khan valued knowledge and understood Magnus's pursuit of forbidden lore better than most brothers." },
      { characterName: 'Horus Lupercal', relationship: 'Former Brother', description: "Horus tried desperately to recruit the Khan to his rebellion, believing the independent Primarch would chafe under the Emperor's rule. The Khan's refusal was absolute." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-leman-russ',
    name: 'Leman Russ',
    title: 'Primarch of the Space Wolves, The Wolf King, Lord of Winter and War',
    factionId: 'imperium',
    subfaction: 'Space Wolves',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'missing',
    description: "The ferocious Wolf King who served as the Emperor's executioner before vanishing into the Eye of Terror.",
    detailedBackground: `Leman Russ was raised by the giant Fenrisian wolves Freki and Geri on the death world of Fenris, growing into the most fearsome warrior among the Primarchs. Blunt, boisterous, and possessed of an almost supernatural fighting instinct, he became King of the Russ tribe and eventually all of Fenris. His Space Wolves Legion embodied the savage nobility of their Primarch — fearless warriors who fought with the fury of the wolf and the loyalty of a pack-brother.

The Emperor used Russ as his personal executioner — the one Primarch willing to bring other Primarchs to heel when commanded. He was sent to censure Magnus the Red at the Burning of Prospero, a campaign that haunted him despite his outward bravado. During the Heresy, Russ fought with terrible fury, suffering grievous wounds at the hands of Horus himself during a failed assassination attempt. His near-death experience changed him, tempering his berserker rage with a newfound wisdom.

After the Heresy, Russ grew contemplative and distant. During a great feast, he stood before his assembled Chapter and spoke of a final quest — a journey into the Eye of Terror from which he might never return. He left behind only his armor, swearing he would return for the Wolftime, the final battle at the end of the universe. The Space Wolves have never stopped believing their king will come back, and the Rune Priests say that when Fenris burns, the Wolf King shall return.`,
    notableDeeds: [
      'Destroyed the Thousand Sons Legion at the Burning of Prospero on the Emperor\'s orders',
      'Served as the Emperor\'s personal executioner, bringing wayward Primarchs to account',
      'Nearly assassinated Horus at the Battle of the Alaxxes Nebula, suffering grievous wounds',
      'Departed into the Eye of Terror on a final quest, prophesying his return at the Wolftime',
      'United all the tribes of Fenris under his rule as King of the Russ',
    ],
    relationships: [
      { characterName: "Lion El'Jonson", relationship: 'Rival', description: "The Lion and the Wolf clashed at their first meeting and their rivalry never cooled. They fought to a standstill, earning mutual respect neither would acknowledge openly." },
      { characterName: 'Magnus the Red', relationship: 'Nemesis', description: "Russ was sent to bring Magnus to heel at Prospero. What was meant to be a censure became a massacre that Russ regretted, though he never admitted it publicly." },
      { characterName: 'Logan Grimnar', relationship: 'Successor', description: "Grimnar is the greatest Chapter Master the Space Wolves have produced since Russ himself. He carries the Wolf King's legacy with fierce determination." },
      { characterName: 'Bjorn the Fell-Handed', relationship: 'Last Companion', description: "Bjorn is the last living being to have fought alongside Leman Russ. Entombed in a Dreadnought, he is the Chapter's most sacred living relic." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-rogal-dorn',
    name: 'Rogal Dorn',
    title: 'Primarch of the Imperial Fists, Praetorian of Terra, The Vigilant',
    factionId: 'imperium',
    subfaction: 'Imperial Fists',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The stoic, unbreakable Primarch who fortified Terra and whose fate remains ambiguous — only his severed hand was recovered.",
    detailedBackground: `Rogal Dorn was the Praetorian of Terra — the greatest builder and defender among the Primarchs. Raised on the ice-locked world of Inwit, he developed an iron will and an absolute refusal to accept defeat or deception. His Imperial Fists Legion reflected his uncompromising nature: disciplined, stoic, and willing to endure any hardship in service to duty. Where other Primarchs conquered worlds, Dorn made them impregnable.

The Emperor's decision to recall Dorn to fortify Terra before the Horus Heresy was the defining moment of his life. He transformed the Imperial Palace into the greatest fortress in human history, a continent-spanning labyrinth of kill zones, void shields, and overlapping fields of fire. During the Siege, Dorn was the last line of defense, fighting alongside his sons on the walls even as the Traitor Legions hurled everything they had against his fortifications. He accompanied the Emperor aboard Horus's flagship, witnessing the deaths of both Sanguinius and the Warmaster.

After the Heresy, Dorn was shattered by grief and guilt. He led his Legion into the Iron Cage — a trap set by Perturabo — not from foolishness but from a self-destructive need to prove the Imperial Fists' endurance through suffering. His eventual fate is uncertain: Imperial records state he died leading a Black Crusade, with only his severed hand recovered and preserved as the Chapter's most sacred relic. Some whisper he may yet live.`,
    notableDeeds: [
      'Fortified the Imperial Palace on Terra, creating the greatest fortress in human history',
      'Witnessed the deaths of Sanguinius and Horus aboard the Vengeful Spirit',
      'Survived the Iron Cage trap set by Perturabo through sheer endurance',
      'Implemented the Second Founding, breaking the Legions into Chapters',
      'His severed hand, the Hand of Dorn, remains the most sacred relic of the Imperial Fists',
    ],
    relationships: [
      { characterName: 'Perturabo', relationship: 'Nemesis', description: "Dorn and Perturabo were mirror opposites — one built to defend, the other to destroy. Their rivalry transcended personal hatred, becoming a philosophical war between creation and annihilation." },
      { characterName: 'Sanguinius', relationship: 'Brother', description: "Dorn and Sanguinius shared a deep bond forged in the defense of Terra. Dorn was devastated by the Angel's death aboard the Vengeful Spirit." },
      { characterName: 'Sigismund', relationship: 'Son', description: "Sigismund was Dorn's greatest champion, the finest swordsman of all the Legions. Their relationship was strained by Sigismund's faith, but their respect was absolute." },
      { characterName: 'Roboute Guilliman', relationship: 'Brother', description: "Dorn initially opposed Guilliman's Codex Astartes but eventually accepted the necessity of dividing the Legions, though it nearly led to civil war." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-konrad-curze',
    name: 'Konrad Curze',
    title: 'Primarch of the Night Lords, The Night Haunter, Prince of Darkness',
    factionId: 'chaos',
    subfaction: 'Night Lords',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The tortured prophet of doom who ruled through terror and deliberately allowed his own assassination to prove a point.",
    detailedBackground: `Konrad Curze was the most tragic and horrifying of the Primarchs. He landed on the sunless hive world of Nostramo, a planet of perpetual darkness ruled by criminal overlords. Without mentor or guide, the infant Primarch grew feral in the underhive, surviving on refuse and developing a pathological obsession with justice through terror. He became the Night Haunter — a shadow that slaughtered criminals with such gruesome creativity that Nostramo's crime rate dropped to zero.

From birth, Curze was cursed with vivid, uncontrollable prophetic visions — almost all of them depicting death, betrayal, and the eventual fall of the Imperium. These visions drove him to the edge of sanity and beyond. He saw the Heresy before it happened, warned the Emperor, and was ignored. His Night Lords Legion became an instrument of pure terror, flaying entire populations to compel compliance. Other Primarchs were disgusted, but Curze argued that fear was the only honest form of governance — and that the Emperor's own methods differed only in hypocrisy.

After the Heresy, Curze retreated to a fortress of darkness, raving and killing, haunted by the prophecy of his own death. When the Callidus assassin M'Shen came for him, he dismissed his guards and faced her alone, deliberately allowing himself to be killed. His final words — 'Death is nothing compared to vindication' — were recorded by the vid-skulls he had positioned to capture the moment. He died to prove that his father's system of justice through force was no different from his own.`,
    notableDeeds: [
      'Pacified the criminal world of Nostramo through absolute terror as the Night Haunter',
      'Warned the Emperor of Horus\'s treachery through prophetic visions, only to be disbelieved',
      'Led his Legion in campaigns of terror and psychological warfare across the Heresy',
      'Allowed the assassin M\'Shen to kill him, proving his philosophical point about justice through fear',
      'Destroyed his own homeworld of Nostramo by orbital bombardment',
    ],
    relationships: [
      { characterName: 'Sanguinius', relationship: 'Opposite', description: "Sanguinius was everything Curze was not — beautiful, beloved, and hopeful. Curze despised and envied the Angel in equal measure, seeing him as proof of the universe's cruelty." },
      { characterName: 'Rogal Dorn', relationship: 'Enemy', description: "Curze attacked Dorn in a moment of madness aboard the Invincible Reason, scarring the Praetorian and earning his implacable hatred." },
      { characterName: 'Vulkan', relationship: 'Victim', description: "Curze captured and tortured Vulkan repeatedly during the Heresy, killing the Perpetual Primarch over and over, unable to make the death permanent." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-sanguinius',
    name: 'Sanguinius',
    title: 'Primarch of the Blood Angels, The Great Angel, The Pure',
    factionId: 'imperium',
    subfaction: 'Blood Angels',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The most beloved Primarch whose sacrifice against Horus saved the Emperor but cursed his sons with the Black Rage.",
    detailedBackground: `Sanguinius was the most beloved of all the Primarchs — a being of transcendent beauty with great angelic wings, whose mere presence inspired awe and devotion in all who beheld him. Raised on the irradiated moon of Baal Secundus among the mutant tribes of the Blood, he united his people through compassion rather than conquest. Many believed he should have been Warmaster instead of Horus, a sentiment that Horus himself came to resent with terrible consequences.

The Blood Angels Legion under Sanguinius became synonymous with artistic excellence and terrible fury in battle. Yet the Angel harbored a dark secret — the Red Thirst, a genetic flaw that drove his sons to crave blood and slip into berserk rage. He hid this shame from the Emperor, fearing his Legion would be destroyed as the Lost Legions had been. During the Heresy, Sanguinius fought with desperate heroism, banishing the Bloodthirster Ka'Bandha and holding the Eternity Gate of the Imperial Palace against an entire daemon host.

In the final hours of the Siege of Terra, Sanguinius boarded Horus's flagship, the Vengeful Spirit, alongside the Emperor and Rogal Dorn. He confronted Horus alone on the bridge, knowing his death was foretold. Despite his power, the Chaos-empowered Warmaster was too strong — Sanguinius was slain, but not before creating a chink in Horus's soul-armor through his sacrifice. This allowed the Emperor to finally destroy Horus. Sanguinius's death imprinted the Black Rage into the Blood Angels' gene-seed for all eternity — every son of Sanguinius carries the psychic echo of their father's final agony.`,
    notableDeeds: [
      'Held the Eternity Gate of the Imperial Palace during the Siege of Terra against a daemon host',
      'Slew the Bloodthirster Ka\'Bandha, who had broken the backs of a hundred Blood Angels',
      'Confronted Horus aboard the Vengeful Spirit, weakening the Warmaster through his sacrifice',
      'His death seeded the genetic curse of the Black Rage in all Blood Angels successors',
      'Was widely considered the most worthy candidate for Warmaster before Horus was chosen',
    ],
    relationships: [
      { characterName: 'Horus Lupercal', relationship: 'Brother / Killer', description: "Sanguinius and Horus were among the closest of all Primarch bonds. Horus's betrayal wounded the Angel deeply, and their final confrontation defined the Imperium's fate." },
      { characterName: 'Commander Dante', relationship: 'Legacy', description: "Dante has led the Blood Angels for over a thousand years, guided by visions of Sanguinius. He is the living embodiment of the Angel's legacy and the Chapter's noblest defender." },
      { characterName: "Ka'Bandha", relationship: 'Nemesis', description: "The Bloodthirster Ka'Bandha has been the eternal nemesis of the Blood Angels since Signus Prime, where the daemon nearly destroyed the entire Legion." },
      { characterName: 'Rogal Dorn', relationship: 'Brother', description: "Dorn and Sanguinius forged an unbreakable bond during the defense of Terra. Dorn was devastated by the Angel's death and carried the grief for the rest of his life." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-ferrus-manus',
    name: 'Ferrus Manus',
    title: 'Primarch of the Iron Hands, The Gorgon, The Iron Father',
    factionId: 'imperium',
    subfaction: 'Iron Hands',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The first Primarch to fall in the Heresy, decapitated by his closest brother Fulgrim at the Dropsite Massacre.",
    detailedBackground: `Ferrus Manus was the relentless, iron-willed Primarch of the Iron Hands, whose legendary hands were encased in living metal after he plunged them into the molten core of the silver serpent Asirnoth on the world of Medusa. He was a master smith and engineer, forging weapons of such quality that even the Emperor marveled at his craft. His doctrine held that the flesh was weak and that strength lay in the marriage of warrior and machine.

Of all his brothers, Ferrus was closest to Fulgrim. The two Primarchs forged weapons for each other — Ferrus created Fireblade for Fulgrim, while Fulgrim made Forgebreaker for Ferrus. Their bond was the deepest fraternal relationship among the Primarchs, which made Fulgrim's betrayal all the more devastating. When Horus sprung his trap at the Dropsite Massacre on Isstvan V, Ferrus led the loyalist charge with characteristic aggression, pushing ahead of his support.

Separated from his Legion and surrounded by traitors, Ferrus fought Fulgrim in a desperate duel. The Chaos-corrupted Phoenician severed Ferrus's head with a single stroke of the Laer blade, making the Gorgon the first Primarch to die in the Heresy. His death traumatized the Iron Hands so profoundly that they developed an even more extreme hatred of biological weakness, pursuing cybernetic replacement with obsessive fervor. His severed head was claimed by Chaos forces and used as a tool of corruption for millennia.`,
    notableDeeds: [
      'Slew the silver serpent Asirnoth, absorbing its living metal into his hands',
      'Was the first Primarch to die in the Horus Heresy, decapitated by Fulgrim',
      'Forged legendary weapons for his brothers, including Fireblade for Fulgrim',
      'Instilled the doctrine of flesh-rejection and machine-enhancement in his Legion',
      'His severed head was used by Chaos forces as a tool of corruption for millennia',
    ],
    relationships: [
      { characterName: 'Fulgrim', relationship: 'Brother / Killer', description: "Ferrus and Fulgrim shared the deepest bond of any Primarch pairing, forging weapons for each other. Fulgrim's murder of Ferrus remains the most tragic betrayal of the Heresy." },
      { characterName: 'Kardan Stronos', relationship: 'Legacy', description: "Stronos leads the Iron Hands in the 41st Millennium, carrying forward Ferrus's doctrines of strength through iron while struggling with the Chapter's pathological hatred of flesh." },
      { characterName: 'Vulkan', relationship: 'Brother', description: "Ferrus and Vulkan shared a love of the forge and the craft of war-making. Both were smith-kings, though their philosophies diverged on the value of human connection." },
    ],
    imageUrl: '',
    category: 'primarch',
  },

  // ============================================================
  // PRIMARCHS — Part 2 (XI through XX)
  // ============================================================
  {
    id: 'primarch-lost-xi',
    name: 'The XI Primarch',
    title: 'Lost Primarch of the Eleventh Legion',
    factionId: 'imperium',
    subfaction: 'Unknown (Expunged)',
    founding: 'First Founding',
    era: 'Great Crusade (presumed)',
    status: 'unknown',
    description: "Like the Second, the Eleventh Primarch and their Legion have been utterly erased from all Imperial records.",
    detailedBackground: `Like the Second Primarch, the identity and fate of the Eleventh Primarch and their Legion have been utterly erased from all Imperial records. No name, no homeworld, no deed survives in any accessible archive. The deliberate completeness of the erasure suggests the Emperor and the High Lords regarded whatever occurred as too dangerous or shameful to preserve even as a cautionary tale.

The Primarchs who survived into the Heresy era occasionally referenced the lost brothers in guarded, pained tones. Fulgrim once used the threat of 'being forgotten like the other two' as a barb against a brother, suggesting the loss was used as a disciplinary example. The Custodians, who served as the Emperor's personal guard and record-keepers, maintained absolute silence on the subject, implying they had been specifically ordered to forget.

Whatever befell the Eleventh Primarch, it occurred before the Horus Heresy and was sanctioned — or executed — by the Emperor Himself. The warriors of the Eleventh Legion were reportedly dispersed among other Legions, with the Ultramarines again being the most likely recipient. The truth, if it still exists anywhere, lies locked within the mind of the Emperor upon the Golden Throne.`,
    notableDeeds: [
      'All records expunged from Imperial archives by order of the Emperor',
      'Legion disbanded and warriors absorbed into other Legions',
      'Fate remains one of the greatest mysteries of the Imperium',
    ],
    relationships: [
      { characterName: 'The II Primarch', relationship: 'Unknown', description: "Both Lost Primarchs were expunged together, their fates apparently linked by some shared catastrophe or transgression that the Emperor deemed worthy of total erasure." },
      { characterName: 'Roboute Guilliman', relationship: 'Unknown', description: "Guilliman is suspected of having absorbed warriors from both Lost Legions into the Ultramarines, dramatically swelling his Legion's numbers." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-angron',
    name: 'Angron',
    title: 'Primarch of the World Eaters, The Red Angel, Daemon Primarch of Khorne',
    factionId: 'chaos',
    subfaction: 'World Eaters',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'daemon',
    description: "The most tragic of the Traitor Primarchs, a slave-gladiator whose Butcher's Nails drove him to become Khorne's avatar of rage.",
    detailedBackground: `Angron was perhaps the most pitiful of all the Primarchs. He landed on the world of Nuceria, where he was captured and forced into the gladiatorial pits. The Nucerian slavemasters implanted the Butcher's Nails — crude cybernetic implants that stimulated aggression while eroding all other emotions. Despite this mutilation, Angron led a slave revolt and was making his final stand against the armies of Nuceria when the Emperor teleported him away, abandoning his brothers-in-arms to be slaughtered.

Angron never forgave the Emperor for this betrayal. The Nails continued to erode his mind, leaving him capable of little beyond rage and violence. He ordered the same implants for his Legion — the War Hounds, renamed the World Eaters — despite the horrific attrition rate. His Legion became the most savage force in the Imperium, feared by friend and foe alike. When Horus offered war without restraint, Angron needed no convincing. The Nails were already driving him toward the Blood God.

During the Heresy, Angron ascended to become a Daemon Prince of Khorne, his mortal body consumed by the transformation on the world of Nuceria itself. In 999.M41, he manifested physically during the First War for Armageddon, leading a daemonic invasion that was only stopped when a brotherhood of Grey Knights sacrificed themselves to banish him. He remains one of the most active Daemon Primarchs, periodically breaking through the barriers of reality to unleash Khorne's fury upon the galaxy.`,
    notableDeeds: [
      'Led a slave revolt on Nuceria that nearly overthrew the planet\'s slavemasters',
      'Ascended to Daemon Prince of Khorne on the killing fields of Nuceria during the Heresy',
      'Manifested during the First War for Armageddon, driving entire populations mad with rage',
      'Was banished by a brotherhood of Grey Knights led by Supreme Grand Master Kaldor Draigo',
      'Ordered the Butcher\'s Nails implanted in his entire Legion, creating the World Eaters',
    ],
    relationships: [
      { characterName: 'Kaldor Draigo', relationship: 'Nemesis', description: "Draigo and 100 Grey Knights banished Angron from realspace during the First War for Armageddon, carving the name of each fallen brother into the Daemon Primarch's heart." },
      { characterName: "Khârn the Betrayer", relationship: 'Champion', description: "Khârn was Angron's equerry and the only World Eater who could occasionally reach the Primarch's buried humanity. After the Heresy, Khârn became Khorne's greatest mortal champion." },
      { characterName: 'Roboute Guilliman', relationship: 'Enemy', description: "Guilliman tried to reason with Angron at the Battle of Nuceria during the Shadow Crusade, but the Nails had left nothing of the brother he once knew." },
      { characterName: 'Lorgar Aurelian', relationship: 'Brother', description: "Lorgar orchestrated Angron's ascension to Daemonhood, performing the ritual on Nuceria that saved the dying Primarch by transforming him into a daemon." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'primarch-roboute-guilliman',
    name: 'Roboute Guilliman',
    title: 'Primarch of the Ultramarines, Lord Commander of the Imperium, Imperial Regent',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, Era Indomitus',
    status: 'alive',
    description: "The most politically gifted Primarch, author of the Codex Astartes, now resurrected as Lord Commander of a crumbling Imperium.",
    detailedBackground: `Roboute Guilliman is the most politically and administratively gifted of all the Primarchs, a warrior-statesman who built the realm of Ultramar into a shining beacon of civilization during the Great Crusade. Raised on the world of Macragge by the noble Konor Guilliman, he learned that true strength lay not merely in conquest but in the civilization that followed. His Ultramarines became the largest and most disciplined of all the Legions, and his Codex Astartes — the foundational military doctrine of the Space Marines — has governed the Imperium's defenders for ten thousand years.

After the Heresy, Guilliman restructured the Imperium as its Lord Commander, breaking the Legions into Chapters and establishing the systems of governance that endured for millennia. He was gravely wounded by Fulgrim's poisoned blade at the Battle of Thessala and placed in a stasis field on Macragge, frozen on the edge of death. For ten thousand years he remained suspended, a silent icon around which the Ultramarines built a shrine.

In 999.M41, Guilliman was resurrected through the combined efforts of Archmagos Belisarius Cawl, the Eldar god Ynnead's avatar Yvraine, and the power of the Emperor channeled through the artifact known as the Hand of Faith. He awoke to find the Imperium in a state far worse than anything he could have imagined — a decaying theocracy that had betrayed everything he fought to build. Now serving as Imperial Regent, he commands the Indomitus Crusade, deploying Primaris Space Marines across the galaxy while struggling against the twin threats of Chaos and institutional decay.`,
    notableDeeds: [
      'Authored the Codex Astartes, the foundational military doctrine of the Space Marines',
      'Orchestrated the Second Founding, dividing the Legions into Chapters',
      'Survived ten thousand years in stasis after Fulgrim\'s poisoned blade',
      'Led the Indomitus Crusade across the galaxy following his resurrection',
      'Commissioned Belisarius Cawl to develop the Primaris Space Marines over ten millennia',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Subordinate', description: "Calgar served as Chapter Master of the Ultramarines for centuries in Guilliman's absence. The Primarch's return altered their relationship, with Calgar adjusting to serving under his gene-father." },
      { characterName: 'Fulgrim', relationship: 'Nemesis', description: "Fulgrim nearly killed Guilliman with a poisoned blade at Thessala. Ten millennia later, Guilliman awoke with that wound still fresh in his memory and his hatred undimmed." },
      { characterName: "Lion El'Jonson", relationship: 'Rival', description: "Two returned Primarchs now walk the galaxy, and their competing visions of how to save the Imperium create both synergy and friction." },
      { characterName: 'Archmagos Dominus Belisarius Cawl', relationship: 'Ally', description: "Guilliman tasked Cawl with creating the Primaris Marines ten millennia ago. Their alliance is the foundation of the Imperium's military renaissance." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-mortarion',
    name: 'Mortarion',
    title: 'Primarch of the Death Guard, The Death Lord, Daemon Primarch of Nurgle',
    factionId: 'chaos',
    subfaction: 'Death Guard',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'daemon',
    description: "The grim reaper Primarch whose hatred of sorcery and tyranny made his eventual enslavement to Nurgle deeply ironic.",
    detailedBackground: `Mortarion was raised on the toxic death world of Barbarus, a planet shrouded in poisonous fog ruled by alien overlords called the Overlords of Barbarus. He grew strong in the toxic atmosphere, eventually leading the human populace in rebellion against their masters. He nearly defeated the greatest of the Overlords — his own adoptive father — before the Emperor intervened and struck the final blow, earning Mortarion's eternal resentment for denying him his vengeance.

Mortarion despised tyranny, sorcery, and weakness with equal fervor. Ironically, all three would define his fate. His Death Guard Legion were among the toughest warriors in the Imperium, capable of enduring environments that would kill any other Astartes. During the Heresy, Mortarion led his Legion toward Terra, but they were becalmed in the Warp by Nurgle's plagues. The First Captain Typhus deliberately opened the Legion to Nurgle's corruption, and Mortarion — watching his sons die in agony — surrendered to Nurgle to save them, becoming the very thing he had always despised: a slave to a power greater than himself.

As a Daemon Primarch, Mortarion rules the Plague Planet within the Eye of Terror. In the Era Indomitus, he launched the Plague Wars against Ultramar itself, finally confronting his returned brother Guilliman in direct battle. He commands the Death Guard in their endless mission to spread Nurgle's gifts across the galaxy, a tragic figure trapped between his hatred of his patron and his inability to break free.`,
    notableDeeds: [
      'Led the human revolt against the Overlords of Barbarus, liberating his homeworld',
      'Launched the Plague Wars against Ultramar in the Era Indomitus',
      'Became a Daemon Prince of Nurgle to save his Legion from the Destroyer Plague',
      'Commands the Death Guard in spreading Nurgle\'s plagues across the galaxy',
      'Fought Roboute Guilliman during the Plague Wars at the Battle of Iax',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Nemesis', description: "Mortarion launched the Plague Wars against Guilliman's realm of Ultramar in the Era Indomitus. Their battle at Iax was a clash of ideologies as much as arms." },
      { characterName: 'Jaghatai Khan', relationship: 'Rival', description: "The Khan and Mortarion were philosophical opposites — speed versus endurance, freedom versus inevitability. They clashed repeatedly during the Siege of Terra." },
      { characterName: 'Typhus', relationship: 'Subordinate / Rival', description: "Typhus deliberately damned the Death Guard to Nurgle's service. Mortarion knows this and despises his First Captain, but Nurgle's will keeps them bound together." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'primarch-magnus-the-red',
    name: 'Magnus the Red',
    title: 'Primarch of the Thousand Sons, The Crimson King, Daemon Primarch of Tzeentch',
    factionId: 'chaos',
    subfaction: 'Thousand Sons',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'daemon',
    description: "The sorcerer Primarch whose pursuit of forbidden knowledge damned him and his Legion to Tzeentch's service.",
    detailedBackground: `Magnus the Red was the most psychically powerful of all the Primarchs, a towering, one-eyed giant with crimson skin who could reshape reality with his mind. Raised on the world of Prospero among its coven of psykers, he built a civilization devoted to the pursuit of knowledge and the mastery of the Warp. His Thousand Sons Legion were warrior-scholars, each a potent psyker in their own right, and their libraries contained lore gathered from across the galaxy.

Magnus's tragedy was born from good intentions twisted by pride. When he learned of Horus's betrayal through his psychic powers, he broke through the Emperor's psychic wards on Terra to deliver the warning — but in doing so, he shattered the Emperor's secret Webway project, unleashing a daemon incursion beneath the Imperial Palace. The Emperor, enraged, sent Leman Russ and the Space Wolves to bring Magnus to heel. What should have been an arrest became a massacre: the Burning of Prospero destroyed the Thousand Sons' homeworld and scattered the Legion.

Cornered and desperate, Magnus accepted Tzeentch's bargain to save the remnant of his sons, ascending to Daemonhood. In the 41st Millennium, he launched the invasion of Fenris in revenge against the Space Wolves and later played a critical role in the Psychic Awakening. He is among the most active Daemon Primarchs, pursuing his own inscrutable agenda across the galaxy while serving — or perhaps manipulating — the Architect of Fate.`,
    notableDeeds: [
      'Shattered the Emperor\'s psychic wards on Terra while trying to warn of Horus\'s betrayal',
      'Survived the Burning of Prospero by accepting Tzeentch\'s bargain of Daemonhood',
      'Launched the invasion of Fenris in revenge against the Space Wolves',
      'Created the Planet of the Sorcerers within the Eye of Terror',
      'Played a critical role in the Psychic Awakening and the Ritual of the Damned',
    ],
    relationships: [
      { characterName: 'Leman Russ', relationship: 'Nemesis', description: "Russ was sent to destroy Magnus at Prospero. Their enmity is among the most bitter of all Primarch rivalries, though both harbor secret regrets about what happened." },
      { characterName: 'Ahriman', relationship: 'Son / Exile', description: "Ahriman was Magnus's greatest student, but his Rubric spell — intended to save the Legion — turned most Thousand Sons to dust. Magnus banished him, though their fates remain intertwined." },
      { characterName: 'Jaghatai Khan', relationship: 'Friend', description: "The Khan and Magnus shared a surprisingly close bond, both understanding the value of knowledge and the dangers of ignorance." },
      { characterName: 'Horus Lupercal', relationship: 'Manipulator', description: "Tzeentch used Magnus as an unwitting tool in Horus's plan — the psychic message that shattered the Webway project was exactly what the Chaos Gods needed." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'primarch-horus-lupercal',
    name: 'Horus Lupercal',
    title: 'Primarch of the Sons of Horus, Warmaster of Chaos, The Arch-Traitor',
    factionId: 'chaos',
    subfaction: 'Sons of Horus',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The greatest and most favored of the Primarchs whose corruption and rebellion tore the Imperium apart forever.",
    detailedBackground: `Horus Lupercal was the first Primarch to be recovered by the Emperor and was universally regarded as the finest of his brothers. Charismatic, brilliant, and magnanimous, he was the natural choice for Warmaster — supreme commander of all Imperial forces when the Emperor withdrew to Terra. His Luna Wolves (later Sons of Horus) were the most honored of all Legions, and Horus himself was beloved by soldiers, diplomats, and even his brother Primarchs.

His fall to Chaos began on the moon of Davin, where he was mortally wounded by a poisoned blade. Chaos-corrupted Word Bearers chaplain Erebus manipulated events to ensure Horus was taken to a Chaos temple for healing, where the Ruinous Powers showed him visions of a future where the Emperor would be worshipped as a god while the Primarchs were forgotten. These visions — part truth, part lie — broke Horus's faith. He emerged from the temple changed, now determined to overthrow the Emperor and seize the galaxy for himself.

The Horus Heresy consumed half the Imperium in civil war. Horus's genius for politics and warfare allowed him to turn fully half the Legions to his cause, and his march on Terra came within hours of total victory. But at the final moment, confronting the Emperor aboard his flagship the Vengeful Spirit, Horus was defeated. The Emperor destroyed Horus utterly — not just his body but his soul, ensuring no Chaos God could resurrect him. The Warmaster's death ended the Heresy but left the Imperium shattered beyond full recovery.`,
    notableDeeds: [
      'Named Warmaster of all Imperial forces by the Emperor during the Great Crusade',
      'Orchestrated the greatest betrayal in human history, turning half the Legions against the Emperor',
      'Led the Siege of Terra, coming within hours of destroying the Imperium',
      'Slew Sanguinius aboard the Vengeful Spirit before being destroyed by the Emperor',
      'Was the first Primarch recovered by the Emperor and the most beloved of all his sons',
    ],
    relationships: [
      { characterName: 'Sanguinius', relationship: 'Brother / Victim', description: "Horus loved Sanguinius as his finest brother, which made his murder of the Angel aboard the Vengeful Spirit the ultimate measure of his corruption." },
      { characterName: 'Erebus', relationship: 'Manipulator', description: "Erebus orchestrated Horus's fall through the events on Davin, engineering the Warmaster's corruption through treachery and dark ritual." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Son / Heir', description: "Abaddon was Horus's First Captain and greatest warrior. After Horus's death, Abaddon rejected his father's name but carried forward his war as the new Warmaster of Chaos." },
      { characterName: 'Garviel Loken', relationship: 'Former Son', description: "Loken was one of Horus's most trusted captains who remained loyal to the Emperor, surviving the betrayal at Isstvan III to become one of the founding members of the Knights Errant." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-lorgar-aurelian',
    name: 'Lorgar Aurelian',
    title: 'Primarch of the Word Bearers, The Urizen, Daemon Primarch of Chaos Undivided',
    factionId: 'chaos',
    subfaction: 'Word Bearers',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'daemon',
    description: "The first Primarch to fall to Chaos, a zealot whose need to worship drove him from the Emperor to the Dark Gods.",
    detailedBackground: `Lorgar Aurelian was unique among the Primarchs — not the greatest warrior or strategist, but the most fervent believer. Raised on the theocratic world of Colchis, he was a preacher and prophet who genuinely worshipped the Emperor as a god. His Word Bearers Legion conquered worlds not just through force but through faith, building cathedrals and converting populations to the Imperial Truth. But the Emperor rejected worship, and at Monarchia, He sent the Ultramarines to raze the perfect city Lorgar had built in His honor, forcing the Word Bearers to kneel in the ashes.

This humiliation broke Lorgar's devotion to the Emperor but not his need to worship. Guided by his dark chaplain Erebus and the first chaplain Kor Phaeron, Lorgar undertook the Pilgrimage to the Eye of Terror, where he witnessed the truth of the Chaos Gods and accepted them as the true divinity of the universe. He spent decades secretly corrupting other Legions before engineering Horus's fall on Davin, making him the true architect of the Heresy.

After the Heresy, Lorgar retreated to the daemon world of Sicarus within the Eye of Terror, eventually ascending to Daemonhood. For ten thousand years he has remained in seclusion, meditating on the nature of the divine, while his Word Bearers continue their dark crusade to convert the galaxy to Chaos worship. He is the father of the Imperial Cult in its darkest form — proof that the need to believe can be the most dangerous weapon of all.`,
    notableDeeds: [
      'Engineered the corruption of Horus on Davin, becoming the true architect of the Heresy',
      'Undertook the Pilgrimage to the Eye of Terror, becoming the first Primarch to embrace Chaos',
      'Built the perfect city of Monarchia in the Emperor\'s honor, only to have it razed on His orders',
      'Orchestrated Angron\'s ascension to Daemonhood on the fields of Nuceria',
      'Ascended to Daemon Prince of Chaos Undivided after millennia of contemplation',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Nemesis', description: "Guilliman's Ultramarines razed Monarchia on the Emperor's orders, humiliating Lorgar. The Word Bearers' revenge during the Shadow Crusade devastated the Five Hundred Worlds of Ultramar." },
      { characterName: 'Erebus', relationship: 'Dark Counselor', description: "Erebus guided Lorgar toward Chaos, though whether the Dark Apostle serves his Primarch or merely uses him as a vessel for the Dark Gods' will remains unclear." },
      { characterName: 'Angron', relationship: 'Brother', description: "Lorgar and Angron fought together during the Shadow Crusade. Lorgar performed the ritual that saved the dying Angron by ascending him to Daemonhood." },
      { characterName: 'Kor Phaeron', relationship: 'Adopted Father', description: "Kor Phaeron raised Lorgar on Colchis and later guided him toward Chaos worship. Their relationship is one of mutual manipulation and genuine devotion." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'primarch-vulkan',
    name: 'Vulkan',
    title: 'Primarch of the Salamanders, Lord of Drakes, The Perpetual',
    factionId: 'imperium',
    subfaction: 'Salamanders',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'missing',
    description: "The compassionate smith-Primarch who is a Perpetual — unkillable and regenerating — yet has vanished from the galaxy.",
    detailedBackground: `Vulkan was the most compassionate of all the Primarchs, a giant with obsidian-black skin and eyes like molten lava, raised among the people of Nocturne. He lived among them as a blacksmith and protector, earning their love through service rather than conquest. His Salamanders Legion reflected his values: they fought to protect civilians first and foremost, and each battle-brother maintained close ties to the human communities of Nocturne. In a galaxy of monsters, Vulkan chose to remain human.

Vulkan is a Perpetual — one of a rare few beings in the galaxy who cannot truly die. When killed, he regenerates and returns to life. This extraordinary ability was tested to its horrific limit during the Horus Heresy, when Konrad Curze captured Vulkan and subjected him to every form of death imaginable — burning, drowning, crushing, disintegration — only to watch the Salamanders Primarch regenerate each time. The experience drove Vulkan temporarily insane, but he eventually recovered and played a crucial role in the defense of Terra.

After the Heresy, Vulkan scattered nine legendary artifacts across the galaxy — the Artifacts of Vulkan — with the decree that when all nine were recovered by his sons, he would return. Several have been found by his champion Vulkan He'Stan, but the Primarch's current whereabouts remain unknown. Some believe he walks the galaxy in disguise, testing his sons and waiting for the moment when his return is most needed.`,
    notableDeeds: [
      'Created the nine Artifacts of Vulkan, legendary weapons scattered across the galaxy',
      'Survived countless deaths at the hands of Konrad Curze through his Perpetual nature',
      'Fought in the defense of Terra during the Siege, wielding the engine of destruction Dawnbringer',
      'Raised Nocturne into a culture of craftsmanship, resilience, and compassion',
      'His decree states he will return when all nine of his artifacts are recovered',
    ],
    relationships: [
      { characterName: 'Konrad Curze', relationship: 'Tormentor', description: "Curze captured and tortured Vulkan throughout the Heresy, killing him over and over. The trauma of these deaths left deep psychological scars even on an immortal." },
      { characterName: 'Ferrus Manus', relationship: 'Brother', description: "Vulkan and Ferrus shared a deep bond as fellow smith-Primarchs. Ferrus's death at the Dropsite Massacre was one of Vulkan's greatest griefs." },
      { characterName: "Vulkan He'Stan", relationship: 'Champion', description: "He'Stan is the Forgefather of the Salamanders, tasked with recovering the nine Artifacts of Vulkan. He is the living embodiment of the Primarch's quest." },
      { characterName: "Tu'Shan", relationship: 'Successor', description: "Tu'Shan led the Salamanders Chapter with the same compassion and strength that defined Vulkan himself, embodying the Primarch's philosophy of protecting humanity." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-corvus-corax',
    name: 'Corvus Corax',
    title: 'Primarch of the Raven Guard, The Ravenlord, The Liberator',
    factionId: 'imperium',
    subfaction: 'Raven Guard',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'missing',
    description: "The shadow-wreathed Primarch of stealth and liberation who entered the Eye of Terror as something no longer entirely human.",
    detailedBackground: `Corvus Corax was discovered in the prison mines of Lycaeus, the moon of Kiavahr, where he led a slave revolt that freed the moon's population from their industrial overlords. Pale-skinned, dark-haired, and possessed of an almost supernatural ability to become invisible — even to other Primarchs — Corax was the master of stealth, infiltration, and guerrilla warfare. His Raven Guard Legion specialized in precision strikes and liberation campaigns, fighting not for glory but for freedom.

The Dropsite Massacre on Isstvan V nearly destroyed the Raven Guard. Corax and the shattered remnants of his Legion escaped into the mountains, waging a desperate guerrilla campaign against the traitors. To rebuild his devastated Legion, Corax used the Emperor's own gene-tech to rapidly create new Astartes, but the Alpha Legion sabotaged the process, producing hideously mutated creatures. Corax was forced to mercy-kill his own flawed creations — an act that haunted him for the rest of his mortal existence.

After the Heresy, consumed by guilt and grief, Corax locked himself in his chambers for a year before emerging to speak a single word: 'Nevermore.' He then departed for the Eye of Terror, seemingly intent on hunting the traitors who had destroyed his Legion. Reports from within the Eye suggest that Corax has become something more than a Primarch — a creature of shadow and vengeance, a living darkness that hunts the servants of Chaos through the Warp itself.`,
    notableDeeds: [
      'Led the slave revolt on Lycaeus that liberated the moon from its industrial overlords',
      'Survived the Dropsite Massacre on Isstvan V through stealth and guerrilla warfare',
      'Used the Emperor\'s gene-tech to attempt rapid Legion rebuilding, only to see it sabotaged',
      'Entered the Eye of Terror speaking only the word "Nevermore," becoming a being of shadow',
      'Mastered the ability to become invisible to even other Primarchs',
    ],
    relationships: [
      { characterName: 'Kayvaan Shrike', relationship: 'Legacy', description: "Shrike embodies Corax's philosophy of stealth, speed, and decisive strikes. As Chapter Master, he leads the Raven Guard in their Primarch's image." },
      { characterName: 'Lorgar Aurelian', relationship: 'Nemesis', description: "Corax hunted Lorgar across the battlefield at Isstvan V, nearly killing the Word Bearers Primarch before reinforcements intervened. He entered the Eye to finish what he started." },
      { characterName: 'Alpharius / Omegon', relationship: 'Enemy', description: "The Alpha Legion's sabotage of the Raven Guard's gene-tech was one of the most devastating blows to the loyalists during the Heresy, and Corax never forgot it." },
    ],
    imageUrl: '',
    category: 'primarch',
  },
  {
    id: 'primarch-alpharius-omegon',
    name: 'Alpharius / Omegon',
    title: 'Primarchs of the Alpha Legion, The Twin Serpents, The Last Found',
    factionId: 'chaos',
    subfaction: 'Alpha Legion',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'unknown',
    description: "The twin Primarchs of deception whose true loyalties remain the greatest mystery of the Heresy.",
    detailedBackground: `Alpharius and Omegon were unique among the Primarchs — they were twins, identical in appearance, who shared the identity of 'Alpharius' so completely that no one outside their Legion knew two Primarchs existed. The last to be found by the Emperor, they were also the most enigmatic. Their Alpha Legion operated through deception, misdirection, and labyrinthine plots within plots, making their true intentions impossible to discern.

During the Horus Heresy, the Alpha Legion nominally sided with Horus, but their actions consistently defied easy categorization. They were reportedly contacted by the alien Cabal, who showed them a vision in which Horus's victory would ultimately destroy Chaos, while the Emperor's victory would lead to ten thousand years of stagnation followed by Chaos's ultimate triumph. Whether the twins chose to follow this prophecy — and whether they chose the same path — remains unknown.

Rogal Dorn reportedly killed Alpharius at the Battle of Pluto during the Heresy, but whether this was truly Alpharius, Omegon, or a body double remains debated. In the 41st Millennium, the Alpha Legion continues to operate across the galaxy, their cells working at cross-purposes — some serving Chaos, others apparently working against it. The phrase 'I am Alpharius' has become both battle-cry and philosophical statement: in the Alpha Legion, identity itself is a weapon.`,
    notableDeeds: [
      'Maintained the secret of their twin nature throughout the Great Crusade',
      'Sided with Horus during the Heresy for reasons that remain debated to this day',
      'Were contacted by the alien Cabal and shown competing visions of the future',
      'One of the twins was reportedly killed by Rogal Dorn at the Battle of Pluto',
      'Continue to operate cells across the galaxy with seemingly contradictory loyalties',
    ],
    relationships: [
      { characterName: 'Rogal Dorn', relationship: 'Killer', description: "Dorn killed Alpharius — or someone claiming to be Alpharius — at the Battle of Pluto. Whether the true Primarch died that day remains one of the galaxy's greatest mysteries." },
      { characterName: 'Corvus Corax', relationship: 'Enemy', description: "The Alpha Legion sabotaged the Raven Guard's gene-tech recovery, dealing a devastating blow to Corax's rebuilding efforts during the Heresy." },
      { characterName: 'Horus Lupercal', relationship: 'Uncertain Ally', description: "The Alpha Legion served Horus's rebellion, but whether their service was genuine or part of a deeper game remains entirely unclear." },
    ],
    imageUrl: '',
    category: 'primarch',
  },

  // ============================================================
  // FIRST FOUNDING — Chapter Characters
  // ============================================================
  {
    id: 'da-azrael',
    name: 'Azrael',
    title: 'Supreme Grand Master of the Dark Angels',
    factionId: 'imperium',
    subfaction: 'Dark Angels',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Supreme Grand Master of the Dark Angels and keeper of the Chapter's darkest secrets regarding the Fallen.",
    detailedBackground: `Azrael is the Supreme Grand Master of the Dark Angels, a burden that entails not merely commanding one of the most powerful Chapters in the Imperium but also maintaining the terrible secret of the Fallen — the Dark Angels who turned traitor during the Horus Heresy. He is one of a very few individuals who knows the full truth of what happened at Caliban, and the weight of that knowledge shapes every decision he makes.

Rising through the ranks through a combination of tactical brilliance and unshakable resolve, Azrael proved himself in countless campaigns before being elevated to the Supreme Grand Mastership. He wields the Sword of Secrets and carries the Lion Helm, one of the most ancient and revered relics of the Chapter. His leadership style is calculated and secretive, reflecting the Dark Angels' culture of compartmentalized knowledge and hidden agendas.

The return of the Lion El'Jonson in the Era Indomitus has fundamentally altered Azrael's role. For centuries, the Supreme Grand Master was the ultimate authority of the Chapter; now he serves beneath his returned Primarch, navigating the complex dynamic of a mortal leader suddenly answering to a demigod whose priorities may not always align with the pragmatic realities Azrael has managed for so long.`,
    notableDeeds: [
      'Led the Dark Angels Chapter through the Era Indomitus as Supreme Grand Master',
      'Maintained the secret of the Fallen across centuries of leadership',
      'Navigated the return of Lion El\'Jonson, adapting the Chapter\'s command structure',
      'Wielded the Sword of Secrets and the ancient Lion Helm in countless battles',
      'Coordinated the Hunt for the Fallen across multiple sectors simultaneously',
    ],
    relationships: [
      { characterName: "Lion El'Jonson", relationship: 'Gene-Father', description: "The Lion's return placed Azrael in the unprecedented position of serving beneath a returned Primarch. Their relationship balances reverence with the pragmatism of ten thousand years of independent leadership." },
      { characterName: 'Belial', relationship: 'Subordinate', description: "Belial commands the Deathwing, the Dark Angels' elite First Company. Azrael trusts him with the Chapter's most sensitive operations, particularly the Hunt for the Fallen." },
      { characterName: 'Ezekiel', relationship: 'Advisor', description: "Ezekiel serves as the Chapter's Grand Master of Librarians, providing psychic counsel and maintaining the mental defenses that protect the Dark Angels' secrets." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'da-belial',
    name: 'Belial',
    title: 'Master of the Deathwing, Grand Master of the First Company',
    factionId: 'imperium',
    subfaction: 'Dark Angels',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Commander of the Deathwing Terminators, the Dark Angels' elite force tasked with hunting the Fallen.",
    detailedBackground: `Belial is the Grand Master of the Deathwing, the Dark Angels' legendary First Company composed entirely of warriors in Tactical Dreadnought Armor. As Master of the Deathwing, he commands the most elite warriors in the Chapter and leads the most sensitive operations — chief among them the eternal Hunt for the Fallen. Every Deathwing member knows the truth about the Dark Angels' secret shame, and Belial bears the weight of coordinating their ceaseless pursuit.

Before his elevation to the Deathwing's command, Belial served with distinction across dozens of campaigns, earning recognition for his unshakeable resolve and tactical acumen. His signature weapon, the Sword of Silence, has ended the lives of countless traitors, aliens, and — most critically — Fallen Dark Angels. He approaches the Hunt with a cold determination that borders on obsession, understanding that each Fallen brought to repentance or destruction lessens the stain on the Chapter's honor.

In battle, Belial leads from the front, his bone-white Terminator armor a rallying point for his warriors. He has fought in teleport assaults, boarding actions, and last-stand defensive battles with equal skill. His relationship with Azrael is one of absolute trust and mutual understanding — both men carry the same terrible knowledge and are bound by the same oath of silence.`,
    notableDeeds: [
      'Commands the Deathwing, the Dark Angels\' elite Terminator Company',
      'Led countless operations in the Hunt for the Fallen across the galaxy',
      'Wielded the Sword of Silence in teleport assaults against Chaos forces',
      'Coordinated the Deathwing\'s actions during the defense of multiple sectors',
      'Personally captured or eliminated numerous Fallen Dark Angels',
    ],
    relationships: [
      { characterName: 'Azrael', relationship: 'Superior', description: "Belial serves Azrael with absolute loyalty, leading the Deathwing's most dangerous operations at the Supreme Grand Master's command." },
      { characterName: 'Sammael', relationship: 'Brother-Commander', description: "Belial and Sammael coordinate the Deathwing and Ravenwing in combined operations. The Deathwing strikes the killing blow after the Ravenwing locates the target." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'da-sammael',
    name: 'Sammael',
    title: 'Master of the Ravenwing, Grand Master of the Second Company',
    factionId: 'imperium',
    subfaction: 'Dark Angels',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Commander of the Ravenwing, the Dark Angels' fast-attack force that hunts and locates the Fallen.",
    detailedBackground: `Sammael is the Grand Master of the Ravenwing, the Dark Angels' Second Company — a swift, mobile strike force that operates as the Chapter's scouts, hunters, and pursuers. While the Deathwing delivers the killing blow, it is the Ravenwing that locates, tracks, and pins down the targets. Sammael rides into battle on Corvex, one of the last functioning Imperial jetbikes, a relic of unimaginable value.

The Ravenwing's primary mission is the Hunt for the Fallen, and Sammael prosecutes this duty with relentless energy. His company operates across vast stretches of space, gathering intelligence, running down leads, and cornering the Fallen before calling in the Deathwing for the final confrontation. This dual-company system — Ravenwing to find, Deathwing to finish — is the heart of the Dark Angels' secret war.

Sammael is a warrior of extraordinary skill, combining the daring of a cavalry commander with the patience of a hunter. He has personally led countless high-speed pursuits and ambushes, his jetbike screaming across battlefields at impossible speeds. His coordination with Belial is seamless, the product of decades of joint operations and shared knowledge of the Chapter's deepest shame.`,
    notableDeeds: [
      'Commands the Ravenwing, the Dark Angels\' fast-attack hunting force',
      'Rides Corvex, one of the last functioning Imperial jetbikes in existence',
      'Located and pursued countless Fallen across the galaxy',
      'Coordinated Ravenwing-Deathwing combined operations with lethal precision',
      'Led high-speed pursuits and ambushes in the Hunt for the Fallen',
    ],
    relationships: [
      { characterName: 'Belial', relationship: 'Brother-Commander', description: "Sammael locates targets; Belial eliminates them. Their partnership is the operational heart of the Dark Angels' most secret mission." },
      { characterName: 'Azrael', relationship: 'Superior', description: "Sammael answers directly to Azrael, receiving his orders for the Hunt and reporting all intelligence gathered by the Ravenwing's far-flung patrols." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'da-ezekiel',
    name: 'Ezekiel',
    title: 'Grand Master of Librarians of the Dark Angels',
    factionId: 'imperium',
    subfaction: 'Dark Angels',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "The most powerful psyker in the Dark Angels, keeper of the Book of Salvation and psychic guardian of the Chapter's secrets.",
    detailedBackground: `Ezekiel is the Grand Master of the Dark Angels' Librarius, the most powerful psyker to serve the Chapter in living memory. He bears the Book of Salvation, an ancient tome that records every Fallen Angel who has been captured and forced to repent, and his psychic abilities are used both as a devastating weapon in battle and as a shield to protect the Chapter's darkest secrets from enemy psykers and Inquisitorial probing.

His powers manifested early, and he was trained in the Dark Angels' secretive Librarius under conditions of extreme discipline and paranoia. The Chapter has always been wary of psychic power — given their Primarch's experiences with the Fallen and the role of Chaos corruption in their Legion's shame — but Ezekiel proved himself so thoroughly that he earned the trust of successive Supreme Grand Masters. His ability to read minds, project psychic barriers, and unmake enemies with thought alone makes him invaluable.

In the field, Ezekiel is a terrifying combatant. He wields the Traitor's Bane — a force sword that burns with psychic fire — and can unleash psychic storms that shatter enemy formations. More importantly, he serves as the Chapter's psychic early-warning system, detecting the taint of Chaos and the presence of the Fallen across vast distances.`,
    notableDeeds: [
      'Serves as Grand Master of Librarians, the most powerful Dark Angels psyker',
      'Bears the Book of Salvation, recording every repentant Fallen Angel',
      'Protects the Chapter\'s secrets through psychic barriers against Inquisitorial probing',
      'Destroyed Chaos sorcerers and daemon incursions through devastating psychic power',
      'Detects the presence of the Fallen through psychic means across vast distances',
    ],
    relationships: [
      { characterName: 'Azrael', relationship: 'Advisor', description: "Ezekiel serves as Azrael's psychic counsel, his powers essential to detecting the Fallen and maintaining the veil of secrecy around the Chapter's shame." },
      { characterName: "Lion El'Jonson", relationship: 'Gene-Father', description: "The return of the Lion has given Ezekiel a Primarch whose psychic presence dwarfs his own, altering the psychic landscape of the entire Chapter." },
    ],
    imageUrl: '',
    category: 'librarian',
  },
  {
    id: 'ws-kor-sarro-khan',
    name: "Kor'sarro Khan",
    title: 'Captain of the 3rd Brotherhood, Master of the Hunt',
    factionId: 'imperium',
    subfaction: 'White Scars',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The Master of the Hunt for the White Scars, a legendary warrior who has crossed the Rubicon Primaris.",
    detailedBackground: `Kor'sarro Khan is the Captain of the White Scars' 3rd Brotherhood and the Chapter's Master of the Hunt — a sacred role that tasks him with pursuing the Chapter's greatest enemies across the galaxy. He is among the finest swordsmen in the Imperium, wielding Moondrakkan, his power sword, with a speed and precision that reflects the White Scars' philosophy of lightning warfare.

The Master of the Hunt is more than a military rank; it is a spiritual calling that connects Kor'sarro to the traditions of the Great Khan himself. When a foe has wronged the White Scars beyond forgiveness, the Master of the Hunt is unleashed to track them to the ends of the galaxy. Kor'sarro has pursued Chaos warlords across entire sectors, his determination as relentless as the steppes winds of Chogoris.

In the Era Indomitus, Kor'sarro crossed the Rubicon Primaris, emerging from the dangerous procedure as a Primaris Space Marine of even greater power. He continues to serve as the White Scars' foremost hunter and one of their most capable battlefield commanders, leading his Brotherhood in the swift, devastating assaults that define the Chapter's way of war.`,
    notableDeeds: [
      'Serves as Master of the Hunt for the White Scars Chapter',
      'Successfully crossed the Rubicon Primaris, becoming a Primaris Space Marine',
      'Pursued and slew numerous Chaos warlords across the galaxy',
      'Led the 3rd Brotherhood in lightning-fast assaults during the Era Indomitus',
      'Wielded Moondrakkan in countless duels against the Chapter\'s greatest enemies',
    ],
    relationships: [
      { characterName: 'Jaghatai Khan', relationship: 'Gene-Father', description: "Kor'sarro embodies the Khan's philosophy of speed, honor, and the eternal hunt. He carries the traditions of Chogoris into every battle." },
      { characterName: 'Ghazghkull Mag Uruk Thraka', relationship: 'Nemesis', description: "Kor'sarro has clashed with Ork forces multiple times, his lightning strikes proving devastating against the greenskins' brutal formations." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'sw-logan-grimnar',
    name: 'Logan Grimnar',
    title: 'Great Wolf of the Space Wolves, The Old Wolf',
    factionId: 'imperium',
    subfaction: 'Space Wolves',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The longest-serving Chapter Master in the Imperium, a legendary warrior who defies the Inquisition and fights for humanity's common people.",
    detailedBackground: `Logan Grimnar is the Great Wolf — Chapter Master of the Space Wolves — and has held this position for over eight hundred years, making him the longest-serving Chapter Master in the Imperium. His longevity, fierce independence, and absolute refusal to bow to political authority have made him a legend among Space Marines and a thorn in the side of the Inquisition. He wields the Axe Morkai, a mighty weapon reforged from a Chaos artifact, riding into battle atop Stormrider, a chariot pulled by enormous Thunderwolves.

Grimnar's defining characteristic is his unwavering loyalty to humanity — not to the Imperium's institutions, but to its people. This philosophy brought him into direct conflict with the Inquisition during the aftermath of the First War for Armageddon, when the Inquisition ordered the extermination of the human survivors who had witnessed daemonic forces. Grimnar refused, sparking the Months of Shame — a brief but vicious conflict between the Space Wolves and the Grey Knights that remains one of the most controversial events in Imperial history.

In the Era Indomitus, Grimnar continues to lead from the front, his age only adding to his ferocity and tactical wisdom. The Space Wolves under his leadership have embraced the Primaris reinforcements while maintaining their unique culture and fierce independence. He remains the beating heart of the Chapter — a warrior who has fought for centuries and shows no sign of slowing down.`,
    notableDeeds: [
      'Served as Great Wolf of the Space Wolves for over eight hundred years',
      'Defied the Inquisition during the Months of Shame, protecting Armageddon\'s survivors',
      'Led the Space Wolves in the defense of Fenris against Magnus the Red\'s invasion',
      'Wields the Axe Morkai, reforged from a Chaos artifact into a weapon of incredible power',
      'Crossed the Rubicon Primaris despite his advanced age, becoming even more formidable',
    ],
    relationships: [
      { characterName: 'Ragnar Blackmane', relationship: 'Subordinate', description: "Ragnar is the youngest Wolf Lord and Grimnar's most dynamic commander. The Old Wolf sees in Ragnar the future of the Chapter — impetuous but brilliant." },
      { characterName: 'Bjorn the Fell-Handed', relationship: 'Elder', description: "Bjorn is the only being Grimnar defers to. The ancient Dreadnought served alongside Leman Russ himself and his counsel carries absolute authority." },
      { characterName: 'Kaldor Draigo', relationship: 'Rival', description: "The Months of Shame pitted the Space Wolves against the Grey Knights. While the conflict was resolved, tension between the Chapters persists." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'sw-bjorn-fell-handed',
    name: 'Bjorn the Fell-Handed',
    title: 'Venerable Dreadnought, Last of the Company of Russ',
    factionId: 'imperium',
    subfaction: 'Space Wolves',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'entombed',
    description: "The oldest living Space Marine, a Dreadnought who fought alongside Leman Russ and carries ten thousand years of memory.",
    detailedBackground: `Bjorn the Fell-Handed is the oldest living Space Marine in the Imperium, a Venerable Dreadnought who has endured for over ten thousand years since the days of the Horus Heresy. He fought alongside Leman Russ himself and was the last warrior to see the Wolf King before he disappeared into the Eye of Terror. Entombed in a Dreadnought sarcophagus after suffering mortal wounds, Bjorn has become the most sacred living relic of the Space Wolves Chapter.

Bjorn is awakened only in times of the greatest need — when the Chapter faces existential threats or when his counsel is required on matters of ancient history. Each awakening is treated as a sacred event, with the entire Chapter gathering to hear the Old One speak. His memories are the only first-hand account of Leman Russ, the Great Crusade, and the Horus Heresy that the Space Wolves possess, making him literally irreplaceable.

In battle, Bjorn fights with the fury of a warrior who remembers what the Imperium was meant to be. His Dreadnought frame houses weapons of devastating power, and his claw — the Fell-Handed for which he is named — has torn apart tanks, monsters, and daemon engines alike. Despite his age and the limitations of his sarcophagus, Bjorn remains one of the most dangerous warriors in the galaxy, driven by ten millennia of accumulated fury and loss.`,
    notableDeeds: [
      'Fought alongside Leman Russ during the Great Crusade and Horus Heresy',
      'Was the last living being to see Leman Russ before he vanished into the Eye of Terror',
      'Has endured for over ten thousand years as a Venerable Dreadnought',
      'Awakened to fight in the defense of Fenris against Magnus the Red\'s invasion',
      'Serves as the living memory of the Chapter, the only link to the age of the Primarchs',
    ],
    relationships: [
      { characterName: 'Leman Russ', relationship: 'Gene-Father', description: "Bjorn is the last being alive who fought alongside Russ. He carries the Wolf King's final words and the memory of an age now passed into legend." },
      { characterName: 'Logan Grimnar', relationship: 'Advisor', description: "Even the Great Wolf defers to Bjorn's counsel. The ancient Dreadnought's wisdom spans ten thousand years of unbroken experience." },
      { characterName: 'Ragnar Blackmane', relationship: 'Mentor', description: "Bjorn has taken a particular interest in Ragnar's development, seeing in the young Wolf Lord echoes of the warriors who served alongside Russ." },
    ],
    imageUrl: '',
    category: 'other',
  },
  {
    id: 'sw-ragnar-blackmane',
    name: 'Ragnar Blackmane',
    title: 'Wolf Lord of the Blackmanes, The Young King',
    factionId: 'imperium',
    subfaction: 'Space Wolves',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The youngest Wolf Lord in Space Wolves history, a Primaris warrior whose destiny may lead the Chapter into a new age.",
    detailedBackground: `Ragnar Blackmane is the youngest warrior ever to hold the rank of Wolf Lord in the Space Wolves Chapter, a distinction that speaks both to his extraordinary martial prowess and to the fiery impulsiveness that sometimes borders on recklessness. His rise through the ranks was meteoric — from Blood Claw to Grey Hunter to Wolf Guard to Wolf Lord in a fraction of the time normally required, driven by an almost supernatural ability to inspire those around him.

Ragnar's most defining moment came during a confrontation with the Ork Warboss Ghazghkull Thraka. In a desperate battle, Ragnar was mortally wounded but managed to decapitate Ghazghkull (though the Warboss was subsequently resurrected by his Painboyz). To save Ragnar's life, the Wolf Priests subjected him to the Rubicon Primaris procedure, transforming him into a Primaris Space Marine — one of the first among the Space Wolves to undergo the dangerous transition.

As a Primaris Wolf Lord, Ragnar is larger, faster, and stronger than before, but his core nature remains unchanged: he is a warrior who leads from the front, who takes risks that more cautious commanders would avoid, and who wins battles through audacity and an unshakeable belief in the power of the charge. His Great Company, the Blackmanes, reflects his aggressive style.`,
    notableDeeds: [
      'Became the youngest Wolf Lord in Space Wolves history',
      'Decapitated the Ork Warboss Ghazghkull Thraka in single combat',
      'Successfully crossed the Rubicon Primaris after being mortally wounded',
      'Led the Blackmanes in numerous campaigns across the Era Indomitus',
      'Recovered ancient relics of the Space Wolves from enemy hands',
    ],
    relationships: [
      { characterName: 'Logan Grimnar', relationship: 'Superior', description: "Grimnar sees in Ragnar the future of the Space Wolves — brilliant but impetuous. The Old Wolf tempers the Young King's fire with the wisdom of centuries." },
      { characterName: 'Ghazghkull Mag Uruk Thraka', relationship: 'Nemesis', description: "Ragnar decapitated Ghazghkull in single combat, though the Warboss was resurrected. Their rivalry has become personal on both sides." },
      { characterName: 'Bjorn the Fell-Handed', relationship: 'Elder', description: "The ancient Dreadnought has taken an interest in Ragnar, seeing potential that echoes the warriors of the Great Crusade." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ba-dante',
    name: 'Commander Dante',
    title: 'Chapter Master of the Blood Angels, Lord Regent of Imperium Nihilus',
    factionId: 'imperium',
    subfaction: 'Blood Angels',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The oldest living non-Dreadnought Space Marine, who has led the Blood Angels for over 1,100 years and now governs half the Imperium.",
    detailedBackground: `Commander Dante is the oldest living Space Marine not interred in a Dreadnought, having served the Emperor for over 1,800 years — more than 1,100 of them as Chapter Master of the Blood Angels. His longevity defies all biological understanding, and many believe Sanguinius himself sustains his greatest son through the connection of blood and spirit. Dante has fought in more battles, led more campaigns, and saved more worlds than any other living Chapter Master, earning the respect of the entire Imperium.

Yet Dante is weary. He has fought the Black Rage — the psychic echo of Sanguinius's death that drives Blood Angels to madness — for longer than most Space Marines live. He has watched thousands of his brothers fall to the curse, and he has presided over the merciful executions of those who succumbed. He has longed for death in battle, believing a vision shown to him by Sanguinius that foretold a golden warrior standing against the darkness. For centuries, he was uncertain whether this was a promise or a cruel joke.

In the Era Indomitus, Guilliman appointed Dante as Lord Regent of Imperium Nihilus — the half of the Imperium cut off from Terra by the Great Rift. This appointment recognized Dante as the most respected and capable warrior-leader alive and gave him authority over an empire of darkness and desperation. Now, ancient and undying, Dante fights on — not because he wishes to live, but because the galaxy cannot yet afford his death.`,
    notableDeeds: [
      'Led the Blood Angels for over 1,100 years as Chapter Master',
      'Appointed Lord Regent of Imperium Nihilus by Roboute Guilliman',
      'Defended Baal against the Tyranid Hive Fleet Leviathan in the Devastation of Baal',
      'Has fought the Black Rage for over a millennium without succumbing',
      'Oldest living non-Dreadnought Space Marine in the Imperium',
    ],
    relationships: [
      { characterName: 'Sanguinius', relationship: 'Gene-Father', description: "Dante is guided by visions of Sanguinius and the belief that the Angel chose him for a specific purpose. He wears the Death Mask of Sanguinius into every battle." },
      { characterName: 'Roboute Guilliman', relationship: 'Superior', description: "Guilliman recognized Dante's unparalleled experience and appointed him regent over half the Imperium — the highest honor a Chapter Master has ever received." },
      { characterName: 'Mephiston', relationship: 'Subordinate', description: "Mephiston is the only Blood Angel to have overcome the Black Rage through sheer willpower, making him both an inspiration and a source of unease for Dante." },
      { characterName: 'Gabriel Seth', relationship: 'Ally', description: "Seth leads the Flesh Tearers, a savage successor Chapter. His relationship with Dante is complicated — loyal but contentious, as Seth refuses to pretend the Blood Angels' curse can be controlled." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'ba-mephiston',
    name: 'Mephiston',
    title: 'Lord of Death, Chief Librarian of the Blood Angels',
    factionId: 'imperium',
    subfaction: 'Blood Angels',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The only Blood Angel to overcome the Black Rage through sheer willpower, now the most powerful psyker in the Chapter.",
    detailedBackground: `Mephiston was once Brother Calistarius, a Blood Angels Librarian who fell to the Black Rage during the Battle of Hades Hive. Buried beneath the rubble of a collapsed building, trapped in the mindless fury of the curse for seven days, he did what no Blood Angel had ever done — he fought the Black Rage and won. He emerged from the rubble transformed: taller, more powerful, his psychic abilities magnified to staggering levels. He took the name Mephiston, Lord of Death.

His survival and transformation remain one of the greatest mysteries of the Blood Angels. No Apothecary or Librarian can explain how he overcame a curse that has claimed every other Blood Angel who succumbed to it. Some whisper that he is no longer truly human, that the thing within the Black Rage — the echo of Sanguinius's death — was not defeated but absorbed, making Mephiston something neither living nor dead.

As Chief Librarian, Mephiston commands psychic power that rivals that of the most potent psykers in the galaxy. He has shattered daemon hosts with a thought, turned aside orbital bombardments with his mind, and dueled Chaos sorcerers on the psychic plane. Yet for all his power, he exists in a state of constant internal warfare — the Black Rage is not gone, merely contained, and every moment of every day Mephiston must fight to keep it from consuming him again.`,
    notableDeeds: [
      'Overcame the Black Rage through sheer willpower — the only Blood Angel ever to do so',
      'Became Chief Librarian of the Blood Angels with psychic power of staggering magnitude',
      'Destroyed entire daemon hosts through psychic might alone',
      'Survived burial beneath rubble for seven days while fighting the Black Rage',
      'Crossed the Rubicon Primaris, further increasing his already immense power',
    ],
    relationships: [
      { characterName: 'Commander Dante', relationship: 'Superior', description: "Dante values Mephiston's power but is wary of what he has become. The Lord of Death is an invaluable asset but also a potential threat if his control ever slips." },
      { characterName: 'Astorath the Grim', relationship: 'Counterpart', description: "While Mephiston represents the possibility of overcoming the Black Rage, Astorath represents the mercy of ending it. They embody opposing approaches to the Blood Angels' curse." },
    ],
    imageUrl: '',
    category: 'librarian',
  },
  {
    id: 'ba-astorath',
    name: 'Astorath the Grim',
    title: 'High Chaplain of the Blood Angels, Redeemer of the Lost',
    factionId: 'imperium',
    subfaction: 'Blood Angels',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "The High Chaplain tasked with the grim duty of executing Blood Angels who fall to the Black Rage beyond redemption.",
    detailedBackground: `Astorath the Grim bears the heaviest burden in the Blood Angels Chapter — he is the Redeemer of the Lost, the executioner tasked with delivering final mercy to those brothers who have fallen to the Black Rage beyond any hope of recovery. With his great two-handed executioner's axe, he travels from battlefield to battlefield, Chapter to successor Chapter, performing the sacred duty that no other can bear.

His role is as spiritual as it is martial. Astorath does not simply kill the lost — he performs the rites of remembrance, ensuring each fallen brother's name is recorded and their sacrifice honored. He has executed thousands of Blood Angels and their successors across the centuries, each death a wound upon his own soul. Yet he endures, because someone must, and because the alternative — allowing the Black Rage to consume warriors who then rampage beyond control — would be far worse.

In battle, Astorath is a figure of terrifying majesty. His black armor, his great axe, and his death mask make him appear as an angel of death — which is precisely what he is. He leads the Death Company in their final charge, channeling their fury into devastating assaults before delivering the Emperor's mercy to those who survive. He is both their shepherd and their executioner, and the weight of that duality has made him one of the most somber figures in the Imperium.`,
    notableDeeds: [
      'Serves as the Redeemer of the Lost, executioner of those fallen to the Black Rage',
      'Leads the Death Company in their final, furious charges against the enemy',
      'Has traveled to every Blood Angels successor Chapter to perform his grim duty',
      'Wields the Executioner\'s Axe, a relic weapon that delivers swift and merciful death',
      'Maintains the records of every Blood Angel lost to the Black Rage across millennia',
    ],
    relationships: [
      { characterName: 'Commander Dante', relationship: 'Superior', description: "Dante relies on Astorath to manage the Chapter's darkest burden. Their shared grief over the curse bonds them in ways few others can understand." },
      { characterName: 'Mephiston', relationship: 'Counterpart', description: "Mephiston overcame the Black Rage; Astorath ends it. They represent hope and mercy — the two responses to the Blood Angels' greatest curse." },
      { characterName: 'Lemartes', relationship: 'Exception', description: "Lemartes is a Chaplain who fell to the Black Rage but retains enough lucidity to lead the Death Company. He is the exception that proves the rule Astorath enforces." },
    ],
    imageUrl: '',
    category: 'chaplain',
  },
  {
    id: 'ih-kardan-stronos',
    name: 'Kardan Stronos',
    title: 'Chapter Master of the Iron Hands, The Voice of Mars',
    factionId: 'imperium',
    subfaction: 'Iron Hands',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Chapter Master of the Iron Hands who struggles to balance the Chapter's obsessive hatred of flesh with practical leadership.",
    detailedBackground: `Kardan Stronos leads the Iron Hands, a Chapter defined by their Primarch Ferrus Manus's doctrine of replacing weak flesh with strong iron. As Chapter Master — or more accurately, as the Iron Council's elected warleader, since the Iron Hands govern by committee — Stronos occupies an unusual position among Space Marine leaders. He must balance the Chapter's pathological pursuit of cybernetic perfection with the practical realities of warfare and alliance.

Stronos is himself heavily augmented, his organic body progressively replaced with bionics in accordance with Iron Hands tradition. Yet he has begun to question whether the Chapter's rejection of flesh has gone too far — whether they have mistaken their Primarch's grief-driven philosophy for wisdom. Ferrus Manus himself, in life, spoke against excessive augmentation, but his sons took his death as proof that flesh was the ultimate weakness.

Under Stronos's leadership, the Iron Hands have participated in major campaigns of the Era Indomitus while maintaining their characteristic cold efficiency. His relationship with the Adeptus Mechanicus is closer than most Chapters, reflecting the Iron Hands' reverence for the machine. Whether Stronos can lead his Chapter toward a healthier philosophy or whether the iron doctrine is too deeply ingrained remains to be seen.`,
    notableDeeds: [
      'Elected Chapter Master by the Iron Council, the Iron Hands\' governing body',
      'Led the Iron Hands in major campaigns during the Era Indomitus',
      'Maintains the closest ties of any Chapter Master with the Adeptus Mechanicus',
      'Struggles to balance the Chapter\'s iron doctrine with practical command decisions',
      'Has begun questioning whether the Iron Hands\' rejection of flesh has gone too far',
    ],
    relationships: [
      { characterName: 'Ferrus Manus', relationship: 'Gene-Father', description: "Stronos carries the legacy of a dead Primarch who ironically opposed the very flesh-hatred his Chapter now embodies. This contradiction haunts Iron Hands leadership." },
      { characterName: 'Archmagos Dominus Belisarius Cawl', relationship: 'Ally', description: "The Iron Hands' close ties to the Mechanicus make Cawl's Primaris technology particularly welcome. Stronos embraced the reinforcements eagerly." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'um-marneus-calgar',
    name: 'Marneus Calgar',
    title: 'Chapter Master of the Ultramarines, Lord Macragge',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Chapter Master of the Ultramarines and the first Space Marine to successfully cross the Rubicon Primaris.",
    detailedBackground: `Marneus Augustus Calgar is the Chapter Master of the Ultramarines, the most storied and strategically important Chapter in the Imperium. His career spans centuries of victories — from the defense of Macragge against Hive Fleet Behemoth to the campaigns of the Ultramar Defense Auxilia — establishing him as one of the most accomplished military leaders alive. He wields the Gauntlets of Ultramar, massive power fists that have crushed Chaos champions, Tyranid monsters, and Ork warlords alike.

Calgar's greatest test came during the First Tyrannic War, when Hive Fleet Behemoth descended upon Ultramar. In the desperate defense of the polar fortress on Macragge, Calgar fought the Swarmlord in single combat, suffering terrible wounds but ultimately leading the Ultramarines to a pyrrhic victory that broke the Hive Fleet. He was so grievously injured that only extensive bionic reconstruction saved his life.

When Roboute Guilliman returned, Calgar faced an unprecedented situation: he had to surrender supreme authority to his gene-father after centuries of independent command. He adapted with the grace befitting an Ultramarine, becoming the first Space Marine to undergo the Rubicon Primaris procedure — a crossing so dangerous it nearly killed him — to prove his faith in the Primaris program and set an example for the entire Imperium.`,
    notableDeeds: [
      'Fought the Swarmlord in single combat during the defense of Macragge',
      'Became the first Space Marine to cross the Rubicon Primaris',
      'Led the Ultramarines for centuries before Guilliman\'s return',
      'Defeated Hive Fleet Behemoth at the Battle of Macragge',
      'Wields the Gauntlets of Ultramar, one of the Chapter\'s most sacred relics',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Gene-Father', description: "Calgar served as Chapter Master in Guilliman's absence. The Primarch's return required Calgar to redefine his role, a transition he handled with characteristic Ultramarine discipline." },
      { characterName: 'Varro Tigurius', relationship: 'Advisor', description: "Tigurius is the Chapter's Chief Librarian, whose psychic visions have guided Calgar through countless crises." },
      { characterName: 'Cato Sicarius', relationship: 'Subordinate', description: "Sicarius is Calgar's most ambitious captain, a warrior of extraordinary skill whose ego sometimes exceeds even his considerable abilities." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'um-tigurius',
    name: 'Varro Tigurius',
    title: 'Chief Librarian of the Ultramarines',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The most powerful psyker among the Space Marines, whose visions of the Hive Mind have guided the Ultramarines through existential crises.",
    detailedBackground: `Varro Tigurius is the Chief Librarian of the Ultramarines and arguably the most powerful psyker among all Space Marine Chapters. His psychic abilities have allowed him to peer into the future, commune with alien minds, and turn the tide of battles through devastating displays of psychic power. Most notably, he was the first to perceive the true nature of the Tyranid Hive Mind — an experience that nearly destroyed his sanity.

During the First Tyrannic War, Tigurius attempted to probe the Hive Mind telepathically and was overwhelmed by its incomprehensible vastness. The experience left him permanently marked — he sees shadows of the Hive Mind's intentions even in his waking hours, a connection that provides invaluable tactical intelligence but slowly erodes his mental defenses. He is the Imperium's foremost expert on Tyranid psychic warfare.

In the Era Indomitus, Tigurius's abilities have only grown stronger. He provides psychic guidance to Calgar and Guilliman alike, his visions often determining the course of entire campaigns. His power is such that even Eldar Farseers have expressed grudging respect — and concern — at the depth of his prescient abilities.`,
    notableDeeds: [
      'Communed with the Tyranid Hive Mind, becoming the Imperium\'s foremost expert on Tyranid psychic warfare',
      'Guided the Ultramarines through countless crises with his prescient visions',
      'Wielded psychic power of a magnitude rarely seen among Space Marines',
      'Provided critical intelligence during the Battle of Macragge',
      'Serves as psychic advisor to both Chapter Master Calgar and Primarch Guilliman',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Advisor', description: "Tigurius has served as Calgar's psychic counsel for centuries, his visions guiding the Chapter Master's strategic decisions." },
      { characterName: 'Roboute Guilliman', relationship: 'Advisor', description: "Guilliman recognizes Tigurius's extraordinary gifts and relies on his psychic intelligence for campaign planning." },
    ],
    imageUrl: '',
    category: 'librarian',
  },
  {
    id: 'um-uriel-ventris',
    name: 'Uriel Ventris',
    title: 'Captain of the Ultramarines 4th Company',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "An Ultramarines Captain whose willingness to deviate from the Codex Astartes has led him to extraordinary victories and dire consequences.",
    detailedBackground: `Uriel Ventris is the Captain of the Ultramarines 4th Company, a warrior defined by his willingness to adapt and improvise beyond the strictures of the Codex Astartes. Where many Ultramarines treat their Primarch's military doctrine as infallible scripture, Ventris interprets it as a living guide — a distinction that has led him to both spectacular victories and severe punishment.

His most controversial decision came during a campaign against the Iron Warriors, when Ventris deviated from Codex doctrine to pursue a dangerous but ultimately successful strategy. The victory was total, but his breach of protocol was judged harshly. He was stripped of his command and sent on a Death Oath — a penitent mission into the Eye of Terror that was expected to kill him. Instead, Ventris survived, fought his way through the daemon world of Medrengard, and returned to Ultramar with intelligence of critical value.

Ventris's experiences beyond the Codex have given him a perspective rare among Ultramarines. He understands that rigid adherence to doctrine can be as dangerous as reckless deviation, and his company fights with a flexibility that reflects this hard-won wisdom. He represents the future of the Ultramarines — a Chapter that honors Guilliman's teachings while recognizing that the galaxy demands adaptation.`,
    notableDeeds: [
      'Survived a Death Oath through the Eye of Terror and the daemon world of Medrengard',
      'Defeated Iron Warriors forces through tactical innovation beyond the Codex Astartes',
      'Returned from exile with critical intelligence about Chaos forces',
      'Commands the 4th Company with a blend of Codex discipline and tactical flexibility',
      'Fought alongside the Deathwatch against Tyranid incursions',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Superior', description: "Calgar has alternately praised and punished Ventris. He recognizes the Captain's brilliance but demands adherence to the chain of command." },
      { characterName: 'Warsmith Honsou', relationship: 'Nemesis', description: "Ventris and Honsou have clashed repeatedly, their rivalry becoming deeply personal across multiple campaigns." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'um-sicarius',
    name: 'Cato Sicarius',
    title: 'Captain of the Ultramarines 2nd Company, Master of the Watch',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The most decorated living Ultramarine Captain, a peerless warrior whose pride matches his considerable skill.",
    detailedBackground: `Cato Sicarius is the Captain of the Ultramarines 2nd Company and the most decorated warrior in the Chapter aside from Calgar himself. His martial record is extraordinary — victories beyond counting, duels won against champions of every hostile species, and campaigns planned with a flair that borders on artistry. He is also, by his own reckoning and that of many observers, the single most insufferably arrogant Space Marine in the Imperium.

Sicarius's ego is the stuff of legend. He refers to himself in the third person, commissions artworks of his victories, and genuinely believes he is destined for Chapter Mastership — and possibly Primarch-level significance. What makes this tolerable is that his abilities very nearly match his self-assessment. He is a genuinely extraordinary swordsman and tactician, and his 2nd Company has one of the finest combat records of any formation in the Imperium.

In the Era Indomitus, Sicarius was lost in the Warp for a period while traveling through the Great Rift. He eventually returned, changed by his experiences — somewhat humbled, though the old arrogance remains. His relationship with the returned Guilliman is complex: Sicarius reveres his Primarch but struggles with no longer being the most important Ultramarine on the battlefield.`,
    notableDeeds: [
      'Most decorated Captain in the Ultramarines Chapter',
      'Survived being lost in the Warp while traversing the Great Rift',
      'Led the 2nd Company to countless victories across the galaxy',
      'Earned the title Master of the Watch for his defensive campaigns',
      'Defeated champions of every hostile species in the galaxy in single combat',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Superior', description: "Sicarius believes he should be Calgar's successor. Calgar tolerates his ambition because Sicarius's abilities are undeniable." },
      { characterName: 'Uriel Ventris', relationship: 'Rival', description: "Sicarius and Ventris represent different approaches to the Codex Astartes — rigid excellence versus adaptive innovation." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'sal-tu-shan',
    name: "Tu'Shan",
    title: "Former Chapter Master of the Salamanders, Regent of Prometheus",
    factionId: 'imperium',
    subfaction: 'Salamanders',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "Former Chapter Master who embodied Vulkan's compassion, leading the Salamanders through some of their greatest trials.",
    detailedBackground: `Tu'Shan was the Chapter Master of the Salamanders during some of the Chapter's most significant campaigns in the 41st Millennium, embodying the compassion and strength that defined their Primarch Vulkan. Unlike many Chapter Masters who focus primarily on strategic objectives, Tu'Shan was known for his concern for civilian populations — a philosophy that sometimes put him at odds with more ruthless Imperial commanders but earned him the undying loyalty of the worlds he defended.

His leadership was defined by the Salamanders' unique approach to warfare: fight to protect, not merely to destroy. Tu'Shan led his Chapter in the defense of numerous worlds against Ork, Chaos, and Tyranid incursions, always prioritizing the evacuation of civilians alongside military objectives. He clashed with other Imperial commanders who viewed such concerns as weakness, most notably during joint operations where his refusal to sacrifice civilian populations created friction.

Tu'Shan eventually stepped down from the Chapter Mastership, passing the mantle to successors who carried forward Vulkan's legacy. His time as Chapter Master is remembered as an era when the Salamanders proved that compassion and martial excellence were not mutually exclusive — a lesson the wider Imperium has been slow to learn.`,
    notableDeeds: [
      'Led the Salamanders Chapter with Vulkan\'s compassion as his guiding principle',
      'Defended numerous worlds with a focus on protecting civilian populations',
      'Clashed with other Imperial commanders who viewed his compassion as weakness',
      'Maintained the Chapter\'s sacred bond with the people of Nocturne',
      'Oversaw the continuation of the search for the Artifacts of Vulkan',
    ],
    relationships: [
      { characterName: 'Vulkan', relationship: 'Gene-Father', description: "Tu'Shan embodied Vulkan's philosophy more completely than perhaps any other Salamanders Chapter Master, leading by compassion and strength in equal measure." },
      { characterName: "Vulkan He'Stan", relationship: 'Champion', description: "He'Stan served as the Chapter's Forgefather under Tu'Shan's leadership, pursuing the recovery of Vulkan's sacred artifacts." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'sal-vulkan-hestan',
    name: "Vulkan He'Stan",
    title: 'Forgefather of the Salamanders',
    factionId: 'imperium',
    subfaction: 'Salamanders',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "The Forgefather tasked with recovering Vulkan's nine sacred artifacts, wielding three of the legendary relics.",
    detailedBackground: `Vulkan He'Stan is the Forgefather of the Salamanders — the warrior entrusted with the Chapter's most sacred quest: recovering the nine Artifacts of Vulkan. According to the Tome of Fire, when all nine artifacts are gathered, Vulkan himself will return to lead his sons once more. He'Stan has dedicated his entire existence to this mission, traveling across the galaxy in search of these legendary weapons.

He'Stan wields three of the recovered artifacts: the Spear of Vulkan, the Gauntlet of the Forge, and Kesare's Mantle — a cloak that renders him all but impervious to flame. Each artifact is a masterwork of the Primarch's forge-craft, imbued with power that transcends normal technology. The remaining artifacts are scattered across the galaxy, hidden in places of danger and mystery.

As Forgefather, He'Stan is more than a warrior — he is a symbol of the Salamanders' enduring hope. Every battle he fights, every world he visits, brings him closer to the fulfillment of the prophecy. His quest has taken him to the most dangerous corners of the galaxy, and his survival through these trials speaks to both his martial skill and the protection of his Primarch's legacy.`,
    notableDeeds: [
      'Serves as Forgefather, seeking the nine Artifacts of Vulkan across the galaxy',
      'Wields three recovered artifacts: the Spear of Vulkan, Gauntlet of the Forge, and Kesare\'s Mantle',
      'Has traveled to the most dangerous corners of the galaxy in pursuit of the artifacts',
      'Survived encounters with Chaos, Necrons, and Ork forces during his quest',
      'Embodies the hope that Vulkan will return when all nine artifacts are gathered',
    ],
    relationships: [
      { characterName: 'Vulkan', relationship: 'Gene-Father', description: "He'Stan's entire purpose is defined by Vulkan's decree. He is the living instrument of the Primarch's will, seeking the artifacts that will herald his return." },
      { characterName: "Tu'Shan", relationship: 'Superior', description: "Tu'Shan supported He'Stan's quest as Chapter Master, providing resources and warriors for the most dangerous artifact recoveries." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'rg-shrike',
    name: 'Kayvaan Shrike',
    title: 'Chapter Master of the Raven Guard, The Shadow Master',
    factionId: 'imperium',
    subfaction: 'Raven Guard',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Chapter Master of the Raven Guard, a master of stealth warfare who rose from guerrilla fighter to supreme commander.",
    detailedBackground: `Kayvaan Shrike is the Chapter Master of the Raven Guard, elevated to the position after centuries of service as the most accomplished stealth operative and guerrilla commander in the Chapter's history. His mastery of hit-and-run warfare, infiltration, and precision strikes embodies the teachings of Corvus Corax more completely than any living Raven Guard.

Shrike's legend was forged during a devastating Ork invasion of a world he was defending. Separated from his company, he spent months waging a one-man guerrilla war behind Ork lines, rallying human survivors and conducting sabotage operations that disrupted the greenskin advance long enough for Imperial reinforcements to arrive. This campaign earned him fame across the Imperium and established him as the foremost practitioner of unconventional warfare among Space Marines.

As Chapter Master, Shrike has maintained the Raven Guard's philosophy of striking from shadow, choosing the time and place of engagement with patience and precision. In the Era Indomitus, he has led his Chapter in a series of operations across the Great Rift, using Primaris reinforcements to augment the Raven Guard's traditional stealth capabilities with the enhanced abilities of Vanguard Primaris units — a combination that has proven devastatingly effective.`,
    notableDeeds: [
      'Waged a one-man guerrilla war behind Ork lines for months, earning legendary status',
      'Elevated to Chapter Master of the Raven Guard for his peerless stealth warfare record',
      'Led the Raven Guard in precision strikes across the Era Indomitus',
      'Integrated Primaris Vanguard units into the Chapter\'s stealth doctrine',
      'Wielded the Raven\'s Talons, master-crafted lightning claws of legendary sharpness',
    ],
    relationships: [
      { characterName: 'Corvus Corax', relationship: 'Gene-Father', description: "Shrike is the living embodiment of Corax's teachings. His mastery of stealth warfare honors the Primarch's legacy." },
      { characterName: 'Roboute Guilliman', relationship: 'Ally', description: "Shrike accepted Primaris reinforcements from Guilliman's Indomitus Crusade, integrating them into the Chapter's unique operational doctrine." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },

  // ============================================================
  // CHAOS CHARACTERS + SECOND FOUNDING
  // ============================================================
  {
    id: 'ec-lucius-eternal',
    name: 'Lucius the Eternal',
    title: "Champion of Slaanesh, The Soulthief, Scion of the Emperor's Children",
    factionId: 'chaos',
    subfaction: "Emperor's Children",
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "Slaanesh's immortal swordsman — anyone who kills him and takes even a moment of satisfaction becomes him.",
    detailedBackground: `Lucius the Eternal is the foremost champion of Slaanesh and the most cursed swordsman in the galaxy. Once a proud Captain of the Emperor's Children, his obsession with martial perfection led him down the path of excess that defines his patron god. He duels not for victory but for the perfect sensation of combat — the exquisite balance of pain and skill that only a blade's edge can provide.

Lucius's curse is Slaanesh's greatest gift: anyone who kills him and feels even a flicker of satisfaction or pride in the deed is slowly transformed into Lucius himself, their body warping and reshaping until the swordsman stands again, the killer's screaming face added to the collection of tortured visages that writhe across his armor. This has made Lucius effectively immortal — even Space Marines, daemon princes, and alien champions have fallen victim to the curse.

His armor is a monument to his curse, covered in the writhing faces of everyone who has ever killed him — each one a soul trapped in eternal torment, their features stretched in a permanent scream of agony. Lucius travels the galaxy seeking the ultimate duel, the perfect opponent who might finally defeat him without feeling a moment of satisfaction. He has yet to find such a being.`,
    notableDeeds: [
      'Cursed by Slaanesh with immortality — anyone who kills him with satisfaction becomes him',
      'Bears the writhing faces of every warrior who has slain him on his armor',
      'Was one of the finest swordsmen in the Emperor\'s Children before the Heresy',
      'Dueled and killed countless champions of every species across the galaxy',
      'Seeks the perfect duel against an opponent who can slay him without satisfaction',
    ],
    relationships: [
      { characterName: 'Fulgrim', relationship: 'Gene-Father', description: "Lucius is the living embodiment of Fulgrim's pursuit of perfection through sensation. He serves the Daemon Primarch's will as the foremost champion of the Emperor's Children." },
      { characterName: 'Fabius Bile', relationship: 'Former Brother', description: "Bile was once a brother in the Emperor's Children but has since gone renegade, pursuing his own twisted experiments. Lucius views him with contempt." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ec-fabius-bile',
    name: 'Fabius Bile',
    title: 'The Clonelord, The Primogenitor, The Spider',
    factionId: 'chaos',
    subfaction: "Emperor's Children",
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "The galaxy's most brilliant and depraved geneticist, obsessed with creating a new race of post-human beings.",
    detailedBackground: `Fabius Bile is perhaps the most dangerous individual in the galaxy who does not command armies. Once the Chief Apothecary of the Emperor's Children Legion, his genius for genetic manipulation was corrupted alongside his Legion during the Heresy. Now he operates as an independent agent across the galaxy, trading his services to any faction that can provide him with the genetic material and resources he needs for his experiments.

Bile's obsession is the creation of the New Man — a post-human species that surpasses even the Primarchs in power and capability. He has cloned Primarchs, created enhanced warriors, and modified entire populations in pursuit of this goal. His Consortium — a network of followers, subjects, and creations — spans the galaxy. He has been killed multiple times but always returns, having prepared clone-bodies seeded across multiple hidden laboratories.

What makes Bile truly terrifying is not his depravity but his brilliance. He understands the Emperor's gene-science at a level that no other being in the galaxy can match. He has cracked the secrets of Primarch creation, Space Marine gene-seed, and even the fundamental mechanisms of evolution itself. His New Man project, if successful, could reshape the galaxy as fundamentally as the Emperor's creation of the Primarchs once did.`,
    notableDeeds: [
      'Successfully cloned Primarchs, including a clone of Fulgrim',
      'Created the Enhanced Warriors program, producing super-soldiers for various factions',
      'Operates independently from all Chaos factions, trading genetic services for resources',
      'Has been killed and resurrected through clone-bodies multiple times',
      'Pursues the creation of the New Man — a post-human species beyond even the Primarchs',
    ],
    relationships: [
      { characterName: 'Fulgrim', relationship: 'Former Master', description: "Bile served Fulgrim as Chief Apothecary but has long since struck out on his own. He cloned the Primarch, creating an imperfect copy that haunts both of them." },
      { characterName: 'Lucius the Eternal', relationship: 'Former Brother', description: "Lucius and Bile represent different aspects of the Emperor's Children's fall — one seeks perfection through sensation, the other through science." },
    ],
    imageUrl: '',
    category: 'other',
  },
  {
    id: 'iw-warsmith-honsou',
    name: 'Warsmith Honsou',
    title: 'Warsmith of the Iron Warriors, The Half-Breed',
    factionId: 'chaos',
    subfaction: 'Iron Warriors',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "A notorious Warsmith forged from mixed gene-seed of Iron Warriors and Imperial Fists — despised by both.",
    detailedBackground: `Warsmith Honsou is one of the most notorious champions of the Iron Warriors, a half-breed warrior whose gene-seed contains genetic material from both Iron Warriors and Imperial Fists — the two most bitter rivals among the Legions. This mixed heritage makes him an object of contempt among purist Iron Warriors, but Honsou has risen to power through ruthless cunning, savage violence, and an adaptive intelligence that his detractors underestimate at their peril.

Honsou's campaigns against the Ultramarines and particularly Captain Uriel Ventris have become legendary. Their rivalry spans multiple engagements and represents one of the most personal vendettas in the 41st Millennium. Honsou has invaded Ultramar itself, unleashed daemonic plagues, and performed acts of savagery that even other Chaos Space Marines find excessive — all driven by a burning need to prove himself worthy despite his tainted heritage.

Operating from the daemon world of Medrengard within the Eye of Terror, Honsou commands a warband of Iron Warriors augmented by enslaved populations, daemon engines, and stolen technology. His tactical approach combines the siege craft of the Iron Warriors with a brutal pragmatism that ignores the formal structures of Chaos warfare, making him unpredictable and extremely dangerous.`,
    notableDeeds: [
      'Invaded Ultramar in a personal campaign of vengeance against the Ultramarines',
      'Rose to the rank of Warsmith despite his mixed gene-seed heritage',
      'Clashed repeatedly with Captain Uriel Ventris across multiple campaigns',
      'Enslaved populations and constructed fortress-complexes on Medrengard',
      'Combined Iron Warriors siege craft with brutal improvisation',
    ],
    relationships: [
      { characterName: 'Uriel Ventris', relationship: 'Nemesis', description: "Honsou and Ventris have fought each other repeatedly, their vendetta becoming one of the most personal rivalries in the 41st Millennium." },
      { characterName: 'Perturabo', relationship: 'Gene-Father', description: "Honsou serves under the distant shadow of Perturabo, though the Daemon Primarch pays little attention to individual Warsmiths." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'we-kharn-betrayer',
    name: "Khârn the Betrayer",
    title: "Champion of Khorne, The Betrayer, The Bloody",
    factionId: 'chaos',
    subfaction: 'World Eaters',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "Khorne's greatest mortal champion, the berserker who shattered the World Eaters Legion and lives only to kill.",
    detailedBackground: `Khârn the Betrayer was once the equerry to Angron — the only World Eater who could occasionally calm the Primarch's Nails-driven rages and reach the buried remnants of his humanity. During the Great Crusade, Khârn was respected as a warrior of honor and intelligence, a voice of reason within a Legion already descending into madness. The Butcher's Nails changed all that.

After the Heresy, the World Eaters retreated to a daemon world where they fought each other in an orgy of violence. It was Khârn who shattered the last bonds of Legion brotherhood — during the Battle of Skalathrax, in the depths of a freezing night, Khârn took up a flamer and began burning his own brothers' shelters, driving them into the cold to fight. This act of supreme betrayal destroyed the World Eaters as a unified Legion, fragmenting them into the roving warbands they remain to this day.

Now Khârn is Khorne's greatest mortal champion, an engine of destruction who exists only to kill. He has been killed dozens of times — shot, stabbed, crushed, and burned — but Khorne always returns him to life, because the Blood God values his greatest reaper too much to let him rest. He wanders the galaxy with his ancient chainaxe Gorechild, killing anything in his path, ally and enemy alike. His kill count is literally incalculable.`,
    notableDeeds: [
      'Shattered the World Eaters Legion at the Battle of Skalathrax by burning his own brothers\' shelters',
      'Serves as Khorne\'s greatest mortal champion with an incalculable kill count',
      'Was once the voice of reason within the World Eaters, able to calm even Angron',
      'Has been killed and resurrected by Khorne countless times',
      'Wields Gorechild, one of Angron\'s own chainaxes from the gladiatorial pits',
    ],
    relationships: [
      { characterName: 'Angron', relationship: 'Gene-Father', description: "Khârn was the only World Eater who could reach Angron's buried humanity. That connection is long since severed by the Nails and daemonhood." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Uneasy Ally', description: "Abaddon has recruited Khârn for his Black Crusades, knowing the Betrayer's killing power is worth the risk of his indiscriminate violence." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'dg-typhus',
    name: 'Typhus',
    title: 'Herald of Nurgle, Host of the Destroyer Hive, First Captain of the Death Guard',
    factionId: 'chaos',
    subfaction: 'Death Guard',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "The treacherous First Captain who deliberately damned the Death Guard to Nurgle's service and hosts the Destroyer Hive within his body.",
    detailedBackground: `Typhus — born Calas Typhon — was the First Captain of the Death Guard Legion and a secret sorcerer who had been corrupted by Nurgle long before the Heresy began. He deliberately sabotaged the Death Guard's journey to Terra, guiding their fleet into a Warp storm where Nurgle's plagues consumed the Legion. Mortarion's surrender to Nurgle to save his sons was exactly what Typhus had planned.

As the Host of the Destroyer Hive, Typhus carries within his Terminator armor a swarm of supernatural plague-flies that can strip a battlefield of life in moments. He is a walking vector of every disease Nurgle has ever created, and his mere presence can corrupt entire ecosystems. He leads his own warband of plague marines and commands the Plague Fleets that spread Nurgle's gifts across the galaxy.

Typhus's relationship with Mortarion is one of mutual hatred bound by Nurgle's will. Mortarion knows Typhus deliberately condemned the Death Guard, but Nurgle refuses to let them destroy each other. Typhus serves the Plague God's agenda with fanatical devotion, seeing the spread of disease as the ultimate expression of natural law — all things decay, all things succumb to entropy, and Nurgle simply accelerates what is inevitable.`,
    notableDeeds: [
      'Deliberately condemned the Death Guard to Nurgle\'s plagues during the Heresy',
      'Hosts the Destroyer Hive, a swarm of supernatural plague-flies within his body',
      'Commands the Plague Fleets that spread Nurgle\'s diseases across the galaxy',
      'Led numerous Plague Wars and zombie-plague outbreaks across Imperial space',
      'Was secretly a sorcerer of Nurgle long before the Heresy began',
    ],
    relationships: [
      { characterName: 'Mortarion', relationship: 'Superior / Rival', description: "Typhus deliberately damned Mortarion and the Death Guard to Nurgle. Mortarion despises him, but Nurgle's will keeps them bound together." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Ally', description: "Typhus has participated in several Black Crusades, bringing the full horror of Nurgle's plagues to bear against the Imperium." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ts-ahriman',
    name: 'Ahriman',
    title: 'Arch-Sorcerer of Tzeentch, Exile of the Thousand Sons',
    factionId: 'chaos',
    subfaction: 'Thousand Sons',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "The most powerful Chaos sorcerer alive, exiled by his own Primarch for the Rubric that turned the Thousand Sons to dust.",
    detailedBackground: `Ahriman is the most powerful mortal sorcerer in the galaxy and one of the most tragic figures in the Thousand Sons' already tragic history. As Chief Librarian of the XV Legion, he was Magnus the Red's greatest student — a scholar-warrior who believed that knowledge could save humanity from the darkness. The Burning of Prospero and the Legion's exile to the Planet of the Sorcerers changed everything.

Watching his brothers deteriorate from the Flesh-Change — a horrific mutation curse that warped their bodies beyond recognition — Ahriman devised the Rubric, a vast sorcerous working intended to stabilize their gene-seed. The spell succeeded in stopping the mutations but at a terrible cost: every Thousand Son without psychic power was reduced to dust, their spirits trapped within their armor as mindless automata. The Rubric Marines are walking shells, their consciousness sealed in enchanted ceramite for eternity.

Magnus banished Ahriman for this catastrophe, and the sorcerer has wandered the galaxy ever since, seeking the knowledge to undo what he did. He seeks the fabled Black Library of the Eldar, believing it contains the lore needed to restore his brothers. His quest has brought him into conflict with the Eldar, the Imperium, and even his own Legion, but Ahriman will not stop. He cannot. The screaming silence of ten thousand dust-filled suits of armor haunts his every step.`,
    notableDeeds: [
      'Cast the Rubric of Ahriman, turning the majority of the Thousand Sons to dust-filled automata',
      'Seeks the Black Library of the Eldar to find knowledge to undo the Rubric',
      'Was banished by Magnus the Red for the catastrophe of the Rubric',
      'Is the most powerful mortal sorcerer in the galaxy',
      'Led numerous expeditions to recover forbidden knowledge from across the galaxy',
    ],
    relationships: [
      { characterName: 'Magnus the Red', relationship: 'Gene-Father / Exile', description: "Magnus banished Ahriman for the Rubric. Their relationship oscillates between hatred and reluctant cooperation, bound by their shared sorrow." },
      { characterName: 'Iskandar Khayon', relationship: 'Rival', description: "Khayon is a Thousand Sons sorcerer who joined the Black Legion. He and Ahriman represent competing paths for the sons of Magnus." },
    ],
    imageUrl: '',
    category: 'sorcerer',
  },
  {
    id: 'bl-abaddon',
    name: 'Ezekyle Abaddon',
    title: 'Warmaster of Chaos, The Despoiler, Lord of the Black Legion',
    factionId: 'chaos',
    subfaction: 'Black Legion',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "The Warmaster of Chaos who leads the Black Legion and tore the galaxy in half with his 13th Black Crusade.",
    detailedBackground: `Ezekyle Abaddon was the First Captain of the Sons of Horus and the greatest warrior of the XVI Legion. When Horus was destroyed by the Emperor, Abaddon was consumed by rage and disgust — not at the Emperor for killing Horus, but at Horus for failing. He rejected his Primarch's name and legacy, destroying Horus's body and refounding the Legion as the Black Legion, a force that owed allegiance to no single Chaos God but to the principle of conquest itself.

Over ten thousand years, Abaddon has launched thirteen Black Crusades against the Imperium, each one dismissed by Imperial historians as a failure — yet each one achieved specific strategic objectives that only became clear in retrospect. The 13th Black Crusade was his masterwork: using a series of Blackstone Fortresses and a massive Warp ritual, Abaddon literally tore the galaxy in half, creating the Great Rift — the Cicatrix Maledictum — that divides the Imperium and plunges half of it into the nightmare of the Imperium Nihilus.

Abaddon wields the daemon sword Drach'nyen, a weapon forged from the first murder ever committed by humanity, and the Talon of Horus — his former master's own lightning claw. He is the only being in the galaxy who commands the respect of all four Chaos Gods without being enslaved by any of them, making him the most dangerous mortal enemy the Imperium faces.`,
    notableDeeds: [
      'Launched 13 Black Crusades against the Imperium over ten thousand years',
      'Tore the galaxy in half with the 13th Black Crusade, creating the Great Rift',
      'Destroyed the Cadian Gate, sinking Cadia itself into ruin',
      'Wields Drach\'nyen, a daemon sword forged from the first murder in human history',
      'Refounded the Sons of Horus as the Black Legion, uniting Chaos forces under one banner',
    ],
    relationships: [
      { characterName: 'Horus Lupercal', relationship: 'Former Master', description: "Abaddon served Horus as First Captain but rejected his legacy after the Warmaster's failure. He destroyed Horus's body and took the title of Warmaster for himself." },
      { characterName: "Khârn the Betrayer", relationship: 'Ally', description: "Abaddon recruits Khârn for his Black Crusades, harnessing the Betrayer's killing power despite the risk of his indiscriminate violence." },
      { characterName: 'Iskandar Khayon', relationship: 'Lieutenant', description: "Khayon is one of Abaddon's inner circle, a sorcerer whose loyalty to the Warmaster transcends Legion allegiance." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'wb-erebus',
    name: 'Erebus',
    title: 'Dark Apostle of the Word Bearers, First Chaplain, The Architect of Heresy',
    factionId: 'chaos',
    subfaction: 'Word Bearers',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "The most hated being in the galaxy — the Dark Apostle who orchestrated Horus's fall and ignited the Horus Heresy.",
    detailedBackground: `Erebus is universally regarded as the most despicable being in the Warhammer 40,000 universe — a distinction he has earned through millennia of treachery, manipulation, and malice. As First Chaplain of the Word Bearers, he was instrumental in corrupting Lorgar Aurelian to Chaos worship, and he personally orchestrated the events on Davin that led to Horus's fall. Without Erebus, there might never have been a Horus Heresy.

His methods are subtle and patient. Erebus engineered the theft of the Anathame — the Chaos-touched blade that wounded Horus on Davin — and manipulated events to ensure Horus would be taken to the Serpent Lodge for "healing," where the Chaos Gods could corrupt him. Every major turning point of the Heresy bears Erebus's fingerprints. He is the spider at the center of a web of treachery that spans ten thousand years.

In the 41st Millennium, Erebus remains a power within the Word Bearers, though his influence has waned somewhat. He was famously humiliated by Khârn the Betrayer, who beat him nearly to death in the fighting pits — a moment of karmic justice that the galaxy's inhabitants would applaud if they knew of it. Yet Erebus endures, plotting and scheming, because the Dark Gods still find him useful.`,
    notableDeeds: [
      'Orchestrated the corruption of Horus on Davin, igniting the Horus Heresy',
      'Stole the Anathame blade used to wound the Warmaster',
      'Guided Lorgar Aurelian to Chaos worship, corrupting an entire Legion',
      'Murdered Argel Tal, one of the few Chaos Marines who retained any honor',
      'Was beaten nearly to death by Khârn in the fighting pits — a widely celebrated event',
    ],
    relationships: [
      { characterName: 'Lorgar Aurelian', relationship: 'Master', description: "Erebus guided Lorgar to Chaos, though whether the Dark Apostle truly serves his Primarch or merely uses him is a question even the Word Bearers debate." },
      { characterName: 'Horus Lupercal', relationship: 'Manipulator', description: "Erebus engineered Horus's corruption with patient, methodical treachery — the single most consequential act of manipulation in human history." },
      { characterName: "Khârn the Betrayer", relationship: 'Enemy', description: "Khârn beat Erebus nearly to death in the fighting pits, one of the few acts of violence in the Heresy that virtually everyone agrees was justified." },
      { characterName: 'Kor Phaeron', relationship: 'Co-conspirator', description: "Erebus and Kor Phaeron jointly corrupted the Word Bearers, though their alliance is one of mutual convenience rather than trust." },
    ],
    imageUrl: '',
    category: 'chaplain',
  },
  {
    id: 'ch-lorgar-dark-apostle',
    name: 'Kor Phaeron',
    title: 'Dark Cardinal of the Word Bearers, Black Cardinal',
    factionId: 'chaos',
    subfaction: 'Word Bearers',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "Lorgar's adopted father who guided his Primarch toward Chaos worship and nearly killed Roboute Guilliman.",
    detailedBackground: `Kor Phaeron is the Dark Cardinal of the Word Bearers and the adoptive father of Lorgar Aurelian. On Colchis, it was Kor Phaeron who raised the infant Primarch within the Covenant, a religious order that secretly worshipped the Chaos Gods. Though he was too old to become a true Astartes — his body augmented with crude approximations of Space Marine enhancement — his influence over Lorgar gave him power far beyond his physical capabilities.

Kor Phaeron was instrumental in guiding Lorgar toward Chaos worship after the Emperor's humiliation of the Word Bearers at Monarchia. Where Erebus approached corruption as a political operative, Kor Phaeron worked through the bonds of family and faith, exploiting Lorgar's desperate need to believe in something greater than himself. Together with Erebus, he engineered the Word Bearers' conversion to Chaos.

During the Shadow Crusade against Ultramar, Kor Phaeron nearly killed Roboute Guilliman on the world of Calth, stabbing the Primarch through the throat with a cursed athame. Only Guilliman's superhuman constitution saved him. In the 41st Millennium, Kor Phaeron continues to command a powerful faction within the Word Bearers, his rivalry with Erebus for influence over the Legion being one of the few constants in Chaos politics.`,
    notableDeeds: [
      'Raised Lorgar Aurelian within the Covenant on Colchis, guiding him toward Chaos',
      'Nearly killed Roboute Guilliman with a cursed athame on Calth',
      'Co-engineered the Word Bearers\' conversion to Chaos alongside Erebus',
      'Commands a powerful faction within the Word Bearers in the 41st Millennium',
      'Was never a true Astartes, his body augmented with crude approximations',
    ],
    relationships: [
      { characterName: 'Lorgar Aurelian', relationship: 'Adopted Son', description: "Kor Phaeron raised Lorgar and guided him to Chaos. Their relationship blends genuine paternal devotion with calculated manipulation." },
      { characterName: 'Erebus', relationship: 'Rival', description: "Kor Phaeron and Erebus jointly corrupted the Word Bearers but are bitter rivals for influence within the Legion." },
      { characterName: 'Roboute Guilliman', relationship: 'Enemy', description: "Kor Phaeron nearly killed Guilliman on Calth — a blow the Primarch has never forgotten." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ts-iskandar-khayon',
    name: 'Iskandar Khayon',
    title: 'Sorcerer of the Black Legion, The Kingbreaker',
    factionId: 'chaos',
    subfaction: 'Black Legion',
    founding: 'First Founding',
    era: 'Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "A Thousand Sons sorcerer who joined Abaddon's Black Legion, serving as one of the Warmaster's most trusted lieutenants.",
    detailedBackground: `Iskandar Khayon is a sorcerer of the Thousand Sons who abandoned his shattered Legion to join Abaddon's nascent Black Legion in its earliest days. His decision to forsake Magnus the Red and serve a new master was driven not by ambition but by a recognition that the Thousand Sons were broken beyond repair and that only Abaddon had the vision to unite Chaos into a force capable of destroying the Imperium.

Khayon's story is told through his own testimony as a prisoner of the Inquisition, making him one of the few Chaos Space Marines whose perspective has been recorded in detail. His account reveals the internal politics of the Black Legion, the rituals of Chaos worship, and the complex bonds of brotherhood that persist even among the Traitor Legions. He is a poet, a philosopher, and a killer — a reminder that Chaos Marines are not merely monsters but fallen angels.

As one of Abaddon's Ezekarion — his inner circle of trusted lieutenants — Khayon wields considerable influence within the Black Legion. His psychic abilities make him one of the most powerful sorcerers in the Eye of Terror, and his loyalty to Abaddon is absolute. He represents the Black Legion's core philosophy: transcending the petty allegiances of the old Legions to serve a unified vision of Chaos ascendant.`,
    notableDeeds: [
      'Left the Thousand Sons to join Abaddon\'s Black Legion in its founding days',
      'Serves as one of the Ezekarion, Abaddon\'s inner circle of trusted lieutenants',
      'Provided detailed testimony of Chaos Marine society to the Inquisition',
      'Wielded potent sorcery in service of the Black Legion\'s campaigns',
      'Helped forge the Black Legion from the ashes of the Sons of Horus',
    ],
    relationships: [
      { characterName: 'Ezekyle Abaddon', relationship: 'Master', description: "Khayon serves Abaddon with absolute loyalty, believing the Warmaster is the only being capable of uniting Chaos against the Imperium." },
      { characterName: 'Ahriman', relationship: 'Former Brother', description: "Khayon and Ahriman were both Thousand Sons sorcerers who chose different paths after the Rubric — Ahriman seeks to undo it, Khayon has moved on." },
    ],
    imageUrl: '',
    category: 'sorcerer',
  },
  {
    id: 'bt-sigismund',
    name: 'Sigismund',
    title: 'First Emperor\'s Champion, First High Marshal of the Black Templars',
    factionId: 'imperium',
    subfaction: 'Black Templars',
    founding: 'Second Founding',
    era: 'Great Crusade, Horus Heresy, Early 41st Millennium',
    status: 'dead',
    description: "The greatest swordsman of the Legiones Astartes, who founded the Black Templars and died fighting Abaddon.",
    detailedBackground: `Sigismund was the First Captain of the Imperial Fists and the finest swordsman among all the Legiones Astartes — a warrior whose blade-skill was so transcendent that even Primarchs acknowledged his supremacy with a sword. During the Siege of Terra, Rogal Dorn stationed Sigismund at the walls as the Emperor's Champion, tasked with dueling the greatest enemy champions in single combat. He fought and killed dozens of Chaos champions without suffering a single defeat.

After the Heresy, Sigismund refused to accept the Codex Astartes' restrictions and was effectively banished by his own Primarch, founding the Black Templars — a crusading Chapter that has waged an eternal war against the Emperor's enemies for ten thousand years. His relationship with Dorn was complex: the Primarch was disappointed by Sigismund's embrace of faith over rationalism but never questioned his son's devotion or martial prowess.

Sigismund met his end during the First Black Crusade, facing Abaddon the Despoiler in single combat. By this time, Sigismund was ancient even by Space Marine standards, his body worn by centuries of unceasing warfare. Despite his age, he fought Abaddon to a standstill before the Warmaster's daemon-enhanced power finally overwhelmed him. As he died, Sigismund prophesied that the Emperor would send a champion to destroy Abaddon — a prophecy the Black Templars hold sacred.`,
    notableDeeds: [
      'Was the greatest swordsman among all the Legiones Astartes',
      'Served as the first Emperor\'s Champion during the Siege of Terra',
      'Founded the Black Templars Chapter during the Second Founding',
      'Fought Abaddon the Despoiler during the First Black Crusade, dying with a prophecy on his lips',
      'Killed dozens of Chaos champions in single combat during the Siege of Terra',
    ],
    relationships: [
      { characterName: 'Rogal Dorn', relationship: 'Gene-Father', description: "Dorn was disappointed by Sigismund's embrace of faith but never questioned his martial skill. Their estrangement was one of the Heresy's quieter tragedies." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Nemesis', description: "Sigismund and Abaddon were mirrors of each other — the greatest mortal champions of their respective sides. Their final duel was the defining moment of the First Black Crusade." },
      { characterName: 'Helbrecht', relationship: 'Legacy', description: "Helbrecht carries Sigismund's legacy as High Marshal of the Black Templars, maintaining the eternal crusade his founder began." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'if-helbrecht',
    name: 'Helbrecht',
    title: 'High Marshal of the Black Templars',
    factionId: 'imperium',
    subfaction: 'Black Templars',
    founding: 'Second Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "High Marshal of the Black Templars, commander of the largest Space Marine crusading force in the Imperium.",
    detailedBackground: `Helbrecht is the High Marshal of the Black Templars — the supreme commander of what may be the largest Space Marine Chapter in the Imperium. The Black Templars maintain no homeworld, instead operating from their crusade fleets in a perpetual state of holy war. Under Helbrecht's leadership, the Chapter fields thousands of warriors across multiple simultaneous crusades, their exact numbers unknown and deliberately unrecorded.

Helbrecht's zealotry is absolute. He believes with every fiber of his being that the Emperor is divine and that the Black Templars' eternal crusade is a holy mandate. This faith drives him to extraordinary feats of valor and occasional acts of extreme violence — he has been known to execute Imperial officials who fail to show sufficient devotion and to refuse alliance with xenos even when tactical necessity demands it. His Sword of the High Marshals has ended the lives of countless enemies of the Emperor.

During the 13th Black Crusade and the fall of Cadia, Helbrecht led the Black Templars in the defense of the fortress world. When Cadia fell, he swore a great vow of vengeance against Abaddon, echoing the oath Sigismund swore ten thousand years before. In the Era Indomitus, Helbrecht has launched new crusades across the Great Rift, his forces augmented by Primaris reinforcements that he initially viewed with suspicion but has since embraced.`,
    notableDeeds: [
      'Commands the Black Templars, possibly the largest Space Marine Chapter',
      'Led the defense of Cadia during the 13th Black Crusade',
      'Swore a great vow of vengeance against Abaddon after Cadia\'s fall',
      'Launched new crusades across the Great Rift in the Era Indomitus',
      'Maintains the eternal crusade begun by Sigismund ten thousand years ago',
    ],
    relationships: [
      { characterName: 'Sigismund', relationship: 'Predecessor', description: "Helbrecht carries Sigismund's legacy, maintaining the eternal crusade the first High Marshal began and the vow of vengeance against Abaddon." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Nemesis', description: "The Black Templars' hatred of Abaddon is personal and sacred. Helbrecht has sworn to destroy the Despoiler as Sigismund prophesied." },
      { characterName: 'Reclusiarch Grimaldus', relationship: 'Subordinate', description: "Grimaldus is the spiritual heart of the Black Templars, his legendary defense of Helsreach making him an icon of Imperial faith." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'bt-grimaldus',
    name: 'Reclusiarch Grimaldus',
    title: 'Reclusiarch of the Black Templars, Hero of Helsreach',
    factionId: 'imperium',
    subfaction: 'Black Templars',
    founding: 'Second Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The Hero of Helsreach, a Chaplain whose legendary defense of the hive city became one of the Imperium's greatest tales of defiance.",
    detailedBackground: `Grimaldus is the Reclusiarch — senior Chaplain — of the Black Templars, and his name is synonymous with defiance against impossible odds. His legend was forged during the Third War for Armageddon, when he was tasked with defending the hive city of Helsreach against an overwhelming Ork invasion. Given minimal forces and told to hold for as long as possible, Grimaldus transformed the defense into an epic of human resistance.

For months, Grimaldus held Helsreach against wave after wave of Ork attackers, rallying the city's population to fight alongside his Black Templars. His speeches became legendary — raw, honest declarations of faith and defiance that inspired civilians and soldiers alike to fight beyond their limits. When the Ork forces finally broke through the outer walls, Grimaldus fought on among the rubble, his Chaplain's crozius shattering Ork skulls as he refused to yield a single step willingly.

Grimaldus emerged from Helsreach as a legend, one of the few survivors of the defense and the only Black Templar to walk out of the ruins. He became an icon of Imperial faith and determination, a living symbol that the Emperor's warriors will fight to the last breath. In the Era Indomitus, Grimaldus continues to serve as the spiritual backbone of the Black Templars, his sermons and his example inspiring a new generation of warriors.`,
    notableDeeds: [
      'Led the legendary defense of Helsreach during the Third War for Armageddon',
      'Rallied an entire hive city\'s population to fight alongside the Black Templars',
      'Emerged as the only Black Templar survivor of the Helsreach defense',
      'Serves as the spiritual heart of the Black Templars as their Reclusiarch',
      'Became one of the most iconic heroes of the Imperium through his defiance',
    ],
    relationships: [
      { characterName: 'Helbrecht', relationship: 'Superior', description: "Grimaldus serves Helbrecht as the Chapter's senior Chaplain, his legendary status giving him moral authority that rivals the High Marshal's military command." },
      { characterName: 'Sebastian Yarrick', relationship: 'Ally', description: "Both Grimaldus and Yarrick are heroes of Armageddon. Their shared defense of the world against Orks forged a bond of mutual respect." },
    ],
    imageUrl: '',
    category: 'chaplain',
  },
  {
    id: 'cf-pedro-kantor',
    name: 'Pedro Kantor',
    title: 'Chapter Master of the Crimson Fists',
    factionId: 'imperium',
    subfaction: 'Crimson Fists',
    founding: 'Second Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "Chapter Master who rebuilt the Crimson Fists after their fortress-monastery was destroyed by an Ork missile strike.",
    detailedBackground: `Pedro Kantor is the Chapter Master of the Crimson Fists, an Imperial Fists successor Chapter that suffered one of the most devastating losses in Space Marine history. When the Ork Waaagh! Snagrod descended upon the Crimson Fists' homeworld of Rynn's World, a stray Ork missile struck the Chapter's fortress-monastery, detonating the ammunition stores and killing the vast majority of the Chapter in a single catastrophic explosion.

Kantor survived the destruction and led the few dozen remaining Crimson Fists in a desperate guerrilla war across Rynn's World, fighting their way through Ork-infested territory to reach the planetary capital of New Rynn City. His leadership during this campaign — maintaining discipline, morale, and combat effectiveness with a force reduced to a fraction of its former strength — is studied in military academies across the Imperium.

Under Kantor's leadership, the Crimson Fists have slowly rebuilt, accepting Primaris reinforcements with gratitude rather than the suspicion shown by some Chapters. His experience of near-extinction has given him a unique perspective among Chapter Masters — he knows exactly how fragile even a Space Marine Chapter can be, and this knowledge makes him both more cautious and more determined than his peers.`,
    notableDeeds: [
      'Survived the destruction of the Crimson Fists\' fortress-monastery',
      'Led a guerrilla campaign across Ork-infested Rynn\'s World with minimal forces',
      'Rebuilt the Crimson Fists from near-extinction',
      'Successfully integrated Primaris reinforcements into the Chapter',
      'Defended New Rynn City against overwhelming Ork forces',
    ],
    relationships: [
      { characterName: 'Rogal Dorn', relationship: 'Gene-Father', description: "Kantor draws inspiration from Dorn's resilience. The Imperial Fists' gene-father endured the Iron Cage; Kantor endured the destruction of his entire Chapter." },
      { characterName: 'Commander Dante', relationship: 'Ally', description: "Both Kantor and Dante understand the burden of leading a Chapter through near-destruction. Their mutual respect is born of shared suffering." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'ft-gabriel-seth',
    name: 'Gabriel Seth',
    title: 'Chapter Master of the Flesh Tearers',
    factionId: 'imperium',
    subfaction: 'Flesh Tearers',
    founding: 'Second Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The savage Chapter Master who refuses to hide the Blood Angels' curse and wages a brutal war against the Chapter's extinction.",
    detailedBackground: `Gabriel Seth is the Chapter Master of the Flesh Tearers, the most savage and violent of all the Blood Angels successor Chapters. Where Dante and the Blood Angels strive to control the Red Thirst and Black Rage through discipline and ritual, Seth refuses to pretend the curse can be managed. His Flesh Tearers embrace their fury, channeling it into a berserker fighting style that terrifies allies and enemies alike.

Seth's honesty about the curse is both his greatest virtue and the source of endless friction with the Blood Angels. He has openly challenged Dante's approach, arguing that denying the beast within only makes it stronger. His Flesh Tearers suffer the highest rate of Black Rage of any successor Chapter, and their numbers have dwindled to dangerously low levels. Seth knows his Chapter may be dying, consumed by the very curse they refuse to suppress.

Despite his savagery, Seth is not mindless. He is a shrewd tactician and a fierce protector of those under his care. His chainsword, Blood Reaver, is a massive two-handed weapon that reflects his approach to warfare — brutal, direct, and utterly devastating. In the Era Indomitus, Seth initially resisted Primaris reinforcements, suspecting they might not carry the Flaw, making them something other than true sons of Sanguinius. His eventual acceptance was grudging but pragmatic.`,
    notableDeeds: [
      'Leads the Flesh Tearers despite their dwindling numbers and high Black Rage rate',
      'Openly challenged Commander Dante\'s approach to managing the Blood Angels\' curse',
      'Wielded Blood Reaver, a massive two-handed chainsword, with devastating effect',
      'Fought alongside the Blood Angels at the Devastation of Baal against Hive Fleet Leviathan',
      'Eventually accepted Primaris reinforcements to preserve the Chapter from extinction',
    ],
    relationships: [
      { characterName: 'Commander Dante', relationship: 'Ally / Rival', description: "Seth respects Dante but fundamentally disagrees with his approach to the Blood Angels' curse. Their arguments are legendary among the successors." },
      { characterName: 'Sanguinius', relationship: 'Gene-Father', description: "Seth bears Sanguinius's curse more heavily than most, his Flesh Tearers losing brothers to the Black Rage at an alarming rate." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },

  // ============================================================
  // LATER FOUNDING CHAPTERS + GREY KNIGHTS + DEATHWATCH
  // ============================================================
  {
    id: 'br-gabriel-angelos',
    name: 'Gabriel Angelos',
    title: 'Chapter Master of the Blood Ravens',
    factionId: 'imperium',
    subfaction: 'Blood Ravens',
    founding: 'Third Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Blood Ravens who uncovered and destroyed the corruption within his own Chapter.",
    detailedBackground: `Gabriel Angelos is the Chapter Master of the Blood Ravens, a warrior defined by his willingness to confront uncomfortable truths — even when those truths concern his own Chapter. His rise to prominence began during the campaign on Tartarus, where he first encountered the corrupting influence of Chaos and made the difficult choice to destroy a Maledictum artifact rather than allow it to be used, despite the potential cost.

Angelos's greatest trial came when he discovered that the Blood Ravens' Chapter Master, Azariah Kyras, had been corrupted by Chaos. Rather than cover up the shame, Angelos exposed the corruption and led a civil war within his own Chapter to purge the traitors. The resulting conflict nearly destroyed the Blood Ravens, but Angelos's integrity saved them. He personally slew Kyras and was elected Chapter Master in the aftermath.

The Blood Ravens' origins remain mysterious — their founding records have been lost, and persistent theories link them to the Thousand Sons Legion, a possibility that Angelos has neither confirmed nor denied. Under his leadership, the Chapter has rebuilt from the devastation of the civil war, focusing on their traditional strengths: psychic warfare, knowledge-gathering, and the recovery of ancient relics.`,
    notableDeeds: [
      'Exposed and destroyed the Chaos corruption of Chapter Master Azariah Kyras',
      'Led the Blood Ravens through a civil war to purge traitors from their ranks',
      'Destroyed the Maledictum on Tartarus rather than allow Chaos to exploit it',
      'Rebuilt the Blood Ravens from near-destruction as their new Chapter Master',
      'Fought across multiple campaigns against Orks, Eldar, Chaos, and Tyranids',
    ],
    relationships: [
      { characterName: 'Isador Akios', relationship: 'Former Brother', description: "Isador was Gabriel's closest friend and battle-brother who fell to Chaos corruption on Tartarus. Gabriel was forced to kill him — a trauma that shaped his entire career." },
      { characterName: 'Commander Dante', relationship: 'Ally', description: "As fellow Chapter Masters who have led their Chapters through existential crises, Angelos and Dante share a mutual understanding of leadership under extreme duress." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'rs-carab-culln',
    name: 'Carab Culln',
    title: 'Former Chapter Master of the Red Scorpions, Now Entombed in a Leviathan Dreadnought',
    factionId: 'imperium',
    subfaction: 'Red Scorpions',
    founding: 'Third Founding (suspected)',
    era: '41st Millennium',
    status: 'entombed',
    description: "Former Chapter Master of the Red Scorpions who was mortally wounded and now serves as a Leviathan Dreadnought.",
    detailedBackground: `Carab Culln was the Chapter Master of the Red Scorpions, a Chapter renowned for their genetic purity and rigid adherence to Codex doctrine. The Red Scorpions are obsessively devoted to maintaining the purity of their gene-seed, conducting constant genetic screening and refusing to accept recruits from populations with even minor genetic deviation. Under Culln's leadership, this philosophy was applied with absolute rigor.

Culln was a formidable warrior and strategist who led the Red Scorpions in numerous campaigns, most notably during the Badab War — a multi-Chapter conflict that tested the loyalties and resolve of several Space Marine Chapters. His leadership during this conflict demonstrated both his tactical acumen and his unwavering commitment to the letter of Imperial law, even when it required fighting brother Space Marines.

After suffering mortal wounds in battle, Culln was interred within a Leviathan Dreadnought — a rare and powerful variant of the standard Dreadnought chassis. In this form, he continues to serve the Red Scorpions, his tactical wisdom preserved within an armored shell of immense destructive power. He is one of the few Chapter Masters to have continued service after entombment, his authority recognized even in his new form.`,
    notableDeeds: [
      'Led the Red Scorpions through the Badab War with distinction',
      'Maintained the Chapter\'s obsessive gene-seed purity standards',
      'Interred in a Leviathan Dreadnought after suffering mortal wounds',
      'Continues to serve as a living relic and tactical advisor in Dreadnought form',
      'Fought in numerous campaigns defending the Imperium\'s borders',
    ],
    relationships: [
      { characterName: 'Lufgt Huron', relationship: 'Enemy', description: "Culln fought against Huron's Astral Claws during the Badab War, helping to bring the renegade Chapter Master to justice." },
      { characterName: 'Commander Dante', relationship: 'Peer', description: "Both Culln and Dante served as Chapter Masters during overlapping periods, representing different philosophies of leadership among the Astartes." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'rap-lias-issodon',
    name: 'Lias Issodon',
    title: 'Chapter Master of the Raptors',
    factionId: 'imperium',
    subfaction: 'Raptors',
    founding: 'Fourth Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Raptors, a master of pragmatic stealth warfare and asymmetric tactics.",
    detailedBackground: `Lias Issodon is the Chapter Master of the Raptors, a Raven Guard successor Chapter that has taken their Primarch's teachings on stealth warfare to their most pragmatic extreme. While the Raven Guard pursue stealth as an art form, the Raptors treat it as a science — analyzing enemy weaknesses with cold precision and striking only when victory is assured with minimal casualties.

Issodon is renowned for his unconventional approach to warfare. He forgoes the dramatic last stands and heroic charges that define other Chapter Masters in favor of patient reconnaissance, careful planning, and devastating ambushes. His Raptors have been known to spend weeks observing an enemy position before striking, and when they do, the engagement is typically over in minutes. This approach has earned them a reputation for efficiency that borders on the inhuman.

His Chapter operates at the fringes of Imperial space, often in the most hostile and unforgiving environments. The Raptors' pragmatism extends to their equipment — they use camouflage, suppressed weapons, and modified armor patterns that would horrify more traditional Chapters. Issodon views the Codex Astartes as a guideline rather than gospel, adapting his tactics to the situation with a flexibility that Guilliman himself might approve of.`,
    notableDeeds: [
      'Led the Raptors in asymmetric warfare campaigns across the Imperium\'s fringes',
      'Pioneered pragmatic stealth tactics that prioritize efficiency over glory',
      'Operated behind enemy lines for extended periods during major campaigns',
      'Adapted Codex Astartes doctrine to emphasize reconnaissance and ambush warfare',
      'Maintained the Raptors\' combat effectiveness with minimal casualties through careful planning',
    ],
    relationships: [
      { characterName: 'Kayvaan Shrike', relationship: 'Brother Chapter Master', description: "Shrike and Issodon both descend from Corax's lineage but approach stealth warfare differently — Shrike with flair, Issodon with cold precision." },
      { characterName: 'Corvus Corax', relationship: 'Gene-Father', description: "Issodon carries Corax's legacy of stealth warfare to its most pragmatic conclusion, stripping away romance in favor of ruthless efficiency." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'sd-sarpedon',
    name: 'Sarpedon',
    title: 'Former Chapter Master of the Soul Drinkers',
    factionId: 'imperium',
    subfaction: 'Soul Drinkers',
    founding: 'Seventh Founding (suspected)',
    era: '41st Millennium',
    status: 'dead',
    description: "A mutated Chapter Master who led his Chapter in rebellion against Imperial corruption before being brought to justice.",
    detailedBackground: `Sarpedon was the Chapter Master of the Soul Drinkers, a Chapter whose story is one of the most morally complex in the Imperium's history. When the Administratum attempted to seize a sacred relic of the Chapter through bureaucratic machination, Sarpedon refused to comply and led the Soul Drinkers into rebellion — not against the Emperor, but against the corrupt institutions that had betrayed the Emperor's ideals.

The Soul Drinkers' rebellion took a darker turn when Chaos mutations began appearing among the Chapter's warriors. Sarpedon himself was transformed, his legs replaced by a mass of arachnid limbs that gave him terrifying combat capabilities but marked him as a mutant. Despite the mutations, Sarpedon insisted the Soul Drinkers remained loyal to the Emperor — they were fighting the Imperium's corruption, not the Emperor Himself. This distinction was lost on the Inquisition.

The Soul Drinkers' story ended tragically. Hunted by the Imperium and corrupted by Chaos influences they didn't fully understand, the Chapter was gradually destroyed. Sarpedon was eventually captured, tried, and executed — but not before making an impassioned defense of his actions that left even his judges questioning whether the Imperium's institutions had indeed failed the Emperor's vision.`,
    notableDeeds: [
      'Led the Soul Drinkers in rebellion against Imperial corruption',
      'Suffered Chaos mutations that transformed his body but maintained his loyalty to the Emperor',
      'Defended his Chapter\'s actions in a trial that questioned the Imperium\'s institutions',
      'Fought against both Chaos and the Imperium\'s corrupt bureaucracy',
      'His Chapter was ultimately destroyed, but their story challenged Imperial orthodoxy',
    ],
    relationships: [
      { characterName: 'Rogal Dorn', relationship: 'Gene-Father', description: "The Soul Drinkers were believed to be Imperial Fists successors. Sarpedon's rebellion was, in his view, true loyalty to Dorn's ideals — fighting corruption wherever found." },
      { characterName: 'Gregor Eisenhorn', relationship: 'Philosophical Mirror', description: "Both Sarpedon and Eisenhorn grappled with the question of how far one can bend Imperial law in service of the Emperor's true will." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'ac-huron-blackheart',
    name: 'Huron Blackheart',
    title: 'Tyrant of Badab, Lord of the Red Corsairs, The Blood Reaver',
    factionId: 'chaos',
    subfaction: 'Red Corsairs',
    founding: 'Eighth Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "A Chapter Master turned pirate king who rules the Maelstrom and commands the largest Chaos renegade fleet.",
    detailedBackground: `Lufgt Huron was once the Chapter Master of the Astral Claws, a loyalist Space Marine Chapter assigned to guard the Maelstrom — a Warp rift second in size only to the Eye of Terror. Driven by ambition and a growing belief that the Imperium's bureaucracy was failing to protect its borders, Huron began hoarding resources, recruiting additional warriors beyond Codex limits, and eventually refusing to pay the Chapter's gene-seed tithe to Terra.

The resulting conflict — the Badab War — pitted the Astral Claws and their allies against multiple loyalist Chapters. Huron's tactical brilliance prolonged the war for years, but he was ultimately defeated. In the final battle, he was grievously wounded, his body shattered and burned. His surviving warriors fled into the Maelstrom, where they were rebuilt by the Dark Mechanicum and rechristened as the Red Corsairs, with Huron taking the name Blackheart.

Now the Tyrant of Badab rules a pirate empire within the Maelstrom, raiding Imperial shipping and recruiting renegade Space Marines from across the galaxy. His Red Corsairs are the largest Chaos renegade warband, accepting outcasts from any Chapter or Legion. Half his body is held together by bionics and dark technology, and a psychic familiar called the Hamadrya lurks at his shoulder, granting him sorcerous power. He is proof that the line between loyal servant and arch-traitor is thinner than the Imperium would like to admit.`,
    notableDeeds: [
      'Instigated the Badab War by defying the Imperium\'s authority over his Chapter',
      'Rebuilt his shattered forces as the Red Corsairs within the Maelstrom',
      'Commands the largest Chaos renegade warband, recruiting outcasts from every Chapter',
      'Rules a pirate empire that raids Imperial shipping across multiple sectors',
      'Survived near-death and reconstruction by the Dark Mechanicum',
    ],
    relationships: [
      { characterName: 'Carab Culln', relationship: 'Enemy', description: "Culln and the Red Scorpions helped bring Huron to justice during the Badab War. Their enmity is built on the foundation of duty versus ambition." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Rival', description: "Both Huron and Abaddon command large Chaos forces, but their territories and methods differ. Huron is a pirate king; Abaddon is a would-be conqueror." },
      { characterName: 'Malakim Phoros', relationship: 'Enemy', description: "The Lamenters fought alongside Huron during the Badab War, deceived into believing his cause was just. Their subsequent punishment haunts them still." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'min-asterion-moloc',
    name: 'Asterion Moloc',
    title: 'Chapter Master of the Minotaurs, The Saturnine Lord',
    factionId: 'imperium',
    subfaction: 'Minotaurs',
    founding: 'Dark Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "The mysterious and feared Chapter Master whose Minotaurs serve as the High Lords of Terra's personal enforcers.",
    detailedBackground: `Asterion Moloc is the Chapter Master of the Minotaurs, one of the most feared and mysterious Space Marine Chapters in the Imperium. The Minotaurs are unusual in that they answer directly to the High Lords of Terra rather than operating independently, and they are deployed primarily against other Space Marine Chapters — making them the Imperium's internal enforcers and executioners.

Almost nothing is known about Moloc's origins. He never removes his helmet, never speaks except through brief, encrypted vox-transmissions, and his personal history is a void. Some theories suggest he is not a single individual but a title passed between different warriors, explaining his seemingly impossible longevity. Others believe he is a product of forbidden genetic experimentation — perhaps using Primarch-level gene-seed — that the High Lords keep secret.

What is known is that Moloc is terrifyingly effective. He wields the Black Spear, an ancient weapon of enormous power, and his combat skills approach Primarch-level lethality. His Minotaurs have been unleashed against multiple Space Marine Chapters that fell out of favor with the High Lords, and their engagements are invariably brutal and decisive. The Minotaurs fight with a savagery that disturbs even other Space Marines, and Moloc leads from the front with a cold, implacable fury that suggests something other than normal Astartes psychology.`,
    notableDeeds: [
      'Commands the Minotaurs as the High Lords of Terra\'s personal enforcers',
      'Has fought against multiple Space Marine Chapters on the High Lords\' orders',
      'Wields the Black Spear, an ancient weapon of devastating power',
      'Maintains absolute anonymity — never removing his helmet or revealing his origins',
      'Led the Minotaurs in the Badab War against the Astral Claws',
    ],
    relationships: [
      { characterName: 'Malakim Phoros', relationship: 'Enemy', description: "The Minotaurs and the Lamenters clashed during the Badab War. Moloc's forces nearly destroyed the Lamenters completely." },
      { characterName: 'Helbrecht', relationship: 'Rival', description: "The Black Templars and the Minotaurs both claim to serve the Emperor's will, but their methods and masters differ profoundly." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'car-tyberos',
    name: 'Tyberos the Red Wake',
    title: 'Chapter Master of the Carcharodons Astra, The Red Wake',
    factionId: 'imperium',
    subfaction: 'Carcharodons Astra',
    founding: 'Cursed Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "The massive, silent Chapter Master of the space-faring Carcharodons whose origins are linked to the Raven Guard's darkest secrets.",
    detailedBackground: `Tyberos the Red Wake is the Chapter Master of the Carcharodons Astra — the Space Sharks — a fleet-based Chapter that prowls the void beyond the Imperium's borders, returning periodically to wage war and collect tribute in the form of recruits and resources. Tyberos is enormous even by Space Marine standards, his body larger than a normal Astartes in a way that suggests genetic augmentation beyond standard parameters.

The Carcharodons' origins are shrouded in mystery, with theories linking them to the Raven Guard's exiled Terran warriors from the time of the Horus Heresy — the Ashen Claws, who were sent into the outer dark and never recalled. This would make Tyberos a descendant of Corax's most ruthless sons, cast out for their brutality and left to evolve in isolation for ten thousand years.

Tyberos fights with a pair of massive chainblades called Hunger and Slake, weapons that can shear through Terminator armor with ease. He rarely speaks, communicating through his officers, and his Chapter operates on the fringes of human civilization with a predatory independence that unnerves even Imperial authorities. The Carcharodons take what they need from the worlds they protect, and Tyberos ensures that the price of their protection is always paid.`,
    notableDeeds: [
      'Commands the Carcharodons Astra from beyond the Imperium\'s borders',
      'Fought in the Badab War against the Mantis Warriors and Astral Claws',
      'Wields Hunger and Slake, massive twin chainblades of devastating power',
      'Maintains the Chapter\'s predatory fleet-based existence in the outer dark',
      'Collects tribute from protected worlds in the form of recruits and resources',
    ],
    relationships: [
      { characterName: 'Corvus Corax', relationship: 'Suspected Gene-Father', description: "The Carcharodons are believed to descend from exiled Raven Guard warriors. If true, Tyberos carries a legacy of exile and savagery that predates even the Heresy." },
      { characterName: 'Asterion Moloc', relationship: 'Rival', description: "The Minotaurs and Carcharodons fought during the Badab War, their savage combat styles making the engagement particularly brutal." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'lm-malakim-phoros',
    name: 'Malakim Phoros',
    title: 'Chapter Master of the Lamenters, Lord of Ruin',
    factionId: 'imperium',
    subfaction: 'Lamenters',
    founding: 'Cursed Founding (21st)',
    era: '41st Millennium',
    status: 'unknown',
    description: "Chapter Master of the most cursed Chapter in the Imperium — the Lamenters, who suffer impossible bad luck yet never stop fighting.",
    detailedBackground: `Malakim Phoros is the Chapter Master of the Lamenters, a Blood Angels successor Chapter from the Cursed Founding that may be the most tragic organization in the entire Imperium. The Lamenters were created to be free of the Blood Angels' genetic curse — the Black Rage and Red Thirst — and initially, they succeeded. But in exchange, they seem to have been cursed with catastrophic misfortune that defies statistical probability.

Every major engagement the Lamenters enter results in devastating losses. They were deceived into fighting alongside Huron during the Badab War, were sentenced to a penitent crusade, suffered near-annihilation by Hive Fleet Kraken, and have been subjected to seemingly endless catastrophes. Through it all, Phoros has led with a grim determination that borders on the heroic — he knows his Chapter is cursed, he knows every battle will cost them dearly, and he fights anyway.

Phoros wields the Glaive Encarmine with savage skill, and his personal heraldry — a bleeding heart on a checkered field — has become a symbol of noble suffering across the Imperium. His fate following the Chapter's most recent disasters remains uncertain, but if he lives, he continues to lead the Lamenters in their endless, cursed crusade — paragons of heroism trapped in a universe that seems determined to destroy them.`,
    notableDeeds: [
      'Led the Lamenters through catastrophe after catastrophe with unbreaking determination',
      'Fought in the Badab War, deceived into joining the secessionist cause',
      'Survived near-annihilation by Hive Fleet Kraken',
      'Endured the penitent crusade imposed after the Badab War',
      'Maintained Chapter cohesion despite losses that would have destroyed lesser organizations',
    ],
    relationships: [
      { characterName: 'Huron Blackheart', relationship: 'Former Ally / Enemy', description: "Huron deceived the Lamenters into joining his cause during the Badab War. This betrayal cost the Chapter dearly and earned Huron their undying hatred." },
      { characterName: 'Asterion Moloc', relationship: 'Antagonist', description: "The Minotaurs savaged the Lamenters during the Badab War with particular brutality, nearly destroying the cursed Chapter." },
      { characterName: 'Commander Dante', relationship: 'Gene-Kin', description: "The Lamenters are Blood Angels successors, and Dante's authority extends to them. Their shared heritage binds them despite the Lamenters' unique tragedy." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'is-seydon',
    name: 'Seydon',
    title: "Petitioner's City Champion, Iron Snakes",
    factionId: 'imperium',
    subfaction: 'Iron Snakes',
    founding: 'Second Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "A renowned warrior of the Iron Snakes Chapter, known for defending Ithaka and its people.",
    detailedBackground: `Seydon is one of the most distinguished warriors of the Iron Snakes Chapter, a Second Founding successor of the Ultramarines based on the ocean world of Ithaka. The Iron Snakes have a unique tradition among Space Marine Chapters: they respond to individual petitions for aid from the worlds they protect, dispatching single squads or even individual Marines to answer each request. Seydon has been a central figure in this tradition.

The Iron Snakes' culture is deeply influenced by their oceanic homeworld. Their warriors bear names and rituals drawn from Ithakan maritime tradition, and their combat style reflects the fluid, adaptive nature of ocean warfare. Seydon embodies these qualities — he is a warrior who adapts to any situation, who fights with the patience of the sea and the fury of a storm.

Seydon's campaigns have taken him across the Chapter's protectorate, answering petitions from worlds threatened by Ork invasions, Dark Eldar raids, and Chaos incursions. Each engagement is treated as a sacred duty — a promise made and kept between the Iron Snakes and the people they protect.`,
    notableDeeds: [
      'Distinguished warrior of the Iron Snakes Chapter on Ithaka',
      'Answered numerous petitions for aid from threatened worlds',
      'Fought in campaigns against Orks, Dark Eldar, and Chaos forces',
      'Upheld the Iron Snakes\' tradition of individual response to calls for help',
      'Defended the Chapter\'s protectorate with adaptive oceanic warfare tactics',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Gene-Father', description: "The Iron Snakes are Ultramarines successors who have developed their own distinct culture on Ithaka while honoring Guilliman's principles of duty." },
      { characterName: 'Marneus Calgar', relationship: 'Gene-Kin', description: "As an Ultramarines successor, the Iron Snakes maintain ties to the parent Chapter while pursuing their unique traditions." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'gk-kaldor-draigo',
    name: 'Kaldor Draigo',
    title: 'Supreme Grand Master of the Grey Knights',
    factionId: 'imperium',
    subfaction: 'Grey Knights',
    founding: 'Unique (Second Founding era)',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The Supreme Grand Master trapped in the Warp, who carved his predecessor's name into a Daemon Primarch's heart.",
    detailedBackground: `Kaldor Draigo is the Supreme Grand Master of the Grey Knights — the most elite daemon-hunting force in the Imperium — yet he exists in a state unique among Imperial heroes. After defeating Mortarion's champion M'kar the Reborn and being drawn into the Warp, Draigo has been trapped in the Realm of Chaos, wandering its nightmarish landscapes while fighting a one-man war against the daemons of all four Chaos Gods.

Draigo's legend began when, as a relatively young Grand Master, he faced the Daemon Primarch Mortarion during an invasion of realspace. In a feat of supreme will, Draigo carved the name of his fallen predecessor into Mortarion's heart with the Titansword — an act of defiance that has become the defining moment of Grey Knights history. Mortarion banished Draigo into the Warp in retaliation, but could not destroy him.

Within the Warp, Draigo performs impossible feats: he has toppled the fortresses of Tzeentch, burned the gardens of Nurgle, and cut down champions of every Chaos God. He periodically breaks through to realspace during moments of extreme daemonic incursion, appearing on battlefields where the Grey Knights fight, leading them to victory before being pulled back into the Warp. His existence is a paradox — the greatest daemon-hunter alive, trapped in the realm of daemons, unable to fully return to the reality he defends.`,
    notableDeeds: [
      'Carved his predecessor\'s name into Daemon Primarch Mortarion\'s heart',
      'Trapped in the Warp, fighting an endless one-man war against Chaos',
      'Toppled fortresses of Tzeentch and burned gardens of Nurgle within the Warp',
      'Banished Daemon Primarch Angron during the First War for Armageddon',
      'Periodically breaks through to realspace to lead the Grey Knights in battle',
    ],
    relationships: [
      { characterName: 'Mortarion', relationship: 'Nemesis', description: "Draigo carved a name into Mortarion's heart and was banished to the Warp in return. Their enmity transcends physical reality." },
      { characterName: 'Angron', relationship: 'Enemy', description: "Draigo led the Grey Knights in banishing Angron during the First War for Armageddon, one of the greatest feats of daemon-hunting in history." },
      { characterName: 'Aldrik Voldus', relationship: 'Subordinate', description: "Voldus commands the Grey Knights in Draigo's absence, maintaining the Chapter's operational readiness while their Supreme Grand Master fights in the Warp." },
      { characterName: 'Logan Grimnar', relationship: 'Complicated', description: "The Months of Shame created lasting tension between the Grey Knights and the Space Wolves, a rift that persists despite mutual respect." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'gk-voldus',
    name: 'Aldrik Voldus',
    title: 'Grand Master of the 3rd Brotherhood, Warden of the Librarius',
    factionId: 'imperium',
    subfaction: 'Grey Knights',
    founding: 'Unique (Second Founding era)',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The acting commander of the Grey Knights and the most powerful psyker in the Chapter after Draigo.",
    detailedBackground: `Aldrik Voldus is the Grand Master of the Grey Knights' 3rd Brotherhood and the Warden of the Librarius, effectively serving as the Chapter's operational commander while Supreme Grand Master Draigo remains trapped in the Warp. Voldus is the most powerful psyker in the Grey Knights after Draigo himself, wielding the Malleus Argyranium — the Hammer of Righteousness — with devastating psychic force.

Voldus played a critical role in the resurrection of Roboute Guilliman, fighting alongside the Primarch during the Terran Crusade that brought Guilliman from Ultramar to Holy Terra. His psychic abilities were instrumental in navigating the Warp-tainted dangers of the journey, and his presence ensured that daemonic interference was countered at every step. Guilliman's acknowledgment of Voldus's contribution elevated the Grey Knights' standing significantly.

As acting commander, Voldus coordinates the Grey Knights' operations across the galaxy — a task of staggering complexity given the Chapter's role as the Imperium's primary daemon-hunting force. Every daemonic incursion of sufficient magnitude requires Grey Knights intervention, and Voldus must allocate his limited forces across an effectively infinite threat landscape. His psychic visions help prioritize deployments, but the sheer scale of the daemonic threat in the Era Indomitus tests even his extraordinary abilities.`,
    notableDeeds: [
      'Serves as acting commander of the Grey Knights in Draigo\'s absence',
      'Played a critical role in the resurrection and Terran Crusade of Roboute Guilliman',
      'Wields the Malleus Argyranium, the legendary Hammer of Righteousness',
      'Coordinates Grey Knights daemon-hunting operations across the entire galaxy',
      'Is the most powerful Grey Knights psyker after Supreme Grand Master Draigo',
    ],
    relationships: [
      { characterName: 'Kaldor Draigo', relationship: 'Superior', description: "Voldus serves as Draigo's regent, commanding the Grey Knights while the Supreme Grand Master fights his eternal war in the Warp." },
      { characterName: 'Roboute Guilliman', relationship: 'Ally', description: "Voldus fought alongside Guilliman during the Terran Crusade, earning the Primarch's respect and trust." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'gk-castellan-crowe',
    name: 'Garran Crowe',
    title: 'Castellan Champion of the Grey Knights, Bearer of the Black Blade of Antwyr',
    factionId: 'imperium',
    subfaction: 'Grey Knights',
    founding: 'Unique (Second Founding era)',
    era: '41st Millennium',
    status: 'alive',
    description: "The purest warrior of the Grey Knights, chosen to bear a daemon sword that constantly tempts him toward corruption.",
    detailedBackground: `Castellan Garran Crowe holds perhaps the most dangerous honor in the Imperium: he is the bearer of the Black Blade of Antwyr, a daemon sword of immense power that constantly whispers, tempts, and screams at its wielder, trying to corrupt them into serving Chaos. Crowe was chosen for this duty because he possesses the purest soul in the Grey Knights — a soul so incorruptible that the daemon within the blade cannot find purchase.

Crowe carries the blade but never draws upon its power. In combat, he fights with his ordinary weapons while the Black Blade dangles at his hip, its daemon raging impotently against the fortress of Crowe's willpower. This makes him the only Grey Knight who fights while simultaneously waging a constant psychic war against one of the most powerful daemon-weapons in existence — a feat of mental fortitude that is staggering to contemplate.

The irony of Crowe's position is profound: the purest warrior in the purest Chapter is shackled to the most corrupt artifact in the Imperium's possession. He cannot destroy the blade — it is too powerful — and he cannot release it — no other Grey Knight has a soul pure enough to resist it. So Crowe fights on, a living prison for a daemon that will never stop trying to escape.`,
    notableDeeds: [
      'Bears the Black Blade of Antwyr, resisting its constant corruption through pure willpower',
      'Possesses the purest soul in the Grey Knights Chapter',
      'Fights with normal weapons while simultaneously waging psychic war against the daemon blade',
      'Has carried the Black Blade through countless battles without ever drawing on its power',
      'Serves as Castellan Champion, the Grey Knights\' foremost individual combatant',
    ],
    relationships: [
      { characterName: 'Kaldor Draigo', relationship: 'Superior', description: "Draigo entrusted Crowe with the Black Blade, recognizing his incorruptible nature as the only safeguard against the weapon's daemon." },
      { characterName: 'Aldrik Voldus', relationship: 'Brother', description: "Voldus and Crowe serve different but complementary roles — Voldus commands with psychic might while Crowe guards against corruption from within." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'dw-watch-commander-artemis',
    name: 'Artemis',
    title: 'Watch Commander of the Deathwatch',
    factionId: 'imperium',
    subfaction: 'Deathwatch',
    era: '41st Millennium',
    status: 'alive',
    description: "A veteran Watch Commander of the Deathwatch, the Imperium's elite xenos-hunting force.",
    detailedBackground: `Watch Commander Artemis is one of the most experienced and decorated officers of the Deathwatch — the Ordo Xenos' Chamber Militant and the Imperium's foremost xenos-hunting force. Originally drawn from the Mortifactors Chapter, Artemis was seconded to the Deathwatch and proved so effective that he was offered permanent service, eventually rising to the rank of Watch Commander.

The Deathwatch operates differently from standard Space Marine Chapters. Its warriors are drawn from Chapters across the Imperium, forming kill-teams of specialists from diverse backgrounds who combine their skills to eliminate alien threats. Artemis excels at leading these diverse teams, forging warriors from different Chapter cultures into cohesive units capable of taking on any xenos threat — from Tyranid bio-organisms to Necron constructs to Tau battlesuits.

Artemis's extensive experience fighting alien species has given him an encyclopedic knowledge of xenos biology, tactics, and weaknesses. He has fought Tyranids on hive ships, Necrons in their tomb complexes, and Orks in their scrap-cities. His tactical flexibility and deep understanding of alien psychology make him one of the Imperium's most valuable assets in the war against the xenos threat.`,
    notableDeeds: [
      'Rose to Watch Commander of the Deathwatch through exceptional service',
      'Led kill-teams against every major xenos species in the galaxy',
      'Possesses encyclopedic knowledge of alien biology, tactics, and weaknesses',
      'Forges warriors from diverse Chapter backgrounds into effective kill-teams',
      'Originally drawn from the Mortifactors Chapter, chose permanent Deathwatch service',
    ],
    relationships: [
      { characterName: 'Gregor Eisenhorn', relationship: 'Ally', description: "The Deathwatch and the Inquisition's Ordo Xenos work closely together. Artemis coordinates with Inquisitorial operatives on joint missions." },
      { characterName: 'Commander Dante', relationship: 'Ally', description: "The Deathwatch has drawn warriors from the Blood Angels, and Dante respects the institution's role in xenos defense." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },

  // ============================================================
  // IMPERIAL NON-MARINES, XENOS, DAEMONS, AND ADDITIONAL CHARACTERS
  // ============================================================
  {
    id: 'ig-yarrick',
    name: 'Sebastian Yarrick',
    title: 'Commissar of the Astra Militarum, Hero of Armageddon',
    factionId: 'imperium',
    subfaction: 'Astra Militarum',
    era: '41st Millennium',
    status: 'alive',
    description: "The legendary Commissar who has faced Ghazghkull Thraka three times and become a figure of dread even among the Orks.",
    detailedBackground: `Sebastian Yarrick is the most famous Commissar in the Imperium's history — a man whose name is known on every world that has faced the Ork threat and whose legend has grown to almost mythical proportions. His career is defined by his three confrontations with the Ork Warlord Ghazghkull Mag Uruk Thraka during the Wars for Armageddon, a rivalry that has elevated both combatants to legendary status.

During the Second War for Armageddon, Yarrick lost his arm to an Ork warboss and replaced it with the dead Ork's power klaw — a trophy that has become his signature weapon. He also acquired a bionic eye that fires a laser beam, a modification born from the Orks' superstitious belief that his gaze could kill. In a galaxy where Ork belief shapes reality, Yarrick's legend among the greenskins may literally make him more dangerous — the Orks' fear of him empowers the very abilities they attribute to him.

Yarrick's leadership style is built on personal example rather than the fear-based discipline many Commissars employ. He fights alongside his troops, shares their hardships, and inspires them through sheer force of will. His refusal to die — surviving wounds, captures, and situations that should have killed him dozens of times over — has made him an icon of Imperial defiance.`,
    notableDeeds: [
      'Defended Armageddon against Ghazghkull Thraka across three major wars',
      'Tore a power klaw from a dead Ork warboss and had it grafted to his arm',
      'Became so feared by Orks that their belief in his power may literally empower him',
      'Inspired the defense of Hades Hive through personal courage and leadership',
      'Pursued Ghazghkull across the galaxy after the Third War for Armageddon',
    ],
    relationships: [
      { characterName: 'Ghazghkull Mag Uruk Thraka', relationship: 'Nemesis', description: "Yarrick and Ghazghkull share a rivalry that has become almost symbiotic. The Ork Warlord considers Yarrick his greatest challenge and has even rescued him from captivity to continue their war." },
      { characterName: 'Reclusiarch Grimaldus', relationship: 'Ally', description: "Both Yarrick and Grimaldus are heroes of Armageddon. Their shared defense of the world forged a bond of mutual respect across the divide between mortal and Astartes." },
      { characterName: 'Commander Dante', relationship: 'Ally', description: "Dante led Blood Angels forces to Armageddon's defense, fighting alongside Yarrick in the wars against Ghazghkull." },
    ],
    imageUrl: '',
    category: 'commissar',
  },
  {
    id: 'ig-gaunt',
    name: 'Ibram Gaunt',
    title: 'Colonel-Commissar of the Tanith First and Only',
    factionId: 'imperium',
    subfaction: 'Astra Militarum',
    era: '41st Millennium',
    status: 'alive',
    description: "The legendary Colonel-Commissar who leads the Tanith Ghosts — scout-warriors whose homeworld was destroyed before their eyes.",
    detailedBackground: `Ibram Gaunt holds the unique dual rank of Colonel-Commissar, simultaneously commanding and maintaining discipline within the Tanith First and Only — a regiment of light infantry scouts from the forest world of Tanith. On the day the Tanith were to be raised as an Imperial Guard regiment, their world was destroyed by Chaos forces. Gaunt ordered the evacuation of as many soldiers as possible, saving the regiment but earning the hatred of many Tanith who blamed him for not saving more.

The Tanith First — known as Gaunt's Ghosts — are among the finest scout infantry in the Imperium, their skills honed by Tanith's dense forests. They fight in the Sabbat Worlds Crusade, a massive Imperial campaign to reclaim an entire sector from Chaos control. Gaunt's leadership has taken them through dozens of campaigns, from the trench warfare of Aexe Cardinal to the infiltration of Gereon behind enemy lines.

Gaunt is unusual among Commissars for inspiring loyalty through trust and respect rather than fear. He fights alongside his men, learns their names, and shares their suffering. This approach has made the Tanith Ghosts fanatically loyal to him — and has occasionally put him at odds with other Imperial officers who view his methods as too lenient. His career is a testament to the power of leadership by example in a galaxy that usually governs through terror.`,
    notableDeeds: [
      'Saved the Tanith regiment during the destruction of their homeworld',
      'Led the Tanith Ghosts through dozens of campaigns in the Sabbat Worlds Crusade',
      'Infiltrated the Chaos-held world of Gereon on a deep reconnaissance mission',
      'Holds the unique dual rank of Colonel-Commissar',
      'Earned fanatical loyalty through leadership by example rather than fear',
    ],
    relationships: [
      { characterName: 'Ciaphas Cain', relationship: 'Peer', description: "Both Gaunt and Cain are legendary Commissars who inspired loyalty rather than fear, though their approaches to heroism differ dramatically." },
      { characterName: 'Gregor Eisenhorn', relationship: 'Contemporary', description: "Both serve the Imperium during overlapping eras in adjacent sectors, representing the human element of Imperial warfare." },
    ],
    imageUrl: '',
    category: 'commissar',
  },
  {
    id: 'ig-cain',
    name: 'Ciaphas Cain',
    title: 'Commissar, Hero of the Imperium',
    factionId: 'imperium',
    subfaction: 'Astra Militarum',
    era: '41st Millennium',
    status: 'alive',
    description: "The 'Hero of the Imperium' — a self-described coward whose attempts to avoid danger consistently lead him into the greatest heroism.",
    detailedBackground: `Ciaphas Cain is the most celebrated Commissar in the Imperium, decorated for heroism on dozens of worlds and acclaimed as the 'Hero of the Imperium' — a title he privately considers the galaxy's greatest practical joke. According to his own memoirs (edited by his colleague Inquisitor Amberley Vail), Cain is a self-serving coward whose every heroic deed was actually an attempt to avoid danger that went catastrophically right.

Whether Cain is truly the coward he claims to be or merely an uncommonly modest hero is debated by scholars of his memoirs. What is undeniable is that his career record is extraordinary: he has defeated Ork warlords, Tyranid genestealers, Chaos cults, Necron armies, and Dark Eldar raiders, often while ostensibly trying to find a safe position behind the front lines. His personal aide, the Valhallan Jurgen — who is secretly a psychic blank — has saved his life countless times.

Cain's approach to command is built on appearing brave while calculating the safest course of action. This paradoxically makes him an excellent leader — his troops see a Commissar who leads from the front, while Cain sees himself as someone who ended up at the front through terrible luck. The result is the same: victory after impossible victory, and a legend that grows with each engagement.`,
    notableDeeds: [
      'Earned the title "Hero of the Imperium" through a career of supposed accidental heroism',
      'Defeated threats from every major species in the galaxy',
      'Served alongside Jurgen, a psychic blank whose abilities proved invaluable against Chaos',
      'Survived encounters with Necrons, Tyranids, Orks, Chaos, and Dark Eldar',
      'His memoirs, edited by Inquisitor Amberley Vail, became legendary accounts of Imperial warfare',
    ],
    relationships: [
      { characterName: 'Ibram Gaunt', relationship: 'Peer', description: "Both Gaunt and Cain are legendary Commissars of the same era, though their self-perceptions could not be more different." },
      { characterName: 'Sebastian Yarrick', relationship: 'Peer', description: "Yarrick and Cain are both icons of the Astra Militarum, though Yarrick's grim determination contrasts with Cain's apparent luck." },
    ],
    imageUrl: '',
    category: 'commissar',
  },
  {
    id: 'ig-macharius',
    name: 'Lord Solar Macharius',
    title: 'Lord Solar of the Imperium, The Great Conqueror',
    factionId: 'imperium',
    subfaction: 'Astra Militarum',
    era: '41st Millennium (early)',
    status: 'dead',
    description: "The greatest mortal general in Imperial history, who conquered a thousand worlds in seven years before his armies refused to go further.",
    detailedBackground: `Lord Solar Macharius was the greatest mortal general in the history of the Imperium — a man often compared to Alexander the Great for his ambition, brilliance, and ultimately tragic end. In a span of just seven years, Macharius conquered nearly a thousand worlds on the western fringe of the galaxy, adding more territory to the Imperium than any individual since the Great Crusade. His Macharian Crusade is the benchmark against which all subsequent military campaigns are measured.

Macharius's genius lay not just in tactics but in logistics and inspiration. He could coordinate armies across hundreds of worlds simultaneously, manage supply lines spanning thousands of light-years, and inspire troops of wildly different cultures to fight as a unified force. His personal charisma was such that soldiers willingly followed him into the most dangerous war zones, believing that with Macharius in command, victory was inevitable.

His crusade ended not from enemy resistance but from his own army's limits. At the edge of the galaxy, facing the unknown regions beyond Imperial charts, his generals and soldiers finally refused to advance further. Macharius, broken by this betrayal, died shortly after — some say of a broken heart, others of poison. The worlds he conquered fragmented into the Macharian Heresy after his death, requiring decades of bloody reconquest to stabilize.`,
    notableDeeds: [
      'Conquered nearly a thousand worlds in seven years during the Macharian Crusade',
      'Was the greatest mortal general in Imperial history, rivaling the Primarchs in strategic genius',
      'His crusade reached the very edge of the galaxy before his army refused to go further',
      'Died shortly after his generals refused to advance, his heart broken by their betrayal',
      'His conquests fragmented into the Macharian Heresy after his death',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Historical Mirror', description: "Macharius is often compared to Guilliman as the greatest military organizer humanity has produced. Unlike the Primarch, Macharius was mortal — and mortality was his downfall." },
      { characterName: 'Sebastian Yarrick', relationship: 'Legacy', description: "Yarrick carries the tradition of extraordinary mortal generalship that Macharius embodied, proving that humans can be heroes alongside demigods." },
    ],
    imageUrl: '',
    category: 'general',
  },
  {
    id: 'inq-eisenhorn',
    name: 'Gregor Eisenhorn',
    title: 'Inquisitor of the Ordo Xenos (formerly), Radical',
    factionId: 'imperium',
    subfaction: 'Inquisition',
    era: '41st Millennium',
    status: 'alive',
    description: "The legendary Inquisitor whose gradual slide from Puritan to Radical mirrors the impossible moral compromises the Imperium demands.",
    detailedBackground: `Gregor Eisenhorn is the most famous Inquisitor in the Imperium's history, a man whose career spans centuries and whose story is defined by the gradual erosion of his principles in service of the greater good. He began as a Puritan — an Inquisitor who followed the rules strictly, who destroyed the enemies of the Emperor without question or compromise. Decades of fighting the most dangerous threats in the galaxy have transformed him into a Radical — one who uses forbidden tools, including daemonhosts and Chaos artifacts, to fight the very evils they represent.

Eisenhorn's career has taken him from the investigation of Chaos cults on obscure worlds to conflicts that threaten the stability of entire sectors. He has faced daemon princes, rogue Inquisitors, alien conspiracies, and enemies within the highest levels of Imperial government. Each victory has cost him something — friends, principles, pieces of his soul — until the line between defender and threat has blurred beyond recognition.

His story is the fundamental tragedy of the Imperium itself: to fight monsters, you must become monstrous. Eisenhorn knows this, accepts it, and continues fighting because the alternative — doing nothing — is worse. He is hunted by his own former colleagues in the Inquisition, declared a heretic by the very institution he dedicated his life to serving. Yet he continues his work, using every tool at his disposal, because the threats he fights are too dangerous to oppose with clean hands.`,
    notableDeeds: [
      'Investigated and destroyed numerous Chaos cults across the Imperium',
      'Gradually evolved from Puritan to Radical Inquisitor through moral compromises',
      'Employed a daemonhost, Cherubael, as a weapon against Chaos — a deeply forbidden act',
      'Defeated the heretic Quixos and prevented catastrophic Warp incursions',
      'Was declared a heretic by the Inquisition he dedicated his life to serving',
    ],
    relationships: [
      { characterName: 'Gideon Ravenor', relationship: 'Protege', description: "Ravenor was Eisenhorn's most gifted student, crippled in a bombing that Eisenhorn blamed himself for. Their relationship evolved from mentor-student to complicated equals." },
      { characterName: 'Ciaphas Cain', relationship: 'Contemporary', description: "Both serve the Imperium during overlapping eras, though in very different capacities — Cain on the front lines, Eisenhorn in the shadows." },
    ],
    imageUrl: '',
    category: 'inquisitor',
  },
  {
    id: 'inq-ravenor',
    name: 'Gideon Ravenor',
    title: 'Inquisitor of the Ordo Xenos, The Chair-bound',
    factionId: 'imperium',
    subfaction: 'Inquisition',
    era: '41st Millennium',
    status: 'alive',
    description: "Eisenhorn's protege, a brilliant psyker Inquisitor whose body was destroyed but whose mind became even more powerful.",
    detailedBackground: `Gideon Ravenor was once the most promising Inquisitor of his generation — a prodigiously talented psyker and investigator who served under Gregor Eisenhorn. His career was shattered when a Chaos bombing on the world of Thracian Primaris destroyed his body, leaving him a paralyzed wreck entombed within an armored life-support chair. But where his body failed, his mind expanded.

Freed from the constraints of physical sensation, Ravenor's psychic abilities grew to extraordinary levels. He can project his consciousness across vast distances, read minds through walls and void shields, and manipulate objects with telekinetic precision. His force chair — a specially designed anti-gravity platform — allows him to float across battlefields, his psychic power doing what his ruined body cannot. He has become, arguably, a more effective Inquisitor than he was before his injury.

Ravenor's investigations have taken him into the underworld of the Imperium — the criminal networks, heretical cults, and corrupt institutions that fester beneath the surface of Imperial civilization. His methods blend psychic interrogation with traditional detective work, and his warband of agents operates with a precision that reflects their master's brilliant mind. Like his mentor Eisenhorn, Ravenor has been forced to make moral compromises, though he fights harder to maintain his principles.`,
    notableDeeds: [
      'Survived catastrophic injury that destroyed his body but enhanced his psychic abilities',
      'Operates from an armored force chair, projecting psychic power across battlefields',
      'Investigated and dismantled Chaos cults and criminal networks across the Imperium',
      'Trained under Gregor Eisenhorn before striking out on his own investigations',
      'His psychic abilities rival those of senior Librarians despite being an unaugmented human',
    ],
    relationships: [
      { characterName: 'Gregor Eisenhorn', relationship: 'Mentor', description: "Eisenhorn trained Ravenor and carries guilt over the bombing that crippled him. Their relationship has evolved into one of complicated equality." },
      { characterName: 'Bronislaw Czevak', relationship: 'Peer', description: "Both Ravenor and Czevak are Inquisitors of extraordinary intellectual capability who have pushed the boundaries of what the Inquisition considers acceptable." },
    ],
    imageUrl: '',
    category: 'inquisitor',
  },
  {
    id: 'am-belisarius-cawl',
    name: 'Archmagos Dominus Belisarius Cawl',
    title: 'Archmagos Dominus of the Adeptus Mechanicus',
    factionId: 'imperium',
    subfaction: 'Adeptus Mechanicus',
    era: 'Great Crusade, Horus Heresy, 41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The ten-thousand-year-old Archmagos who created the Primaris Space Marines and may be the most dangerous innovator alive.",
    detailedBackground: `Belisarius Cawl is the most brilliant — and most controversial — Archmagos in the Adeptus Mechanicus. His existence spans over ten thousand years, maintained through a bewildering array of cybernetic augmentation, cognitive backup systems, and technologies that even other Tech-Priests struggle to comprehend. His body is a mountain of cables, mechadendrites, and arcane devices that bears little resemblance to any human form.

Cawl's greatest achievement is the creation of the Primaris Space Marines — a project commissioned by Roboute Guilliman himself during the Horus Heresy and worked on in secret for ten millennia. The Primaris Marines represent the most significant advancement in Space Marine technology since the Emperor's original creation, incorporating three additional implant organs and improved gene-seed that produces larger, faster, and more resilient warriors. Their deployment during the Era Indomitus has reshaped the Imperium's military capabilities.

Cawl's relationship with the Mechanicus is complicated. His willingness to innovate — to create genuinely new technology rather than merely rediscovering old designs — borders on tech-heresy in the eyes of conservative Tech-Priests. Yet his results are undeniable, and his alliance with a returned Primarch gives him political cover that few can challenge. Whether Cawl is a savior or a heretic depends entirely on one's perspective — and in the Imperium, that distinction can be lethal.`,
    notableDeeds: [
      'Created the Primaris Space Marines over ten thousand years of secret research',
      'Has survived for over ten millennia through extraordinary cybernetic augmentation',
      'Developed new weapons, armor, and vehicles that have revolutionized Imperial warfare',
      'Maintains a controversial alliance with Roboute Guilliman as his chief technologist',
      'Walks the line between innovation and tech-heresy in the eyes of the Mechanicus',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Ally', description: "Guilliman commissioned Cawl to create the Primaris Marines during the Heresy. Their alliance is the foundation of the Imperium's military renaissance." },
      { characterName: 'Kardan Stronos', relationship: 'Ally', description: "The Iron Hands' close ties to the Mechanicus make Cawl's innovations particularly welcome. Stronos embraced Primaris technology eagerly." },
    ],
    imageUrl: '',
    category: 'other',
  },
  {
    id: 'sb-celestine',
    name: 'Saint Celestine',
    title: 'The Living Saint, The Miraculous',
    factionId: 'imperium',
    subfaction: 'Adepta Sororitas',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "A Living Saint who has died and been resurrected multiple times, a divine warrior whose existence defies rational explanation.",
    detailedBackground: `Saint Celestine is the most famous Living Saint in the Imperium — a warrior of the Adepta Sororitas who has died in battle multiple times, only to be resurrected in a blaze of golden light, her wounds healed and her power renewed. She fights with the Ardent Blade, a sword wreathed in holy fire, and her presence on a battlefield can turn the tide of entire wars through the sheer inspiration her miraculous existence provides.

The nature of Celestine's power is one of the most debated questions in Imperial theology and science. The Ecclesiarchy considers her a genuine miracle — proof of the Emperor's divine will made manifest in a mortal vessel. More skeptical observers suggest she may be a psyker of unusual type, or that the Emperor's power on the Golden Throne can reach through the Warp to resurrect chosen champions. Whatever the truth, the effect is the same: Celestine is, for all practical purposes, unkillable.

Celestine played a critical role in the Fall of Cadia and the resurrection of Roboute Guilliman. She was one of the key figures in the desperate alliance that brought the Primarch back from stasis, fighting alongside Eldar and Space Marines against the forces of Chaos. In the Era Indomitus, she continues to appear wherever the Imperium's need is greatest, a golden angel descending from the sky to deliver salvation when all seems lost.`,
    notableDeeds: [
      'Has died and been resurrected multiple times through apparent divine intervention',
      'Fought in the defense of Cadia during the 13th Black Crusade',
      'Played a critical role in the resurrection of Roboute Guilliman',
      'Wields the Ardent Blade, a holy weapon wreathed in divine fire',
      'Appears wherever the Imperium\'s need is greatest as a beacon of hope',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Ally', description: "Celestine was instrumental in Guilliman's resurrection, fighting through Chaos forces to bring the Primarch back to the Imperium." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Enemy', description: "Celestine opposed Abaddon during the Fall of Cadia, her divine power one of the few forces capable of matching the Despoiler's Chaos-enhanced might." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ork-ghazghkull',
    name: 'Ghazghkull Mag Uruk Thraka',
    title: "The Prophet of the Waaagh!, Da Beast of Armageddon",
    factionId: 'orks',
    subfaction: 'Goffs',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The largest and most powerful Ork Warlord in the galaxy, leading a Waaagh! that threatens to consume entire sectors.",
    detailedBackground: `Ghazghkull Mag Uruk Thraka is the single most dangerous Ork in the galaxy — a towering warboss of the Goff clan who believes himself to be the Prophet of the Ork gods Gork and Mork, chosen to lead the greatest Waaagh! in history. After being struck by a bolter round that destroyed part of his skull, Ghazghkull received a metal plate from his Painboy Grotsnik that paradoxically enhanced his intelligence and gave him visions of the Ork gods demanding he unite all greenskins under his banner.

Ghazghkull has invaded Armageddon three times, each invasion larger and more devastating than the last. The Third War for Armageddon drew in Space Marine Chapters, entire Imperial Guard armies, and Titan Legions — and Ghazghkull still fought them to a standstill before choosing to leave and pursue his vision of the Great Waaagh! His departure was not retreat but strategic pivot — he realized that Armageddon was merely practice for the real war to come.

In the Era Indomitus, Ghazghkull has grown to truly enormous proportions, his body augmented by Grotsnik's surgery to the point where he towers over even Mega-Armored Nobz. He was decapitated by Ragnar Blackmane but survived — his head was stitched onto an even larger body by Grotsnik. His Waaagh! is now the largest Ork horde in recorded history, a green tide that threatens to consume entire sectors of the Imperium.`,
    notableDeeds: [
      'Invaded Armageddon three times, fighting the Imperium\'s greatest forces to a standstill',
      'Survived decapitation by Ragnar Blackmane, receiving an even larger body',
      'Leads the largest Waaagh! in recorded history across multiple sectors',
      'Believes himself the Prophet of Gork and Mork, chosen to unite all Orks',
      'His intelligence was enhanced by a metal skull plate, making him unusually cunning for an Ork',
    ],
    relationships: [
      { characterName: 'Sebastian Yarrick', relationship: 'Nemesis', description: "Ghazghkull considers Yarrick his greatest opponent and has even saved his life to continue their rivalry — an Ork concept of honor that baffles the Imperium." },
      { characterName: 'Ragnar Blackmane', relationship: 'Enemy', description: "Ragnar decapitated Ghazghkull in single combat, but the Warboss was resurrected with an even bigger body. Their rivalry has become personal." },
      { characterName: 'Commander Dante', relationship: 'Enemy', description: "Dante led Blood Angels forces against Ghazghkull during the Armageddon wars, adding the Warboss to his extensive list of opponents." },
    ],
    imageUrl: '',
    category: 'warboss',
  },
  {
    id: 'ae-eldrad-ulthran',
    name: 'Eldrad Ulthran',
    title: 'High Farseer of Craftworld Ulthwé',
    factionId: 'eldar',
    subfaction: 'Craftworld Ulthwé',
    era: 'Pre-Fall, 41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The most powerful Aeldari psyker alive, a manipulator who has shaped galactic events for ten thousand years.",
    detailedBackground: `Eldrad Ulthran is the most powerful psyker in the Aeldari race and arguably one of the most powerful mortal psykers in the galaxy. As High Farseer of Craftworld Ulthwé, he has guided the fate of the Aeldari for thousands of years, manipulating events with a patience and foresight that makes even the most Byzantine Imperial conspiracies look crude by comparison. He sees the threads of fate as a vast web, and he pulls them with the precision of a master weaver.

Eldrad's interventions in human affairs are legendary and controversial. He warned Fulgrim of Horus's treachery during the Great Crusade, but was attacked for his trouble. He has manipulated Space Marine Chapters, Imperial armies, and even Chaos forces into positions that serve the Aeldari's interests — or more accurately, serve the survival of the Aeldari race, which Eldrad considers synonymous with his own judgment. His actions have saved billions of lives and condemned millions more.

Most recently, Eldrad attempted to awaken Ynnead, the Aeldari god of the dead, through a massive psychic ritual that nearly succeeded. Though the ritual was disrupted, it partially awakened Ynnead and gave rise to the Ynnari — a new faction of Aeldari who believe death itself can be a weapon against Chaos. Eldrad now works alongside the Ynnari, his ancient schemes adapting to incorporate this new variable in the eternal struggle against She Who Thirsts.`,
    notableDeeds: [
      'Manipulated galactic events for thousands of years as the most powerful Aeldari Farseer',
      'Attempted to awaken the Aeldari god Ynnead through a massive psychic ritual',
      'Warned Fulgrim of Horus\'s treachery during the Great Crusade, only to be attacked',
      'Guided the fate of Craftworld Ulthwé through countless existential crises',
      'Works alongside the Ynnari to find a way to defeat Slaanesh',
    ],
    relationships: [
      { characterName: 'Fulgrim', relationship: 'Failed Warning', description: "Eldrad tried to warn Fulgrim of Horus's treachery. The Primarch attacked him instead, demonstrating the futility of trying to save those who won't be saved." },
      { characterName: 'Roboute Guilliman', relationship: 'Uneasy Ally', description: "Eldrad facilitated Guilliman's resurrection through the Ynnari. Their alliance is pragmatic — both see Chaos as the greater threat." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Enemy', description: "Eldrad's schemes have thwarted Abaddon multiple times, redirecting Chaos offensives and manipulating events to blunt the Black Crusades." },
    ],
    imageUrl: '',
    category: 'farseer',
  },
  {
    id: 'tau-commander-farsight',
    name: "Commander Farsight",
    title: "O'Shovah, Commander of the Farsight Enclaves",
    factionId: 'tau',
    subfaction: "Farsight Enclaves",
    era: '41st Millennium',
    status: 'alive',
    description: "The legendary T'au Commander who broke from the Ethereals and founded his own independent enclaves beyond the Empire.",
    detailedBackground: `Commander Farsight — O'Shovah in the T'au language — is the most accomplished military commander in T'au history and also its greatest heretic. His career began with a series of brilliant victories that established him as the foremost Fire Caste warrior, but his experiences fighting Chaos forces exposed him to truths about the galaxy that the Ethereal caste had deliberately hidden from the T'au people.

Farsight's discovery of Chaos — and the Ethereals' knowledge of it — shattered his faith in the Greater Good as the Ethereals defined it. He broke from the T'au Empire and established the Farsight Enclaves, independent colonies where T'au live and fight without Ethereal oversight. This act of secession is the most significant political rupture in T'au history, and the Ethereals have declared Farsight a traitor — though they are reluctant to move against him militarily given his popularity and strategic value.

Farsight wields the Dawn Blade, an ancient alien sword that extends his lifespan with each life it takes. He has lived far beyond the normal T'au lifespan, remaining vigorous and sharp in a way that suggests the Dawn Blade's power is more than mere legend. His Enclaves continue to expand, and his example has inspired a growing undercurrent of independence within the wider T'au Empire.`,
    notableDeeds: [
      'Broke from the T\'au Empire and founded the independent Farsight Enclaves',
      'Discovered the truth about Chaos that the Ethereals had hidden from the T\'au',
      'Wields the Dawn Blade, an ancient alien sword that extends his lifespan',
      'Won a series of legendary victories that established him as the greatest T\'au commander',
      'Lives far beyond the normal T\'au lifespan through the Dawn Blade\'s power',
    ],
    relationships: [
      { characterName: "Commander Shadowsun", relationship: 'Rival', description: "Shadowsun is the Ethereals' chosen champion, set up as Farsight's opposite. Their rivalry represents the fundamental political divide within the T'au Empire." },
      { characterName: 'Roboute Guilliman', relationship: 'Adversary', description: "The T'au and the Imperium clash along their shared border, and Farsight represents one of the T'au's most dangerous military threats." },
    ],
    imageUrl: '',
    category: 'general',
  },
  {
    id: 'tau-commander-shadowsun',
    name: "Commander Shadowsun",
    title: "O'Shaserra, Supreme Commander of the T'au Third Sphere Expansion",
    factionId: 'tau',
    subfaction: "T'au Empire",
    era: '41st Millennium',
    status: 'alive',
    description: "The T'au Empire's greatest active commander, a master of stealth warfare chosen by the Ethereals to counter Farsight's legacy.",
    detailedBackground: `Commander Shadowsun — O'Shaserra — is the Supreme Commander of the T'au Empire's military forces and the Ethereals' answer to the heresy of Commander Farsight. Where Farsight blazes with aggressive brilliance, Shadowsun excels in patience, stealth, and the calculated application of overwhelming force. She pioneered the use of XV22 stealth battlesuits in offensive operations, transforming them from reconnaissance tools into decisive weapons of war.

Shadowsun was placed in cryogenic suspension between the First and Third Sphere Expansions, awakened specifically to lead the military campaign that would prove the T'au Empire could produce commanders to rival Farsight without the inconvenience of independent thought. The Ethereals' gamble paid off — Shadowsun's Third Sphere Expansion conquered dozens of worlds and demonstrated tactical innovation that matched or exceeded Farsight's legendary campaigns.

Despite her loyalty to the Ethereals, Shadowsun harbors a complicated relationship with the concept of the Greater Good. Her campaigns against the Imperium have exposed her to the sheer scale of human civilization, and her tactical mind cannot help but calculate the long odds against the T'au Empire's survival. She fights on because the Greater Good demands it, but whether she truly believes the T'au can prevail against a galaxy of horrors remains her most closely guarded secret.`,
    notableDeeds: [
      'Led the T\'au Third Sphere Expansion, conquering dozens of worlds',
      'Pioneered offensive stealth warfare using XV22 stealth battlesuits',
      'Was cryogenically preserved between Sphere Expansions to serve future campaigns',
      'Serves as the Ethereals\' chosen counterpoint to Commander Farsight',
      'Demonstrated tactical innovation that rivaled Farsight\'s legendary campaigns',
    ],
    relationships: [
      { characterName: 'Commander Farsight', relationship: 'Rival', description: "Shadowsun and Farsight represent the T'au Empire's fundamental divide — loyalty versus independence, the Greater Good versus personal truth." },
      { characterName: "Aun'Va", relationship: 'Superior', description: "The Ethereal Supreme Aun'Va chose Shadowsun as his instrument. Her loyalty to the Ethereal caste is genuine, if increasingly complicated." },
    ],
    imageUrl: '',
    category: 'general',
  },
  {
    id: 'nec-imotekh',
    name: 'Imotekh the Stormlord',
    title: 'Phaeron of the Sautekh Dynasty',
    factionId: 'necrons',
    subfaction: 'Sautekh Dynasty',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The greatest Necron strategist, a Phaeron who commands the largest dynasty and wages war with cold, mathematical precision.",
    detailedBackground: `Imotekh the Stormlord is the Phaeron of the Sautekh Dynasty, the largest and most powerful of the Necron dynasties that have awakened in the 41st Millennium. He is universally regarded as the most gifted strategic mind among the Necrons — a civilization that predates all others in the galaxy — and his campaigns are conducted with a mathematical precision that makes even the most disciplined Imperial strategists look amateurish.

Before the Great Sleep, Imotekh was already a legendary commander among the Necrontyr. Sixty million years of stasis have not diminished his abilities; if anything, the cold clarity of his machine existence has refined them. He views warfare as a series of probability calculations, deploying his forces with an efficiency that wastes nothing and leaves no opening for the enemy. His signature tactic — the use of massive electromagnetic storms to disable enemy technology before attacking — has devastated armies across the galaxy.

Imotekh's ambition extends beyond mere conquest. He seeks to reunify all Necron dynasties under Sautekh rule, restoring the ancient Necrontyr empire that existed before the biotransference that turned his people into undying machines. This places him in conflict not only with the younger races but with rival Necron Phaerons who have their own visions of Necron supremacy.`,
    notableDeeds: [
      'Commands the Sautekh Dynasty, the largest and most powerful Necron faction',
      'Deploys electromagnetic storms to disable enemy technology before attacking',
      'Has defeated Imperial, Ork, and T\'au forces with mathematical precision',
      'Seeks to reunify all Necron dynasties under Sautekh rule',
      'Is universally regarded as the greatest strategic mind among the Necrons',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Enemy', description: "Imotekh has clashed with the Ultramarines multiple times, viewing Calgar as a worthy but ultimately inferior opponent." },
      { characterName: 'Trazyn the Infinite', relationship: 'Rival', description: "Trazyn is a Necron Lord of the Nihilakh Dynasty whose obsessive collecting and unpredictable behavior irritates Imotekh's orderly nature." },
    ],
    imageUrl: '',
    category: 'overlord',
  },
  {
    id: 'nec-trazyn',
    name: 'Trazyn the Infinite',
    title: 'Overlord of Solemnace, The Archaeovist',
    factionId: 'necrons',
    subfaction: 'Nihilakh Dynasty',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "An eccentric Necron Overlord obsessed with collecting artifacts and specimens from across the galaxy — including living beings.",
    detailedBackground: `Trazyn the Infinite is the Overlord of the tomb world of Solemnace and the galaxy's most dedicated — and most dangerous — collector. His galleries span entire planetary systems, containing artifacts, specimens, and even living beings preserved in stasis fields, gathered across sixty million years of existence. His collection includes fragments of every civilization that has ever existed, from pre-Fall Aeldari art to bottled samples of Tyranid bio-organisms.

Trazyn's pursuit of his collection makes him one of the most unpredictable beings in the galaxy. He has intervened in major conflicts not to conquer territory but to acquire specific items: he stole a living Primaris Space Marine to add to his collection, preserved an entire Imperial regiment in stasis as a "historical exhibit," and has been known to offer alliance to enemies if they possess something he wants. His morality is alien in the truest sense — he genuinely does not understand why other species object to being collected.

Despite his eccentricity, Trazyn is a formidable warrior and strategist. He has played crucial roles in galactic events, including the defense of Cadia during the 13th Black Crusade, where he unleashed exhibits from his collection — including entire armies preserved in stasis — to fight alongside the Imperium. His motives are never altruistic; he simply calculated that Cadia's fall would threaten his galleries. In Trazyn's mind, protecting his collection and protecting the galaxy occasionally align.`,
    notableDeeds: [
      'Maintains the largest collection of artifacts and specimens in the galaxy on Solemnace',
      'Intervened at the Fall of Cadia, unleashing preserved armies from his collection',
      'Has collected specimens from every major civilization across sixty million years',
      'Preserved entire populations and armies in stasis as "exhibits"',
      'Allies with or fights any faction depending on what they possess that he wants',
    ],
    relationships: [
      { characterName: 'Imotekh the Stormlord', relationship: 'Rival', description: "Imotekh views Trazyn as an undisciplined eccentric. Trazyn views Imotekh as tediously predictable. Their mutual irritation is one of the few constants in Necron politics." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Situational Opponent', description: "Trazyn opposed Abaddon at Cadia not from loyalty to the Imperium but to protect his collection from the destruction the Great Rift would cause." },
      { characterName: 'Archmagos Dominus Belisarius Cawl', relationship: 'Uneasy Contact', description: "Trazyn and Cawl have interacted regarding shared technological interests, representing one of the strangest potential alliances in the galaxy." },
    ],
    imageUrl: '',
    category: 'overlord',
  },
  {
    id: 'nec-szarekh',
    name: 'Szarekh the Silent King',
    title: 'The Silent King, Last of the Triarch, Ruler of the Necrons',
    factionId: 'necrons',
    subfaction: 'Szarekhan Dynasty',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The supreme ruler of the Necrons who ordered the biotransference, then exiled himself in guilt, now returned to face the Tyranid threat.",
    detailedBackground: `Szarekh is the Silent King — the supreme ruler of the Necron empire and the being who made the fateful decision to accept the C'tan's offer of biotransference sixty million years ago. This act transformed the Necrontyr from a mortal, short-lived species into the undying Necron machine-race, but at the cost of their souls, their emotions, and their biological existence. It is a decision that Szarekh has regretted across the ages.

After defeating the C'tan star gods and breaking them into shards, Szarekh ordered the Great Sleep — the hibernation of the entire Necron race — and then exiled himself into the intergalactic void as penance for what he had done to his people. For sixty million years he wandered the space between galaxies, alone with his guilt. What brought him back was the Tyranids — he encountered the Hive Fleets in the intergalactic void and recognized them as an existential threat that could devour the galaxy entirely.

Now returned, Szarekh has reclaimed his authority over the Necron dynasties and is attempting to unite them against the Tyranid threat — and to find a way to reverse the biotransference, restoring the Necrons to biological life. His return has disrupted the power structures of every Necron dynasty, as Phaerons who have ruled independently for millennia must now answer to a king who was supposed to be an ancient myth.`,
    notableDeeds: [
      'Ordered the biotransference that turned the Necrontyr into undying machines',
      'Shattered the C\'tan star gods into shards after their betrayal',
      'Exiled himself into intergalactic space for sixty million years as penance',
      'Returned to unite the Necrons against the Tyranid threat',
      'Seeks to reverse the biotransference and restore the Necrons to biological existence',
    ],
    relationships: [
      { characterName: 'Imotekh the Stormlord', relationship: 'Subject', description: "Imotekh must now answer to a Silent King he had considered myth. The power dynamic between them is tense, as Imotekh's ambitions may not align with Szarekh's vision." },
      { characterName: 'Roboute Guilliman', relationship: 'Uneasy Counterpart', description: "Both Szarekh and Guilliman are ancient rulers returned to lead their civilizations. Their potential alliance against common threats is one of the galaxy's great strategic questions." },
      { characterName: 'Trazyn the Infinite', relationship: 'Subject', description: "Trazyn has knowledge and artifacts Szarekh needs. Their relationship is one of pragmatic tolerance." },
    ],
    imageUrl: '',
    category: 'overlord',
  },
  {
    id: 'tyr-swarmlord',
    name: 'The Swarmlord',
    title: 'Supreme Synaptic Commander of the Hive Mind',
    factionId: 'tyranids',
    subfaction: 'Hive Fleet Leviathan',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The Hive Mind's greatest tactical creation — a unique Tyranid bioform that serves as its supreme battlefield commander.",
    detailedBackground: `The Swarmlord is the most dangerous individual Tyranid bioform in existence — a unique creature that serves as the Hive Mind's supreme tactical commander. Unlike most Tyranid organisms, which are essentially biological machines executing the Hive Mind's will, the Swarmlord possesses an independent tactical intelligence that allows it to adapt, improvise, and outthink enemy commanders in real-time. It carries bone sabres that can cut through Terminator armor and fights with a skill that matches the greatest champions of any species.

What makes the Swarmlord truly terrifying is its immortality through the Hive Mind. When killed, its consciousness is absorbed back into the Hive Mind and reconstituted in a new body, retaining all memories and tactical experience from its previous incarnations. Every battle the Swarmlord fights, win or lose, makes it more dangerous. It has fought Marneus Calgar, Commander Dante, and numerous other Imperial champions, learning from each encounter.

The Swarmlord represents the Hive Mind's most sophisticated answer to the galaxy's greatest warriors. It is deployed only when the Hive Mind encounters resistance that standard Tyranid tactics cannot overcome — making its appearance on a battlefield a signal that the Hive Mind considers the engagement critically important. Its presence turns any Tyranid swarm from a mindless horde into a surgically precise military force.`,
    notableDeeds: [
      'Served as the Hive Mind\'s supreme tactical commander across multiple Hive Fleets',
      'Fought Marneus Calgar to a standstill at the Battle of Macragge',
      'Retains all memories and experience across multiple incarnations through the Hive Mind',
      'Deployed only in the most critical engagements where standard Tyranid tactics fail',
      'Carries bone sabres that can cut through Terminator armor with ease',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Nemesis', description: "The Swarmlord and Calgar have fought multiple times, each encounter leaving the Swarmlord more experienced and Calgar more scarred." },
      { characterName: 'Commander Dante', relationship: 'Enemy', description: "The Swarmlord led the Tyranid assault on Baal during the Devastation of Baal, fighting Dante in a battle that nearly killed the Chapter Master." },
    ],
    imageUrl: '',
    category: 'hive_mind',
  },
  {
    id: 'dr-vect',
    name: 'Asdrubael Vect',
    title: 'Supreme Overlord of Commorragh, Lord of the Dark City',
    factionId: 'dark_eldar',
    subfaction: 'Kabal of the Black Heart',
    era: 'Pre-Fall, 41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The supreme ruler of the Dark City who has maintained power through ten thousand years of treachery, assassination, and genius.",
    detailedBackground: `Asdrubael Vect is the supreme overlord of Commorragh — the Dark City — a position he has held through a combination of political genius, ruthless violence, and a capacity for treachery that makes even other Drukhari seem honest by comparison. He rose from the lowest strata of Commorrite society to become the most powerful being in the Dark City, a feat that required millennia of patient scheming and the elimination of every rival through means both subtle and spectacular.

Vect rules through fear and the promise of power. His Kabal of the Black Heart is the largest and most powerful in Commorragh, and his network of spies, assassins, and political agents extends into every corner of the Dark City. He has survived assassination attempts beyond counting — indeed, he has been "killed" multiple times, each death proving to be another layer of his contingency planning. He treats his own apparent death as a political tool, using the chaos it creates to identify and eliminate those who move against him.

Commorragh under Vect is a nightmarish realm of cruelty and excess, where the Drukhari feed on the suffering of slaves to stave off the slow death of their souls. Vect maintains this system not because he is cruel — though he is — but because it is the mechanism by which he controls his entire species. The Drukhari need suffering to survive, and Vect controls the supply of suffering.`,
    notableDeeds: [
      'Rose from the lowest caste to become Supreme Overlord of Commorragh',
      'Has survived assassination attempts beyond counting across ten thousand years',
      'Controls the largest Kabal in the Dark City — the Kabal of the Black Heart',
      'Manipulated the opening of a webway gate to destroy his political rivals',
      'Maintains control over an entire species through political genius and ruthless violence',
    ],
    relationships: [
      { characterName: 'Eldrad Ulthran', relationship: 'Counterpart', description: "Vect and Eldrad represent the two halves of the Aeldari species — the Craftworlds seek to save their race through foresight, Commorragh through predation." },
      { characterName: 'Roboute Guilliman', relationship: 'Adversary', description: "Vect views the Imperium as a resource to be exploited — a vast population of potential slaves and victims." },
    ],
    imageUrl: '',
    category: 'archon',
  },
  {
    id: 'ch-belakor',
    name: "Be'lakor",
    title: 'The Dark Master, First Daemon Prince, The Shadowlord',
    factionId: 'chaos',
    subfaction: 'Chaos Undivided',
    era: 'Immemorial, 41st Millennium, Era Indomitus',
    status: 'daemon',
    description: "The first mortal ever elevated to Daemon Prince, now a scheming shadow cursed to crown the champions of Chaos but never rule himself.",
    detailedBackground: `Be'lakor is the first mortal being in the history of the galaxy to be elevated to Daemon Prince — an honor granted by all four Chaos Gods acting in rare unison. For a brief moment, he was their united champion, a being of terrifying power who commanded the allegiance of all Chaos. But the Chaos Gods are incapable of sustained cooperation, and their patronage became a curse: each god pulls Be'lakor in a different direction, and none will allow him to serve the others exclusively.

Be'lakor's punishment is to serve as the Coronator — the being who crowns each new Chaos champion. He crowned Horus, and he has crowned every Warmaster since. He is forced to elevate others to the power he craves for himself, watching as lesser beings achieve the dominion that should rightfully be his. This has driven Be'lakor to bitter, obsessive scheming across millennia, his plots growing ever more complex as he seeks to break free of his curse.

In the Era Indomitus, Be'lakor has grown more ambitious than ever. The creation of the Great Rift has strengthened him, and he has launched his own campaigns of conquest, attempting to carve out a domain independent of any single Chaos God's control. His shadow armies have assaulted worlds across the Imperium, and his intelligence and patience make him one of the most dangerous entities in the galaxy — a daemon who thinks in terms of centuries and plans in terms of millennia.`,
    notableDeeds: [
      'Was the first mortal ever elevated to Daemon Prince by all four Chaos Gods',
      'Cursed to serve as the Coronator — crowning Chaos champions but never ruling himself',
      'Has manipulated events across millennia seeking to break free of his curse',
      'Launched independent campaigns of conquest in the Era Indomitus',
      'Commands shadow armies that have assaulted worlds across the Imperium',
    ],
    relationships: [
      { characterName: 'Ezekyle Abaddon', relationship: 'Rival', description: "Be'lakor was forced to crown Abaddon as Warmaster, a humiliation that drives his eternal hatred of the Despoiler." },
      { characterName: 'Horus Lupercal', relationship: 'Former Subject', description: "Be'lakor crowned Horus as Warmaster of Chaos, though the Primarch's failure only deepened the Daemon Prince's contempt for mortal champions." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'soh-loken',
    name: 'Garviel Loken',
    title: 'Captain of the Luna Wolves, Knight Errant, Founding Member of the Grey Knights',
    factionId: 'imperium',
    subfaction: 'Grey Knights',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "A loyalist Captain of the Luna Wolves who survived the Isstvan III betrayal and became one of the founding members of the Grey Knights.",
    detailedBackground: `Garviel Loken was one of Horus's most trusted captains — a warrior of the Luna Wolves who embodied everything the Legion was supposed to be: loyal, honest, and devoted to the Emperor's vision. When Horus turned traitor, Loken was one of the few who recognized the corruption and tried to resist. He was among the loyalists virus-bombed on Isstvan III, left for dead on a world scoured of life.

Loken survived the betrayal — barely — and was eventually rescued by Nathaniel Garro's Knights Errant, a covert force assembled by the Sigillite Malcador to perform missions too sensitive for the remaining Legions. Loken joined this group, his experience of betrayal making him uniquely qualified to recognize and combat Chaos corruption. His journey from Horus's inner circle to the Emperor's covert operatives is one of the most dramatic personal arcs of the Heresy.

Loken's ultimate fate was to become one of the founding members of the Grey Knights — the secret Chapter of daemon-hunting Space Marines established by Malcador in the closing days of the Heresy. His loyalty, proven through the most extreme test imaginable, made him worthy of this ultimate honor. He died as he lived — fighting the enemies of the Emperor, his loyalty never wavering despite everything the galaxy threw at him.`,
    notableDeeds: [
      'Survived the virus-bombing of Isstvan III as a loyalist among traitors',
      'Became a founding member of the Grey Knights Chapter',
      'Served as a Knight Errant under Malcador the Sigillite',
      'Was one of Horus\'s most trusted captains before the betrayal',
      'His loyalty to the Emperor endured through the most extreme test in history',
    ],
    relationships: [
      { characterName: 'Horus Lupercal', relationship: 'Former Master', description: "Loken served Horus with absolute devotion, making the Warmaster's betrayal all the more devastating. His survival became an act of defiance against everything Horus became." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Former Brother', description: "Loken and Abaddon were both members of the Mournival, Horus's inner council. They chose opposite paths — one to loyalty, the other to damnation." },
      { characterName: 'Nathaniel Garro', relationship: 'Brother-in-Arms', description: "Garro rescued Loken and recruited him into the Knights Errant. Together they became founding pillars of the Grey Knights." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'hh-nathaniel-garro',
    name: 'Nathaniel Garro',
    title: 'Battle-Captain of the Death Guard, Knight Errant, Agentia Primus',
    factionId: 'imperium',
    subfaction: 'Grey Knights',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The loyalist Death Guard Captain who escaped Isstvan III to warn the Emperor and later became the first Knight Errant.",
    detailedBackground: `Nathaniel Garro was a Battle-Captain of the Death Guard Legion who remained loyal to the Emperor when his Primarch Mortarion and the majority of the Legion fell to Chaos. He was among the first to witness the treachery at Isstvan III, and he escaped aboard the frigate Eisenstein, fighting through traitor warships and daemonic incursions to carry the warning of Horus's betrayal to Terra.

His flight aboard the Eisenstein is one of the most pivotal moments of the Horus Heresy. Without Garro's warning, Terra would have been completely unprepared for Horus's assault. The journey nearly destroyed him — he fought daemons aboard his own ship, endured the death of brothers he had known for decades, and arrived at Terra wounded and exhausted. Yet his mission succeeded, and the Imperium had the warning it needed.

Malcador the Sigillite recognized Garro's qualities and recruited him as Agentia Primus — the first Knight Errant, a covert operative tasked with gathering other loyalists from the Traitor Legions. Garro assembled the warriors who would eventually form the core of the Grey Knights Chapter, his faith and determination the glue that held this disparate group together.`,
    notableDeeds: [
      'Escaped Isstvan III aboard the Eisenstein to warn Terra of Horus\'s betrayal',
      'Became the first Knight Errant under Malcador the Sigillite',
      'Assembled the warriors who would become the founding members of the Grey Knights',
      'Fought daemons aboard the Eisenstein during the desperate flight to Terra',
      'Remained loyal to the Emperor when his entire Legion fell to Chaos',
    ],
    relationships: [
      { characterName: 'Mortarion', relationship: 'Former Primarch', description: "Garro's loyalty to the Emperor over Mortarion was an act of supreme moral courage. He chose duty over brotherhood." },
      { characterName: 'Garviel Loken', relationship: 'Brother-in-Arms', description: "Garro and Loken were both loyalists rescued from Traitor Legions who became foundational members of the Grey Knights." },
      { characterName: 'Kaldor Draigo', relationship: 'Legacy', description: "The Grey Knights that Draigo leads trace their founding to Garro's work as the first Knight Errant." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'nl-talos-pain-eternal',
    name: 'Talos',
    title: 'The Soul Hunter, Prophet of the Night Lords',
    factionId: 'chaos',
    subfaction: 'Night Lords',
    founding: 'First Founding',
    era: 'Horus Heresy, 41st Millennium',
    status: 'dead',
    description: "A Night Lords warrior-prophet who inherited Konrad Curze's gift of foresight and struggled with the Legion's descent into purposeless cruelty.",
    detailedBackground: `Talos Valcoran, known as the Soul Hunter, was a prophet and warrior of the Night Lords who inherited fragments of his Primarch Konrad Curze's gift of prophetic visions. Unlike many of his brothers who embraced cruelty for its own sake, Talos struggled with the Night Lords' post-Heresy degeneration from warriors of terror into purposeless sadists. He remembered what the Legion was supposed to be — instruments of fear used to bring compliance, not monsters who killed for pleasure.

Talos's visions were sporadic and painful, showing him fragments of the future that he could rarely interpret in time to act upon. He led First Claw — his squad of warriors — through a galaxy that had no place for the Night Lords, fighting not for Chaos (which Talos despised) but for survival and the fading memory of what his Legion once represented. His story is one of the most humanizing portrayals of a Chaos Space Marine.

His death came as his visions foretold, fighting against impossible odds. But Talos's legacy endured through the gene-seed he passed on and the example he set — that even among the most damned, some fragment of honor could persist. He represents the tragedy of the Traitor Legions: warriors who followed their Primarchs into damnation and spent ten thousand years paying the price.`,
    notableDeeds: [
      'Inherited fragments of Konrad Curze\'s prophetic gift',
      'Led First Claw through decades of warfare across the galaxy',
      'Struggled to maintain the Night Lords\' original purpose in a Legion of sadists',
      'Fought against Chaos corruption within his own Legion',
      'His death fulfilled the visions that had haunted him throughout his life',
    ],
    relationships: [
      { characterName: 'Konrad Curze', relationship: 'Gene-Father', description: "Talos inherited Curze's prophetic gifts and his torment. He understood the Primarch's philosophy better than most Night Lords — and shared his despair." },
      { characterName: 'Ezekyle Abaddon', relationship: 'Uneasy Ally', description: "The Night Lords' remnants occasionally serve in Abaddon's Black Crusades, though Talos's warband maintained fierce independence." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'inq-czevak',
    name: 'Bronislaw Czevak',
    title: 'Inquisitor, Scholar of the Black Library',
    factionId: 'imperium',
    subfaction: 'Inquisition',
    era: '41st Millennium',
    status: 'alive',
    description: "The only human known to have entered the Eldar's Black Library and survived with his sanity mostly intact.",
    detailedBackground: `Bronislaw Czevak is one of the most remarkable Inquisitors in Imperial history — the only human ever known to have been granted access to the Eldar Black Library, the secret repository of all knowledge concerning Chaos maintained by the Harlequins in the Webway. His time within the Black Library gave him understanding of Chaos that no other human possesses, knowledge so dangerous that both the Inquisition and the Eldar have hunted him at various times.

Czevak's entry into the Black Library was not entirely voluntary — he was captured by the Eldar and brought there as a test subject and curiosity. But his intellectual gifts were such that he earned grudging respect from the Harlequins, who allowed him access to certain sections of the Library. The knowledge he absorbed transformed him, giving him insights into the nature of Chaos, the Warp, and the true history of the galaxy that no other human possesses.

Since his release from the Black Library, Czevak has been a fugitive — pursued by Chaos forces who want his knowledge, by the Inquisition who fear it, and by the Eldar who regret sharing it. He wanders the galaxy, using his extraordinary understanding to combat Chaos wherever he encounters it, but always aware that the knowledge he carries makes him as much a target as a weapon.`,
    notableDeeds: [
      'Entered the Eldar Black Library — the only human known to have done so',
      'Possesses unique knowledge of Chaos that no other human holds',
      'Earned grudging respect from the Harlequins for his intellectual abilities',
      'Uses his extraordinary understanding to combat Chaos across the galaxy',
      'Has been hunted by the Inquisition, Chaos forces, and the Eldar simultaneously',
    ],
    relationships: [
      { characterName: 'Gregor Eisenhorn', relationship: 'Peer', description: "Both Czevak and Eisenhorn are Inquisitors who have pushed far beyond orthodox boundaries in their fight against Chaos." },
      { characterName: 'Ahriman', relationship: 'Enemy', description: "Ahriman desperately seeks entry to the Black Library. Czevak's successful access makes him a target for the Thousand Sons sorcerer." },
    ],
    imageUrl: '',
    category: 'inquisitor',
  },
  {
    id: 'imp-lord-inquisitor-karamazov',
    name: 'Fyodor Karamazov',
    title: 'Lord Inquisitor of the Ordo Hereticus',
    factionId: 'imperium',
    subfaction: 'Inquisition',
    era: '41st Millennium',
    status: 'alive',
    description: "The most zealous and feared Inquisitor in the Imperium, a Puritan who rides a walking throne of judgment into battle.",
    detailedBackground: `Fyodor Karamazov is a Lord Inquisitor of the Ordo Hereticus and the embodiment of everything the Inquisition's Puritan faction represents — absolute faith, zero tolerance, and a willingness to burn entire worlds to purge the slightest hint of heresy. He rides into battle aboard the Throne of Judgement, a walking mechanical dais mounted with weapons that allows him to literally sit in judgment over the battlefields where he pronounces his verdicts.

Karamazov's zealotry is extreme even by Inquisitorial standards. He has ordered the destruction of populations for infractions that other Inquisitors would consider trivial, and his interpretation of what constitutes heresy is so broad that virtually any deviation from strict Imperial orthodoxy qualifies. His tribunal sessions are feared across the Imperium, and his arrival on a world is often greeted with more terror than the threats he comes to investigate.

Yet Karamazov is no fool. His fanaticism is genuine, but it is backed by a sharp intelligence and a deep understanding of Chaos corruption. He has identified and destroyed Chaos cults that more moderate Inquisitors overlooked, and his uncompromising approach has, on occasion, prevented catastrophes that subtler methods might have missed. Whether his methods create more problems than they solve is a debate that has raged within the Inquisition for centuries.`,
    notableDeeds: [
      'Rides the Throne of Judgement, a walking mechanical dais of destruction',
      'Has ordered the destruction of populations at the slightest hint of heresy',
      'Identified and destroyed Chaos cults that more moderate Inquisitors missed',
      'Serves as the most feared representative of the Ordo Hereticus',
      'His tribunal sessions are dreaded across the Imperium',
    ],
    relationships: [
      { characterName: 'Gregor Eisenhorn', relationship: 'Opposite', description: "Karamazov represents everything Eisenhorn has moved away from — absolute Puritanism without compromise. They embody opposing philosophies of the Inquisition." },
      { characterName: 'Saint Celestine', relationship: 'Uneasy Ally', description: "Karamazov has investigated Living Saints as potential heretics, his zealotry extending even to apparent miracles. His relationship with Celestine is one of grudging acceptance." },
    ],
    imageUrl: '',
    category: 'inquisitor',
  },
  {
    id: 'sb-ephrael-stern',
    name: 'Ephrael Stern',
    title: 'Thrice-born, Daemonifuge',
    factionId: 'imperium',
    subfaction: 'Adepta Sororitas',
    era: '41st Millennium',
    status: 'alive',
    description: "A Sister of Battle who has died and been reborn three times, carrying the psychic power of an entire convent within her.",
    detailedBackground: `Ephrael Stern is the Daemonifuge — a Sister of Battle who carries within her the psychic imprint of her entire convent of Battle Sisters, all of whom were slain by daemons. Their combined faith and psychic energy was absorbed into Stern, giving her abilities that transcend anything a normal human could possess. She has died three times and returned to life each time, earning her the title of Thrice-born.

Stern's power manifests as a blinding light that is anathema to daemons. She can destroy Chaos entities through the sheer force of concentrated faith, her abilities functioning as a psychic weapon powered not by the Warp but by something else — something that resembles the Emperor's own power. The Inquisition has variously attempted to study, contain, and destroy her, unable to determine whether she is a saint, a weapon, or a threat.

In the Era Indomitus, Stern has allied with Kyganil, a Harlequin of the Aeldari, on a quest that bridges the divide between human faith and Aeldari mysticism. Together they seek answers to the nature of Stern's power and its potential role in the fight against Chaos. Her story represents one of the most unusual and hopeful threads in the otherwise grim tapestry of the 41st Millennium.`,
    notableDeeds: [
      'Carries the psychic imprint of an entire convent of slain Battle Sisters',
      'Has died and been reborn three times, earning the title Thrice-born',
      'Can destroy daemons through concentrated faith manifesting as blinding light',
      'Allied with the Harlequin Kyganil on a quest bridging human and Aeldari mysticism',
      'Survived multiple attempts by the Inquisition to contain or study her',
    ],
    relationships: [
      { characterName: 'Saint Celestine', relationship: 'Counterpart', description: "Both Stern and Celestine are miraculous figures whose existence defies explanation. Where Celestine is accepted, Stern is feared." },
      { characterName: 'Eldrad Ulthran', relationship: 'Distant Ally', description: "Stern's alliance with the Harlequins places her in the orbit of Aeldari interests, creating an unlikely bridge between human faith and Eldar destiny." },
    ],
    imageUrl: '',
    category: 'champion',
  },

  // ============================================================
  // REMAINING CHARACTERS
  // ============================================================
  {
    id: 'ba-lemartes',
    name: 'Lemartes',
    title: 'Guardian of the Lost, Chaplain of the Death Company',
    factionId: 'imperium',
    subfaction: 'Blood Angels',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "A Chaplain who fell to the Black Rage but retains enough lucidity to lead the Death Company in battle.",
    detailedBackground: `Lemartes is a singular figure among the Blood Angels — a Chaplain who has fallen to the Black Rage yet retains enough of his sanity to function as a leader and warrior. This should be impossible; the Black Rage destroys the mind, trapping its victims in an endless psychic loop of Sanguinius's final moments. Yet Lemartes endures, his willpower creating a narrow corridor of lucidity through the madness that allows him to lead the Death Company in battle.

Between battles, Lemartes is kept in stasis, as the Black Rage constantly claws at the edges of his control. He is released only when the Death Company is deployed, his presence focusing and directing the berserk fury of warriors who have lost all reason. In combat, he channels the rage into devastating assaults, his crozius arcanum smashing through any opposition while the Death Company follows his lead with focused fury.

Lemartes represents the most desperate hope of the Blood Angels — that the Black Rage might be directed rather than merely endured. His existence is a miracle and a curse, proof that the rage can be survived but not that it can be cured. Every battle he fights may be his last moment of lucidity.`,
    notableDeeds: [
      'Fell to the Black Rage yet retained enough sanity to lead the Death Company',
      'Serves as Guardian of the Lost, directing the fury of the Death Company in battle',
      'Maintains a narrow corridor of lucidity through superhuman willpower',
      'Is kept in stasis between battles to prevent complete mental collapse',
      'Represents the desperate hope that the Black Rage can be directed if not cured',
    ],
    relationships: [
      { characterName: 'Astorath the Grim', relationship: 'Counterpart', description: "Astorath delivers final mercy to the fallen; Lemartes is the exception who proves that mercy is not always the only option." },
      { characterName: 'Commander Dante', relationship: 'Superior', description: "Dante values Lemartes as an invaluable asset but grieves for the warrior he once was before the Rage took him." },
    ],
    imageUrl: '',
    category: 'chaplain',
  },
  {
    id: 'if-lysander',
    name: 'Darnath Lysander',
    title: 'First Captain of the Imperial Fists',
    factionId: 'imperium',
    subfaction: 'Imperial Fists',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "First Captain of the Imperial Fists who was captured by the Iron Warriors and tortured for a thousand years before escaping.",
    detailedBackground: `Darnath Lysander is the First Captain of the Imperial Fists, a warrior of legendary endurance whose story embodies the Chapter's defining virtue: the ability to withstand anything. During a mission against the Iron Warriors, Lysander was captured and held prisoner for over a millennium, subjected to torture and psychological warfare designed to break him. He did not break.

When Lysander finally escaped and returned to the Imperial Fists, he was met with suspicion — a thousand years in Iron Warriors captivity raised serious questions about potential corruption or compromise. He submitted to extensive examination and emerged clean, his loyalty confirmed beyond doubt. His reinstatement as First Captain was both a personal vindication and a testament to the Imperial Fists' unyielding nature.

In combat, Lysander wields the Fist of Dorn, a mighty Thunder Hammer that has crushed Chaos champions, Ork warbosses, and Tyranid monsters alike. His Terminator armor is among the most ancient in the Chapter, and his tactical experience — spanning over a thousand years even discounting his captivity — makes him one of the most formidable warriors in the Imperium.`,
    notableDeeds: [
      'Survived over a thousand years of Iron Warriors captivity without breaking',
      'Returned to the Imperial Fists and was vindicated of any corruption',
      'Wields the Fist of Dorn, a legendary Thunder Hammer',
      'Serves as First Captain of the Imperial Fists, leading their elite warriors',
      'His endurance under torture exemplifies the Imperial Fists\' defining virtue',
    ],
    relationships: [
      { characterName: 'Warsmith Honsou', relationship: 'Enemy', description: "Lysander's hatred of the Iron Warriors is deeply personal after his millennium of captivity. Honsou and his kind represent everything Lysander endured." },
      { characterName: 'Rogal Dorn', relationship: 'Gene-Father', description: "Lysander embodies Dorn's philosophy of endurance through suffering more completely than perhaps any other Imperial Fist." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'nm-lucretius-corvo',
    name: 'Lucretius Corvo',
    title: 'Chapter Master of the Novamarines',
    factionId: 'imperium',
    subfaction: 'Novamarines',
    founding: 'Second Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Novamarines, an Ultramarines successor known for their disciplined adherence to the Codex Astartes.",
    detailedBackground: `Lucretius Corvo leads the Novamarines, a Second Founding successor of the Ultramarines known for their strict adherence to the Codex Astartes and their quartered blue-and-white heraldry. The Novamarines have earned a reputation as one of the most reliable and disciplined Chapters in the Imperium, their battle record spanning ten thousand years of consistent, methodical service.

Under Corvo's leadership, the Novamarines operate with the systematic efficiency that characterizes all sons of Guilliman. They maintain a fortress-monastery on the world of Honourum and patrol a wide swath of Imperial space, responding to threats with measured, calculated force. Corvo himself is a strategist of considerable skill, though he lacks the legendary status of Calgar or Dante.

The Novamarines' strength lies in their reliability. They are not known for dramatic last stands or legendary heroes — they are known for showing up, fighting effectively, and winning through superior application of Codex doctrine. In a galaxy of chaos and uncertainty, this consistency is its own form of heroism.`,
    notableDeeds: [
      'Leads the Novamarines with strict Codex adherence and reliable effectiveness',
      'Maintained the Chapter\'s record of consistent service across multiple campaigns',
      'Operates with the systematic efficiency characteristic of Ultramarines successors',
      'Defended Imperial space across a wide patrol zone from the fortress-monastery on Honourum',
      'Represented the Novamarines in joint operations with other Space Marine Chapters',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Gene-Kin', description: "As an Ultramarines successor, the Novamarines maintain strong ties to their parent Chapter and follow Calgar's strategic guidance." },
      { characterName: 'Roboute Guilliman', relationship: 'Gene-Father', description: "The Novamarines' strict Codex adherence honors Guilliman's vision more thoroughly than many other successor Chapters." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'ss-argentius',
    name: 'Argentius',
    title: 'Chapter Master of the Silver Skulls',
    factionId: 'imperium',
    subfaction: 'Silver Skulls',
    founding: 'Second Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Silver Skulls, an Ultramarines successor who uses prognosticators — Librarian-seers — to guide battle decisions.",
    detailedBackground: `Argentius leads the Silver Skulls, a Second Founding Ultramarines successor Chapter distinguished by their unique reliance on Prognosticators — Librarians who serve as seers and diviners, guiding the Chapter's strategic and tactical decisions through psychic augury. Before any major engagement, the Silver Skulls consult their Prognosticators to read the portents, refusing to engage in battle if the omens are unfavorable.

This practice would be considered dangerously superstitious by many Chapters, but the Silver Skulls' battle record suggests their Prognosticators' visions are remarkably accurate. Under Argentius's leadership, the Chapter has achieved a string of victories that validate their unorthodox approach to warfare. Argentius himself is a warrior who balances faith in his Prognosticators' visions with practical tactical sense.

The Silver Skulls' homeworld of Varsavia shapes their culture — a world of harsh environments that breeds hardy warriors. Their Chapter culture blends the strategic rigor inherited from Guilliman with a mystical tradition that owes more to Varsavia's indigenous practices than to the Codex Astartes.`,
    notableDeeds: [
      'Leads the Silver Skulls with guidance from Prognosticator Librarians',
      'Maintained a strong battle record through the combination of augury and tactical skill',
      'Defends Imperial space from the Chapter\'s homeworld of Varsavia',
      'Balances mystical tradition with Codex Astartes doctrine',
      'Coordinated the Silver Skulls in major campaigns of the 41st Millennium',
    ],
    relationships: [
      { characterName: 'Marneus Calgar', relationship: 'Gene-Kin', description: "The Silver Skulls maintain ties to their Ultramarines parent Chapter while pursuing their unique Prognosticator tradition." },
      { characterName: 'Varro Tigurius', relationship: 'Kindred Spirit', description: "Tigurius's psychic abilities parallel the Silver Skulls' Prognosticator tradition, reflecting different expressions of the psyker arts among Guilliman's sons." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'sal-adrax-agatone',
    name: 'Adrax Agatone',
    title: 'Captain of the 3rd Company, the Salamanders',
    factionId: 'imperium',
    subfaction: 'Salamanders',
    founding: 'First Founding',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "A Salamanders Captain known for his fierce protectiveness of civilians and devastating close-combat skills with his thunder hammer.",
    detailedBackground: `Adrax Agatone is the Captain of the Salamanders' 3rd Company and one of the Chapter's most distinguished warriors. He embodies the Salamanders' defining philosophy of protecting human life above all else — a principle he enforces with a thunder hammer called Malleus Noctum and a ferociousness in close combat that belies the Chapter's reputation for compassion.

Agatone's career has taken him through some of the most intense conflict zones of the 41st Millennium. He has led his company in defense of civilian populations against Ork invasions, Chaos incursions, and Tyranid swarms, consistently prioritizing the evacuation of non-combatants even at the cost of tactical advantage. This approach has earned him commendations from grateful populations and occasional frustration from allied commanders.

In the Era Indomitus, Agatone has crossed the Rubicon Primaris and continues to serve at the forefront of the Salamanders' campaigns. His close-combat prowess makes him a devastating asset in the brutal engagements that characterize warfare in the dark millennium, and his dedication to Vulkan's ideals ensures that the Salamanders' mission of protection continues undiminished.`,
    notableDeeds: [
      'Serves as Captain of the Salamanders\' 3rd Company',
      'Crossed the Rubicon Primaris in the Era Indomitus',
      'Wielded Malleus Noctum with devastating effect in close combat',
      'Consistently prioritized civilian protection in accordance with the Promethean Creed',
      'Led defensive actions against multiple xenos and Chaos threats',
    ],
    relationships: [
      { characterName: 'Vulkan', relationship: 'Gene-Father', description: "Agatone carries Vulkan's legacy of compassion and protection into every engagement, embodying the Promethean Creed." },
      { characterName: "Tu'Shan", relationship: 'Superior', description: "Agatone served under Tu'Shan's Chapter Mastership, absorbing the former Chapter Master's philosophy of leadership through compassion." },
    ],
    imageUrl: '',
    category: 'captain',
  },
  {
    id: 'mw-mantis-warriors-cm',
    name: "Khoisan Ma'Vek",
    title: 'Chapter Master of the Mantis Warriors',
    factionId: 'imperium',
    subfaction: 'Mantis Warriors',
    founding: 'Third Founding (suspected)',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Mantis Warriors, a Chapter scarred by their involvement in the Badab War.",
    detailedBackground: `Khoisan Ma'Vek leads the Mantis Warriors, a Chapter whose history has been defined by their involvement in the Badab War. The Mantis Warriors were among the Chapters deceived into supporting Huron's secessionist cause, believing they were defending their protectorate against bureaucratic overreach. When the truth emerged, the Mantis Warriors surrendered and submitted to a penitent crusade.

The Chapter's punishment was severe but not terminal. Unlike the Astral Claws, who were declared renegade, the Mantis Warriors were given the opportunity to redeem themselves through a hundred-year penitent crusade — fighting in the most dangerous war zones without resupply or reinforcement. Ma'Vek has led the Chapter through this crucible, maintaining cohesion and combat effectiveness despite the crushing weight of their penance.

The Mantis Warriors specialize in jungle and close-quarters warfare, their tactics reflecting their insectoid name and the dense environments of their original protectorate. Under Ma'Vek's leadership, they have proven their loyalty through blood and sacrifice, slowly rebuilding the reputation that the Badab War destroyed.`,
    notableDeeds: [
      'Led the Mantis Warriors through their penitent crusade after the Badab War',
      'Maintained Chapter cohesion during a hundred-year penance without resupply',
      'Specializes in jungle and close-quarters warfare',
      'Rebuilding the Chapter\'s reputation through blood and sacrifice',
      'Proved the Mantis Warriors\' loyalty after the shame of the Badab War',
    ],
    relationships: [
      { characterName: 'Huron Blackheart', relationship: 'Enemy', description: "The Mantis Warriors were deceived by Huron into joining the Badab Secession. Their punishment was direct consequence of Huron's manipulation." },
      { characterName: 'Carab Culln', relationship: 'Former Enemy', description: "The Red Scorpions and Mantis Warriors fought on opposite sides during the Badab War, a conflict that left lasting scars." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'tau-aunva',
    name: "Aun'Va",
    title: "Ethereal Supreme of the T'au Empire, Master of the Undying Spirit",
    factionId: 'tau',
    subfaction: "T'au Empire",
    era: '41st Millennium',
    status: 'dead',
    description: "The Ethereal Supreme whose death has been concealed by holographic projections to maintain T'au morale and unity.",
    detailedBackground: `Aun'Va was the Ethereal Supreme of the T'au Empire — the most senior member of the ruling Ethereal caste and the spiritual leader of the entire species. The Ethereals' control over the T'au is absolute and seemingly biological in nature; in their presence, T'au become calm, focused, and utterly devoted to the Greater Good. Aun'Va wielded this influence on a galactic scale.

Aun'Va's leadership guided the T'au Empire through multiple Sphere Expansions, pushing the boundaries of T'au territory deeper into the galaxy. His speeches and directives shaped T'au policy, and his presence on the battlefield could inspire entire armies to fight beyond their limits. He was the supreme embodiment of the Greater Good, the living symbol of T'au unity and purpose.

However, Aun'Va was assassinated — killed by Imperial forces during a conflict on the world of Agrellan. The Earth Caste, faced with the devastating blow to T'au morale that his death would cause, constructed sophisticated holographic drones that simulate Aun'Va's presence and deliver pre-recorded speeches. The T'au Empire is now led by the ghost of its supreme leader — a deception that grows more fragile with each passing year.`,
    notableDeeds: [
      'Served as Ethereal Supreme, the most senior leader of the entire T\'au Empire',
      'Guided the T\'au through multiple Sphere Expansions',
      'Was assassinated by Imperial forces during the Agrellan campaign',
      'His death was concealed through holographic drone projections',
      'His ghost-image continues to lead the T\'au, a deception growing more fragile over time',
    ],
    relationships: [
      { characterName: 'Commander Shadowsun', relationship: 'Subordinate', description: "Aun'Va chose Shadowsun as his military instrument. Her loyalty to the Ethereal Supreme survived his death — though she may not know the truth." },
      { characterName: 'Commander Farsight', relationship: 'Enemy', description: "Aun'Va declared Farsight a traitor for breaking from Ethereal control. Their conflict represents the fundamental tension in T'au society." },
    ],
    imageUrl: '',
    category: 'ethereal',
  },
  {
    id: 'ae-yvraine',
    name: 'Yvraine',
    title: 'Emissary of Ynnead, Herald of the Whispering God',
    factionId: 'eldar',
    subfaction: 'Ynnari',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The prophet of the Aeldari death god Ynnead, a former Dark Eldar who bridges Craftworld and Commorrite society.",
    detailedBackground: `Yvraine is the Emissary of Ynnead — the partially awakened Aeldari god of the dead — and one of the most significant figures in Aeldari history. Her life has spanned both halves of Aeldari civilization: she was born on Craftworld Biel-Tan, fell into the Dark City of Commorragh, survived its gladiatorial arenas, and was transformed by a near-death experience that connected her to Ynnead. She is unique in Aeldari society as someone who has lived among both Craftworld Aeldari and Drukhari.

Yvraine's awakening triggered the birth of the Ynnari — a new faction of Aeldari who believe that through death itself, their species can be saved from Slaanesh's claim on their souls. The Ynnari philosophy holds that if enough Aeldari die in the right way, Ynnead will fully awaken and destroy Slaanesh, freeing the Aeldari from the Chaos God's eternal hunger. This controversial doctrine has attracted followers from every Aeldari faction.

Yvraine played a critical role in the resurrection of Roboute Guilliman, channeling Ynnead's power to heal the Primarch's mortal wounds. This act forged an alliance between the Ynnari and the Imperium — unprecedented in galactic history — though both sides approach the partnership with deep suspicion. Yvraine navigates these political complexities with the skill of someone who has survived Commorragh's most dangerous arenas.`,
    notableDeeds: [
      'Became the Emissary of Ynnead, the partially awakened Aeldari death god',
      'Founded the Ynnari movement, uniting Aeldari from all factions',
      'Played a critical role in the resurrection of Roboute Guilliman',
      'Survived both Craftworld society and Commorragh\'s gladiatorial arenas',
      'Forged an unprecedented alliance between the Ynnari and the Imperium',
    ],
    relationships: [
      { characterName: 'Eldrad Ulthran', relationship: 'Ally', description: "Eldrad's attempt to awaken Ynnead precipitated Yvraine's transformation. They now work together, though Eldrad's agenda is always his own." },
      { characterName: 'Roboute Guilliman', relationship: 'Ally', description: "Yvraine helped resurrect Guilliman, creating an alliance between the Ynnari and the Imperium that both sides navigate with deep suspicion." },
      { characterName: 'Asdrubael Vect', relationship: 'Enemy', description: "Vect views the Ynnari as a threat to his control over Commorragh. Yvraine's ability to unite Aeldari across factions undermines his power." },
    ],
    imageUrl: '',
    category: 'other',
  },
  {
    id: 'ae-the-visarch',
    name: 'The Visarch',
    title: 'Sword of Ynnead, Champion of the Ynnari',
    factionId: 'eldar',
    subfaction: 'Ynnari',
    era: '41st Millennium, Era Indomitus',
    status: 'alive',
    description: "The enigmatic champion of the Ynnari, Yvraine's bodyguard and the Sword of Ynnead whose identity is a mystery.",
    detailedBackground: `The Visarch is the Sword of Ynnead — the champion and bodyguard of Yvraine, the Emissary of the Aeldari death god. His true identity is one of the great mysteries of the Ynnari movement. He appeared at the moment of Yvraine's transformation, fully armored and wielding the Sword of Silent Screams, and has served at her side ever since. Various theories identify him as a former Exarch, a Commorrite gladiator, or even a Corsair prince.

The Visarch's power derives from Ynnead — each enemy he slays in combat feeds energy to the death god, and in return, Ynnead grants the Visarch superhuman combat abilities. His fighting style is a synthesis of every Aeldari martial tradition: the discipline of the Aspect Warriors, the savagery of Commorragh's arenas, and the fluid grace of the Harlequins. He is, arguably, the single most dangerous melee combatant among the Aeldari.

Despite his formidable abilities, the Visarch rarely speaks and never removes his helmet. His devotion to Yvraine appears absolute, though whether this devotion is personal, spiritual, or compelled by Ynnead's power is unknown. He is a weapon pointed at the enemies of the Aeldari, and his blade has claimed the lives of Space Marines, Chaos champions, and daemon princes alike.`,
    notableDeeds: [
      'Serves as the Sword of Ynnead, champion and bodyguard of Yvraine',
      'Appeared at the moment of Yvraine\'s transformation, fully armed and armored',
      'Synthesizes every Aeldari martial tradition into a devastating fighting style',
      'Each kill feeds energy to Ynnead, strengthening the death god',
      'His true identity remains one of the Ynnari\'s greatest mysteries',
    ],
    relationships: [
      { characterName: 'Yvraine', relationship: 'Protector', description: "The Visarch is devoted to Yvraine absolutely. Whether this devotion is personal or spiritual remains unclear." },
      { characterName: 'Eldrad Ulthran', relationship: 'Ally', description: "The Visarch works alongside Eldrad when the Ynnari and Ulthwé interests align, though trust between them is limited." },
    ],
    imageUrl: '',
    category: 'champion',
  },

  // ============================================================
  // ADDITIONAL CHARACTERS — REACHING TARGET COUNT
  // ============================================================
  {
    id: 'ig-slaydo',
    name: 'Warmaster Slaydo',
    title: 'Warmaster of the Sabbat Worlds Crusade',
    factionId: 'imperium',
    subfaction: 'Astra Militarum',
    era: '41st Millennium',
    status: 'dead',
    description: "The legendary Warmaster who launched the Sabbat Worlds Crusade before being slain in battle, leaving his successors to finish his war.",
    detailedBackground: `Warmaster Slaydo was the architect and supreme commander of the Sabbat Worlds Crusade — one of the largest military campaigns in the 41st Millennium. His vision and strategic genius conceived the liberation of an entire sector from Chaos control, a campaign so vast that it would require decades and billions of soldiers to complete. Slaydo's ability to coordinate forces across hundreds of worlds simultaneously marked him as one of the finest mortal strategists the Imperium had produced.

Slaydo led the crusade with a combination of bold offensive operations and careful political management, keeping the diverse coalition of Imperial forces focused on a common objective. His charisma and tactical brilliance inspired devotion among his subordinates, who competed fiercely for his favor and for the honor of leading the crusade's most critical operations.

Tragically, Slaydo was killed in battle before the crusade could be completed. His death left a void that his successors struggled to fill, and the resulting power struggle among the crusade's senior commanders threatened to unravel everything he had built. The selection of Warmaster Macaroth as his successor was contentious and divisive, and the crusade has continued under less unified leadership ever since.`,
    notableDeeds: [
      'Conceived and launched the Sabbat Worlds Crusade, one of the largest campaigns in the 41st Millennium',
      'Coordinated forces across hundreds of worlds simultaneously',
      'Maintained a diverse coalition of Imperial forces through charisma and strategic brilliance',
      'Was killed in battle before the crusade could be completed',
      'His death created a succession crisis that threatened the entire campaign',
    ],
    relationships: [
      { characterName: 'Ibram Gaunt', relationship: 'Superior', description: "Gaunt served in the Sabbat Worlds Crusade under Slaydo's command, the Warmaster's death shaping the political landscape Gaunt would navigate." },
      { characterName: 'Lord Solar Macharius', relationship: 'Predecessor', description: "Slaydo followed in Macharius's tradition of ambitious, sector-spanning military campaigns." },
    ],
    imageUrl: '',
    category: 'general',
  },
  {
    id: 'ig-macaroth',
    name: 'Warmaster Macaroth',
    title: 'Warmaster of the Sabbat Worlds Crusade (current)',
    factionId: 'imperium',
    subfaction: 'Astra Militarum',
    era: '41st Millennium',
    status: 'alive',
    description: "Slaydo's successor as Warmaster, a capable but politically divisive leader struggling to complete the Sabbat Worlds Crusade.",
    detailedBackground: `Warmaster Macaroth is the successor to Slaydo as supreme commander of the Sabbat Worlds Crusade. His appointment was contested by several rival candidates, and his leadership has been marked by political infighting among the crusade's senior staff. Despite these challenges, Macaroth has proven himself a capable strategist, pushing the crusade forward through a combination of aggressive offensives and strategic consolidation.

Macaroth's style differs from Slaydo's in important ways. Where Slaydo led through personal charisma and bold vision, Macaroth governs through political acumen and methodical planning. This makes him effective but less inspiring, and his subordinates sometimes question whether he possesses the fire needed to push the crusade to final victory. The ongoing nature of the campaign — decades after Slaydo's death — speaks to both the immense scale of the task and the difficulty of maintaining momentum under new leadership.

Under Macaroth's command, the crusade has achieved significant territorial gains, liberating dozens of worlds from Chaos control. But the crusade's ultimate success remains uncertain, and the political divisions within its command structure threaten to undermine military progress at every turn.`,
    notableDeeds: [
      'Succeeded Slaydo as Warmaster of the Sabbat Worlds Crusade',
      'Pushed the crusade forward despite political infighting among his staff',
      'Liberated dozens of worlds from Chaos control',
      'Balanced aggressive offensives with strategic consolidation',
      'Manages a campaign of staggering scale and complexity',
    ],
    relationships: [
      { characterName: 'Ibram Gaunt', relationship: 'Subordinate', description: "Gaunt serves under Macaroth's command, navigating the political complexities of the new Warmaster's leadership." },
      { characterName: 'Lord Solar Macharius', relationship: 'Predecessor', description: "Macaroth's crusade continues the tradition of ambitious Imperial military campaigns that Macharius embodied." },
    ],
    imageUrl: '',
    category: 'general',
  },
  {
    id: 'ba-angels-encarmine',
    name: 'Castellan Mordakai',
    title: 'Chapter Master of the Angels Encarmine',
    factionId: 'imperium',
    subfaction: 'Angels Encarmine',
    founding: 'Second Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Angels Encarmine, a Blood Angels successor known for their dual-wielding assault style.",
    detailedBackground: `Castellan Mordakai leads the Angels Encarmine, a Second Founding successor of the Blood Angels distinguished by their preference for assault warfare and the distinctive practice of dual-wielding weapons in close combat. The Angels Encarmine carry the Blood Angels' gene-seed curse, suffering from both the Red Thirst and the Black Rage, yet they channel this fury into a controlled aggression that makes them devastating in melee engagements.

The Angels Encarmine maintain a warrior culture that emphasizes the beauty of combat — a reflection of Sanguinius's artistic nature expressed through the medium of warfare. Their warriors paint their armor in brilliant hues and fight with a graceful ferocity that makes them terrifying and beautiful in equal measure. This aesthetic approach to war sets them apart from many of their successor kin.

Under Mordakai's leadership, the Angels Encarmine have participated in numerous campaigns across the 41st Millennium, fighting alongside their parent Chapter and other Blood Angels successors. Their presence at the Devastation of Baal — the defense of the Blood Angels' homeworld against Hive Fleet Leviathan — cemented their bond with the wider Blood Angels family.`,
    notableDeeds: [
      'Leads the Angels Encarmine, a Second Founding Blood Angels successor',
      'Participated in the Devastation of Baal against Hive Fleet Leviathan',
      'Maintains a warrior culture that emphasizes the beauty of combat',
      'Channels the Blood Angels\' genetic curse into controlled assault warfare',
      'Fights alongside the wider Blood Angels family in major campaigns',
    ],
    relationships: [
      { characterName: 'Commander Dante', relationship: 'Gene-Kin', description: "The Angels Encarmine answer to Dante as the senior Blood Angels successor. Their loyalty to the parent Chapter is absolute." },
      { characterName: 'Sanguinius', relationship: 'Gene-Father', description: "The Angels Encarmine carry Sanguinius's artistic nature into their aesthetic approach to warfare." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'ex-silas-alberec',
    name: 'Silas Alberec',
    title: 'Chapter Master of the Exorcists',
    factionId: 'imperium',
    subfaction: 'Exorcists',
    founding: 'Dark Founding (13th)',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Exorcists, a Chapter whose initiates are deliberately possessed by daemons and then exorcised to build resistance.",
    detailedBackground: `Silas Alberec commands the Exorcists, one of the most unusual and secretive Chapters in the Imperium. The Exorcists' initiation process is unique and terrifying: every aspirant is deliberately possessed by a daemon and then exorcised through a ritual of supreme willpower and faith. Those who survive — and many do not — gain a permanent resistance to daemonic influence, their souls hardened against Chaos corruption in a way that no other Space Marine can match.

This practice gives the Exorcists a significant advantage in daemon-hunting operations, making them highly valued by the Ordo Malleus and creating a natural partnership with the Grey Knights. Their resistance to daemonic powers allows them to fight in Warp-tainted environments that would compromise other Chapters, and their warriors are almost immune to the psychic terror that daemons project.

Under Alberec's leadership, the Exorcists maintain their horrific initiation practices while operating as an effective Chapter in more conventional warfare. Their origins in the Dark Founding — the mysterious 13th Founding about which almost no records survive — add another layer of mystery to an already enigmatic Chapter. Alberec himself is a product of the possession ritual, his soul tempered by an experience that would have destroyed lesser men.`,
    notableDeeds: [
      'Commands the Exorcists, whose initiates survive deliberate daemonic possession',
      'Maintains the Chapter\'s unique anti-daemon capabilities',
      'Operates in close partnership with the Ordo Malleus and Grey Knights',
      'Fights in Warp-tainted environments that would compromise other Chapters',
      'Has personally survived the possession ritual that defines his Chapter\'s initiation',
    ],
    relationships: [
      { characterName: 'Kaldor Draigo', relationship: 'Ally', description: "The Exorcists and Grey Knights share a common purpose in daemon-hunting, their complementary abilities making them formidable allies." },
      { characterName: 'Aldrik Voldus', relationship: 'Ally', description: "Voldus coordinates Grey Knights operations with the Exorcists, leveraging their unique resistance to daemonic influence." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'cl-ekene-dubaku',
    name: 'Ekene Dubaku',
    title: 'Chapter Master of the Celestial Lions',
    factionId: 'imperium',
    subfaction: 'Celestial Lions',
    founding: 'Unknown Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "Chapter Master of the Celestial Lions, a Chapter that was nearly destroyed by suspected Inquisitorial retaliation for questioning their authority.",
    detailedBackground: `Ekene Dubaku leads the Celestial Lions, a Chapter whose story is one of the most controversial in the Imperium — a tale of what happens when Space Marines question the Inquisition's authority. The Celestial Lions publicly condemned the Inquisition's actions during a campaign, accusing them of excessive destruction and cover-ups. What followed was a series of suspiciously targeted casualties that nearly wiped out the Chapter.

During the Third War for Armageddon, the Celestial Lions suffered catastrophic losses that defied tactical explanation. Their command staff were killed by suspiciously accurate sniper fire, their reinforcements were delayed by bureaucratic obstruction, and their tactical assignments consistently placed them in the most dangerous positions. The Chapter was reduced to a handful of survivors, and the pattern of losses pointed unmistakably at Inquisitorial retaliation.

Under Dubaku's leadership, the surviving Celestial Lions have begun to rebuild, aided by the Black Templars who recognized the injustice done to their brothers. The Chapter's story serves as a grim warning about the dangers of challenging the Inquisition — and as proof that the institutions of the Imperium can be as dangerous as the enemies they claim to fight.`,
    notableDeeds: [
      'Leads the Celestial Lions through their rebuilding after near-destruction',
      'Survived suspected Inquisitorial retaliation that devastated the Chapter',
      'Publicly condemned the Inquisition\'s excessive actions during a campaign',
      'Suffered catastrophic and suspiciously targeted losses on Armageddon',
      'Aided by the Black Templars in rebuilding the Chapter',
    ],
    relationships: [
      { characterName: 'Helbrecht', relationship: 'Ally', description: "The Black Templars aided the Celestial Lions after their near-destruction, recognizing the injustice done to them and helping them rebuild." },
      { characterName: 'Fyodor Karamazov', relationship: 'Antagonist', description: "The Inquisition's suspected role in the Celestial Lions' near-destruction represents the worst excesses of unchecked Inquisitorial power." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'rg-sharrowkyn',
    name: 'Nykona Sharrowkyn',
    title: 'Raven Guard Moritat, The Shadow Killer',
    factionId: 'imperium',
    subfaction: 'Raven Guard',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'unknown',
    description: "A Raven Guard stealth operative who shot out Fulgrim's eye during the Heresy — one of the few mortals to wound a Primarch.",
    detailedBackground: `Nykona Sharrowkyn was a warrior of the Raven Guard Legion during the Horus Heresy, distinguished by a feat that few mortals could claim: he shot out the eye of a Primarch. During a covert mission, Sharrowkyn engaged Fulgrim and managed to blind the Daemon Primarch in one eye with a perfectly placed shot — a moment of extraordinary marksmanship and courage that has become legendary.

Sharrowkyn was a Moritat — a lone operative specializing in assassination and sabotage, operating behind enemy lines with minimal support. His skills in stealth, marksmanship, and close combat made him one of the most dangerous individuals in the Raven Guard Legion, and his assignments during the Heresy took him into the heart of traitor territory on multiple occasions.

His fate after the Heresy is unknown. He may have fallen in one of the countless battles that followed the Siege of Terra, or he may have slipped into the shadows as his nature demanded, continuing to hunt the Emperor's enemies from the darkness. What is known is that his shot against Fulgrim proved that even a Primarch — even a Daemon Primarch — could be touched by a mortal warrior with sufficient skill and courage.`,
    notableDeeds: [
      'Shot out the eye of Primarch Fulgrim — one of the few mortals to wound a Primarch',
      'Operated as a Moritat — a lone assassin and saboteur — behind traitor lines',
      'Conducted covert missions during the Horus Heresy for the Raven Guard',
      'Demonstrated that even Primarchs could be wounded by exceptional mortal warriors',
      'His fate after the Heresy remains unknown',
    ],
    relationships: [
      { characterName: 'Corvus Corax', relationship: 'Gene-Father', description: "Sharrowkyn embodied Corax's philosophy of shadow warfare — striking from darkness with lethal precision." },
      { characterName: 'Fulgrim', relationship: 'Target', description: "Sharrowkyn's shot that blinded Fulgrim's eye was an act of supreme defiance — a mortal wounding a god." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ws-qin-xa',
    name: 'Qin Xa',
    title: 'Master of the Keshig, Champion of the White Scars',
    factionId: 'imperium',
    subfaction: 'White Scars',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The Khan's champion and Master of the Keshig bodyguard, the finest warrior of the White Scars after their Primarch.",
    detailedBackground: `Qin Xa was the Master of the Keshig — the Terminators who served as the Primarch Jaghatai Khan's personal bodyguard — and the finest warrior in the White Scars Legion after the Khan himself. His dual dao swords were legendary, and his fighting style combined the fluid grace of Chogorian martial arts with the brutal efficiency of Terminator combat. He was the Khan's shadow, his protector, and his closest battle-brother.

During the Horus Heresy, Qin Xa fought at the Khan's side through every major engagement. His combat record was extraordinary — he defeated champions of multiple Traitor Legions in single combat and led the Keshig in charges that shattered enemy formations. His loyalty to the Khan was absolute, transcending even the political complexities that surrounded the White Scars' ambiguous position early in the Heresy.

Qin Xa's death came during the Siege of Terra, fighting to the last to protect his Primarch and the Emperor's palace. His sacrifice embodied everything the White Scars valued — courage, loyalty, and the willingness to ride into the storm knowing you might not ride out. He is remembered as the greatest champion the White Scars have ever produced, a warrior whose legend rivals that of any Astartes who has ever lived.`,
    notableDeeds: [
      'Served as Master of the Keshig, the Khan\'s personal bodyguard',
      'Was the finest warrior in the White Scars after the Primarch himself',
      'Defeated champions of multiple Traitor Legions in single combat',
      'Fought and died during the Siege of Terra defending the Imperial Palace',
      'Wielded dual dao swords with a skill that combined grace and devastation',
    ],
    relationships: [
      { characterName: 'Jaghatai Khan', relationship: 'Gene-Father', description: "Qin Xa was the Khan's shadow and most trusted warrior. His death in the Khan's service was the ultimate expression of White Scars loyalty." },
      { characterName: "Kor'sarro Khan", relationship: 'Legacy', description: "Kor'sarro carries the tradition of Chogorian martial excellence that Qin Xa embodied into the 41st Millennium." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ec-eidolon',
    name: 'Eidolon',
    title: 'Lord Commander of the Emperor\'s Children',
    factionId: 'chaos',
    subfaction: "Emperor's Children",
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "The arrogant Lord Commander of the Emperor's Children whose sonic scream can shatter ceramite and bone.",
    detailedBackground: `Eidolon was the Lord Commander of the Emperor's Children — Fulgrim's senior military commander and one of the most arrogant warriors in a Legion famous for its pride. His vanity was legendary even before the Heresy, and his corruption by Slaanesh simply amplified traits that were already present. He possesses the ability to produce a devastating sonic scream that can shatter armor and rupture organs — a gift from the Chaos God of excess.

During the Heresy, Eidolon was killed by Fulgrim himself in a fit of rage — the Daemon Primarch beheading his own Lord Commander for a perceived insult. However, Fabius Bile reattached Eidolon's head and restored him to life, leaving the Lord Commander with an even more pronounced contempt for death and a neck scar he wears as a badge of dark honor.

In the 41st Millennium, Eidolon continues to serve as one of the most senior Emperor's Children commanders, leading warbands in pursuit of sensory extremes and battlefield glory. His sonic scream has become even more powerful through millennia of Chaos enhancement, and his arrogance — if anything — has only grown with the certainty that even death cannot keep him down.`,
    notableDeeds: [
      'Serves as Lord Commander of the Emperor\'s Children',
      'Possesses a devastating sonic scream that can shatter ceramite and bone',
      'Was beheaded by Fulgrim and resurrected by Fabius Bile',
      'Led Emperor\'s Children warbands across ten millennia of warfare',
      'His arrogance and vanity are legendary even among Slaanesh worshippers',
    ],
    relationships: [
      { characterName: 'Fulgrim', relationship: 'Gene-Father', description: "Fulgrim killed Eidolon in a rage and allowed Bile to resurrect him. Their relationship is one of absolute servitude on Eidolon's part." },
      { characterName: 'Fabius Bile', relationship: 'Resurrector', description: "Bile reattached Eidolon's head after Fulgrim killed him — a feat of dark science that bound the Lord Commander to the Clonelord." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'iw-forrix',
    name: 'Forrix',
    title: 'Triarch of the Iron Warriors, The Breaker',
    factionId: 'chaos',
    subfaction: 'Iron Warriors',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "One of Perturabo's senior Triarchs, a veteran siege-master who grew weary of endless warfare before his death.",
    detailedBackground: `Forrix was one of the Triarchs — the three senior commanders — of the Iron Warriors Legion, serving alongside Perturabo as one of his most experienced officers. He was a veteran of centuries of siege warfare, a master of attrition and demolition whose expertise had reduced countless fortresses to rubble across the Great Crusade. Yet by the time of the Heresy, Forrix was tired.

Unlike the bitter Perturabo or the ambitious Honsou, Forrix represented the Iron Warriors' weariness — the bone-deep exhaustion of warriors who had spent decades in the most grinding, thankless form of warfare. He followed his Primarch into rebellion not from conviction but from loyalty and the absence of any better option. His story humanizes the Iron Warriors, showing that not every traitor burned with hatred or ambition — some simply lacked the will to resist.

Forrix died during the Siege of Terra, fighting with the grim efficiency that had defined his career. His death was as unglamorous as his service — a warrior who lived by the mathematics of attrition dying by those same calculations.`,
    notableDeeds: [
      'Served as one of Perturabo\'s Triarchs — the Iron Warriors\' senior commanders',
      'Was a master of siege warfare who had reduced countless fortresses to rubble',
      'Fought in the Siege of Terra as one of the Iron Warriors\' senior officers',
      'Represented the exhaustion and weariness that pervaded the Iron Warriors',
      'Died during the Siege of Terra in the grinding warfare that defined his career',
    ],
    relationships: [
      { characterName: 'Perturabo', relationship: 'Gene-Father', description: "Forrix served Perturabo with tired loyalty, following his Primarch into rebellion not from conviction but from the absence of alternatives." },
      { characterName: 'Warsmith Honsou', relationship: 'Predecessor', description: "Honsou represents the next generation of Iron Warriors — ambitious and savage where Forrix was weary and methodical." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'br-isador-akios',
    name: 'Isador Akios',
    title: 'Former Librarian of the Blood Ravens',
    factionId: 'chaos',
    subfaction: 'Blood Ravens',
    founding: 'Third Founding (suspected)',
    era: '41st Millennium',
    status: 'dead',
    description: "Gabriel Angelos's closest friend whose fall to Chaos corruption on Tartarus forced Angelos to kill him.",
    detailedBackground: `Isador Akios was a Librarian of the Blood Ravens and the closest friend and battle-brother of Gabriel Angelos. Their bond was forged across decades of shared service, and Akios's psychic abilities complemented Angelos's tactical leadership perfectly. Together, they had fought through countless campaigns, trusting each other implicitly.

That trust was shattered on the world of Tartarus. During the campaign against Ork and Chaos forces, Akios was gradually corrupted by the whispers of a Chaos artifact called the Maledictum. The corruption was insidious — it exploited Akios's desire to use every weapon available against the Chapter's enemies, twisting his good intentions into a path toward damnation. By the time Angelos recognized what was happening, Akios had fallen too far to be saved.

Angelos was forced to kill his closest friend — an act that haunted him for the rest of his career and shaped his unwavering opposition to Chaos corruption within the Blood Ravens. Akios's fall demonstrated that even the most noble intentions could be corrupted, and that the greatest threat often comes from within. His story is a cautionary tale that Angelos never forgot.`,
    notableDeeds: [
      'Was corrupted by the Maledictum artifact on Tartarus despite his good intentions',
      'Served as Gabriel Angelos\'s closest friend and most trusted battle-brother',
      'His fall to Chaos forced Angelos to kill him — a defining trauma of the Chapter Master\'s life',
      'Demonstrated that Chaos corruption can exploit even noble intentions',
      'His death shaped Angelos\'s lifelong crusade against internal corruption',
    ],
    relationships: [
      { characterName: 'Gabriel Angelos', relationship: 'Former Brother', description: "Akios and Angelos were inseparable brothers whose bond was destroyed by Chaos. Angelos's murder of his friend haunted him forever." },
      { characterName: 'Ahriman', relationship: 'Thematic Mirror', description: "Both Akios and Ahriman were Librarians whose pursuit of forbidden knowledge led to catastrophe — one personal, one Legion-wide." },
    ],
    imageUrl: '',
    category: 'librarian',
  },
  {
    id: 'nl-zso-sahaal',
    name: 'Zso Sahaal',
    title: 'First Captain of the Night Lords, The Talonmaster',
    factionId: 'chaos',
    subfaction: 'Night Lords',
    founding: 'First Founding',
    era: 'Horus Heresy, 41st Millennium',
    status: 'alive',
    description: "Konrad Curze's chosen heir who carries the Corona Nox — the Night Lords' crown — and seeks to reunite the shattered Legion.",
    detailedBackground: `Zso Sahaal was the First Captain of the Night Lords Legion and Konrad Curze's chosen successor. Before his assassination, Curze entrusted Sahaal with the Corona Nox — the crown of the Night Haunter — designating him as the rightful leader of the Night Lords. However, the corona was stolen during the chaos following Curze's death, and Sahaal was lost in the Warp for thousands of years.

When Sahaal finally emerged into the 41st Millennium, the Night Lords had fragmented into dozens of competing warbands, and the Corona Nox had passed through many hands. Sahaal embarked on a quest to recover the crown and reunite the Legion under his leadership — a quest that brought him into conflict with rival Night Lords, Imperial forces, and even other Chaos factions.

Sahaal's story is one of fallen nobility. He believes in Curze's original vision — terror as a tool of governance, not as an end in itself — and despises what the Night Lords have become. His quest to recover the Corona Nox is simultaneously a personal mission and an attempt to restore meaning to a Legion that has descended into purposeless savagery.`,
    notableDeeds: [
      'Was chosen by Konrad Curze as his successor and bearer of the Corona Nox',
      'Lost in the Warp for thousands of years before emerging in the 41st Millennium',
      'Sought to recover the Corona Nox and reunite the Night Lords Legion',
      'Fought against rival Night Lords, Imperials, and Chaos forces in pursuit of the crown',
      'Represents the Night Lords\' fallen nobility and original purpose',
    ],
    relationships: [
      { characterName: 'Konrad Curze', relationship: 'Gene-Father', description: "Curze chose Sahaal as his heir, the only Night Lord the Primarch trusted with his crown and his vision for the Legion." },
      { characterName: 'Talos', relationship: 'Rival', description: "Both Sahaal and Talos sought to restore meaning to the Night Lords, though their methods and philosophies differed." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'um-marius-gage',
    name: 'Marius Gage',
    title: 'First Chapter Master of the Ultramarines',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'dead',
    description: "The First Chapter Master of the Ultramarines who held the Legion together during the Battle of Calth when Guilliman was separated from his sons.",
    detailedBackground: `Marius Gage was the First Chapter Master of the Ultramarines — effectively Guilliman's second-in-command and the most senior officer after the Primarch himself. His role became critical during the Battle of Calth, when the Word Bearers launched a devastating surprise attack on the Ultramarines mustering ground, separating Guilliman from much of his Legion.

During the battle, Gage held the Ultramarines together through the chaos of betrayal, organizing defenses, coordinating counter-attacks, and maintaining the command structure that Guilliman had built. His leadership in the underground war of Calth — fought in the caverns beneath the shattered world after the surface became uninhabitable — was essential to the Ultramarines' survival. He proved that Guilliman's systems worked even when the Primarch himself was absent.

Gage embodied the best qualities of the Ultramarines: disciplined, versatile, loyal, and capable of independent command. His legacy shaped the Chapter Master tradition that Calgar would later inherit — the understanding that the Chapter Master must be able to carry the Chapter alone when the Primarch cannot.`,
    notableDeeds: [
      'Served as First Chapter Master of the Ultramarines, Guilliman\'s second-in-command',
      'Held the Legion together during the devastating surprise attack at the Battle of Calth',
      'Led the underground war beneath Calth when the surface became uninhabitable',
      'Demonstrated that Guilliman\'s command systems functioned even without the Primarch',
      'His leadership tradition shaped the Chapter Master role for ten thousand years',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Gene-Father', description: "Gage was Guilliman's most trusted officer, proving that the Ultramarines' systems of command could function even when the Primarch was absent." },
      { characterName: 'Marneus Calgar', relationship: 'Predecessor', description: "Calgar inherited the Chapter Master tradition that Gage helped establish, carrying its principles across millennia." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'ae-iyanna-arienal',
    name: 'Iyanna Arienal',
    title: 'Spiritseer of Craftworld Iyanden',
    factionId: 'eldar',
    subfaction: 'Craftworld Iyanden',
    era: '41st Millennium',
    status: 'alive',
    description: "Iyanden's most powerful Spiritseer who communes with the dead and leads the Wraithbone armies of the dying Craftworld.",
    detailedBackground: `Iyanna Arienal is the most powerful Spiritseer of Craftworld Iyanden — a Craftworld that was nearly destroyed by Hive Fleet Kraken and now relies heavily on its dead to fight its battles. Spiritseers are psykers who can communicate with the spirits of the dead stored in Infinity Circuits and spirit stones, and Iyanna's abilities in this regard are unmatched among the Aeldari.

Iyanden's devastating losses to the Tyranids forced the Craftworld to take the extraordinary step of awakening its dead en masse — placing spirit stones into Wraithguard and Wraithlord constructs to create an army of the dead. Iyanna serves as the primary conduit between the living and the dead, guiding the Wraithbone constructs with her psychic abilities and ensuring the spirits within them retain enough consciousness to fight effectively.

Iyanna is also an adherent of the Ynnari philosophy, believing that Ynnead — the god of the dead — may hold the key to restoring Iyanden to its former glory. Her dual role as Spiritseer and Ynnari sympathizer places her at the intersection of the Aeldari's past and its possible future, making her one of the most politically significant figures on Iyanden.`,
    notableDeeds: [
      'Serves as the most powerful Spiritseer on Craftworld Iyanden',
      'Guides the Wraithbone armies of the dead in defense of the dying Craftworld',
      'Communicates with the spirits stored in Infinity Circuits and spirit stones',
      'Sympathizes with the Ynnari movement, seeing hope in the god of the dead',
      'Led Iyanden\'s forces in numerous engagements after the Tyranid devastation',
    ],
    relationships: [
      { characterName: 'Yvraine', relationship: 'Ally', description: "Iyanna's Ynnari sympathies create a natural alliance with Yvraine, as both believe the Aeldari god of death may hold the key to their species' salvation." },
      { characterName: 'Eldrad Ulthran', relationship: 'Peer', description: "Eldrad's schemes often affect Iyanden's fate. Iyanna respects his power but questions whether Ulthwé's interests truly align with Iyanden's survival." },
    ],
    imageUrl: '',
    category: 'other',
  },
  {
    id: 'ae-prince-yriel',
    name: 'Prince Yriel',
    title: 'Autarch of Iyanden, Admiral of the Eldritch Raiders',
    factionId: 'eldar',
    subfaction: 'Craftworld Iyanden',
    era: '41st Millennium',
    status: 'alive',
    description: "An exiled Autarch who returned to save Iyanden from the Tyranids, wielding a cursed spear that is slowly killing him.",
    detailedBackground: `Prince Yriel is the most renowned warrior of Craftworld Iyanden — an Autarch of extraordinary martial skill who was exiled for his arrogance, became a Corsair admiral, and then returned to save his Craftworld from destruction. His story is one of pride, redemption, and sacrifice, told through the lens of a warrior who wields a weapon that is slowly consuming his life.

Yriel was exiled from Iyanden after his arrogant tactics, while ultimately successful, risked the Craftworld's safety. He became the admiral of the Eldritch Raiders, a Corsair fleet that preyed upon the enemies of the Aeldari. When Hive Fleet Kraken descended upon Iyanden and the Craftworld faced total destruction, Yriel returned unbidden, leading his Corsairs in the decisive counter-attack that broke the Tyranid swarm.

In the darkest moment of the battle, Yriel drew the Spear of Twilight from the shrine of Ulthanash — a cursed weapon of immense power that slowly drains the life force of its wielder. With the spear, he single-handedly destroyed the Tyranid hive node coordinating the invasion. Iyanden was saved, but Yriel is now bound to the spear, its curse slowly killing him even as it grants him the power to defend his people.`,
    notableDeeds: [
      'Returned from exile to save Craftworld Iyanden from Hive Fleet Kraken',
      'Drew the Spear of Twilight, a cursed weapon that is slowly killing him',
      'Single-handedly destroyed the Tyranid hive node coordinating the Iyanden invasion',
      'Served as Admiral of the Eldritch Raiders Corsair fleet',
      'His sacrifice embodies the Aeldari tragedy — victory always comes at a terrible cost',
    ],
    relationships: [
      { characterName: 'Iyanna Arienal', relationship: 'Ally', description: "Yriel and Iyanna are Iyanden's foremost defenders — he through martial prowess, she through spiritual communion with the dead." },
      { characterName: 'Eldrad Ulthran', relationship: 'Distant Kin', description: "As one of the most prominent Aeldari warriors alive, Yriel's fate matters to Eldrad's plans for the entire species." },
    ],
    imageUrl: '',
    category: 'other',
  },
  {
    id: 'if-vorn-hagen',
    name: 'Vorn Hagen',
    title: 'Chapter Master of the Imperial Fists (former)',
    factionId: 'imperium',
    subfaction: 'Imperial Fists',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'dead',
    description: "A former Chapter Master of the Imperial Fists who led the Chapter through significant campaigns of the 41st Millennium.",
    detailedBackground: `Vorn Hagen served as Chapter Master of the Imperial Fists during a pivotal era of the 41st Millennium. His leadership continued the stoic traditions established by Rogal Dorn, emphasizing defense, fortification, and the endurance that defines the sons of the Praetorian. Under Hagen's command, the Imperial Fists maintained their role as the primary defenders of Terra and its surrounding systems.

Hagen's command was characterized by the same unyielding determination that marks all Imperial Fists Chapter Masters. He oversaw the defense of multiple star systems, coordinated with other Chapters in joint operations, and maintained the Imperial Fists' presence as one of the Imperium's most strategically important Chapters. His tactical approach favored defensive operations and methodical counter-offensives — classic Imperial Fists doctrine.

His legacy, like that of many Chapter Masters, is measured not in dramatic victories but in the steady, reliable defense of the Emperor's domain. The Imperial Fists under Hagen held the line, maintained their traditions, and ensured that the Chapter's strength was preserved for the challenges to come.`,
    notableDeeds: [
      'Led the Imperial Fists as Chapter Master during a pivotal era',
      'Maintained the Chapter\'s role as primary defenders of Terra',
      'Oversaw multiple defensive campaigns in keeping with Imperial Fists doctrine',
      'Preserved the Chapter\'s traditions and strength for future generations',
      'Coordinated with other Chapters in joint defensive operations',
    ],
    relationships: [
      { characterName: 'Rogal Dorn', relationship: 'Gene-Father', description: "Hagen carried Dorn's legacy of defense and endurance, maintaining the stoic traditions the Primarch established." },
      { characterName: 'Darnath Lysander', relationship: 'Subordinate', description: "Lysander served as First Captain under Hagen, their combined leadership maintaining the Imperial Fists' effectiveness." },
    ],
    imageUrl: '',
    category: 'chapter_master',
  },
  {
    id: 'sw-arjac-rockfist',
    name: 'Arjac Rockfist',
    title: 'Champion of the Kingsguard, The Man-Mountain',
    factionId: 'imperium',
    subfaction: 'Space Wolves',
    founding: 'First Founding',
    era: '41st Millennium',
    status: 'alive',
    description: "Logan Grimnar's personal champion, a massive warrior who fights with a thunder hammer and storm shield.",
    detailedBackground: `Arjac Rockfist is the Champion of the Kingsguard — the personal bodyguard of Great Wolf Logan Grimnar — and one of the most physically imposing Space Marines in the Imperium. Even among the superhuman warriors of the Space Wolves, Arjac is enormous, his frame packed with muscle that seems to exceed even the genetic enhancement of Astartes physiology. He fights with Foehammer, a mighty thunder hammer, and a storm shield that has turned aside attacks that would have killed lesser warriors.

Before his elevation to the Kingsguard, Arjac was a blacksmith on Fenris — a tradition that connects him to the Chapter's cultural roots. His skill at the forge translated into devastating prowess in combat, his hammer-blows carrying the same precision and power that he once used to shape iron. He was elevated to the Kingsguard after a feat of extraordinary valor that caught Grimnar's attention, and he has served as the Great Wolf's champion ever since.

Arjac embodies the Space Wolves' ideal of the noble warrior — humble in origin, fierce in battle, and absolutely loyal to his lord. His presence at Grimnar's side is a statement of intent: anyone who threatens the Great Wolf must first get through the Man-Mountain, and no one has yet succeeded.`,
    notableDeeds: [
      'Serves as Champion of the Kingsguard, Logan Grimnar\'s personal bodyguard',
      'Was a blacksmith before becoming one of the most feared warriors in the Chapter',
      'Wields Foehammer, a thunder hammer of devastating power',
      'His massive physique exceeds even normal Astartes enhancement',
      'Has never been defeated while defending the Great Wolf',
    ],
    relationships: [
      { characterName: 'Logan Grimnar', relationship: 'Superior', description: "Arjac serves as Grimnar's personal champion, his loyalty to the Great Wolf absolute and his presence a guarantee of the Old Wolf's safety." },
      { characterName: 'Ragnar Blackmane', relationship: 'Brother', description: "Arjac and Ragnar represent different aspects of the Space Wolves — Arjac the immovable defender, Ragnar the unstoppable attacker." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'um-aeonid-thiel',
    name: 'Aeonid Thiel',
    title: 'Sergeant of the Ultramarines, The Red-Marked',
    factionId: 'imperium',
    subfaction: 'Ultramarines',
    founding: 'First Founding',
    era: 'Great Crusade, Horus Heresy',
    status: 'unknown',
    description: "The Ultramarines sergeant who was censured for planning how to fight Space Marines — then proved prophetically right at Calth.",
    detailedBackground: `Aeonid Thiel was a Sergeant of the Ultramarines during the Great Crusade who was marked for censure by his superiors for an unusual transgression: he had been secretly developing tactical doctrines for fighting Space Marines. In a galaxy where Space Marine fought alongside Space Marine and the idea of Astartes-on-Astartes warfare was considered unthinkable heresy, Thiel's preparations were viewed as dangerously subversive.

When the Word Bearers attacked at the Battle of Calth, Thiel's heretical preparations became the most valuable tactical resource in the Ultramarines' arsenal. His doctrines for fighting Space Marines — developed in secret under threat of punishment — saved thousands of lives and provided the framework for the Ultramarines' defense. Guilliman himself recognized Thiel's foresight, and the red helm that had marked him for censure was transformed into a badge of honor.

Thiel's story embodies one of the Heresy's central themes: that the unthinkable must be thought, and that those who prepare for the worst are the only ones who survive it. His red-marked helm became the model for the Ultramarines' tradition of marking sergeants with red helmets — a tradition carried on in his honor for ten thousand years.`,
    notableDeeds: [
      'Developed tactical doctrines for fighting Space Marines before the Heresy proved him right',
      'Was censured for his unthinkable preparations, then vindicated at the Battle of Calth',
      'His red censure helm became the model for the Ultramarines\' sergeant tradition',
      'Saved thousands of lives at Calth through his preparations for Astartes-on-Astartes warfare',
      'Was recognized by Guilliman himself for his prophetic foresight',
    ],
    relationships: [
      { characterName: 'Roboute Guilliman', relationship: 'Gene-Father', description: "Guilliman transformed Thiel's censure into commendation, recognizing that thinking the unthinkable had saved the Legion." },
      { characterName: 'Marius Gage', relationship: 'Superior', description: "Gage led the Ultramarines at Calth alongside Thiel, both proving that the Chapter's best warriors could adapt to the unimaginable." },
    ],
    imageUrl: '',
    category: 'other',
  },

  // ============================================================
  // FINAL CHARACTERS
  // ============================================================
  {
    id: 'sb-canoness-veridyan',
    name: 'Canoness Veridyan',
    title: 'Canoness of the Order of Our Martyred Lady',
    factionId: 'imperium',
    subfaction: 'Adepta Sororitas',
    era: '41st Millennium',
    status: 'alive',
    description: "A Canoness of the Order of Our Martyred Lady, a veteran leader of the Adepta Sororitas on the front lines of the Era Indomitus.",
    detailedBackground: `Canoness Veridyan is a senior commander of the Order of Our Martyred Lady — one of the six major Orders Militant of the Adepta Sororitas. She has led her Order through numerous campaigns against heretics, xenos, and daemons, her faith serving as both her shield and her weapon. The Order of Our Martyred Lady is known for its particular ferocity in battle, channeling grief and righteous anger into devastating assaults.

Veridyan exemplifies the Adepta Sororitas at their finest: a warrior of unshakable faith, tactical competence, and a personal courage that inspires those around her. She wields blessed weapons and wears power armor consecrated by the Ecclesiarchy, and her presence on the battlefield serves as a rallying point for Imperial forces. Unlike Space Marines, the Sisters of Battle are unaugmented humans — their achievements are born entirely from faith, training, and determination.

In the Era Indomitus, Veridyan has led her forces against the increased daemonic incursions spawned by the Great Rift. The Adepta Sororitas' role has grown more critical than ever, their faith-based abilities proving effective against Warp-spawned horrors in ways that conventional weapons cannot match. Veridyan stands at the forefront of this holy war.`,
    notableDeeds: [
      'Serves as a Canoness of the Order of Our Martyred Lady',
      'Led her Order through numerous campaigns against heretics, xenos, and daemons',
      'Fights on the front lines of the Era Indomitus against increased daemonic incursions',
      'Exemplifies the Adepta Sororitas\' combination of faith and martial prowess',
      'Her presence on the battlefield serves as a rallying point for Imperial forces',
    ],
    relationships: [
      { characterName: 'Saint Celestine', relationship: 'Icon', description: "Celestine is a Living Saint whose example inspires all Sisters of Battle. Veridyan fights to be worthy of the miracles Celestine embodies." },
      { characterName: 'Ephrael Stern', relationship: 'Sister', description: "Both serve the Adepta Sororitas in different capacities — Veridyan through conventional command, Stern through miraculous power." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'ch-kugath',
    name: "Ku'Gath Plaguefather",
    title: 'Great Unclean One, Plaguefather of Nurgle',
    factionId: 'chaos',
    subfaction: 'Daemons of Nurgle',
    era: 'Immemorial, 41st Millennium',
    status: 'daemon',
    description: "A Great Unclean One obsessed with recreating the original Plague of Nurgle, forever experimenting on captured mortals.",
    detailedBackground: `Ku'Gath Plaguefather is one of the most powerful Great Unclean Ones in Nurgle's Garden — a greater daemon of immense size and revolting aspect whose obsession is the recreation of the perfect plague. According to daemonic legend, Ku'Gath was born from a single drop of the original Nurgle's Rot that fell from the Plague God's own cauldron, making him unique among Nurgle's servants.

As the smallest and most insignificant of nurglings, Ku'Gath inadvertently consumed the most perfect disease ever created when he tumbled into Nurgle's cauldron. Rather than being destroyed, he was transformed — swelling into a Great Unclean One of enormous power. But the original plague was lost in his transformation, and Ku'Gath has spent eternity trying to recreate it, experimenting on captured mortals and mixing foul concoctions in a desperate attempt to replicate what he accidentally consumed.

Ku'Gath's experiments have produced some of the most devastating plagues in the galaxy, each one a failed attempt to recreate the original that nonetheless brings misery to billions. He is deployed by Nurgle when worlds must be overwhelmed by disease, his presence heralding epidemics of staggering lethality. Despite his horrific nature, there is something almost tragic about his quest — an eternity spent trying to recreate a moment of accidental perfection.`,
    notableDeeds: [
      'Born from a drop of the original Nurgle\'s Rot, making him unique among daemons',
      'Endlessly experiments to recreate the perfect plague, producing devastating diseases',
      'Commands legions of nurglings and plague daemons in Nurgle\'s campaigns',
      'His plagues have devastated worlds across the galaxy',
      'Deployed by Nurgle when worlds must be overwhelmed by epidemic disease',
    ],
    relationships: [
      { characterName: 'Mortarion', relationship: 'Ally', description: "Ku'Gath and Mortarion serve the same patron, though the Daemon Primarch's hatred of his servitude contrasts with Ku'Gath's enthusiastic devotion." },
      { characterName: 'Typhus', relationship: 'Ally', description: "Typhus and Ku'Gath share a dedication to spreading Nurgle's plagues, their complementary abilities making them a devastating combination." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'ch-nkari',
    name: "N'Kari",
    title: 'Keeper of Secrets, The Arch-Tempter, Daemon of Slaanesh',
    factionId: 'chaos',
    subfaction: 'Daemons of Slaanesh',
    era: 'Immemorial, 41st Millennium',
    status: 'daemon',
    description: "A powerful Keeper of Secrets who has warred against the Aeldari since the Fall, obsessed with consuming Aeldari souls.",
    detailedBackground: `N'Kari is one of the most powerful Keepers of Secrets — the greater daemons of Slaanesh — and has been a particular nemesis of the Aeldari since the Fall of their civilization. When the Aeldari Empire collapsed in an orgy of decadence that birthed Slaanesh, N'Kari was among the first daemons to manifest, gorging on the souls of the dying species. Since that day, the daemon has been obsessed with consuming Aeldari souls.

N'Kari has invaded Craftworlds on multiple occasions, each attack driven by an insatiable hunger for the Aeldari's bright, potent souls. The daemon views the surviving Aeldari as unfinished meals — souls that escaped Slaanesh's grasp during the Fall and must be collected. This obsession has brought N'Kari into conflict with the greatest Aeldari warriors across millennia, each encounter adding to the daemon's legend and the Aeldari's fear.

As a Keeper of Secrets, N'Kari combines devastating combat ability with psychic seduction and manipulation. The daemon can turn enemies against each other through whispered promises, exploit hidden desires, and fight with a speed and grace that mirrors the Aeldari's own martial traditions — a cruel mockery of the species it seeks to consume.`,
    notableDeeds: [
      'Has warred against the Aeldari since the Fall of their civilization',
      'Invaded multiple Craftworlds seeking to consume Aeldari souls',
      'Is one of the most powerful Keepers of Secrets in Slaanesh\'s service',
      'Combines devastating combat ability with psychic seduction and manipulation',
      'Views the surviving Aeldari as unfinished meals from the Fall',
    ],
    relationships: [
      { characterName: 'Eldrad Ulthran', relationship: 'Nemesis', description: "N'Kari has targeted the Aeldari repeatedly, making the daemon a personal enemy of the species' greatest defender." },
      { characterName: 'Fulgrim', relationship: 'Patron\'s Champion', description: "Both N'Kari and Fulgrim serve Slaanesh, though the daemon's interests are focused on consuming Aeldari souls rather than mortal conquest." },
    ],
    imageUrl: '',
    category: 'daemon_prince',
  },
  {
    id: 'ork-ufthak',
    name: 'Ufthak Blackhawk',
    title: 'Ork Nob of the Goffs',
    factionId: 'orks',
    subfaction: 'Goffs',
    era: '41st Millennium',
    status: 'alive',
    description: "A Goff Nob whose adventures provide a rare Ork-perspective view of the galaxy, revealing the greenskins' unique philosophy of life and war.",
    detailedBackground: `Ufthak Blackhawk is a Goff Nob — an Ork warrior of above-average size and cunning — whose adventures across the galaxy provide one of the rare glimpses into how Orks perceive the universe. Through Ufthak's eyes, the grim darkness of the far future becomes something almost absurdly entertaining: every crisis is an opportunity for a good fight, every enemy is a chance to prove yourself, and the fundamental question of existence is simply 'Can I krump it?'

Ufthak's career has taken him through encounters with Space Marines, Chaos forces, Tyranids, and fellow Orks, each one viewed through the uniquely optimistic lens of Ork psychology. Where humans see horror and despair, Ufthak sees excitement and challenge. Where other species are traumatized by war, Orks are energized by it. Ufthak's perspective is a reminder that the galaxy's most successful species may be the ones who genuinely enjoy what it has to offer.

Despite being 'just' a Nob, Ufthak's adventures reveal the depth of Ork culture — their rough democracy of violence, their instinctive understanding of mechanics and warfare, and their peculiar form of humor. He represents the common Ork warrior, and through him, the greenskin race becomes something more than monsters — they become the galaxy's most terrifying optimists.`,
    notableDeeds: [
      'A Goff Nob whose adventures provide rare Ork-perspective insight into the galaxy',
      'Has fought Space Marines, Chaos forces, Tyranids, and rival Orks',
      'Represents the common Ork warrior\'s perspective on the galaxy\'s horrors',
      'Demonstrates the Ork philosophy that every crisis is an opportunity for a good fight',
      'Reveals the depth of Ork culture beyond simple brutality',
    ],
    relationships: [
      { characterName: 'Ghazghkull Mag Uruk Thraka', relationship: 'Distant Superior', description: "Ufthak serves within the vast Ork hierarchy beneath Ghazghkull's Waaagh!, representing the countless Nobs and Boyz who make up the greenskin masses." },
      { characterName: 'Sebastian Yarrick', relationship: 'Enemy Species', description: "Ufthak and warriors like him are the rank-and-file Orks that heroes like Yarrick have fought against for decades." },
    ],
    imageUrl: '',
    category: 'champion',
  },
  {
    id: 'tau-aunshi',
    name: "Aun'Shi",
    title: "Ethereal of the T'au Empire, The Blade Master",
    factionId: 'tau',
    subfaction: "T'au Empire",
    era: '41st Millennium',
    status: 'alive',
    description: "The only warrior-Ethereal in T'au history, a master of the honour blade who fights on the front lines alongside Fire Warriors.",
    detailedBackground: `Aun'Shi is unique among the Ethereal caste — while other Ethereals lead from behind the lines, projecting their calming influence across the battlefield, Aun'Shi fights on the front lines with an honour blade, engaging enemies in close combat with a skill that rivals the finest Fire Caste warriors. This behavior is unprecedented and deeply disturbing to conventional T'au society.

Ethereals are the ruling caste of the T'au Empire, revered as near-divine leaders whose presence inspires absolute loyalty. They are not supposed to be warriors. Yet Aun'Shi has proven himself time and again in combat, his mastery of the honour blade so complete that he has defeated Ork Warbosses and human champions in single combat — feats that should be impossible for a member of the physically weakest T'au caste.

Aun'Shi's warrior nature raises uncomfortable questions about the Ethereal caste. Are they truly the peaceful philosopher-kings they present themselves as, or do they possess hidden capabilities that they normally suppress? Aun'Shi offers no explanations, merely continuing to lead from the front with a serenity that makes his killing strokes all the more unsettling.`,
    notableDeeds: [
      'The only warrior-Ethereal in T\'au history, fighting with an honour blade',
      'Defeated Ork Warbosses and human champions in single combat',
      'Fights on the front lines alongside Fire Warriors, defying Ethereal convention',
      'Demonstrates that Ethereals may possess hidden capabilities beyond their public role',
      'His mastery of the honour blade is unmatched in the T\'au Empire',
    ],
    relationships: [
      { characterName: "Aun'Va", relationship: 'Peer', description: "Aun'Shi's warrior nature contrasts sharply with Aun'Va's political leadership, representing different expressions of Ethereal authority." },
      { characterName: 'Commander Farsight', relationship: 'Philosophical Mirror', description: "Both Aun'Shi and Farsight defy T'au conventions — one an Ethereal who fights, the other a warrior who thinks independently." },
    ],
    imageUrl: '',
    category: 'ethereal',
  },
];

export const characterLibrary = characters;

export function searchCharacters(query: string): Character[] {
  const q = query.toLowerCase();
  return characters.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.title.toLowerCase().includes(q) ||
    c.subfaction?.toLowerCase().includes(q) ||
    c.founding?.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.detailedBackground.toLowerCase().includes(q)
  );
}

export const factionDisplayNames: Record<string, string> = {
  imperium: 'Imperium of Man',
  chaos: 'Chaos',
  orks: 'Orks',
  eldar: 'Aeldari',
  tau: "T'au Empire",
  necrons: 'Necrons',
  tyranids: 'Tyranids',
  dark_eldar: 'Drukhari',
};
