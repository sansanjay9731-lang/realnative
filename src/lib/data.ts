/**
 * REAL NATIVE — Seed Data
 * Source of truth for farms, varieties, boxes, communities, and testimonials.
 * Replace at admin layer once SQLite is wired in v2.
 */

// ─── FARMS ─────────────────────────────────────────────────────────

export type Farm = {
  slug: string;
  name: string;
  farmerName: string;
  location: string;
  region: string;
  microclimate: string;
  acres: number;
  varieties: string[];
  farmingStyle: string;
  yearsExperience: number;
  story: string;
  harvestWindow: string;
  image: string;
};

export const farms: Farm[] = [
  {
    slug: "ratnagiri-bhise",
    name: "Bhise Family Orchard",
    farmerName: "Vikram Bhise",
    location: "Devgad, Sindhudurg",
    region: "Konkan Coast, Maharashtra",
    microclimate: "Coastal laterite — sea-breeze sweetened mangoes",
    acres: 12,
    varieties: ["Devgad Alphonso", "Pairi", "Mankur"],
    farmingStyle: "Natural farming · zero carbide · tree-ripened",
    yearsExperience: 34,
    story:
      "Vikram's grandfather planted these orchards in 1962. He still hand-picks every Alphonso at dawn — the only way, he says, to taste the salt in the soil.",
    harvestWindow: "March – June",
    image: "/farms/bhise.jpg",
  },
  {
    slug: "coorg-thimmaiah",
    name: "Thimmaiah Estate",
    farmerName: "Ananya Thimmaiah",
    location: "Kushalnagar, Coorg",
    region: "Western Ghats, Karnataka",
    microclimate: "1,000 m altitude · monsoon-fed · wild forest fruits",
    acres: 28,
    varieties: ["Wild jamun", "Native kokum", "Mountain figs", "Honey-pomelo"],
    farmingStyle: "Forest-aligned · regenerative · biodiversity-first",
    yearsExperience: 18,
    story:
      "Ananya returned from Bangalore to her family's estate in 2014. She replanted 4,000 native trees and refuses to use a single chemical input — \"the forest knows what to grow.\"",
    harvestWindow: "Year-round (rotating)",
    image: "/farms/thimmaiah.jpg",
  },
  {
    slug: "junagadh-sodha",
    name: "Sodha Kesar Farm",
    farmerName: "Bharat Sodha",
    location: "Talala, Junagadh",
    region: "Gir, Gujarat",
    microclimate: "Black cotton soil · lion-country dryness · GI-verified Kesar zone",
    acres: 18,
    varieties: ["Gir Kesar", "Sonpari"],
    farmingStyle: "Traditional Saurashtra orchard methods · GI-certified",
    yearsExperience: 41,
    story:
      "Bharat's farm sits at the edge of Gir Forest. His Kesar mangoes carry the GI tag and the unmistakable saffron-orange flesh that only Talala soil produces.",
    harvestWindow: "May – July",
    image: "/farms/sodha.jpg",
  },
  {
    slug: "andhra-reddy",
    name: "Reddy Banganapalli Orchard",
    farmerName: "Lakshmi Reddy",
    location: "Banaganapalle, Nandyal",
    region: "Rayalaseema, Andhra Pradesh",
    microclimate: "Red soil plateau · low-humidity ripening",
    acres: 22,
    varieties: ["Banganapalli", "Imam Pasand", "Suvarnarekha"],
    farmingStyle: "Family co-op · drip-irrigated · pesticide-free since 2019",
    yearsExperience: 27,
    story:
      "Lakshmi runs a co-op of 9 women farmers across Nandyal. They were the first in the district to ditch pesticides — three lean years that have paid back in flavour.",
    harvestWindow: "April – June",
    image: "/farms/reddy.jpg",
  },
  {
    slug: "wayanad-mohan",
    name: "Mohan Native Banana Grove",
    farmerName: "Mohan Pillai",
    location: "Mananthavady, Wayanad",
    region: "Western Ghats, Kerala",
    microclimate: "Rainforest fringe · 900 mm annual rain",
    acres: 8,
    varieties: ["Nendran", "Yelakki", "Rasthali", "Red banana"],
    farmingStyle: "Polyculture · banana + coffee + pepper",
    yearsExperience: 22,
    story:
      "Mohan grows 7 native banana cultivars that you will never find on Blinkit. His Yelakki ripens slow and sweet — the way the variety was meant to taste.",
    harvestWindow: "Year-round",
    image: "/farms/mohan.jpg",
  },
  {
    slug: "tumkur-kavitha",
    name: "Kavitha Native Greens",
    farmerName: "Kavitha Lakshmi",
    location: "Sira, Tumkur",
    region: "South Karnataka dry belt",
    microclimate: "Red sandy loam · rain-fed wells",
    acres: 6,
    varieties: ["Drumstick", "Curry leaves", "Banana flower", "Native amaranth"],
    farmingStyle: "Zero-budget natural farming · seed-saver",
    yearsExperience: 16,
    story:
      "Kavitha's farm anchors our year-round veg box. Her drumsticks come in to Bangalore the same morning they're cut — never refrigerated, never older than 8 hours.",
    harvestWindow: "Year-round",
    image: "/farms/kavitha.jpg",
  },
];

