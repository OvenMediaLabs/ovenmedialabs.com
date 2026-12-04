import React, {useState, useEffect} from 'react';
import {useLocation} from '@docusaurus/router';
import blogIndex from '@site/src/data/blog-index.json';

const imageMap: Record<string, string> = (() => {
  try {
    const ctx = (require as any).context('@site/blog', true, /\.(png|jpe?g|webp)$/);
    const map: Record<string, string> = {};
    (ctx.keys() as string[]).forEach((key: string) => {
      const m = key.match(/^\.\/(.+)$/);
      if (m) { const mod = ctx(key); map[m[1]] = (mod as any)?.default ?? mod; }
    });
    return map;
  } catch { return {}; }
})();

const latest = (blogIndex as any[])[0];
const BLOG_SLUG = latest?.slug ?? '';
const BLOG_URL = latest?.permalink ?? '/blog';
const BLOG_TITLE = latest?.title ?? '';
const HIGH_PRIORITY_TAGS = ['exhibition', 'benchmark', 'release', 'case-study'];
const LOW_PRIORITY_TAGS = new Set(['ome', 'ovenplayer', 'ovenmedialabs', 'overmediaengine', 'news']);
const LABEL = (() => {
  const tags: string[] = latest?.tags ?? [];
  return (
    tags.find(t => HIGH_PRIORITY_TAGS.includes(t.toLowerCase())) ??
    tags.find(t => !LOW_PRIORITY_TAGS.has(t.toLowerCase())) ??
    tags.find(t => t.toLowerCase() === 'news') ??
    tags.find(t => LOW_PRIORITY_TAGS.has(t.toLowerCase()) && t.toLowerCase() !== 'ome') ??
    tags.find(t => t.toLowerCase() === 'ome') ??
    tags[0] ?? ''
  );
})();
const THUMBNAIL = latest ? (imageMap[`${latest.dir}/${latest.image}`] ?? '') : '';
const STORAGE_KEY = `oml_ann_${BLOG_SLUG}`;

export default function AnnouncementBanner(): React.ReactElement | null {
  const {pathname} = useLocation();
  const [visible, setVisible] = useState(false);

  const isOnPost = BLOG_SLUG && pathname.includes(BLOG_SLUG);

  useEffect(() => {
    if (isOnPost) {
      setVisible(false);
      return;
    }
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      if (val && Date.now() - parseInt(val, 10) < 24 * 60 * 60 * 1000) return;
    } catch {}
    setVisible(true);
  }, [pathname]);

  if (!visible) return null;

  const dismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setVisible(false);
  };

  const snooze = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {localStorage.setItem(STORAGE_KEY, String(Date.now()));} catch {}
    setVisible(false);
  };

  return (
    <div className="ann-banner">
      <a href={BLOG_URL} className="ann-banner-link">
        <img src={THUMBNAIL} className="ann-banner-thumb" alt="" aria-hidden="true" />
        <span className="ann-banner-body">
          <span className="ann-banner-label">{LABEL}</span>
          <span className="ann-banner-title">{BLOG_TITLE}</span>
        </span>
        <span className="ann-banner-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </a>
      <div className="ann-banner-footer">
        <button className="ann-banner-snooze" onClick={snooze}>Don't show again today</button>
        <button className="ann-banner-close" onClick={dismiss} aria-label="닫기">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
