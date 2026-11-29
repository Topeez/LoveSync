export type DateIdeaCategory =
  | "romantic" | "adventure" | "cozy" | "outdoor"
  | "creative" | "food" | "wellness" | "culture";

export type DateIdeaCost = "free" | "low" | "medium" | "high";
export type DateIdeaLocation = "home" | "outdoor" | "venue" | "varies";
export type DateIdeaSeason = "spring" | "summer" | "autumn" | "winter" | "all";

export interface DateIdea {
  id: string;
  title: string;
  description: string;
  category: DateIdeaCategory;
  estimatedCost: DateIdeaCost;
  estimatedDuration: string;
  locationType: DateIdeaLocation;
  season: DateIdeaSeason;
  tags: string[];
  icon: string; // Gravity UI přes Iconify: "gravity-ui:<název>"
}

export const DATE_IDEA_CATEGORIES: { value: DateIdeaCategory; label: string; icon: string }[] = [
  { value: "romantic", label: "Romantické", icon: "gravity-ui:heart" },
  { value: "adventure", label: "Dobrodružné", icon: "gravity-ui:compass" },
  { value: "cozy", label: "Pohodové", icon: "gravity-ui:face-smile" },
  { value: "outdoor", label: "Venku", icon: "gravity-ui:sun" },
  { value: "creative", label: "Kreativní", icon: "gravity-ui:brush" },
  { value: "food", label: "Gastro", icon: "gravity-ui:cup" },
  { value: "wellness", label: "Wellness", icon: "gravity-ui:droplet" },
  { value: "culture", label: "Kulturní", icon: "gravity-ui:book-open" },
];

export const COST_LABELS: Record<DateIdeaCost, string> = {
  free: "Zdarma",
  low: "Levné",
  medium: "Střední cena",
  high: "Dražší",
};

export const LOCATION_LABELS: Record<DateIdeaLocation, string> = {
  home: "Doma",
  outdoor: "Venku",
  venue: "Na místě",
  varies: "Dle výběru",
};

