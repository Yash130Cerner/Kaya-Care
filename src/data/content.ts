import data from './siteContent.json';
import type { SiteContent } from '@/types/content';

/**
 * Single source of truth for all site copy.
 * Import this anywhere: `import { content } from '@/data/content';`
 * To change text, edit `siteContent.json` - not the components.
 */
export const content = data as SiteContent;