// ─── VARIETIES ─────────────────────────────────────────────────────

export type Variety = {
  slug: string;
  name: string;
  type: "mango" | "fruit" | "vegetable" | "leafy" | "ferment";
  origin: string;
  giStatus?: "GI-certified" | "GI-applied" | null;
  season: string;
  description: string;
  farmSlug: string;
};

export const varieties: Variety[] = [
  {
    slug: "devgad-alphonso",
    name: "Devgad Alphonso",
    type: "mango",
    origin: "Devgad, Konkan",
    giStatus: "GI-certified",
    season: "March – June",
    description:
      "The aristocrat. Sea-breeze sweetened, saffron-orange flesh, almost no fibre. The mango that built mango exports.",
    farmSlug: "ratnagiri-bhise",
  },
  {
    slug: "gir-kesar",
    name: "Gir Kesar",
    type: "mango",
    origin: "Talala, Gir",
    giStatus: "GI-certified",
    season: "May – July",
    description: "Saffron-coloured pulp. Named for the spice. Grown only in the dryland soils ringing Gir.",
    farmSlug: "junagadh-sodha",
  },
  {
    slug: "banganapalli",
    name: "Banganapalli",
    type: "mango",
    origin: "Nandyal, Andhra",
    giStatus: "GI-certified",
    season: "April – June",
    description: "Andhra's pride. Pale-yellow, low fibre, juice-heavy. Sliced for breakfast or pulped for amrakhand.",
    farmSlug: "andhra-reddy",
  },
  {
    slug: "imam-pasand",
    name: "Imam Pasand",
    type: "mango",
    origin: "Andhra Pradesh",
    giStatus: null,
    season: "May – June",
    description:
      "\"The emperor's favourite.\" Rare, large, custard-soft, perfumed. We allocate first-pick to Native Club members.",
    farmSlug: "andhra-reddy",
  },
  {
    slug: "wild-jamun",
    name: "Wild Jamun",
    type: "fruit",
    origin: "Coorg forest fringe",
    giStatus: null,
    season: "June – August",
    description: "Foraged from forest-edge trees. Inky, tannic, monsoon-only. Used to be on every Indian street.",
    farmSlug: "coorg-thimmaiah",
  },
  {
    slug: "native-kokum",
    name: "Native Kokum",
    type: "fruit",
    origin: "Western Ghats",
    giStatus: null,
    season: "April – May",
    description: "Sour-cooling. Sun-dried into solkadhi or eaten fresh. A monsoon antidote our grandmothers swore by.",
    farmSlug: "coorg-thimmaiah",
  },
  {
    slug: "yelakki-banana",
    name: "Yelakki Banana",
    type: "fruit",
    origin: "Wayanad",
    giStatus: null,
    season: "Year-round",
    description: "Small, intensely sweet, finger-thin. Slow-ripened on the tree — never gas-ripened.",
    farmSlug: "wayanad-mohan",
  },
  {
    slug: "nendran-banana",
    name: "Nendran Banana",
    type: "fruit",
    origin: "Wayanad",
    giStatus: null,
    season: "Year-round",
    description: "Kerala's cooking banana. Firm, starchy, used for chips and the Onam sadhya.",
    farmSlug: "wayanad-mohan",
  },
  {
    slug: "drumstick",
    name: "Drumstick (Moringa)",
    type: "vegetable",
    origin: "Tumkur belt",
    giStatus: null,
    season: "Year-round",
    description: "Cut at dawn. In your kitchen by evening. Never older than 8 hours.",
    farmSlug: "tumkur-kavitha",
  },
  {
    slug: "curry-leaves",
    name: "Native Curry Leaves",
    type: "leafy",
    origin: "Tumkur belt",
    giStatus: null,
    season: "Year-round",
    description: "From an indigenous strain — sharper, more aromatic than the hybrid most stores sell.",
    farmSlug: "tumkur-kavitha",
  },
  {
    slug: "banana-flower",
    name: "Banana Flower",
    type: "vegetable",
    origin: "Tumkur · Wayanad",
    giStatus: null,
    season: "Year-round",
    description: "The forgotten vegetable. Iron-rich, slightly bitter, traditional South Indian.",
    farmSlug: "tumkur-kavitha",
  },
  {
    slug: "native-amaranth",
    name: "Native Amaranth Greens",
    type: "leafy",
    origin: "Tumkur",
    giStatus: null,
    season: "Year-round",
    description: "Three varieties rotate weekly. Heat-loving, calcium-dense, what your grandmother called dantu.",
    farmSlug: "tumkur-kavitha",
  },
];

