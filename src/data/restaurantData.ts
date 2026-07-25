import { MenuItem, DiningArea, GalleryItem, Testimonial, WineItem, PressAward } from '../types';

export const RESTAURANT_INFO = {
  name: "ÉTOILE",
  tagline: "Where Culinary Artistry Meets Michelin Perfection",
  frenchTagline: "Haute Gastronomie & Perfection Culinaire",
  address: "740 Fifth Avenue, Upper East Side, New York, NY 10019",
  phone: "+1 (212) 555-8800",
  email: "concierge@etoile-fine-dining.com",
  reservationsEmail: "reservations@etoile-fine-dining.com",
  chefName: "Julien Laurent",
  chefTitle: "Executive Culinary Director & Master Chef",
  michelinStars: 3,
  worldBestRank: "#3 in World's 50 Best Restaurants",
  dressCode: "Smart Elegant / Jackets Required for Gentlemen",
  valetParking: "Complimentary Private Valet at Fifth Avenue Entrance"
};

export const PRESS_AWARDS: PressAward[] = [
  {
    title: "Three Michelin Stars",
    subtitle: "Exceptional Cuisine, Worth a Special Journey",
    organization: "Michelin Guide 2026",
    year: "2026",
    badge: "⭐⭐⭐"
  },
  {
    title: "World's Best Dining #3",
    subtitle: "Pinnacle of Modern French Gastronomy",
    organization: "The World's 50 Best Restaurants",
    year: "2025",
    badge: "🏆"
  },
  {
    title: "19.5 / 20 Points",
    subtitle: "Four Toques & Exceptional Sommelier Selection",
    organization: "Gault & Millau International",
    year: "2026",
    badge: "🎖️"
  },
  {
    title: "Grand Award of Excellence",
    subtitle: "Over 3,500 Rare Vintages in Private Vault",
    organization: "Wine Spectator",
    year: "2026",
    badge: "🍷"
  }
];

export const MENU_CATEGORIES = [
  { id: 'tasting', label: "L'Étoile Tasting Menu", description: "Chef Julien Laurent's 9-course seasonal odyssey" },
  { id: 'entrees', label: "Les Entrées", description: "Refined beginnings featuring seasonal caviar & pristine seafood" },
  { id: 'mains', label: "Plats Principaux", description: "Masterful interpretations of prime cuts and rare ocean catches" },
  { id: 'desserts', label: "Les Desserts", description: "Architectural patisserie and artisanal chocolate artistry" },
  { id: 'wines', label: "Grand Cru Wine Pairings", description: "Curated allocations from Master Sommelier Jean-Luc Dupuis" }
];

