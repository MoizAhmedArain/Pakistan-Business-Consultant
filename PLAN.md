# PLAN.md — Implementation Roadmap & Development Phases

## 1. Executive Summary
- **Reference Website:** `https://pbck.pk/` (Pakistan Business Consultants — PBCK)
- **Target Stack:** React + Vite + Tailwind CSS + `lucide-react` + `framer-motion` (or CSS transitions) + `embla-carousel-react` + `react-router-dom` (for multi-page routes)
- **Current Workspace State (`c:\Users\Maryam\Desktop\Production code`):**
  - Only `AGENTS.md` exists in the workspace root.
  - No `package.json`, `index.html`, `src/`, `public/`, or build configuration is present yet.
  - Therefore, **Phase 2** must begin by scaffolding the React + Vite application cleanly after receiving project owner approval.

---

## 2. Proposed Tech Stack & Dependency Justification

| Dependency | Purpose | Justification |
|---|---|---|
| `react`, `react-dom`, `vite`, `@vitejs/plugin-react` | Core application framework & bundler | Specified by `AGENTS.md` (`React + Vite`, `npm run dev`, `npm run build`). |
| `react-router-dom` | Client-side routing | The reference site is a multi-page consultancy portal (Home, About Us, Taxation, Customs, Corporate Services, Accounts, Blog, Contact Us, Career, and service detail pages). |
| `tailwindcss`, `@tailwindcss/vite` (or PostCSS config) | Utility-first styling & design token mapping | Specified in `AGENTS.md` ("Use Tailwind CSS if appropriate") for rapid, consistent responsive layouts and breakpoint parity. |
| `lucide-react` | Standard UI icons | Explicitly specified in `AGENTS.md` for arrows, chevrons, hamburger menu, close button, search, social/contact icons, and service card icons. |
| `framer-motion` (`motion`) | Declarative transitions & scroll reveals | Explicitly specified in `AGENTS.md` for accordion transitions, mobile drawer animations, dropdowns, and subtle section reveals. |
| `embla-carousel-react` (+ `embla-carousel-autoplay`) | Hero slider, Client logo carousel, Consultant carousel | Explicitly specified in `AGENTS.md` ("Embla Carousel or Swiper when required") to replace WordPress Slider Revolution 7, WPBakery image carousel, and Owl Carousel cleanly with accessible keyboard/touch support. |

---

## 3. Incremental Development Phases

### Phase 1 — Project Inspection & Reference Analysis *(Current Phase)*
- Audit existing workspace (`AGENTS.md` only).
- Inspect `https://pbck.pk/` across desktop (`1440x900`), tablet (`634px`), and mobile (`390x844`).
- Produce source-of-truth docs: `PLAN.md`, `DESIGN_TOKENS.md`, `COMPONENT_MAP.md`, and `INTERACTIONS.md`.
- **Gate:** Stop and obtain user approval before scaffolding or writing application code.

### Phase 2 — Project Scaffolding, Design System & Global Layout Shell *(Completed)*
- Initialized React + Vite project (`package.json`, `vite.config.js`, `index.html`).
- Installed approved dependencies (`react-router-dom`, `tailwindcss`, `@tailwindcss/vite`, `lucide-react`, `framer-motion`, `embla-carousel-react`, `embla-carousel-autoplay`).
- Configured Google Fonts (`Poppins`, `Rubik`, `Playfair Display`) and Tailwind v4 `@theme` + CSS custom properties in `src/index.css`.
- Stored official PBCK logo locally in `public/images/temporary/pbck-logo.png` and documented in `public/images/temporary/README.md` and `src/data/assets.js`.
- Built global layout shell components:
  - `TopBar` (6 social links strip, hidden `< 992px`)
  - `Header` & `NavBar` (logo, 9-item navigation with multi-level hover dropdowns & inline search toggle)
  - `MobileDrawer` (off-canvas slide-out drawer with `+`/`-` accordion submenus and search)
  - `Footer` (dynamic current year copyright & 4 quick links, with bottom clearance so floating widgets never occlude links)
  - `FloatingWidgets` (WhatsApp Chaty-style widget, Scroll-to-Top button at `scrollY > 200`, Cookie Consent banner/pill)
  - `HomePage` (Phase 2 shell canvas), `PlaceholderPage` (for reference `#` destinations), `RouteShellPage`, `SearchPage`, and `NotFoundPage`.

