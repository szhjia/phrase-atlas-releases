import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: '隐私政策 · 词间', alternates: { canonical: 'https://szhjia.github.io/phrase-atlas-releases/privacy/' } };

export default function PrivacyPage() {
  const text = readFileSync(join(process.cwd(), 'public/privacy.txt'), 'utf8');
  const [title, ...sections] = text.trim().split(/\r?\n\s*\r?\n/);
  return <main className="wrap privacy-policy">
    <Link href="/#download">返回下载页</Link>
    <h1>{title}</h1>
    {sections.map(section => {
      const [heading, ...body] = section.split(/\r?\n/);
      return <section key={heading}><h2>{heading}</h2><p>{body.join(' ')}</p></section>;
    })}
  </main>;
}