export const MENU_ITEMS: MenuItem[] = [
  // Tasting Menu Highlights
  {
    id: 'tasting-1',
    name: "Oscietra Caviar & Smoked Vichyssoise",
    frenchName: "Caviar Oscietra & Vichyssoise Fumé",
    category: 'tasting',
    price: 345,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1000',
    description: "Royal Oscietra Caviar rested over chilled leek and potato velvet, infused with liquid smoked almond gold emulsion.",
    dietary: ['gluten-free', 'chef-signature'],
    pairing: "2015 Dom Pérignon Rosé Vintage, Épernay",
    calories: "320 kcal",
    origin: "Petrossian Estate, Caspian Sea",
    highlights: ["Royal Oscietra Caviar", "Smoked Almond Gold", "Chilled Leek Velvet"]
  },
  {
    id: 'tasting-2',
    name: "A5 Miyazaki Wagyu with Morel Reduction",
    frenchName: "Bœuf Wagyu A5 de Miyazaki aux Morilles",
    category: 'tasting',
    price: 395,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=1000',
    description: "Seared Miyazaki Wagyu BMS 12 accompanied by wild black forest morels, caramelized shallot purée, and 25-year balsamico drizzle.",
    dietary: ['gluten-free', 'chef-signature'],
    pairing: "2010 Château Margaux Premier Grand Cru Classé",
    calories: "580 kcal",
    origin: "Miyazaki Prefecture, Japan",
    highlights: ["Grade A5 BMS 12 Wagyu", "Wild Black Forest Morels", "25-Yr Aged Balsamico"]
  },
  {
    id: 'tasting-3',
    name: "Brittany Lobster & Saffron Nectar",
    frenchName: "Homard Bleu de Bretagne au Safran",
    category: 'tasting',
    price: 285,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=1000',
    description: "Butter-poached blue lobster tail served with fennel glass crisp, sea urchin emulsion, and Iranian crimson saffron reduction.",
    dietary: ['gluten-free'],
    pairing: "2018 Batard-Montrachet Grand Cru, Domaine Leflaive",
    origin: "Coast of Saint-Malo, Brittany",
    highlights: ["Native Breton Blue Lobster", "Pure Crimson Saffron", "Sea Urchin Emulsion"]
  },

  // Entrées
  {
    id: 'entree-1',
    name: "Pan-Seared Foie Gras de Canard",
    frenchName: "Foie Gras Poêlé aux Figues Rôties",
    category: 'entrees',
    price: 115,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&q=80&w=1000',
    description: "Rougié duck liver roasted with caramelized Périgord figs, brioche dorée crouton, and a aged cognac glaze.",
    dietary: ['contains-nuts', 'chef-signature'],
    pairing: "2014 Château d'Yquem Sauternes",
    origin: "Landes Region, France"
  },
  {
    id: 'entree-2',
    name: "Hokkaido Scallop Carpaccio",
    frenchName: "Carpaccio de Coquilles Saint-Jacques",
    category: 'entrees',
    price: 95,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&q=80&w=1000',
    description: "Thinly ribboned jumbo scallops, finger lime caviar, sea cucumber blossom, and pressed yuzu olive oil vinaigrette.",
    dietary: ['gluten-free'],
    pairing: "2020 Sancerre 'La Grande Côte', Pascal Cotat",
    origin: "Hokkaido Island, Japan"
  },
  {
    id: 'entree-3',
    name: "Black Winter Truffle Tartine",
    frenchName: "Tartine de Truffe Noire du Périgord",
    category: 'entrees',
    price: 125,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1000',
    description: "Artisanal sourdough spread with cultured Jersey butter, covered in shaved Melanosporum black winter truffle shavings.",
    dietary: ['vegetarian', 'chef-signature'],
    pairing: "2017 Meursault premier Cru, Domaine Roulot",
    origin: "Périgord, France"
  },

  // Mains
  {
    id: 'main-1',
    name: "Challans Duck Breast à l'Orange Gold",
    frenchName: "Canard de Challans Rôti aux Agrumes",
    category: 'mains',
    price: 165,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&q=80&w=1000',
    description: "Dry-aged heritage duck breast roasted over vine vine cuttings, paired with blood orange reduction, baby turnips, and lavender jus.",
    dietary: ['gluten-free'],
    pairing: "2015 Vosne-Romanée Premier Cru, Domaine Méo-Camuzet",
    origin: "Vendée, France"
  },
  {
    id: 'main-2',
    name: "Wild Mediterranean Sea Bass in Salt Crust",
    frenchName: "Loup de Mer en Croûte de Sel de Guérande",
    category: 'mains',
    price: 180,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=1000',
    description: "Whole line-caught sea bass baked in herbs de Provence and Guérande sea salt, served tableside with lemon verbena beurre blanc.",
    dietary: ['gluten-free', 'chef-signature'],
    pairing: "2019 Chablis Grand Cru 'Les Clos', Vincent Dauvissat",
    origin: "Corsican Waters, Mediterranean"
  },
  {
    id: 'main-3',
    name: "Morel & Golden Chanterelle Feuilleté",
    frenchName: "Feuilleté Gourmand aux Morilles et Girolles",
    category: 'mains',
    price: 135,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1000',
    description: "Flaky puff pastry stuffed with wild forest mushrooms, braised baby leeks, black garlic sabayon, and shaved summer truffles.",
    dietary: ['vegetarian'],
    pairing: "2018 Puligny-Montrachet, Domaine Etienne Sauzet",
    origin: "Auvergne Forests, France"
  },

  // Desserts
  {
    id: 'dessert-1',
    name: "L'Étoile Gold Leaf Chocolate Sphere",
    frenchName: "Sphère de Chocolat Valrhona & Feuille d'Or",
    category: 'desserts',
    price: 65,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=1000',
    description: "70% Guanaja Valrhona dark chocolate orb containing hazelnut praline crunch, melted tableside with hot salted caramel cocoa elixir.",
    dietary: ['vegetarian', 'contains-nuts', 'chef-signature'],
    pairing: "20-Year Rare Tawny Port, Taylor Fladgate",
    origin: "Tain-l'Hermitage, France"
  },
  {
    id: 'dessert-2',
    name: "Tahitian Vanilla Cloud Soufflé",
    frenchName: "Soufflé Chaud à la Vanille de Tahiti",
    category: 'desserts',
    price: 55,
    currency: '$',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1000',
    description: "Featherlight warm soufflé baked with Grand Cru Tahitian vanilla bean caviar, served alongside house-spun wild berry ice cream.",
    dietary: ['vegetarian', 'gluten-free'],
    pairing: "2016 Domaine Huet Vouvray Moelleux",
    origin: "Tahiti, French Polynesia"
  }
];

