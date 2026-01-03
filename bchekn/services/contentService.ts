
import { SiteContentModel, defaultContent } from '../models/SiteContent';
import { STORAGE_KEYS, getDB, saveDB } from '../config/db';

export class ContentService {
  static getSettings(): SiteContentModel {
    return getDB<SiteContentModel>(STORAGE_KEYS.SETTINGS, defaultContent);
  }

  static updateSettings(data: Partial<SiteContentModel>): SiteContentModel {
    const current = this.getSettings();
    const updated = { ...current, ...data };
    saveDB(STORAGE_KEYS.SETTINGS, updated);
    return updated;
  }
}
