const warmedUrls = new Set();

/**
 * Silently pre-warms a live demo (and same-origin `/api/health` rewrite when applicable)
 * once per session on hover/focus so cold-start hosts wake up before click.
 */
export function prewarmUrl(url) {
  if (!url || typeof window === 'undefined') return;
  if (!warmedUrls.has(url)) {
    warmedUrls.add(url);
    fetch(url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
  }

  if (url.includes('arvo-frontdesk')) {
    try {
      const apiWarm = new URL('/api/health', url).toString();
      if (!warmedUrls.has(apiWarm)) {
        warmedUrls.add(apiWarm);
        fetch(apiWarm, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
      }
    } catch {
      // ignore invalid URL
    }
  }
}