export const DATE_IDEAS: DateIdea[] = [
  // Romantické
  {
    id: "candlelight-dinner-home",
    title: "Večeře při svíčkách doma",
    description: "Připravte si společně večeři, zapalte svíčky, pusťte klidnou hudbu a užijte si romantický večer jen pro dva.",
    category: "romantic", estimatedCost: "medium", estimatedDuration: "2–3 hodiny",
    locationType: "home", season: "all", tags: ["jídlo", "intimita", "relax"],
    icon: "gravity-ui:heart",
  },
  {
    id: "stargazing",
    title: "Pozorování hvězd",
    description: "Vyjeďte za město s dekou a termoskou plnou horké čokolády. Pozorujte hvězdy a zkuste najít souhvězdí.",
    category: "romantic", estimatedCost: "free", estimatedDuration: "1–2 hodiny",
    locationType: "outdoor", season: "all", tags: ["příroda", "noc", "zdarma"],
    icon: "gravity-ui:star",
  },
  {
    id: "love-letters",
    title: "Milostné dopisy",
    description: "Vyhraďte si 20 minut a napište si navzájem dopis o tom, co na sobě milujete. Pak si je přečtěte nahlas.",
    category: "romantic", estimatedCost: "free", estimatedDuration: "30–45 minut",
    locationType: "home", season: "all", tags: ["komunikace", "emoce", "zdarma"],
    icon: "gravity-ui:envelope",
  },
  {
    id: "sunset-picnic",
    title: "Piknik při západu slunce",
    description: "Zabalte si občerstvení, ovoce a víno. Najděte hezké místo s výhledem a sledujte společně západ slunce.",
    category: "romantic", estimatedCost: "low", estimatedDuration: "2–3 hodiny",
    locationType: "outdoor", season: "summer", tags: ["příroda", "jídlo", "západ slunce"],
    icon: "gravity-ui:sun",
  },

  // Dobrodružné
  {
    id: "spontaneous-trip",
    title: "Neplánovaný výlet",
    description: "Nasedněte do auta nebo vlaku bez konkrétního cíle. Vystupte na náhodné zastávce a prozkoumejte okolí.",
    category: "adventure", estimatedCost: "low", estimatedDuration: "4–6 hodin",
    locationType: "varies", season: "all", tags: ["spontánnost", "objevování", "cestování"],
    icon: "gravity-ui:location-arrow",
  },
  {
    id: "geocaching",
    title: "Geocaching – hledání pokladů",
    description: "Stáhněte si aplikaci Geocaching a vyražte hledat ukryté poklady ve svém okolí.",
    category: "adventure", estimatedCost: "free", estimatedDuration: "2–4 hodiny",
    locationType: "outdoor", season: "all", tags: ["hry", "příroda", "zdarma"],
    icon: "gravity-ui:compass",
  },
  {
    id: "night-hike",
    title: "Noční procházka s čelovkami",
    description: "Vyražte na lehkou túru lesem nebo parkem po setmění. Vezměte si čaj v termosce a užijte si klidnou noc.",
    category: "adventure", estimatedCost: "free", estimatedDuration: "1–2 hodiny",
    locationType: "outdoor", season: "all", tags: ["noc", "příroda", "zdarma"],
    icon: "gravity-ui:moon",
  },
  {
    id: "new-city-exploration",
    title: "Objevování nového města",
    description: "Vezměte vlak do blízkého města, které neznáte. Projděte centrum, najděte kavárnu a nechte se překvapit.",
    category: "adventure", estimatedCost: "medium", estimatedDuration: "celý den",
    locationType: "varies", season: "all", tags: ["cestování", "objevování", "fotky"],
    icon: "gravity-ui:map-pin",
  },

  // Pohodové
  {
    id: "movie-marathon",
    title: "Filmový maraton pod dekou",
    description: "Vyberte si téma (třeba filmy z dětství, trilogie nebo oscarové snímky), udělejte popcorn a strávte den pod dekou.",
    category: "cozy", estimatedCost: "free", estimatedDuration: "4–6 hodin",
    locationType: "home", season: "autumn", tags: ["filmy", "relax", "zdarma"],
    icon: "gravity-ui:play",
  },
  {
    id: "board-game-night",
    title: "Večer s deskovkami",
    description: "Vytáhněte deskové hry (Carcassonne, Codenames Duet, Patchwork, Azul…) a hrajte klidně do půlnoci.",
    category: "cozy", estimatedCost: "free", estimatedDuration: "2–4 hodiny",
    locationType: "home", season: "all", tags: ["hry", "soutěž", "zdarma"],
    icon: "gravity-ui:gamepad",
  },
  {
    id: "spa-night-home",
    title: "Domácí wellness večer",
    description: "Masky na obličej, masáž, vonné svíčky a relaxační hudba. Udělejte si spa přímo v koupelně.",
    category: "cozy", estimatedCost: "low", estimatedDuration: "2–3 hodiny",
    locationType: "home", season: "all", tags: ["relax", "wellness", "péče"],
    icon: "gravity-ui:droplet",
  },
  {
    id: "cooking-together",
    title: "Vaření nového receptu",
    description: "Vyberte si recept, který jste ještě nikdy nedělali (třeba domácí těstoviny, sushi nebo ramen). Vařte spolu a užijte si výsledek.",
    category: "cozy", estimatedCost: "medium", estimatedDuration: "2–3 hodiny",
    locationType: "home", season: "all", tags: ["jídlo", "spolupráce", "učení"],
    icon: "gravity-ui:flame",
  },

  // Venku
  {
    id: "bike-ride",
    title: "Cyklovýlet",
    description: "Půjčte si kola nebo vyražte na vlastních. Vyjeďte do okolí, zastavte se na kávu a užijte si pohyb.",
    category: "outdoor", estimatedCost: "low", estimatedDuration: "3–5 hodin",
    locationType: "outdoor", season: "spring", tags: ["sport", "příroda", "pohyb"],
    icon: "gravity-ui:flag",
  },
  {
    id: "botanical-garden",
    title: "Botanická zahrada nebo arboretum",
    description: "Projděte se botanickou zahradou, přivoňte ke květinám, najděte lavičku a popovídejte si o budoucnosti.",
    category: "outdoor", estimatedCost: "low", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "spring", tags: ["příroda", "klid", "fotky"],
    icon: "gravity-ui:leaf",
  },
  {
    id: "lake-swim",
    title: "Koupání v jezeře nebo rybníku",
    description: "Vyrazte k vodě, skočte do chladné vody, vyhřívejte se na sluníčku a užijte si letní den.",
    category: "outdoor", estimatedCost: "free", estimatedDuration: "3–5 hodin",
    locationType: "outdoor", season: "summer", tags: ["voda", "léto", "zdarma"],
    icon: "gravity-ui:droplets",
  },
  {
    id: "autumn-leaf-walk",
    title: "Procházka za barevným listím",
    description: "Vyražte do parku nebo lesa, když listí hraje barvami. Sbírejte pěkné listy, fotěte se a nadýchejte se čerstvého vzduchu.",
    category: "outdoor", estimatedCost: "free", estimatedDuration: "1–2 hodiny",
    locationType: "outdoor", season: "autumn", tags: ["příroda", "podzim", "zdarma"],
    icon: "gravity-ui:leaf",
  },

  // Kreativní
  {
    id: "pottery-class",
    title: "Keramický workshop",
    description: "Přihlaste se na kurz keramiky pro páry. Vytvořte si hrnky, misky nebo vázy a odneste si je domů.",
    category: "creative", estimatedCost: "high", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "all", tags: ["umění", "ruční práce", "suvenýr"],
    icon: "gravity-ui:palette",
  },
  {
    id: "paint-and-sip",
    title: "Malování s vínem (Paint & Sip)",
    description: "Navštivte ateliér, kde vás provede lektor a vy oba malujete stejný obraz. S vínem v ruce to jde samo.",
    category: "creative", estimatedCost: "medium", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "all", tags: ["umění", "víno", "relax"],
    icon: "gravity-ui:brush",
  },
  {
    id: "photo-scavenger-hunt",
    title: "Fotografická honba",
    description: "Vymyslete si seznam věcí k vyfocení (červené dveře, pes ve svetru, zajímavý strom) a vydejte se je najít.",
    category: "creative", estimatedCost: "free", estimatedDuration: "1–2 hodiny",
    locationType: "outdoor", season: "all", tags: ["fotky", "hry", "zdarma"],
    icon: "gravity-ui:camera",
  },
  {
    id: "diy-project",
    title: "Společný DIY projekt",
    description: "Postavte poličku, ozdobte zeď nebo vytvořte terárium. Návody najdete na YouTube nebo Pinterestu.",
    category: "creative", estimatedCost: "low", estimatedDuration: "3–5 hodin",
    locationType: "home", season: "all", tags: ["ruční práce", "domov", "spolupráce"],
    icon: "gravity-ui:hammer",
  },

  // Gastro
  {
    id: "food-market-tour",
    title: "Farmářské trhy",
    description: "Zajděte na farmářské trhy, ochutnávejte, nakupte čerstvé suroviny a uvařte z nich společnou večeři.",
    category: "food", estimatedCost: "medium", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "all", tags: ["jídlo", "lokální", "nákupy"],
    icon: "gravity-ui:shopping-cart",
  },
  {
    id: "blind-taste-test",
    title: "Slepý degustační test",
    description: "Kupte 5 druhů sýrů, čokolád nebo vín, zakryjte etikety a hádejte, co je co. Počítejte body a vyhlaste vítěze.",
    category: "food", estimatedCost: "medium", estimatedDuration: "1–2 hodiny",
    locationType: "home", season: "all", tags: ["jídlo", "hry", "chuť"],
    icon: "gravity-ui:cup",
  },
  {
    id: "brunch-date",
    title: "Brunch v kavárně",
    description: "Pořádně se vyspěte, oblečte se hezky a vyrazte na kvalitní brunch. Objednejte si všechno, co vypadá dobře.",
    category: "food", estimatedCost: "medium", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "all", tags: ["jídlo", "kavárna", "odpočinek"],
    icon: "gravity-ui:cup",
  },
  {
    id: "cooking-class",
    title: "Kurz vaření pro páry",
    description: "Přihlaste se na kurz (italská či asijská kuchyně, pečení chleba…). Naučte se novou techniku a společně si pochutnejte na výsledku.",
    category: "food", estimatedCost: "high", estimatedDuration: "3–4 hodiny",
    locationType: "venue", season: "all", tags: ["jídlo", "učení", "dovednosti"],
    icon: "gravity-ui:flame",
  },

  // Wellness
  {
    id: "couples-massage",
    title: "Masáž pro dva",
    description: "Rezervujte si párovou masáž ve wellness centru. Relaxace, uvolnění napětí a kvalitní čas spolu.",
    category: "wellness", estimatedCost: "high", estimatedDuration: "1–2 hodiny",
    locationType: "venue", season: "all", tags: ["relax", "masáž", "wellness"],
    icon: "gravity-ui:heart",
  },
  {
    id: "yoga-together",
    title: "Jóga pro páry",
    description: "Najděte na YouTube video (Yoga with Adriene má skvělé lekce) a cvičte spolu v obýváku.",
    category: "wellness", estimatedCost: "free", estimatedDuration: "30–60 minut",
    locationType: "home", season: "all", tags: ["pohyb", "dýchání", "zdarma"],
    icon: "gravity-ui:persons",
  },
  {
    id: "sauna-evening",
    title: "Sauna a otužování",
    description: "Zajděte do veřejné sauny nebo aquaparku. Střídejte horko a chlad, popíjejte čaj, mlčte nebo si povídejte.",
    category: "wellness", estimatedCost: "medium", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "winter", tags: ["relax", "teplo", "zima"],
    icon: "gravity-ui:flame",
  },
  {
    id: "meditation-session",
    title: "Společná meditace",
    description: "Použijte aplikaci (Headspace, Calm, Insight Timer) a udělejte si 10–20minutovou vedenou meditaci pro dva.",
    category: "wellness", estimatedCost: "free", estimatedDuration: "15–30 minut",
    locationType: "home", season: "all", tags: ["klid", "mindfulness", "zdarma"],
    icon: "gravity-ui:face-smile",
  },

  // Kulturní
  {
    id: "theater-night",
    title: "Divadlo, opereta nebo muzikál",
    description: "Zamluvte si lístky na divadelní hru, muzikál nebo operetu. Vyfešákujte se a užijte si kulturu.",
    category: "culture", estimatedCost: "high", estimatedDuration: "3–4 hodiny",
    locationType: "venue", season: "all", tags: ["kultura", "divadlo", "večer"],
    icon: "gravity-ui:bell",
  },
  {
    id: "museum-date",
    title: "Muzeum nebo galerie",
    description: "Navštivte muzeum nebo galerii, která vás zajímá. Můžete si půjčit audioprůvodce.",
    category: "culture", estimatedCost: "low", estimatedDuration: "2–3 hodiny",
    locationType: "venue", season: "all", tags: ["kultura", "učení", "umění"],
    icon: "gravity-ui:house",
  },
  {
    id: "concert-gig",
    title: "Koncert nebo živá hudba v klubu",
    description: "Zjistěte, kdo hraje ve vašem městě (klub, bar, hala). Vyražte na koncert kapely, kterou znáte, nebo i neznáte.",
    category: "culture", estimatedCost: "medium", estimatedDuration: "3–5 hodin",
    locationType: "venue", season: "all", tags: ["hudba", "noc", "energie"],
    icon: "gravity-ui:music-note",
  },
  {
    id: "bookstore-date",
    title: "Návštěva antikvariátu",
    description: "Projděte se starým antikvariátem. Každý vybere knihu pro toho druhého a zabalí ji jako dárek.",
    category: "culture", estimatedCost: "low", estimatedDuration: "1–2 hodiny",
    locationType: "venue", season: "all", tags: ["knihy", "dárky", "čtení"],
    icon: "gravity-ui:book",
  },
];

export function getRandomDateIdea(excludeIds: string[] = []): DateIdea {
  const available = DATE_IDEAS.filter((i) => !excludeIds.includes(i.id));
  const pool = available.length > 0 ? available : DATE_IDEAS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getDateIdeasByCategory(category: DateIdeaCategory): DateIdea[] {
  return DATE_IDEAS.filter((i) => i.category === category);
}

export function getDateIdeasBySeason(season: Exclude<DateIdeaSeason, "all">): DateIdea[] {
  return DATE_IDEAS.filter((i) => i.season === season || i.season === "all");
}

export function getDateIdeasByCost(cost: DateIdeaCost): DateIdea[] {
  return DATE_IDEAS.filter((i) => i.estimatedCost === cost);
}