### Phase 3 — Home Page: Hero Slider, About Company & Why Choose PBC Sections *(Completed)*
- **Data Files Created:**
  - `src/data/heroSlides.js` — All 6 verified slides with verbatim reference copy, image paths, alignment, CTAs, and documentation.
  - `src/data/assets.js` — Updated with About and WhyChoose image references and Unsplash source tracking.
- **Components Created:**
  - `src/components/sections/HeroSlider.jsx` — Embla Carousel with 6 slides, autoplay (5500ms, pauses on hover), prev/next arrows, dot pagination, keyboard accessibility, responsive heights (320px mobile → 622px desktop), dark scrim gradient preventing all dark-on-dark contrast issues.
  - `src/components/sections/AboutSection.jsx` — Two-column layout matching reference: eyebrow label, H2, service link bullets, FBR/SRB/SECP section, PDF download CTA, 2 stacked images (portrait + landscape).
  - `src/components/sections/WhyChooseSection.jsx` — Two-column layout with 3 reference paragraphs, inline /contact-us/ link, 3D box-shadow team photo.
- **Images Downloaded (9 total — Unsplash, temporary):**
  - `hero-1` through `hero-6`: Business advisors, tax, industrial, consulting, success, teamwork.
  - `about-tax-consultant-desk.jpg`, `about-compliance-office.jpg`, `why-choose-pbc-team.jpg`.
  - Full source registry documented in `public/images/temporary/README.md`.
- **Build Verification:** `npm run build` passed — 2065 modules, 466.65 kB JS, 40.09 kB CSS, 0 errors.
- **Known Limitation:** Browser subagent visual QA quota exhausted. Visual verification to be performed by opening `http://localhost:5173/` via `npm run dev`.

### Phase 4 — Home Page: Services Grid, Client Carousel & Consultants Carousel *(Completed)*
- **Data Files Created:**
  - `src/data/services.js` — 6 service cards with verbatim reference descriptions, lucide-react icon mappings, and route links.
  - `src/data/clients.js` — 19 client entries with names, initials, and remote pbck.pk logo URLs (with initials fallback).
  - `src/data/consultants.js` — 9 consultant profiles with verbatim bios, role titles, and avatar URLs (Muhammad Waqas uses PBC logo; duplicate bios preserved as-is).
  - `src/data/assets.js` — Updated with Phase 4 asset documentation.
- **Components Created:**
  - `src/components/ui/ServiceCard.jsx` — Cyan-rail icon card (4px left rail `#5BC0DE`, 1px border, `border-radius: 5px`, hover elevation) with internal `Link` or external `<a>` for `openInNewTab`.
  - `src/components/sections/ServicesSection.jsx` — 3-column desktop / 2-column tablet / 1-column mobile grid of 6 ServiceCards.
  - `src/components/sections/ClientsSection.jsx` — OUR CLIENT section with intro copy, Embla carousel (5 logos desktop / 3 tablet / 2 mobile), autoplay 5000ms (pause on hover), navy prev/next arrows, circular navy-bordered logo frames with initials fallback on image error.
  - `src/components/sections/ConsultantsSection.jsx` — MEET OUR CONSULTANTS section with 2-paragraph intro, Embla carousel (2 desktop / 1 mobile), no autoplay, visible navy prev/next arrows, 100×100 circular avatar, blue accent rule, justified bio text.
  - `src/pages/HomePage.jsx` — Updated to render all 6 sections (Phase 3 + Phase 4).
