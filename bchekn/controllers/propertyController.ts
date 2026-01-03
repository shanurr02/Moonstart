
import { PropertyService } from '../services/propertyService';
import { PropertyModel, validateProperty } from '../models/Property';

export class PropertyController {
  static getListings() {
    try {
      return PropertyService.getAll();
    } catch (error) {
      console.error("Failed to fetch listings", error);
      return [];
    }
  }

  static addListing(data: Partial<PropertyModel>) {
    const error = validateProperty(data);
    if (error) throw new Error(error);

    const newProperty: PropertyModel = {
      id: Date.now(),
      title: data.title!,
      city: data.city || 'Mumbai',
      locationLabel: data.locationLabel!,
      priceLac: data.priceLac!,
      priceLabel: `₹${data.priceLac} Lac`,
      sqft: data.sqft || 0,
      beds: data.beds || 0,
      baths: data.baths || 0,
      type: data.type || 'Apartment',
      furnishing: data.furnishing || 'Unfurnished',
      amenities: data.amenities || [],
      isNew: true,
      createdAt: Date.now(),
      image: data.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa',
      description: data.description || '',
      videoUrl: data.videoUrl || '',
      galleryImages: data.galleryImages || [data.image || ''],
      masterPlanImage: data.masterPlanImage || '',
      connectivity: data.connectivity || [],
      totalArea: data.totalArea || '',
      totalUnits: data.totalUnits || ''
    };

    return PropertyService.create(newProperty);
  }

  static updateListing(id: number, data: Partial<PropertyModel>) {
    return PropertyService.update(id, data);
  }

  static removeListing(id: number) {
    return PropertyService.delete(id);
  }
}
