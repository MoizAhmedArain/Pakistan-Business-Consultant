# DESIGN_TOKENS.md — Visual System & Design Tokens

All tokens below are derived from live DOM inspection, inline stylesheets, and visual review of `https://pbck.pk/`. Where exact CSS custom properties were not exposed due to sandboxed `getComputedStyle()` restrictions, visually matched values are explicitly marked as *visually sampled* alongside CSS-verified values.

---

## 1. Color Palette

### Brand & Accent Colors
| Token | Value | Source / Usage |
|---|---|---|
| `--color-navy-900` | `#0B1A56` *(visually sampled)* | Topbar (`#topbar`), Footer (`#colophon`), circular client logo frame arcs |
| `--color-brand-blue` | `#0088CC` *(CSS verified)* | Primary solid CTA (`Download Company Profile`), button border |
| `--color-brand-blue-hover` | `#0073AA` *(CSS verified)* / `#005177` *(hover)* | Breadcrumb/link accent and hover state |
| `--color-nav-active` | `#1A8CFF` *(visually sampled)* | Active/hover navigation link highlight in desktop navbar |
| `--color-link-blue` | `#3366FF` *(CSS verified)* | Inline content links (`OUR CLIENT`, `LATEST NEWS`) |
| `--color-cyan-rail` | `#5BC0DE` / `#6EC1E4` *(visually sampled)* | Service card left icon rail & `1px` card border (`vc_color-alert-info`) |

### Neutral Surfaces & Text
| Token | Value | Source / Usage |
|---|---|---|
| `--color-bg-page` | `#FFFFFF` *(CSS verified)* | Main page canvas, header logo row, card surfaces, form inputs |
| `--color-bg-nav` | `#F4F6F9` *(visually sampled)* | Desktop primary navigation bar background strip |
| `--color-border-subtle` | `#E5E7EB` *(visually sampled)* | Nav item vertical dividers, subtle card/accordion borders |
| `--color-text-primary` | `#000000` *(CSS verified)* | `body` text, section headings (`h1`–`h6`) on light backgrounds |
| `--color-text-muted` | `#666666` *(CSS verified)* | Consultant bios & testimonial copy (`.dl_testi.text-dark p`) |
| `--color-text-meta` | `#9B9EA8` *(CSS verified)* | Blog card date/author meta (`.dl-latest-post .meta.date a`) |
| `--color-text-inverse` | `#FFFFFF` *(CSS verified)* | Topbar icons, footer text/links, hero text/button, callback section heading/contact info |

### Semantic, Widget & Improvement Tokens
| Token | Value | Source / Usage |
|---|---|---|
| `--color-whatsapp` | `#49E670` *(CSS verified)* | Chaty floating WhatsApp button circle |
| `--color-whatsapp-cta` | `#4F6ACA` *(CSS verified)* | Chaty tooltip/action accent |
| `--color-badge-alert` | `#DD0000` *(CSS verified)* | Chaty notification badge & validation emphasis |
| `--color-form-label-dark-bg` | `#FFFFFF` / `#E2E8F0` *(proposed improvement)* | Fixes severe contrast defect in reference callback form where black `#000` labels and dark red errors sit over dark blue `ban2_h5.jpg` |
| `--color-form-error-dark-bg` | `#FCA5A5` *(proposed improvement)* | High-contrast validation error text on dark callback background |

---

## 2. Typography

### Font Families
- **Primary Sans (Headings & UI):** `'Poppins', Arial, sans-serif` *(loaded via Google Fonts: 300, 400, 500, 600, 700; 800 weight used on headings)*
- **Secondary Sans (Body / Supporting):** `'Rubik', 'Poppins', Arial, sans-serif` *(loaded via Google Fonts: 300, 400, 500, 600, 700)*
- **Hero Display Serif:** `'Playfair Display', 'Times New Roman', Georgia, serif` *(reference Slider Revolution uses classic high-contrast serif display typography)*

### Type Scale
| Role | Font Family | Size | Weight | Line Height | Notes |
|---|---|---|---|---|---|
| Hero Headline (Desktop) | Serif display | `48px–56px` *(visually sampled)* | `700` | `1.15` | Scaled down on mobile (`24px–28px`) to prevent arrow overlap |
| Hero Subheadline | Serif / Sans | `15px–18px` | `400` | `1.5` | White `#FFFFFF` over dark scrim |
| Section H2 (`OUR CLIENT`, `MEET OUR CONSULTANTS`, `LATEST NEWS`) | `Poppins` | `36px` *(CSS/DOM verified)* | `800` | `1.2` | Uppercase, `#000000` |
| FAQ H2 (`Frequently Asked Question`) | `Poppins` | `28px` *(DOM verified)* | `800` | `1.25` | Sentence case, `#000000` |
| Callback H3 (`REQUEST A CALL BACK`) | `Poppins` | `36px` *(DOM verified)* | `700–800` | `1.2` | Uppercase, `#FFFFFF` |
| Card / Sub-heading H3/H4 | `Poppins` | `18px–22px` | `700` | `1.35` | Service box titles, About subheadings |
| Body Copy | `Poppins` / `Rubik` | `14px–15px` | `400` | `1.65` (`20px` on consultant bio) | Consultant bios use `text-align: justify` |
| Navigation Links | `Poppins` | `13px–14px` | `500–600` | `1.4` | Clean single-line items with vertical dividers |
| Hero Pill CTA (`.sr7-btn`) | `Poppins` | `13px` *(DOM verified)* | `600` | `13px` | `letter-spacing: 0px`, uppercase `CONTACT US` |
| Consultant Author / Meta / Breadcrumbs | `Poppins` / `Arial` | `13px` *(DOM verified)* | `500–600` | `1.4` | `#666666` / `#9B9EA8` |

