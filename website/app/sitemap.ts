import type { MetadataRoute } from 'next';
import { discovery } from './site-data';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap {return discovery.indexable ? [{url:discovery.origin},{url:new URL('privacy/',discovery.origin).href}] : [];}
