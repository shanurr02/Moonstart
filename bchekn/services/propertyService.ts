
import { PropertyModel } from '../models/Property';
import { STORAGE_KEYS, getDB, saveDB } from '../config/db';
import { PROPERTIES as INITIAL_PROPERTIES } from '../../constants';

export class PropertyService {
  static getAll(): PropertyModel[] {
    // Map existing constants to full model if they aren't initialized yet
    const defaults = INITIAL_PROPERTIES.map(p => ({
      ...p,
      description: p.description || 'Premium living space with modern amenities.',
      videoUrl: p.videoUrl || '',
      galleryImages: p.galleryImages || [p.image],
      masterPlanImage: p.masterPlanImage || '',
      connectivity: p.connectivity || [],
      totalArea: p.totalArea || 'N/A',
      totalUnits: p.totalUnits || 'N/A'
    }));
    return getDB<PropertyModel[]>(STORAGE_KEYS.PROPERTIES, defaults);
  }

  static getById(id: number): PropertyModel | undefined {
    return this.getAll().find(p => p.id === id);
  }

  static create(property: PropertyModel): PropertyModel {
    const all = this.getAll();
    all.unshift(property);
    saveDB(STORAGE_KEYS.PROPERTIES, all);
    return property;
  }

  static update(id: number, updates: Partial<PropertyModel>): PropertyModel {
    const all = this.getAll();
    const idx = all.findIndex(p => p.id === id);
    if (idx === -1) throw new Error("Property not found");
    
    all[idx] = { ...all[idx], ...updates };
    saveDB(STORAGE_KEYS.PROPERTIES, all);
    return all[idx];
  }

  static delete(id: number): void {
    const all = this.getAll().filter(p => p.id !== id);
    saveDB(STORAGE_KEYS.PROPERTIES, all);
  }
}
