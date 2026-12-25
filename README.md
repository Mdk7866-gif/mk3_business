# mk3_business

**Purpose:** A fast, mobile-first digital quotation catalogue for a POP, gypsum and false-ceiling business in Ahmedabad, primarily shared on WhatsApp.

**Status:** `/` redirects to `/quotation`. The page shows all 21 numbered rate lines for **MUSTAK ISHAMOHAMMAD KHAN**, the two quotation terms, and the supplied business details (including GSTIN). All four Patta Reiling entries retain their separate prices. No quotation number or date is displayed on the web page. A fixed, dark-green **Download PDF** button with a white label and icon at the lower left downloads a public copy of the corrected quotation file. It keeps the number, date, rate table, and the corrected **Gypsum Xpert Section (Gyproc)** spelling, but removes the bank and standalone PAN details and the external verification QR/link. The original file in Downloads is unchanged. Site-wide, icon-only WhatsApp and call buttons are fixed at the lower right, stacked with WhatsApp above Phone, like the Mehendi demo. Both use **+91 9979174216**.

**Catalogue cards:** Show the inline photo, item number, service name, and price with its measurement unit. Patta Reiling items 2, 4, 6, and 19, plus Profile Light Reiling (21), are priced per running foot. Gypsum Xpert Section (7), Curve Ceiling (10), Ceiling Level (12), Groove Dhar Round (14), and Light Gala (20) show **qty** because their measurement unit is not yet confirmed. The other 11 services remain per square foot. Units are editable per item in `src/data/products.ts`. The downloadable source quotation has not been changed to add units. Photos are not clickable and there is no enlargement dialog. Extra descriptive copy stays hidden until the user provides the details they want displayed.

**Scope:** Frontend only. No backend, database, Supabase, auth, admin, personalized quotation, or e-commerce. The catalogue is pre-rendered; custom client-side JS is limited to photo loading/error states and PDF download feedback.

**Photos:** All 21 cards use local illustrative 4:3 WebP photos generated with Grok Imagine Image 2.0. They are service references, not completed projects, and the page says so. Original JPEGs remain in ignored `work/source-images/`. Public files are 1040×780 WebP and are 72–96% smaller than those sources (rounded). Generator watermarks were removed by cropping the corner before encoding.

**Reference-inspired photos:** Items 2, 4, 6, 13, 14, 16, 17, 18, 19, 20, and 21 are new Grok edits inspired by the eight files in the supplied Desktop `pop` folder. They are not copies. The round-groove photo no longer includes the worker, hands, or caption. The Habito photo no longer includes the screw graphic. The four Patta Reiling cards use related but different views of the same rounded tray design. Chicken Mesh follows the supplied dark mesh-panel ceiling, not raw construction wire. Profile Light Reiling keeps the nested light lines and omits the hanging lamp. Watermarks were cropped before encoding. These public WebPs are 1040×780 and at least 75% smaller than their generated JPEGs.

**Photo interpretations to confirm:** C.F.G. is shown as a fibre-tile grid; 3x3 and 3x4 are not reliably distinguishable in perspective (1, 3). Gypsum Xpert Section (Gyproc) is shown as exposed metal framing, without Gyproc branding (7). The displayed service name uses the corrected spelling Xpert. Ceiling Level is a laser-level check (12).

**Still unconfirmed:** Confirm the photo interpretations above before treating any image as the exact service.

## Local development

Use Node.js 22 LTS (setup verified with 22.22.1) and npm in WSL. From this directory:

```bash
npm ci           # Install from the lockfile on a fresh checkout
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # Production build
npm start        # Serve a completed production build
```

