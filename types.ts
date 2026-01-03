
export type UserRole = 'admin' | 'seller' | 'guest';

export interface ConnectivityPoint {
  icon: string;
  title: string;
  dist: string;
  time: string;
}

export interface ListingProperty {
  id: number;
  title: string;
  city: string;
  locationLabel: string;
  priceLac: number;
  priceLabel: string;
  sqft: number;
  beds: number;
  baths: number;
  type: string;
  furnishing: string;
  amenities: string[];
  isNew: boolean;
  createdAt: number;
  image: string;
  // Enhanced Fields
  description?: string;
  videoUrl?: string;
  galleryImages?: string[];
  masterPlanImage?: string;
  connectivity?: ConnectivityPoint[];
  totalArea?: string;
  totalUnits?: string;
}

export interface CommunityFAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  img: string;
  name: string;
  role: string;
  text: string;
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  footerAddress: string;
}
