
import { ContentController } from '../controllers/contentController';
import { SiteContentModel } from '../models/SiteContent';

export const contentApi = {
  fetchContent: () => ContentController.getSiteContent(),
  updateContent: (data: Partial<SiteContentModel>) => ContentController.updateSiteContent(data)
};
