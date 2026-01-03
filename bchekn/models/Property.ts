
import { ConnectivityPoint } from '../../types';

export interface PropertyModel {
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
  
  // Enhanced Fields from SinglePropertyPage
  description: string;
  videoUrl: string;
  galleryImages: string[];
  masterPlanImage: string;
  connectivity: ConnectivityPoint[];
  totalArea: string;
  totalUnits: string;
}

export const validateProperty = (p: Partial<PropertyModel>): string | null => {
  if (!p.title) return "Title is required";
  if (!p.priceLac || p.priceLac <= 0) return "Valid price is required";
  if (!p.locationLabel) return "Location label is required";
  return null;
};
