import Image from 'next/image';
import Link from 'next/link';
import { DesktopDownload } from './desktop-download';
import { PracticeFlow } from './practice-flow';
import { releases, discovery, questions } from './site-data';

export default function Home() {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Phrase Atlas',
    alternateName: '词间',
    description: discovery.description,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'macOS, Windows',
    inLanguage: ['zh-CN', 'en'],
    featureList: ['分组听力', '逐句跟读', '配图与可切换中文翻译'],
    ...(discovery.indexable ? { url: discovery.origin } : {}),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}} />
    <a className="skip" href="#main">跳转到正文</a>
    <header className="top"><div className="wrap top-inner">
      <a className="brand" href="#"><Image src="/phrase-atlas-releases/icon.png" width={34} height={34} alt="" /><span>词间 <small>Phrase Atlas</small></span></a>
      <nav aria-label="主导航"><a href="#practice">练习方式</a><a href="#faq">常见问题</a><a className="nav-download" href="#download">下载</a></nav>
    </div></header>
    <main id="main" className="wrap">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Image className="hero-icon" src="/phrase-atlas-releases/icon.png" width={68} height={68} alt="" />
          <h1 id="hero-title">听懂一句，再说一句<span>。</span></h1>
          <p className="lead"><strong>词间 Phrase Atlas</strong> 是一款桌面英语听力与逐句跟读应用。</p>
          <div className="hero-actions"><a className="button primary" href="#download">下载词间</a></div>
          <p className="hero-note">macOS 通用版 · Windows x64</p>
        </div>
      </section>
      <PracticeFlow />
      <section className="download-section" id="download" aria-labelledby="download-title">
        <div className="desktop-download">
          <h2 id="download-title">下载桌面版</h2>
          <DesktopDownload releases={releases} />
          <Link className="desktop-download-privacy" href="/privacy/">隐私政策</Link>
        </div>
      </section>
      <section className="faq" id="faq" aria-labelledby="faq-title">
        <div><h2 id="faq-title">常见问题</h2></div>
        <dl>{questions.map(([q,a])=><div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      </section>
    </main>
    <footer><div className="wrap footer-inner"><a className="brand" href="#"><Image src="/phrase-atlas-releases/icon.png" width={27} height={27} alt="" /><span>词间 <small>Phrase Atlas</small></span></a></div></footer>
  </>;
}
