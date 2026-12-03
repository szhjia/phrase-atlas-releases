import type { MetadataRoute } from 'next';
import { discovery } from './site-data';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots {
 return discovery.indexable ? {rules:{userAgent:'*',allow:'/'},sitemap:new URL('sitemap.xml',discovery.origin).href} : {rules:{userAgent:'*',disallow:'/'}};
}
