
import { ContentService } from '../services/contentService';
import { SiteContentModel } from '../models/SiteContent';

export class ContentController {
  static getSiteContent() {
    try {
      return ContentService.getSettings();
    } catch (error) {
      console.error("Failed to load site content", error);
      return null;
    }
  }

  static updateSiteContent(data: Partial<SiteContentModel>) {
    try {
      return ContentService.updateSettings(data);
    } catch (error) {
      throw new Error("Failed to update site content");
    }
  }
}
