import type { Metadata } from 'next';
import { discovery } from './site-data';
import { WebsiteAnalytics } from './website-analytics';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(discovery.origin),
  title: discovery.title,
  description: discovery.description,
  robots:{index:discovery.indexable,follow:discovery.indexable},
  icons:{icon:'/phrase-atlas-releases/icon.png'},
  ...(discovery.indexable?{alternates:{canonical:discovery.origin}}:{}),
  openGraph:{type:'website',siteName:'词间 Phrase Atlas',locale:'zh_CN',title:discovery.title,description:discovery.description,
    images:[{url:new URL('neighborhood.webp', discovery.origin).href,alt:'词间英语听力练习场景插画'}],
    ...(discovery.indexable?{url:discovery.origin}:{})},
  twitter:{card:'summary_large_image',title:discovery.title,description:discovery.description,images:[new URL('neighborhood.webp', discovery.origin).href]},
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}<WebsiteAnalytics /></body></html>;}
