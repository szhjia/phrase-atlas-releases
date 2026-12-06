'use client';

import { useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from 'react';
import { detectPlatform, type Platform, type Release } from './platform';
import './desktop-download.css';

const platformChangeEvent = 'phrase-atlas:download-platform';
const serverPlatform = () => null;

function watchPlatform(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  window.addEventListener(platformChangeEvent, onChange);
  return () => {
    window.removeEventListener('hashchange', onChange);
    window.removeEventListener(platformChangeEvent, onChange);
  };
}

function preferredPlatform(): Platform | null {
  if (location.hash === '#download-mac') return 'mac';
  if (location.hash === '#download-windows') return 'windows';

  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  return detectPlatform(
    nav.userAgentData?.platform || nav.platform,
    nav.userAgent,
    nav.maxTouchPoints,
    nav.userAgentData?.mobile,
  );
}

function PlatformIcon({ platform }: { platform: Platform }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {platform === 'mac' ? (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8m-4-4v4" />
        </>
      ) : (
        <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
      )}
    </svg>
  );
}

export function DesktopDownload({ releases }: { releases: readonly [Release, Release] }) {
  const preferred = useSyncExternalStore(watchPlatform, preferredPlatform, serverPlatform);
  const active = releases.find(release => release.platform === preferred) ?? releases[0];
  const tabs = useRef<Partial<Record<Platform, HTMLButtonElement | null>>>({});
  const [requested, setRequested] = useState<Platform | null>(null);

  function selectPlatform(platform: Platform) {
    if (platform === active.platform) return;
    window.history.replaceState(window.history.state, '', '#download-' + platform);
    window.dispatchEvent(new Event(platformChangeEvent));
    setRequested(null);
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = releases.length;
    let target: Release;
    switch (event.key) {
      case 'ArrowRight': target = releases[(index + 1) % count]; break;
      case 'ArrowLeft': target = releases[(index + count - 1) % count]; break;
      case 'Home': target = releases[0]; break;
      case 'End': target = releases[count - 1]; break;
      default: return;
    }
    event.preventDefault();
    selectPlatform(target.platform);
    tabs.current[target.platform]?.focus();
  }

  function showDownloadGuide(event: MouseEvent<HTMLAnchorElement>, platform: Platform) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setRequested(platform);
  }

  return (
    <>
      <div className="desktop-download-picker">
        <div className="desktop-platform-tabs" role="tablist" aria-label="操作系统">
          <span className="desktop-platform-selection" data-platform={active.platform} aria-hidden="true" />
          {releases.map(({ platform, label }, index) => {
            const selected = active.platform === platform;
            return (
              <button
                key={platform}
                id={'download-' + platform}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={'installer-' + platform}
                tabIndex={selected ? 0 : -1}
                ref={node => { tabs.current[platform] = node; }}
                onClick={() => selectPlatform(platform)}
                onKeyDown={event => handleKey(event, index)}
              >
                <PlatformIcon platform={platform} />
                {label}
              </button>
            );
          })}
        </div>
        {releases.map(release => (
          <div
            className="desktop-platform-panel"
            key={release.platform}
            id={'installer-' + release.platform}
            role="tabpanel"
            aria-labelledby={'download-' + release.platform}
            hidden={active.platform !== release.platform}
          >
            {release.url ? (
              <a
                className="button primary desktop-download-action"
                href={release.url}
                onClick={event => showDownloadGuide(event, release.platform)}
              >
                <PlatformIcon platform={release.platform} />
                下载 {release.label} 版
              </a>
            ) : <p className="desktop-download-unavailable">暂未提供下载</p>}
            <p className="desktop-download-meta">
              <span>{release.build} · {release.extension} 安装包</span>
              <span>{release.requirements} · {release.architecture}</span>
            </p>
            <p className="desktop-download-feedback" role="status">
              {requested === release.platform ? '请在浏览器的下载列表中查看安装包。' : ''}
            </p>
            <ol className="desktop-install-steps" aria-label="安装步骤" data-requested={requested === release.platform}>
              {release.installationSteps.map(([title, detail], index) => (
                <li key={title}>
                  <span className="desktop-step-number" aria-hidden="true">{index + 1}</span>
                  <div><strong>{title}</strong><p>{detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <noscript>
        <style>{'.desktop-download-picker { display: none; }'}</style>
        <div className="desktop-download-fallback">
          {releases.map(({ label, platform, url }) => url && (
            <a key={platform} className="button primary" href={url}>下载 {label} 版</a>
          ))}
        </div>
      </noscript>
    </>
  );
}