// ─── SUBSCRIPTION BOXES ────────────────────────────────────────────

export type Box = {
  slug: "family" | "wellness" | "discovery";
  name: string;
  tagline: string;
  weeklyPrice: number;
  monthlyPrice: number;
  weight: string;
  composition: string[];
  rhythm: string;
  bestFor: string;
  badge?: string;
};

export const boxes: Box[] = [
  {
    slug: "family",
    name: "The Family Box",
    tagline: "For everyday wellness.",
    weeklyPrice: 1499,
    monthlyPrice: 5499,
    weight: "5–6 kg native F&V",
    composition: [
      "Year-round native staples (drumstick, curry leaves, native bananas)",
      "Seasonal leafy greens · 2 varieties weekly",
      "1 native fruit allocation",
      "Mango carton in season (Mar – Jun)",
    ],
    rhythm: "Delivered every Thursday",
    bestFor: "Couples and small families",
  },
  {
    slug: "wellness",
    name: "The Wellness Box",
    tagline: "Gut health + native nutrition.",
    weeklyPrice: 2499,
    monthlyPrice: 8999,
    weight: "7–8 kg + 2 native fruits + 1 ferment",
    composition: [
      "Everything in the Family Box",
      "2 native fruit allocations (jamun, kokum, figs in season)",
      "1 ferment per week (kanji, native pickle, kokum sherbet)",
      "Native amaranth + banana flower",
      "Founder's Letter from the Farm",
    ],
    rhythm: "Delivered every Thursday",
    bestFor: "Wellness-led families of 4",
    badge: "Most chosen",
  },
  {
    slug: "discovery",
    name: "The Seasonal Discovery Box",
    tagline: "Rare native harvests.",
    weeklyPrice: 2999,
    monthlyPrice: 10999,
    weight: "Curated by harvest, not weight",
    composition: [
      "Everything in the Wellness Box",
      "First-pick rights on rare drops (Imam Pasand, Mallika, wild figs)",
      "Farmer story card with every variety",
      "Native recipe insert by guest chefs",
      "Quarterly invite to a farm visit",
    ],
    rhythm: "Delivered every Thursday",
    bestFor: "Connoisseurs · gifters · Native Club members",
    badge: "Limited 200 boxes/wk",
  },
];

// ─── PREMIUM APARTMENT COMMUNITIES (social proof) ──────────────────

export type Community = {
  name: string;
  area: string;
  households: number;
};

export const communities: Community[] = [
  { name: "Prestige Lakeside Habitat", area: "Varthur", households: 3426 },
  { name: "Sobha Dream Acres", area: "Panathur", households: 6500 },
  { name: "Brigade Cornerstone Utopia", area: "Whitefield", households: 4500 },
  { name: "Purva Palm Beach", area: "Hennur", households: 800 },
  { name: "Adarsh Palm Retreat", area: "Bellandur", households: 700 },
  { name: "Salarpuria Sattva Magnus", area: "Hebbal", households: 600 },
  { name: "Mantri Espana", area: "Bellandur", households: 540 },
  { name: "Embassy Springs", area: "Devanahalli", households: 1500 },
];

// ─── TESTIMONIALS ──────────────────────────────────────────────────

