/**
 * Shared SEO constants used to build <svelte:head> tags (canonical URLs,
 * Open Graph / Twitter meta, JSON-LD) across all routes.
 *
 * NOTE: SITE_URL is a placeholder. No production domain could be confirmed
 * from the repo (vercel.json has no custom domain, package.json has no
 * homepage field, and no live domain is referenced anywhere in the code).
 * Update SITE_URL to the real production domain before/after this site goes
 * live, then redeploy — every canonical/OG/Twitter/JSON-LD URL derives from
 * this one constant.
 */
export const SITE_URL = 'https://REPLACE_WITH_PRODUCTION_DOMAIN.com';

export const SITE_NAME = 'Luna Pura';

/** Default social share image (1656x945), used unless a page needs a more specific one. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/banner.png`;
export const DEFAULT_OG_IMAGE_WIDTH = 1656;
export const DEFAULT_OG_IMAGE_HEIGHT = 945;

/** Brand logo, used for Organization JSON-LD. */
export const LOGO_URL = `${SITE_URL}/img/logo.png`;

/** Build an absolute canonical URL for a given site-relative path (e.g. "/faq"). */
export function canonicalUrl(path = '/') {
	return `${SITE_URL}${path}`;
}
