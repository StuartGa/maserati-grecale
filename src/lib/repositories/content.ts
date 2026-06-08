import type { CarModel, SiteContent } from '../../types/content';
import siteData from '../../content/site.json';

export interface IContentRepository {
  getSiteContent(): SiteContent;
  getCarModels(): CarModel[];
}

class JsonContentRepository implements IContentRepository {
  getSiteContent(): SiteContent {
    return siteData as SiteContent;
  }

  getCarModels(): CarModel[] {
    return this.getSiteContent().models.models;
  }
}

export const contentRepository: IContentRepository = new JsonContentRepository();
