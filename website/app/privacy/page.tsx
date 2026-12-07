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
    <section id="website-analytics">
      <h2>官网访问统计</h2>
      <p>你允许统计后，词间官网会通过 Google Analytics 和 Cookie 统计访问来源、页面浏览和下载链接点击。Google 会处理浏览器与设备信息及这些访问事件。词间关闭了此统计的个性化广告功能，你可以通过页面底部的「网站统计设置」随时撤回选择。</p>
      <p><a className="website-analytics-privacy-link" href="https://policies.google.com/privacy/partners?hl=zh-CN">了解 Google 如何处理网站访问数据</a></p>
    </section>
    {sections.map(section => {
      const [heading, ...body] = section.split(/\r?\n/);
      return <section key={heading}><h2>{heading}</h2><p>{body.join(' ')}</p></section>;
    })}
  </main>;
}
