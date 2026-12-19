# Security Summary

**Reviewed Files**: 14
**Issues Resolved**: 0

No exploitable runtime vulnerabilities were found in the application code. Because the site is pre-rendered static HTML with no database, login system, file uploads, or backend API routes, its attack surface is very small.

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Secrets & Keys | `src/`, `server.ts`, `.gitignore` | Zero API keys, passwords, or private tokens are stored in code. Local `.env*` files are ignored by Git. |
| Safe Text Rendering (Mock Test) | `src/pages/mock-test.astro` | All questions, options, tags, and explanations are rendered with `textContent` / `createTextNode` instead of raw HTML injection. Embedded JSON escapes `<` as `\u003c`. |
| Safe Metadata Injection | `src/layouts/BaseLayout.astro` | Structured data (`application/ld+json`) is serialized with `JSON.stringify` and escapes `<` as `\u003c` so script tags cannot break out. |
| XML & Feed Escaping | `src/pages/rss.xml.ts`, `src/pages/sitemap-index.xml.ts`, `src/pages/sitemap-0.xml.ts` | All URLs, titles, and descriptions are escaped before writing XML output. |
| Static Server Headers | `server.ts` | Removes the `X-Powered-By` header, serves only built files from `dist/`, ignores dotfiles by default, and sets `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy`. |
| Optional PHP Edition | `php/.htaccess`, `php/index.php`, `php/lib/notes.php` | Blocks direct HTTP access to `lib/` and `content/`, validates the `Host` header and post slugs with strict patterns, escapes HTML/XML with `htmlspecialchars`, and allows only `#`, `/`, `http://`, and `https://` links. |
| Client Storage Only | `src/pages/mock-test.astro`, `src/layouts/BaseLayout.astro` | Only non-sensitive theme preference (`astrolabe-theme`) and mock test best scores (`pharmanotes-mock-best`) are stored in the browser's `localStorage`. |
| Dependency Check | `package.json`, `bun.lock` | `bun audit` reported 3 moderate build-time advisories in `css-what` (via `cheerio` and Astro's `svgo` SVG optimizer). Neither runs on untrusted user input at runtime. |
