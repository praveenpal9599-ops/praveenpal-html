// True when the built site is opened directly from disk (double-clicking dist/index.html).
export const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';

// Folder the site is served from on the web server: '/' for the domain root, '/test/' for bizhawkz.com/test/.
// Set at build time with VITE_SITE_BASE (see the build scripts in package.json).
const rawBase = (import.meta.env.VITE_SITE_BASE as string | undefined) || '/';
export const siteBase = `/${rawBase.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
/** React Router basename: undefined at the root, '/test' in a subfolder. */
/** '/about/' -> '/about' (Apache adds a trailing slash to folder URLs). */
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

export const routerBasename = siteBase === '/' ? undefined : siteBase.slice(0, -1);

// Files in /public live in the site folder on a web server, but must be
// relative to dist/index.html when the site is opened from disk.
export const publicAsset = (path: string) => (isFileProtocol ? `.${path}` : siteBase + path.replace(/^\//, ''));

// Background images used in CSS. CSS url() paths can't adapt to file:// vs. server or to page depth,
// so they are exposed as CSS variables (--img-*) and set here and in the prerendered HTML.
export const cssImages: Record<string, string> = {
  '--img-page-hero': '/images/bg_bizhwakz-2-scaled.jpg',
  '--img-creative': '/images/creative.jpg',
};
export function applyCssImages(resolve: (path: string) => string = publicAsset) {
  if (typeof document === 'undefined') return;
  for (const [name, path] of Object.entries(cssImages)) document.documentElement.style.setProperty(name, `url("${resolve(path)}")`);
}

// In-page anchor links (#main, #selected-work) would be treated as routes by the
// hash router, so scroll to the element instead.
export function scrollToId(event: { preventDefault(): void }, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  event.preventDefault();
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  if (el.tabIndex >= 0 || el.hasAttribute('tabindex')) el.focus({ preventScroll: true });
}
