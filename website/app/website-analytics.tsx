'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { discovery } from './site-data';
import './website-analytics.css';

const measurementId = 'G-F9TPL6Q1YS';
const disableAnalytics = `ga-disable-${measurementId}` as const;
const preferenceKey = 'phrase-atlas:website-analytics';
const officialSite = new URL(discovery.origin);

type Choice = 'allowed' | 'declined';
type AnalyticsWindow = Window & {
  [disableAnalytics]?: boolean;
  dataLayer?: IArguments[];
  gtag?: (...command: unknown[]) => void;
};

let tabChoice: Choice | null = null;

function readChoice() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    return saved === 'allowed' || saved === 'declined' ? saved : null;
  } catch {
    return tabChoice;
  }
}

function subscribeToChoice(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(preferenceKey, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(preferenceKey, onChange);
  };
}

function saveChoice(choice: Choice) {
  tabChoice = choice;
  try {
    localStorage.setItem(preferenceKey, choice);
  } catch {
    // This tab still honors the choice when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(preferenceKey));
}

function applyAnalyticsChoice(choice: Choice | null) {
  if (location.origin !== officialSite.origin || !location.pathname.startsWith(officialSite.pathname)) return;

  const browser = window as AnalyticsWindow;
  const wasDisabled = browser[disableAnalytics];
  browser[disableAnalytics] = choice !== 'allowed';
  if (choice !== 'allowed') {
    if (choice === 'declined') {
      for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
        document.cookie = `${name}=; Max-Age=0; Path=${officialSite.pathname}; Secure`;
      }
    }
    return;
  }
  if (browser.gtag) {
    if (wasDisabled) browser.gtag('event', 'page_view');
    return;
  }

  const dataLayer = (browser.dataLayer ??= []);
  function gtag(...command: unknown[]): void;
  function gtag() {
    // eslint-disable-next-line prefer-rest-params -- Google tag commands use an Arguments object.
    dataLayer.push(arguments);
  }
  browser.gtag = gtag;
  const advertising = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', { ...advertising, analytics_storage: 'denied' });
  gtag('set', {
    cookie_domain: 'none',
    cookie_path: officialSite.pathname,
  });
  gtag('consent', 'update', { ...advertising, analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

const readServerChoice = () => undefined;

export function WebsiteAnalytics() {
  const choice = useSyncExternalStore(subscribeToChoice, readChoice, readServerChoice);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const firstOption = useRef<HTMLButtonElement>(null);
  const visible = choice === null || settingsOpen;

  useEffect(() => {
    if (choice !== undefined) applyAnalyticsChoice(choice);
  }, [choice]);

  useEffect(() => {
    if (settingsOpen) firstOption.current?.focus();
  }, [settingsOpen]);

  function select(next: Choice) {
    applyAnalyticsChoice(next);
    saveChoice(next);
    if (settingsOpen) settingsButton.current?.focus();
    setSettingsOpen(false);
  }

  return (
    <>
      {choice && (
        <div className="wrap website-analytics-settings">
          <button
            ref={settingsButton}
            type="button"
            aria-expanded={settingsOpen}
            onClick={() => setSettingsOpen(!settingsOpen)}
          >
            网站统计设置
          </button>
        </div>
      )}
      {visible && (
        <section className="website-analytics-notice" aria-labelledby="website-analytics-title">
          <div>
            <h2 id="website-analytics-title">网站访问统计</h2>
            <p>
              经你允许，我们使用 Google Analytics 和 Cookie 统计访问来源、页面浏览和下载链接点击。
              <Link href="/privacy/#website-analytics">了解详情</Link>
            </p>
          </div>
          <div className="website-analytics-actions">
            <button ref={firstOption} type="button" onClick={() => select('declined')}>拒绝统计</button>
            <button type="button" onClick={() => select('allowed')}>允许统计</button>
          </div>
        </section>
      )}
    </>
  );
}