- **Build Verification:** `npm run build` passed — 2072 modules, 487.60 kB JS, 43.40 kB CSS, 0 errors.
- **Asset Strategy:** Client logos (19) and consultant avatars (8 of 9) use remote pbck.pk URLs; images render with graceful initials/name fallback on load failure. Muhammad Waqas uses local PBC logo per reference.
- **Browser Verification:** Dev server running at `http://localhost:5173/`. Visual verification to be performed by project owner.

### Phase 5 — Home Page: FAQ Accordion, Latest News & Callback/Map Section *(Completed)*
- **Data Files Created:**
  - `src/data/faqs.js` — 8 FAQ items with verbatim reference questions and answers.
  - `src/data/news.js` — 3 featured blog posts (`NEWS_POSTS`) and Karachi office contact/map data (`OFFICE_CONTACT`).
  - `src/data/assets.js` — Updated with Phase 5 FAQ, News, and Callback assets + local fallbacks.
- **Components Created:**
  - `src/components/ui/Accordion.jsx` — Accessible FAQ toggle with `aria-expanded`, `aria-controls`, and 250ms `framer-motion` height/opacity transition.
  - `src/components/ui/BlogCard.jsx` — Shadowed news card (`570/278` thumbnail aspect, hover overlay link icon, author meta, local fallback on image error).
  - `src/components/sections/FaqSection.jsx` — 2-column layout with 8 independent accordions and 3D-shadow square illustration.
  - `src/components/sections/LatestNewsSection.jsx` — `LATEST NEWS` heading, 2 intro paragraphs with inline links, and 3-column BlogCard grid.
  - `src/components/sections/CallbackSection.jsx` — Dark architectural backdrop, Google Maps embed + visually consistent Karachi office location card with external Google Maps link, office contact numbers, and `RequestCallbackForm` with high-contrast `#FFFFFF` labels, `#FCA5A5` validation errors, and confirmation/WhatsApp handoff state.
  - `src/pages/HomePage.jsx` — Now renders all 9 homepage sections (Phases 3–5 complete).
- **Build Verification:** `npx vite build` passed — 2079 modules, 509.61 kB JS, 50.55 kB CSS, 0 errors.
- **Browser Verification (Phase 5.1 QA):** Verified live at `http://localhost:5173/` across `1440×900`, `768×1024`, and `375×844` with zero JS/React console errors and zero horizontal overflow. Fixed: (1) honest static-preview callback confirmation (`Callback Details Ready` + WhatsApp/Email/`tel:` handoff), (2) `object-contain` padding for Muhammad Waqas's PBC logo avatar, (3) `mx-8 md:mx-10` Embla viewport clipping so carousel cards clear prev/next arrows, and (4) `max-w-[calc(100vw-112px)]` on mobile Cookie Consent for `10.67px` clearance from the WhatsApp badge.

### Phase 6 — Secondary Pages, Route Completeness & Placeholder Resolution *(Completed)*
- **UI & Data Files Created:**
  - `src/components/ui/Breadcrumbs.jsx` — Accessible breadcrumb navigation (`Home > Parent > Current Page`) with `dark` mode support for dark navy page headers.
  - `src/data/servicePages.js` — Structured content (title, subtitle, intro, service items, related links, CTA, breadcrumbs) for 28+ Taxation, Customs, Corporate, Accounting, and Other Service routes.