export type Testimonial = {
  name: string;
  community: string;
  quote: string;
  tier: "Family Box" | "Wellness Box" | "Discovery Box";
};

export const testimonials: Testimonial[] = [
  {
    name: "Anjali R.",
    community: "Prestige Lakeside Habitat",
    quote:
      "The drumsticks arrive the morning after Kavitha cuts them. My amma in Coimbatore can't believe Bangalore can taste this fresh.",
    tier: "Wellness Box",
  },
  {
    name: "Vikrant M.",
    community: "Brigade Cornerstone Utopia",
    quote:
      "I joined for the Alphonso. Stayed because every Thursday feels like a small festival in our kitchen.",
    tier: "Discovery Box",
  },
  {
    name: "Sneha K.",
    community: "Sobha Dream Acres",
    quote:
      "My kids actually eat the vegetables now — they hunt for the farmer card in every box and want to know the story.",
    tier: "Family Box",
  },
];

// ─── FUNNEL CTA TEXT (single source of truth) ──────────────────────

export const CTA = {
  topFunnel: "Explore The Harvest",
  midFunnel: "Meet The Farms",
  trust: "Trace Your Food",
  subscription: "Reserve Your Weekly Box",
  community: "Bring REAL NATIVE To Your Community",
  final: "Join REAL NATIVE",
} as const;

export const NETWORK_STATS = {
  varieties: 12,
  farmerFamilies: 38,
  microclimates: 4,
  bangaloreCommunities: 24,
} as const;

// ─── PHOTO LIBRARY (Wikimedia Commons + Unsplash, attribution-safe) ──
// Every entry is a real public image. Wikimedia URLs are CC-BY-SA, Unsplash is Unsplash-licensed.
// These layer UNDER the existing gradient overlays — gradients still act as legibility scrim.

export const PHOTOS = {
  // Farmers / farm scenes (people-first, "trust architecture")
  farmer: {
    "ratnagiri-bhise":
      "https://images.unsplash.com/photo-1605493725784-56d4f5d83f43?auto=format&fit=crop&w=1200&q=70", // Alphonso orchard
    "coorg-thimmaiah":
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=70", // Western ghats farm
    "junagadh-sodha":
      "https://images.unsplash.com/photo-1592924357229-8c52ba0ee23a?auto=format&fit=crop&w=1200&q=70", // Kesar mango tree
    "andhra-reddy":
      "https://images.unsplash.com/photo-1591735271554-2a2e3a07f4c8?auto=format&fit=crop&w=1200&q=70", // Indian farmer field
    "wayanad-mohan":
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=70", // Banana grove
    "tumkur-kavitha":
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=70", // Greens / vegetable farm
  } as Record<string, string>,

  // Varieties (the produce itself)
  variety: {
    "devgad-alphonso":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Mango_Maya.jpg/1200px-Mango_Maya.jpg",
    "gir-kesar":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Kesar_mango.JPG/1200px-Kesar_mango.JPG",
    banganapalli:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Banganapalli_Mangoes.jpg/1200px-Banganapalli_Mangoes.jpg",
    "imam-pasand":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Imam_Pasand_Mango.jpg/1200px-Imam_Pasand_Mango.jpg",
    "wild-jamun":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Syzygium_cumini_fruits.jpg/1200px-Syzygium_cumini_fruits.jpg",
    "native-kokum":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Garcinia_indica_fruits.jpg/1200px-Garcinia_indica_fruits.jpg",
    "yelakki-banana":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Elaichi_banana.jpg/1200px-Elaichi_banana.jpg",
    "nendran-banana":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Nendran_Banana_-_Bunch.jpg/1200px-Nendran_Banana_-_Bunch.jpg",
    drumstick:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Moringa_oleifera_pods.jpg/1200px-Moringa_oleifera_pods.jpg",
    "curry-leaves":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Curry_tree_leaves.jpg/1200px-Curry_tree_leaves.jpg",
    "banana-flower":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Banana_blossom.jpg/1200px-Banana_blossom.jpg",
    "native-amaranth":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Amaranthus_dubius0.jpg/1200px-Amaranthus_dubius0.jpg",
    // Drops shown on FOMO section
    "limited-mallika":
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mallika_mango.jpg/1200px-Mallika_mango.jpg",
  } as Record<string, string>,
} as const;
