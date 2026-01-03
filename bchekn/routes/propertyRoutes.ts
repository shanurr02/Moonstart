
import { PropertyController } from '../controllers/propertyController';
import { PropertyModel } from '../models/Property';

export const propertyApi = {
  fetchProperties: () => PropertyController.getListings(),
  createProperty: (data: Partial<PropertyModel>) => PropertyController.addListing(data),
  updateProperty: (id: number, data: Partial<PropertyModel>) => PropertyController.updateListing(id, data),
  deleteProperty: (id: number) => PropertyController.removeListing(id)
};