- **Pages Implemented:**
  - `src/pages/AboutPage.jsx` — Company story, 4 core values, 3 leadership profiles, 10 regulatory bodies grid, and CallbackSection.
  - `src/pages/ContactPage.jsx` — Address, hours, clickable `tel:` phone numbers, `mailto:info@pbck.pk`, and CallbackSection.
  - `src/pages/BlogPage.jsx` — News listing grid rendering `NEWS_POSTS` via `BlogCard`.
  - `src/pages/BlogPostPage.jsx` — Article detail template for all 3 `NEWS_POSTS` routes (`/business-registration-in-secp/`, `/srb-sindh-revenue-board-registration-in-karachi/`, `/how-to-register-custom-psw-in-karachi/`).
  - `src/pages/CareerPage.jsx` — Career opportunities informational page with `hr@pbck.pk` and Contact link.
  - `src/pages/ServicePage.jsx` — Reusable service template with hero banner (and local photo fallback), intro, "What We Offer" grid, `/contact-us/` CTA, and related service links; handles route aliases from homepage `ServiceCard`s (`/income-tax/`, `/sale-tax-supplies/`, `/sales-tax-service/`, `/customs/`).
- **Routing & Code Splitting:**
  - Updated `src/App.jsx` with `React.lazy()` + `<Suspense>` route-level code splitting for all secondary pages and wired all known navigation, service card alias, and blog article routes.

### Phase 7 — Final QA, Accessibility, Performance & Production Build *(Completed)*
- **Production Build & Code Splitting:** `npm run build` passed (`2088` modules, `0` errors). All secondary pages (`AboutPage`, `ContactPage`, `BlogPage`, `BlogPostPage`, `CareerPage`, `ServicePage`, `PlaceholderPage`, `SearchPage`, `NotFoundPage`, `RouteShellPage`) are lazy-loaded into separate chunks (`0.72 kB`–`10.33 kB`). Main bundle `index` is `544.69 kB` (`168.21 kB` gzip) — >500 kB advisory warning documented in `DEFERRED_ISSUES.md`.
- **Browser, Responsive & Accessibility QA:** Verified live at `http://localhost:5173/` across `1440×900`, `1024×768`, `768×1024`, and `390×844` with zero horizontal overflow, zero console errors, zero failed local asset requests, working keyboard `Tab` focus rings, `aria-expanded` FAQ toggles, working `/search` query filtering, `/placeholder/:slug`, and `404` fallback. Fixed `1024px` desktop nav search icon clipping (`NavBar.jsx`) and `390px` hero Slide 1 subtitle/arrow clearance (`HeroSlider.jsx`), both re-verified in browser.

---

## 4. Potential Implementation Risks & Mitigations
1. **Missing Initial Scaffold:** Workspace only contains `AGENTS.md`. *Mitigation:* Confirm whether to initialize a fresh Vite React app directly in `c:\Users\Maryam\Desktop\Production code` before running `npm create vite` / scaffolding.
2. **External Asset Dependency & Licensing:** Reference images/logos are hosted on `pbck.pk` WordPress uploads (`wp-content/uploads/...`) and some carousel thumbnails aborted during rapid switching. *Mitigation:* Confirm whether to reference/download approved PBCK assets into `public/assets/` or generate/replace missing consultant headshots (e.g., Muhammad Waqas currently uses the PBCK logo).
3. **Reference Copy & Contrast Defects:** The live reference site has dark labels on a dark background in the callback form, low-contrast hero text on one slide, hero headline/arrow collisions on mobile (`390px`–`634px`), duplicate consultant bios, and `Copyright © 2018`. *Mitigation:* Preserve brand fidelity while fixing contrast, responsive padding, and accessibility cleanly, and confirm copy/year updates with the owner.
4. **Placeholder `#` Navigation Items & Multi-Page Depth:** 8 navigation items in the reference point to `#`, while 20+ items point to live WordPress subpages. *Mitigation:* Clarify whether Phase 6 should build full dedicated service pages (reusing a `ServicePageTemplate`) or focus primarily on the Home page + core top-level routes first.
5. **Google Maps Cross-Origin Blocking:** Standard `google.com/maps/embed` iframes may be blocked in sandboxed preview environments or have `pointer-events: none` in the reference. *Mitigation:* Render a clean embedded map with an interactive fallback card (address, coordinates, "Open in Google Maps" link) so the layout never collapses into a blank box.
