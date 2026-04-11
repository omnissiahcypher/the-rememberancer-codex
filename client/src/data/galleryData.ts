export interface GalleryArtwork {
  id: string;
  title: string;
  artist: string;
  isOfficial: boolean;
  description: string;
  imageUrl: string;
  category: "battle" | "portrait" | "landscape" | "fleet" | "horror" | "heroic" | "tragic";
  era?: string;
}

export const galleryArtworks: GalleryArtwork[] = [
  // ── PORTRAITS ─────────────────────────────────────────────────────────────
  {
    id: "sanguinius-great-angel",
    title: "The Great Angel",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "Sanguinius, Primarch of the Blood Angels, is depicted in his full radiant glory — alabaster wings spread wide, a halo of golden light crowning a face of terrible beauty. He stands as the embodiment of the Emperor's ideal, a demigod who carried within him both the grace of an angel and the weight of a cursed bloodline. His melancholy gaze already seems to look toward his fate at the hands of Horus, making this portrait one of the most haunting images in the Heresy canon.",
    imageUrl: "/images/gallery/Sanguinius.webp",
    category: "portrait",
    era: "Horus Heresy",
  },
  {
    id: "horus-lupercal-portrait",
    title: "Horus Lupercal, Warmaster",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Warmaster Horus stares out from the canvas with a warrior-king's commanding presence, his Legion's Eye of Horus symbol gleaming on his brow. Clad in the Terminator plate of the Sons of Horus, his expression mingles charisma with the shadow of corruption slowly consuming his soul. This is Horus at the apex of his power — the most beloved of the Emperor's sons, poised on the knife-edge between salvation and damnation.",
    imageUrl: "/images/gallery/Horus-Lupercal.webp",
    category: "portrait",
    era: "Horus Heresy",
  },
  {
    id: "lion-el-jonson-portrait",
    title: "The Lion Returned",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "Lion El'Jonson, Primarch of the Dark Angels and the First, is rendered in brooding magnificence — his dark armour engraved with the iconography of Caliban, his Lion Sword and Fealty sheathed at his sides. Returned from ten thousand years of mystic sleep in the Rock, the Lion's eyes carry the cold judgment of a being who has witnessed the whole span of the Heresy's aftermath. The painting conveys both authority and enigma, for the secrets he keeps are darker than the void.",
    imageUrl: "/images/gallery/Lion-ElJonson-3.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "magnus-the-red-portrait",
    title: "Magnus the Red, the Crimson King",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Cyclops Primarch of the Thousand Sons looms in a blaze of psychic fire, his single eye blazing with the light of the Empyrean. Magnus towers over the mortal world, his skin the colour of fresh blood, robes and scrolls of forbidden knowledge swirling about him in a warp-born gale. His is a tragedy of hubris: the most gifted sorcerer among the Primarchs, condemned to damnation by the very knowledge he sought to wield for Humanity's salvation.",
    imageUrl: "/images/gallery/Magnus-the-Red-1.webp",
    category: "portrait",
    era: "Horus Heresy",
  },
  {
    id: "roboute-guilliman-portrait",
    title: "Roboute Guilliman, Lord of Ultramar",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Primarch of the Ultramarines is depicted in gleaming blue Armour of Fate, bearing the Hand of Dominion and the Sword of the Emperor — equal symbols of conquest and governance. Guilliman's expression is stern but tempered by the weight of his role as Lord Commander of the Imperium, regent in all but name to a dying god. Resurrected by miracle and duty after ten millennia of death, he carries the impossible burden of saving a civilisation he no longer fully recognises.",
    imageUrl: "/images/gallery/Roboute-Guilliman-2.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "mortarion-portrait",
    title: "Mortarion, Daemon Primarch of Nurgle",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Death Lord of the Death Guard materialises from a miasma of plague-ridden fog, his enormous scythe Silence resting in one skeletal hand and his bell Phosphex tolling a silent death-knell. His once-grey armour is crusted with the gifts of Grandfather Nurgle, corroded and pitted but utterly indestructible, as enduring as rot itself. Mortarion's hollow eyes hold no cruelty — only the cold patience of one who knows that all things must decay, that the Imperium itself is merely dying slowly.",
    imageUrl: "/images/gallery/Mortarion-1.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "angron-red-angel",
    title: "Angron, the Red Angel",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "Angron, Daemon Primarch of the World Eaters, is depicted mid-cataclysm: a towering engine of muscle and Chaos-forged brass, his axes screaming for skulls, his twelve wings of midnight membrane blotting out the sky behind him. The Butcher's Nails embedded in his skull glow as they did in life, a permanent torment that transmuted anguish into murderous fury on a galactic scale. There is no thought in those eyes — only the endless red hunger the Emperor condemned him to by lifting him from the slave-fighters' arena.",
    imageUrl: "/images/gallery/Angron.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "konrad-curze-night-haunter",
    title: "Konrad Curze, the Night Haunter",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Primarch of the Night Lords crouches in the dark like a shadow given flesh, his lightning claws extended and eyes burning with a prophet's mad certainty. Konrad Curze's visions of the future drove him to become the very monster he predicted, a murderer who believed terror was the only honest currency of control. This portrait captures the essence of his tragedy: a figure who saw clearly and was destroyed utterly by what he saw.",
    imageUrl: "/images/gallery/Konrad-Curze.webp",
    category: "portrait",
    era: "Horus Heresy",
  },
  {
    id: "abaddon-despoiler-portrait",
    title: "Abaddon the Despoiler",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Warmaster of Chaos Undivided stands wreathed in the power of all four dark gods, Drach'nyen blazing in one hand and the talon of Horus crackling in the other. His Chaos Space Marine armour is a monument to ten millennia of war, decorated with the trophies of a hundred Crusades and Black Crusades against the Imperium he once served. Abaddon alone united the fractious Traitor Legions and shattered the Cadian Gate, bringing the Imperium closer to the edge of extinction than any other being in the Long War.",
    imageUrl: "/images/gallery/Abaddon-the-Despoiler.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "eldrad-ulthran-portrait",
    title: "Eldrad Ulthran, High Farseer of Ulthwé",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "Eldrad stands amidst the fractal light of his rune-cast prescience, his ancient witchblade shimmering with ten thousand years of psychic mastery. The oldest and most powerful Farseer alive, he has played the Great Game of fate across a span of time that dwarfs entire human civilisations, manipulating enemies and allies alike in his pursuit of Aeldari survival. His alien eyes hold the quiet tragedy of a species in twilight, fighting not to conquer but simply to endure.",
    imageUrl: "/images/gallery/Eldrad-Ulthran.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "ghazghkull-thraka-portrait",
    title: "Ghazghkull Mag Uruk Thraka",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Prophet of Gork and Mork stands in a pose of absolute, bellowing confidence, his mega-armour dented and scorched from a thousand battlefields, a skull-filled power klaw raised to the sky. Ghazghkull is more than a Warboss — he is the living embodiment of Ork martial theology, a vessel for the Waaagh! energy of billions of greenskins who believe, fanatically, that he was chosen by their divine gods to conquer the galaxy. The two great wars of Armageddon bear his name.",
    imageUrl: "/images/gallery/Ghazghkull-Mag-Uruk-Thraka.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "szarekh-silent-king-portrait",
    title: "Szarekh, the Silent King",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Silent King — last of the Triarch Praetorians, monarch of all Necronkind — regards the viewer with the absolute stillness of a being who has endured sixty million years of exile and returned to find his tomb-empire in chaos. His golden-and-bone carapace is engraved with the dynastic seals of every Necron house, and the living metal of his form carries a cold magnificence no flesh-born king could aspire to. He has seen empires older than the stars rise and fall, and he has returned with a terrible purpose.",
    imageUrl: "/images/gallery/Szarekh-The-Silent-King.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "typhus-herald-nurgle",
    title: "Typhus, Herald of Nurgle",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "The Host of the Destroyer Hive advances through a curtain of diseased flies and pestilential fog, his Manreaper scythe trailing plague-light, his Terminator armour consumed and reborn as a living hive of decay. Typhus is the first and greatest of Mortarion's champions, whose embrace of Nurgle's gifts was so total that his body became a mobile plague-vector capable of infecting entire worlds. His expression — if the ruined mass of his face can be called an expression — is one of serene, paternal cruelty.",
    imageUrl: "/images/gallery/Typhus.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "saint-celestine-portrait",
    title: "Saint Celestine, the Living Saint",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "Celestine blazes in the radiance of the Emperor's divine favour, her wings of golden light unfurled, the Ardent Blade levelled at the enemies of Mankind. She has died more times than memory can count and been resurrected each time by a miracle the Ecclesiarchy attributes to the Emperor himself, making her the most potent symbol of faith that the Sisters of Battle possess. No defender of the Imperium stands taller in the hearts of the faithful than the Living Saint.",
    imageUrl: "/images/gallery/Saint-Celestine.webp",
    category: "heroic",
    era: "41st Millennium",
  },

  // ── BATTLE ────────────────────────────────────────────────────────────────
  {
    id: "death-of-sanguinius-throne-room",
    title: "The Death of Sanguinius",
    artist: "Games Workshop",
    isOfficial: true,
    description:
      "In the throne room of the Vengeful Spirit, Sanguinius — broken, bloodied but unbowed — faces Horus in the final terrible confrontation of the Siege of Terra. His wings are shredded, his armour cracked, yet the Great Angel stands defiant before the monstrous form of his corrupted brother, knowing full well he will die and knowing just as well that his death will be the crack that lets the Emperor's killing blow land. This is the single most lamented moment in the Horus Heresy: the murder of the most beloved of the Primarchs.",
    imageUrl: "/images/gallery/Death-of-Sanguinius.webp",
    category: "tragic",
    era: "Horus Heresy",
  },
  {
    id: "horus-heresy-final-duel",
    title: "The Horus Heresy — End of an Age",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A sweeping panoramic depiction of the Siege of Terra at its apocalyptic climax: the walls of the Emperor's Palace crumbling under assault from eight Traitor Legions, the sky above split between lightning and warp-fire, loyalist and traitor Astartes locked in the last desperate battle for the soul of the Imperium. The scale of the carnage is staggering — tens of millions of souls burning in a single afternoon — rendered with the kind of operatic grandeur the Horus Heresy has always demanded.",
    imageUrl: "/images/gallery/Horus-Heresy.webp",
    category: "battle",
    era: "Horus Heresy",
  },
  {
    id: "drop-site-massacre-isstvan",
    title: "The Drop Site Massacre — Isstvan V",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The black volcanic plains of Isstvan V are carpeted in the dead of the Iron Hands, Raven Guard, and Salamanders as eight Traitor Legions close in from every direction. Ferrus Manus lies decapitated, Vulkan is captured, Corax escapes with a fraction of his Legion — the greatest betrayal in the history of the Astartes rendered in horrifying detail. This is the moment the Horus Heresy ceased to be a war the Loyalists could win by conventional means.",
    imageUrl: "/images/gallery/Death-Guard-vs-Ultramarine.webp",
    category: "battle",
    era: "Horus Heresy",
  },
  {
    id: "ferrus-manus-last-stand",
    title: "The Death of Ferrus Manus",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Ferrus Manus, the Iron Hands Primarch whose hands were of living silver, charges into Fulgrim in a rage that overrides every tactical instinct — the last and fatal mistake of the most straightforward of the Emperor's sons. The Isstvan V massacre unfolds behind him in smoke and screaming gunfire, yet this isolated duel is the hinge upon which the tragedy turns. Horus had orchestrated everything to end here, with a brother's blade in a brother's throat.",
    imageUrl: "/images/gallery/Ferrus-Manus.webp",
    category: "tragic",
    era: "Horus Heresy",
  },
  {
    id: "world-eaters-khorne-berserkers",
    title: "Blood for the Blood God",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The World Eaters in full Khorne-blessed frenzy storm an Imperial fortification, their chainaxes rising and falling in unison, the Butcher's Nails driving them beyond pain or reason into a state of pure, divine slaughter. The ochre-and-crimson armour of Angron's Legion is barely visible beneath the gore, and the air above the battlefield swirls with the invisible presence of the Blood God's favour. Every World Eater in this image has given away their soul, and not one of them would want it back.",
    imageUrl: "/images/gallery/World-Eaters.webp",
    category: "battle",
    era: "41st Millennium",
  },
  {
    id: "abaddon-assault-cadia",
    title: "The Assault on Cadia",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Abaddon leads the Thirteenth Black Crusade against the Fortress World of Cadia in a tide of Chaos Space Marines, daemons, and traitor engines that stretches to every horizon. The pylons of the Cadian Plain flicker with xenos energy as the Eye of Terror tears wider in the sky above, bathing the battlefield in a hellish emerald radiance. Cadia broke before the Black Crusade did — but Cadia stood, and that was enough.",
    imageUrl: "/images/gallery/Abaddon-Assault-on-Cadia.webp",
    category: "battle",
    era: "41st Millennium",
  },
  {
    id: "great-crusade-dawn",
    title: "The Great Crusade",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The Emperor of Mankind stands at the prow of the Imperator Somnium as the Great Crusade departs Terra, a million warships arrayed behind him, the light of ambition in his eyes. This is the 30th Millennium at its most hopeful: before the Heresy, before the Golden Throne, before ten thousand years of unending war — when Humanity truly believed it was on the verge of conquering the stars and making them safe forever. The irony of that hope is the entire tragedy of the 41st Millennium.",
    imageUrl: "/images/gallery/Great-Crusade.webp",
    category: "heroic",
    era: "Great Crusade",
  },
  {
    id: "siege-of-terra-palace-walls",
    title: "The Siege of Terra",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The Emperor's Palace erupts in the fires of the greatest siege in Human history, the walls that took a century to raise crumbling under the weight of Traitor bombardment. Rogal Dorn's fortifications are ingeniously designed, yet the sheer weight of eight Legions' assault is beginning to tell, and in every broken gateway a new desperate last stand is being fought. This sweeping composition captures the scale of the apocalypse: not a battle, but the end of an age.",
    imageUrl: "/images/gallery/Vengeful-Spirit.webp",
    category: "battle",
    era: "Horus Heresy",
  },

  // ── HORROR ────────────────────────────────────────────────────────────────
  {
    id: "tyranid-hive-fleet-devourer",
    title: "The Devourer Comes",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A world's sky is blotted out by the shadow of the Hive Fleet — thousands of bioships descending like the shadow of a cosmic predator, their spores already falling through the atmosphere to seed the surface with the first waves of biological horror. The scale of the Tyranid invasion renders individual resistance meaningless; this is not war but consumption, the galaxy's immune response to a lethal organism that has crossed the void. The swarm mind thinks in planetary biomass, not casualties.",
    imageUrl: "/images/gallery/Hormagaunts.webp",
    category: "horror",
    era: "41st Millennium",
  },
  {
    id: "carnifex-breaking-line",
    title: "Carnifex — Living Battering Ram",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A Carnifex — the Tyranid bio-construct colloquially known as a 'screamer-killer' — crashes through a Mechanicus facility's blast door, its crushing claws parting reinforced adamantium like paper, bio-acid frothing from its cavernous maw. It registers no pain from the defensive weapons fire sparking across its chitin, for the Hive Mind has bred all superfluous sensation from this creature long ago. It exists to break fortifications, and it fulfils that singular purpose with terrible perfection.",
    imageUrl: "/images/gallery/Carnifex.webp",
    category: "horror",
    era: "41st Millennium",
  },
  {
    id: "necron-tomb-world-awakening",
    title: "The Tomb World Stirs",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Beneath the surface of a world that Human colonists believed was empty, the Necrons awaken — skeletal warriors assembling from featureless living-metal caskets, the green glow of their soulless eyes filling the darkness as sixty million years of dormancy comes to an end. The scale of the tomb-city visible in this subterranean panorama suggests millions of warriors entombed here, an army built to outlast the stars. The colonists above have days to live, at most.",
    imageUrl: "/images/gallery/Tomb-World.webp",
    category: "horror",
    era: "41st Millennium",
  },
  {
    id: "war-in-heaven-necron-ctan",
    title: "The War in Heaven",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Sixty million years before the 41st Millennium, the Necrons and their C'tan masters wage war against the Old Ones across the entire galaxy — a conflict so vast it fractured the Warp and led indirectly to the birth of every Chaos God. This vision of the ancient cataclysm depicts C'tan star-gods consuming stellar masses while Necron fleets the size of solar systems engage Aeldari predecessors in void-duels of unimaginable scale. The modern galaxy is the scarred survivor of this apocalypse.",
    imageUrl: "/images/gallery/The-War-in-Heaven.webp",
    category: "horror",
    era: "Ancient History",
  },
  {
    id: "devastation-of-baal",
    title: "The Devastation of Baal",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Hive Fleet Leviathan descends on Baal, homeworld of the Blood Angels, in a tidal wave of chitin and bio-acid that threatens to consume the Chapter root and branch. The twin moons and the desert planet itself are enveloped in the swarm's shadow, and the desperate defence of every Blood Angels successor chapter cannot slow the inevitable weight of numbers. Only the miraculous intervention of the Great Rift's opening and the daemons of Chaos saved the Blood Angels from absolute annihilation.",
    imageUrl: "/images/gallery/Devastation-of-Baal.webp",
    category: "horror",
    era: "41st Millennium",
  },
  {
    id: "waaagh-orks-armageddon",
    title: "WAAAGH! — The Green Tide",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The WAAAGH! of Ghazghkull Mag Uruk Thraka sweeps across Armageddon like a biological storm — a million Orks shrieking their war-joy, Battlewagons and Stompas grinding through the ash-wastes, the sheer psychic energy of a fully-realised WAAAGH! warping local reality and making the greenskins stronger with every kill. Armageddon has been fought over twice, and the hive cities bear the scars of both, their walls rebuilt around the bones of the previous dead. The Orks find this deeply, sincerely funny.",
    imageUrl: "/images/gallery/WAAAGH.webp",
    category: "battle",
    era: "41st Millennium",
  },

  // ── LANDSCAPE ─────────────────────────────────────────────────────────────
  {
    id: "macragge-ultramar-capital",
    title: "Macragge, Heart of Ultramar",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The capital world of Ultramar is depicted in a sweeping landscape that balances Human ambition with deliberate cultivation — white marble cities rising from carefully tended plains, the fortresses of the Ultramarines visible on distant mountain spurs, the twin suns of the system casting long blue shadows across a world that exemplifies what the Imperium could be if managed with sense and compassion. Macragge is the exception that proves the rule of the grimdark galaxy, and Guilliman guards it with everything he has.",
    imageUrl: "/images/gallery/Macragge.webp",
    category: "landscape",
    era: "41st Millennium",
  },
  {
    id: "imperium-of-man-hive-sprawl",
    title: "In the Grim Darkness of the Far Future",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A hive city of the 41st Millennium stretches to every horizon and upward into the smogbound sky — a mountain of rockcrete, adamantium, and human desperation that houses billions in its lightless lower tiers while the spire nobles live above the clouds in gilded ignorance. This is the visual thesis of Warhammer 40,000: impossible grandeur built on impossible suffering, an empire of ten thousand worlds that endures not because it is just, but because nothing else has managed to kill it yet.",
    imageUrl: "/images/gallery/Imperium-Of-Man.webp",
    category: "landscape",
    era: "41st Millennium",
  },
  {
    id: "battlefleet-gothic-void",
    title: "Battlefleet Gothic — The Void Between Stars",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A squadron of Imperial Gothic-class battlecruisers makes translation from the Warp into realspace above a contested system, their Geller fields flickering out as prow-mounted lance batteries swivel toward a distant Chaos fleet already forming attack vectors. The emptiness of the void — punctuated by the cold fire of distant stars — makes the ships appear simultaneously tiny and colossal, cathedral-prows and kilometre-long hulls bristling with weapons the size of city blocks. This is the Imperial Navy: brutal, magnificent, and utterly expendable.",
    imageUrl: "/images/gallery/Battlefleet-Gothic.webp",
    category: "fleet",
    era: "41st Millennium",
  },
  {
    id: "warlord-titan-marching",
    title: "Warlord Titan — God-Machine of the Legio",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A Warlord Battle Titan of the Collegia Titanica strides through a burning industrial district, its Volcano Cannon and Apocalypse Missile Launcher systems tracking targets kilometres away, the ground shaking with each footfall that registers on seismic sensors across the continent. At thirty metres tall and armed with weapons capable of cracking a small moon, the Warlord is the ultimate expression of the Adeptus Mechanicus's philosophy: the divine made manifest in machine, a god of war walking the earth. Entire armies break and flee at the sight of one.",
    imageUrl: "/images/gallery/Warlord-Titan.webp",
    category: "heroic",
    era: "41st Millennium",
  },
  {
    id: "iron-warriors-palace-siege",
    title: "The Iron Warriors — Masters of Siege",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Perturabo's IVth Legion reduces a fortress world to rubble with methodical, pitiless precision — siege lines stretching for miles, artillery batteries firing day and night, tunnel-bore machines undermining walls that have stood for centuries. There is no artistry in how the Iron Warriors wage war, only the cold application of overwhelming force by the finest siege engineers in the galaxy. They do not hate their enemies; they simply process them.",
    imageUrl: "/images/gallery/Iron-Warriors-Palace.webp",
    category: "battle",
    era: "Horus Heresy",
  },

  // ── HEROIC ────────────────────────────────────────────────────────────────
  {
    id: "corvus-corax-raven-guard",
    title: "Corvus Corax — The Shadow of the Raven",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "Corax, Primarch of the Raven Guard, descends from the shadows like the raptors that are his Legion's totem — his black wings spread, his lightning claws gleaming, his pale eyes fixed on a target that the darkness still conceals. The XIX Legion were never soldiers in the conventional sense; they were hunters, saboteurs, liberators, the silent architects of wars that ended before the enemy understood they had begun. Corax carries the sorrow of Isstvan V in every line of his face.",
    imageUrl: "/images/gallery/Corvus-Corax.webp",
    category: "heroic",
    era: "Horus Heresy",
  },
  {
    id: "fulgrim-before-corruption",
    title: "Fulgrim — Before the Fall",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The Phoenician, Primarch of the Emperor's Children, is shown in the brief golden age before his corruption — his Legion's armour gleaming purple and gold, his face an impossible marble perfection, his sword Fireblade raised in tribute to excellence. Fulgrim above all others embodied the pursuit of perfection, and it was precisely this obsession that made him uniquely vulnerable to the whispers of Slaanesh; his fall was the most beautiful and the most complete of any Primarch. This is the Fulgrim that Ferrus Manus loved.",
    imageUrl: "/images/gallery/Fulgrim.webp",
    category: "tragic",
    era: "Horus Heresy",
  },
  {
    id: "farseer-eldar-prophecy",
    title: "Farseer — Threading the Skein of Fate",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "An Aeldari Farseer sits in deep trance amid the crystal spires of a Craftworld, her runes spinning in the air around her as she reads the pathways of probability that constitute her people's future. The Aeldari do not see one future but all possible futures simultaneously, and the art of Farseership is choosing the branch of the infinite tree that leads to survival rather than extinction. Her expression is one of absolute concentration and absolute grief — she has seen how many of those branches end.",
    imageUrl: "/images/gallery/Farseer.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "inquisitor-throne-agent",
    title: "Inquisitor — Agent of the Ordos",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A lone Inquisitor stands in the ruins of a world she has just had Exterminatused, her rosette the only warm light in an ashen landscape, her expression utterly without regret. The Ordo Malleus, Hereticus, and Xenos are the Imperium's immune system — brutal, necessary, and utterly willing to sacrifice billions to save trillions from corruption, daemonic possession, or xenos infiltration. The Inquisition does not operate on principles that make sense to ordinary mortals, because ordinary mortal concerns are a luxury it cannot afford.",
    imageUrl: "/images/gallery/Inquisitor.webp",
    category: "portrait",
    era: "41st Millennium",
  },
  {
    id: "grey-knight-daemon-hunter",
    title: "Grey Knight — Anathema to the Warp",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "A Grey Knight, warrior-monk of the most secret Chapter in the Imperium, stands amid a tide of daemonic entities his very presence causes to recoil, his Nemesis force weapon blazing with purified psychic light. Every Grey Knight is both a Space Marine and a trained psyker, their gene-seed taken from the Emperor himself, their minds such fortresses of faith that no daemon can corrupt them. They are the answer to the question the Imperium refuses to ask aloud: what if a Chaos god's servants arrived in overwhelming force?",
    imageUrl: "/images/gallery/Grey-Knight.webp",
    category: "heroic",
    era: "41st Millennium",
  },
  {
    id: "swarmlord-apex-predator",
    title: "The Swarmlord — Apex Intelligence of the Hive",
    artist: "Community Artist",
    isOfficial: false,
    description:
      "The Swarmlord — the Hive Mind's ultimate created general, resurrected without limit or memory, reborn on every new battlefield to refine its tactical genius — raises four bone sabre arms against a backdrop of the consuming swarm. Unlike other Tyranid organisms, the Swarmlord accumulates true strategic intelligence, learning from every defeat and developing counter-measures for every strategy Humanity has deployed against the Tyranids over ten thousand years of war. It cannot be permanently killed; it can only be delayed.",
    imageUrl: "/images/gallery/Swarmlord.webp",
    category: "horror",
    era: "41st Millennium",
  },
];
