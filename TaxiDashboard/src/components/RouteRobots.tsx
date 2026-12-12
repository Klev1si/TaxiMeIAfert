import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Per-route robots + canonical for the dashboard SPA.
 *
 * Only the public legal/support pages (linked from the store listings and the
 * website footer) may be indexed. Everything else — login, the admin/company
 * panel, the /get store redirect — gets `noindex, follow`.
 *
 * The static index.html deliberately carries NO noindex: Google may skip
 * rendering a page whose initial HTML says noindex, which would hide the
 * public pages too. /dashboard/* is additionally blocked in public/robots.txt.
 */
const INDEXABLE_PATHS = new Set(['/privacy', '/support']);

function upsert<T extends HTMLElement>(selector: string, create: () => T): T {
  let el = document.head.querySelector<T>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
}

export default function RouteRobots() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const indexable = INDEXABLE_PATHS.has(path);

    const robots = upsert('meta[name="robots"]', () => {
      const m = document.createElement('meta');
      m.name = 'robots';
      return m;
    });
    robots.content = indexable ? 'index, follow' : 'noindex, follow';

    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (indexable) {
      const link = existing ?? upsert('link[rel="canonical"]', () => {
        const l = document.createElement('link');
        l.rel = 'canonical';
        return l;
      });
      // Current URL without query string or hash.
      link.href = window.location.origin + path;
    } else {
      existing?.remove();
    }
  }, [pathname]);

  return null;
}