---

## 3. Layout, Containers & Spacing

- **Container Max Width:** `1170px` (`.container`) with `1200px` outer row wrapper (`.vc_inner`) and `15px` horizontal column gutters (`30px` between columns).
- **Mobile Horizontal Padding:** `15px–20px` safe gutter on `< 768px`.
- **Header Heights:**
  - Desktop Topbar: `56px`
  - Desktop Header (`#masthead` total): `~256px` (logo row `~184px` + nav strip `~72px`)
  - Mobile Header (`< 768px`): `~105px` (logo `282 x 55px` + hamburger button)
- **Section Vertical Padding:**
  - Standard section spacing: `64px–96px` top/bottom on desktop (`40px–56px` on mobile)
  - Note: Reference site includes a `100px` top spacer above `MEET OUR CONSULTANTS` and uneven vertical rhythm (`1443px` About row vs `418px` Why Choose row); recreated sections will preserve balanced spacing while keeping content readable.
- **Component Spacing:**
  - Service box internal padding: `16px 16px 16px 64px` (`1em 1em 1em 4em` in WPBakery, accommodating the left icon rail)
  - Service box & FAQ toggle bottom margin: `22px`
  - Button padding: Hero pill `11px 24px`; Primary CTA (`Download Company Profile`) `~12px 24px` (`243 x 46px`)

---

## 4. Borders, Radii & Shadows

| Element | Border | Radius | Shadow |
|---|---|---|---|
| Hero Slider (`SR7`) | None | `0px` | Bottom ambient drop shadow separating hero from About section |
| Hero CTA Button | `2px solid #FFFFFF` | `50px` (full pill) | None (`hover`: solid fill transition) |
| Primary CTA Button | `1px solid #0088CC` | `4px` | Subtle hover elevation |
| Service Cards | `1px solid #5BC0DE` (with solid left icon rail) | `5px` | Subtle card lift on hover |
| Client Logo Frames | Circular dark-navy arc graphic (`332x327` aspect) | `50%` | Subtle shadow |
| Consultant Avatars | None | `50%` (`100x100px`) | None; paired with thin blue horizontal accent rule |
| FAQ Feature Image | None | `0px` | `vc_box_shadow_3d` bottom curved drop shadow |
| Latest News Cards | Subtle hairline or none | `4px` | `.shadow-style` (`0 6px 24px rgba(0, 0, 0, 0.08)`) |
| Form Inputs | `1px solid rgba(255,255,255,0.2)` (white surface) | `2px–4px` | Error state: `1px solid #DC2626` / `#FCA5A5` |
| Floating WhatsApp / Cookie Pill | None | `50%` (button) / `4px–8px` (card/pill) | `0 4px 16px rgba(0, 0, 0, 0.18)` |

---

## 5. Breakpoints

| Breakpoint | Width | Layout Behavior |
|---|---|---|
| `xs` / Mobile | `< 640px` (`390px` tested) | Topbar hidden; mobile logo + hamburger header; all multi-column grids stack to 1 column; 1 consultant & fewer client logos visible |
| `sm` / Tablet | `640px–991px` (`634px` tested) | Mobile hamburger drawer remains active (`< 992px` / WordPress `header-v1` breakpoint); 1–2 column responsive cards |
| `md` / Small Desktop | `992px–1199px` | Desktop horizontal navbar enabled; 3-column service/blog grids |
| `lg` / Desktop | `>= 1200px` (`1440px` tested) | Full `1170px` centered container; 5 client logos visible; 2-up consultant carousel |

---

## 6. Animation & Transition Standards

- **Timing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` for UI drawers, accordions, and subtle card reveals; `ease-in-out` (`200ms–300ms`) for color/hover transitions.
- **Hero Slider:** `5000ms`–`6000ms` autoplay interval with `600ms` crossfade/slide transition; pauses on hover/focus.
- **Carousels (Clients & Consultants):** `5000ms` autoplay on Clients (`wrap: true`); smooth slide transition (`400ms`).
- **Accordions (FAQ & Mobile Submenus):** Smooth height/opacity expansion (`250ms`), respecting `prefers-reduced-motion`.
- **Scroll-to-Top:** Smooth scroll behavior (`window.scrollTo({ top: 0, behavior: 'smooth' })`), fades in after `> 300px` vertical scroll.