export const DINING_AREAS: DiningArea[] = [
  {
    id: 'main-dining',
    name: "Grand Salon Principal",
    tagline: "Opulent Crystal Chandelier & Velvet Banquettes",
    capacity: "Up to 60 Guests",
    description: "The heart of ÉTOILE features soaring double-height ceilings, bespoke Baccarat crystal chandeliers, and intimate leather banquettes surrounded by contemporary gold sculpture art.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000",
    ambiance: "Sophisticated, Romantic & Energetic Fine Dining"
  },
  {
    id: 'chefs-table',
    name: "The Executive Chef's Counter",
    tagline: "Immersive Front-Row Culinary Theater",
    capacity: "Only 10 Guests / Evening",
    description: "An exclusive 10-seat custom marble counter overlooking Chef Julien Laurent and his culinary team as they meticulously plate each dish with pinpoint precision.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000",
    minimumSpend: "$450 per person inclusive of wine pairing",
    ambiance: "Interactive, High-Precision & Educational Artistry"
  },
  {
    id: 'garden-pavilion',
    name: "L'Orangerie Garden Pavilion",
    tagline: "Glass-Enclosed Botanical Conservatory",
    capacity: "Up to 24 Guests",
    description: "A climate-controlled glass greenhouse surrounded by lush exotic flora, gentle water cascading fountains, and starlit city sky views.",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1000",
    ambiance: "Serene, Airy & Celestial Magic"
  },
  {
    id: 'cellar-vault',
    name: "Grand Cru Wine Vault",
    tagline: "Private Dining Amongst 3,500 Vintage Allocations",
    capacity: "12 Guests Maximum",
    description: "Subterranean mahogany and slate private dining chamber encircled by temperature-regulated glass walls revealing rare 19th-century wines.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000",
    minimumSpend: "$2,500 private chamber rental",
    ambiance: "Ultra-Exclusive, Intimate & Historic Luxury"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: "Oscietra Caviar & Smoked Gold Emulsion",
    category: 'cuisine',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1000',
    description: "Plated perfection showcasing Royal Oscietra caviar and edible 24k gold leaf."
  },
  {
    id: 'gal-2',
    title: "Grand Salon Main Dining Room at Twilight",
    category: 'ambiance',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    description: "Baccarat crystal lighting creating a warm glow across velvet banquettes."
  },
  {
    id: 'gal-3',
    title: "Rare Vintage Bordeaux Collection",
    category: 'cellar',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000',
    description: "Over 3,500 vintage bottles preserved in our temperature-controlled vault."
  },
  {
    id: 'gal-4',
    title: "A5 Miyazaki Wagyu & Black Morel Jus",
    category: 'cuisine',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=1000',
    description: "Sear mark precision on Grade A5 BMS 12 Wagyu tenderloin."
  },
  {
    id: 'gal-5',
    title: "Culinary Precision at Chef's Counter",
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1000',
    description: "Chef Julien Laurent hand-finishing microgreen placements."
  },
  {
    id: 'gal-6',
    title: "Valrhona Chocolate Sphere Tableside Pour",
    category: 'cuisine',
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=1000',
    description: "Interactive dessert moment with warm dark cocoa caramel."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: "Michelin Guide Inspectors",
    role: "Official Review",
    publication: "Michelin Guide International",
    quote: "ÉTOILE redefines modern fine dining. Chef Julien Laurent executes each course with stunning poetic clarity, backed by a wine list of legendary proportions.",
    stars: 5,
    year: "2026"
  },
  {
    id: 'test-2',
    author: "Pete Wells",
    role: "Chief Restaurant Critic",
    publication: "The New York Times",
    quote: "A monumental achievement in gastronomy. The A5 Miyazaki Wagyu and Breton Lobster dish alone justify a transatlantic journey.",
    stars: 5,
    year: "2025"
  },
  {
    id: 'test-3',
    author: "Countess Victoria von Bern",
    role: "Frequent Patron & Connoisseur",
    publication: "Robb Report Fine Dining Edition",
    quote: "The service at ÉTOILE is invisible yet omnipresent. Sitting in the Grand Cru Cellar Vault is simply the finest evening in Manhattan.",
    stars: 5,
    year: "2026"
  }
];