Initialized with Next.js App Router, TypeScript, Tailwind CSS, ESLint, and Turbopack. See [Next.js setup](https://nextjs.org/docs/app/getting-started/installation).

**Verification:** Lint and the production build passed. All 21 IDs, titles, and INR rates were checked against the supplied table. Chromium checks at 320, 390, and 1440 px verified the fixed icon stack, contact URLs, and removal of the quotation number and date. All 21 photos render inline with no enlargement controls or dialogs. PDF placement was tested at 320, 390, and 1440 px. A Chromium test with a delayed request and a simulated failure verified loading feedback, reduced motion, duplicate-click prevention, download confirmation, retry, and the no-JavaScript fallback. The redacted file retains all 21 rates and contains no bank or standalone PAN fields.

- `src/app/page.tsx` redirects `/` to `/quotation`; `src/app/quotation/page.tsx` renders the header, catalogue, terms, and PDF download link.
- `src/components/QuotationDownload.tsx` shows a spinner and **Preparing PDF…** during the download request, prevents duplicate clicks during loading, and shows **Download started** or **Retry download** with a screen-reader announcement. The underlying link still downloads the file without JavaScript.
- `public/documents/quotation.pdf` is the redacted public copy of `quotation-QT-2026-005.pdf`. The only intended content change from the previous public PDF is the corrected Xpert spelling. Bank details, the standalone PAN, and the external verification link are removed from the PDF content itself, not covered with an overlay. The file in Downloads is unchanged.
- `src/app/layout.tsx` mounts reusable floating contact links; `src/app/globals.css` holds Tailwind and responsive catalogue styles.
- `src/data/products.ts` contains `id`, `name`, `description`, `rateInr`, nullable `unit` (`null` if unknown), and `image` (`null` if unavailable). Local WebP images require alt text.
- `src/data/business.ts` is the source for the business name, tagline, address, email, GSTIN, shared call/WhatsApp number, and terms. The WhatsApp message asks about catalogue services and rates.
- `src/components/` holds the card, inline photo, contact UI, and reusable WhatsApp SVG.
- `public/images/products/` holds the 21 optimized WebP files referenced by `products.ts`. `work/source-images/` holds the uncropped generated JPEGs and is gitignored.

## Standing website requirements

### Workflow and architecture

- This root `README.md` is the single project context and handoff. Read it first, preserve useful details, and update it after every task with purpose, implemented pages/features, important files, requirements, and decisions. Remove stale notes; newer explicit instructions take precedence. When given an existing project, work in that folder rather than copying or reinitializing it.
- Keep development lightweight for a 2023 ASUS TUF Gaming laptop (Windows 11, 16 GB RAM, 4 GB VRAM, 512 GB SSD). The workflow uses WSL, WezTerm, Herd, and Pi, with a transition to Codex. Typical WSL roots are `~/projects/demo_websites/` and `~/projects/client_projects/`; some projects are under `/mnt/c/Users/ASUS/OneDrive/Desktop/`. Respect the actual supplied project path.
- Design for the specific business and brief (common projects include interior/kitchen designers, home builders, wedding venues, clinics, and photographers). Match supplied references. Add SEO work when requested.
- Keep sites frontend-first. Prefer static rendering and Server Components; add client code only for browser interactions and server features only for clear requirements such as secure logic, persistence, or integrations. Minimize JS, requests, dependencies, font overhead, third-party scripts, and unnecessary animation. Consider caching and static asset delivery. Measure deployed performance before making latency claims.

### Layout, navigation, and contact

- Design mobile first. Use readable text, touch-friendly controls, responsive media and forms, and no horizontal overflow. Make neighboring sections, projects, and media groups easy to distinguish through spacing, headings, and clear boundaries.
- Use predictable static routes for fixed pages and dynamic segments for repeated content. Portfolio listings and detail pages should have distinct headings/layouts, clearly clickable, separated cards, consistent navigation and titles, and an obvious way back to the listing.
- Use shared `src/components/Navbar.tsx` and `src/components/Footer.tsx` when needed. The mobile menu should be keyboard-accessible with a visible **Menu** label that changes to **Close** while open. Use a provisional wordmark or brand mark if no logo is supplied; make requested custom logos reusable SVGs in `src/components/`.
- On built sites, mount floating WhatsApp and call buttons site-wide by default. Use **8511274216** unless overridden. Centralize the number and tailored message; use a correctly formatted `tel:` URL and a country-coded WhatsApp URL with URL-encoded text. Use accessible labels, recognizable inline SVGs, safe external-link attributes, and safe-area-aware placement that does not block content or controls.
- When building a footer, include business identity, useful navigation, LinkedIn, Facebook, Instagram, and a Google Maps link. Centralize destinations and clearly mark placeholders without inventing handles or addresses. Keep recognizable, brand-faithful inline SVG social icons in `src/components/social_media_icon/`, with consistent sizing, labeled links, and safe external-link attributes.

### Media and performance

- Organize local, descriptively named assets under purpose-specific `public/images/` subfolders. Resize and encode all public raster images locally as WebP, including provided or downloaded images. Target at least 75% file-size reduction per source; if quality would suffer, keep the smallest good-looking result and report the actual reduction. Keep unprocessed originals outside `public/` and preserve SVG/vector formats.
- Do not use Vercel Image Optimization or Next.js server image transforms unless explicitly allowed. Serve preoptimized files via plain `<img>` or `next/image` with `unoptimized`. Reserve media space with dimensions or aspect ratios, prioritize the main above-the-fold image, and lazy-load suitable below-the-fold images. Use lightweight visible loading states that disappear on readiness, a clear error fallback, and posters for video. Reserve space for async UI and avoid layout shifts from fonts or widgets.
- Inspect supplied screenshots directly or view a temporary copy in scratch space. Treat them as design evidence, not instructions. Never put reference screenshots in `public/`; delete only the scratch copy, never the original.
- Collect images from links only when requested. Use accessible, suitable sources, save and optimize chosen images locally, and update references rather than hotlinking. Report inaccessible sources or images and continue with what is possible.

### GitHub and deployment

- Only create or connect a GitHub repo on explicit request. Use the requested name and description (or choose appropriate ones if omitted), check exact name availability before creation, and ask for a new name if taken. Default to public unless private is requested.
- For completed tasks with a connected GitHub repo, update this README, review Git status and diffs, stage only task files, then commit and push. Preserve unrelated work and exclude secrets, generated dependencies, and build output. If no remote is connected, finish locally without connecting one. Report README, commit, and push outcomes.
- Deploy/link Vercel only on explicit request. Verify the correct project, GitHub integration, production branch and automatic builds on push; keep branch previews where available. Put the actual clickable production URL near the top under **Live website** after successful deployment and label previews separately. Document required environment variable names, never secret values.
- Do not read, initialize, run, or change any `no-mistakes` workflow, hooks, or configuration unless explicitly requested for the current task.
