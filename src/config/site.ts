/**
 * Central Branding & Site Configuration
 * -------------------------------------
 * Edit this file to rename your site, change your tagline, swap in a logo
 * image (place it in /public/ and set `logoUrl: '/logo.png'`), update your
 * curriculum/program label, contact email, footer text, or paste your
 * Google Search Console, Google Analytics, and Google AdSense IDs.
 */
export const SITE = {
  /** Brand name shown in the header, page titles, footer, RSS, and SEO */
  name: 'dpharm.blog',

  /** Short subtitle used in the RSS feed and footer */
  tagline: 'D.Pharm 1st Year Study Notes',

  /** Program / level label used across pages and structured data */
  program: 'D.Pharm 1st Year',

  /** Curriculum / syllabus code shown on index, syllabus, and footer */
  curriculum: 'PCI ER-2020',

  /** Fallback domain if SITE_URL / APP_URL environment variable is not set */
  defaultUrl: 'https://pharmanotes.app',

  /** Contact email shown on Contact Us, Privacy Policy, DMCA, and Disclaimer */
  contactEmail: 'contact@pharmanotes.app',

  /** Date shown at the top of Privacy Policy, DMCA, and Disclaimer */
  policyLastUpdated: 'December 2026',

  /** Optional logo image in /public (e.g. '/logo.png'). Leave '' for text only. */
  logoUrl: '',

  /** Optional alt text when logoUrl is set */
  logoAlt: 'PharmaNotes',

  /** Favicon path inside /public */
  faviconUrl: '/favicon.svg',

  /** Default site description for SEO, OpenGraph, and JSON-LD */
  description:
    'Structured D.Pharm 1st Year revision notes across all 5 PCI ER-2020 subjects.',

  /** Homepage <title> and hero heading */
  homeTitle: 'PharmaNotes — D.Pharm 1st Year Notes & Study Guides',
  homeHeadline: 'D.Pharm 1st Year Notes & Chapter Study Guides',
  homeDescription:
    'Read concise D.Pharm 1st Year Markdown notes across Pharmaceutics, Chemistry, Pharmacognosy, Anatomy, and Social Pharmacy.',

  /** Footer text (left side) */
  footerText: 'PharmaNotes — D.Pharm 1st Year Study Notes (PCI ER-2020)',

  /** RSS feed metadata */
  rssTitle: 'PharmaNotes — D.Pharm 1st Year Study Notes',
  rssDescription:
    'Structured PCI ER-2020 Markdown revision notes across all 5 D.Pharm 1st Year subjects.',

  /**
   * Optional Google Integrations (Leave blank '' until you are ready)
   * -----------------------------------------------------------------
   * - googleSiteVerification: content value from Search Console <meta> tag
   * - gaMeasurementId: GA4 Measurement ID (e.g. 'G-XXXXXXXXXX')
   * - adsenseClientId: AdSense publisher ID (e.g. 'ca-pub-1234567890123456')
   *   Note: For AdSense, also place your `ads.txt` file inside `/public/ads.txt`.
   */
  googleSiteVerification: '',
  gaMeasurementId: '',
  adsenseClientId: '',
} as const;