export const WINE_ITEMS: WineItem[] = [
  {
    id: 'wine-1',
    name: "Château Margaux Premier Grand Cru Classé",
    vintage: "2010",
    region: "Margaux, Bordeaux, France",
    varietal: "Cabernet Sauvignon, Merlot",
    glassPrice: 220,
    bottlePrice: 2400,
    description: "Opulent aromas of cassis, violets, graphite, and roasted espresso beans with silky seamless structure.",
    sommelierNotes: "Decanted 2 hours prior to service. Unparalleled length and velvet persistence.",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 'wine-2',
    name: "Domaine de la Romanée-Conti Grand Cru",
    vintage: "2018",
    region: "Vosne-Romanée, Burgundy, France",
    varietal: "Pinot Noir",
    bottlePrice: 14500,
    description: "The holy grail of Burgundy. Ethereal notes of wild strawberry, crushed rose petals, truffles, and oriental spice.",
    sommelierNotes: "Extremely limited allocation bottle #0412. Reserved exclusively for tasting menus.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 'wine-3',
    name: "Dom Pérignon Rosé Vintage 'Luminous'",
    vintage: "2015",
    region: "Épernay, Champagne, France",
    varietal: "Pinot Noir, Chardonnay",
    glassPrice: 125,
    bottlePrice: 850,
    description: "Vibrant salmon pink hue with energetic effervescence, ripe raspberry tartness, and smoky mineral finish.",
    sommelierNotes: "Ideal aperitif or paired with Breton Lobster and Caviar.",
    image: "https://images.unsplash.com/photo-1569919659476-f0852f6834b7?auto=format&fit=crop&q=80&w=1000"
  }
];

export const OPENING_HOURS = [
  { day: "Tuesday – Thursday", dinner: "5:30 PM – 10:30 PM", lunch: "Closed" },
  { day: "Friday – Saturday", dinner: "5:00 PM – 11:30 PM", lunch: "12:00 PM – 2:30 PM" },
  { day: "Sunday", dinner: "5:00 PM – 10:00 PM", lunch: "12:00 PM – 3:00 PM" },
  { day: "Monday", dinner: "Private Event Rentals Only", lunch: "Closed" }
];
