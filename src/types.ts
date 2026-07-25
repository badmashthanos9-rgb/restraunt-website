export interface MenuItem {
  id: string;
  name: string;
  frenchName?: string;
  category: 'tasting' | 'entrees' | 'mains' | 'desserts' | 'wines';
  description: string;
  price: number;
  currency: string;
  image: string;
  dietary: ('gluten-free' | 'vegetarian' | 'vegan' | 'contains-nuts' | 'chef-signature')[];
  pairing?: string;
  calories?: string;
  origin?: string;
  highlights?: string[];
}

export interface DiningArea {
  id: string;
  name: string;
  tagline: string;
  capacity: string;
  description: string;
  image: string;
  minimumSpend?: string;
  ambiance: string;
}

export interface ReservationDetails {
  id?: string;
  date: string;
  time: string;
  guests: number;
  areaId: string;
  guestName: string;
  email: string;
  phone: string;
  occasion: string;
  dietaryRestrictions: string;
  specialRequests: string;
  status: 'confirmed' | 'pending';
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'cuisine' | 'ambiance' | 'cellar' | 'kitchen';
  image: string;
  description: string;
  aspectRatio?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  publication: string;
  quote: string;
  stars: number;
  year: string;
  avatar?: string;
}

export interface PressAward {
  title: string;
  subtitle: string;
  organization: string;
  year: string;
  badge: string;
}

export interface WineItem {
  id: string;
  name: string;
  vintage: string;
  region: string;
  varietal: string;
  glassPrice?: number;
  bottlePrice: number;
  description: string;
  sommelierNotes: string;
  pairingDish?: string;
  image: string;
}
