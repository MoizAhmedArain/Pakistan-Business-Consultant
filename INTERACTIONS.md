# INTERACTIONS.md — Interactive Behavior & Responsive Rules

All interaction behaviors below were directly tested and observed on `https://pbck.pk/` across `1440x900`, `634px`, and `390x844` viewports. Inaccessible/broken behaviors in the reference are explicitly documented; no unverified behaviors are invented.

---

## 1. Navigation & Header Interactions

### Desktop Sticky Behavior
- **Reference Behavior:** Header (`#topbar` + `#masthead`) is **not sticky**; scrolling down moves it off-screen.
- **Implementation Rule:** Preserve static top header flow (or keep non-sticky by default) unless explicitly requested otherwise.

### Desktop Primary Nav Hover & Dropdowns
- **Initial State:** Horizontal bar (`#F4F6F9` tint) with 9 links separated by thin vertical dividers. Top-level text is dark (`#000000`).
- **Trigger:** Pointer hover (`mouseenter` / keyboard `:focus-within`) on items with children (`About Us`? No children; `Taxation`, `Customs`, `Corporate Services`, `Accounts`, `Other Services`, `Contact Us` have dropdowns).
- **Resulting State:** Top-level link highlights in bright blue (`#1A8CFF`); `.sub-menu` dropdown opens immediately below the item. Items like `Taxation -> Sales Tax Services` and `Corporate Services -> Licensing` support nested sub-menus.
- **Transition:** Clean `150ms` opacity/translate reveal.
- **Mobile Behavior:** Desktop nav bar is hidden below `992px`; replaced by mobile header + hamburger button.

### Desktop Inline Search Toggle
- **Initial State:** Magnifying glass icon at the right edge of the nav bar.
- **Trigger:** Click / Enter on search icon.
- **Resulting State:** Floating white search bar (`Search` text input + blue submit button) toggles open directly below the nav bar.
- **Implementation Improvement:** Focus input automatically on open; close on `Escape` or outside click; route query to `/search?q=...` or filter site services/blog posts.

### Mobile Navigation Drawer (`< 992px`)
- **Initial State:** `104.55px` white header with PBCK logo left and 3-line hamburger icon right.
- **Trigger:** Tap hamburger button.
- **Resulting State:** White off-canvas drawer slides in with `✕` close button, vertical list of all 9 nav items, `+` / `-` accordion buttons on items with submenus, and a rounded search bar + blue submit button at the bottom.
- **Submenu Accordion Trigger:** Tap `+` icon next to a parent item -> parent text turns bold black, child links expand smoothly below, icon flips to `-`.
- **Close Trigger:** Tap `✕`, backdrop click, or route navigation.

---

## 2. Hero Slider (`HeroSlider`) *(Phase 3 — Implemented)*
- **Initial State:** Full-bleed banner (`320px` mobile → `622px` desktop height) displaying Slide 1 ("We're More Than Just / Business Advisors") with dark gradient scrim, white typography, pill CTA `Contact Us`, and `<` / `>` Chevron arrow buttons. 6 slides total (reference SR7_7_1 has 6 published slides).
- **Triggers:**
  - Auto-advance timer (`5500ms` interval), pauses on mouse hover.
  - Click `<` or `>` Chevron arrows or swipe/drag on touch devices. Keyboard `ArrowLeft` / `ArrowRight` when slider is focused.
  - Click any pagination dot to jump directly to that slide.
  - `Contact Us` pill button navigates to `/contact-us/`.
- **Transition:** Embla smooth horizontal slide (`duration: 30`).
- **Slide 3 (Industries We Cover):** Renders a 2-column `grid-cols-2` list of 12 industry bullet items with dot markers instead of a subtitle.
- **Responsive Rule (Improvement over Reference):** Clamp-based typography (`clamp(1.5rem, 5vw, 3.25rem)`); arrows (`h-9 w-9` mobile → `h-11 w-11` desktop) positioned at absolute vertical center, never overlapping the text content area. Mobile content right-aligns within `px-10` safe padding.
- **Contrast:** Dark gradient scrim (`from-black/75 via-black/40 to-transparent`) applied on every slide, ensuring white text is readable regardless of background photo content (corrects reference dark-on-dark Slide 5 issue).

---

## 3. Service Cards (`ServicesSection`)
- **Initial State:** 6 cards (`3x2` desktop, `1x6` mobile) with white body, solid cyan-blue left icon rail, `1px` cyan-blue border, `border-radius: 5px`.
- **Trigger:** Hover / click on card or title/link (`Income Tax`, `Sales Tax (Supplies)`, `Sales Tax (Services)`, `Customs Services`, `Corporate Services`, `Business Advisory`).
- **Resulting State:** Subtle hover elevation (`translateY(-2px)` + light shadow) and clear cursor pointer; clicking navigates to the corresponding service route (note: `Corporate Services` opens in a new tab in reference via `target="_blank"`, though internal SPA navigation or consistent routing is cleaner—document/preserve user preference).

---

## 4. Client Logo Carousel (`ClientsSection`)
- **Initial State:** Displays 5 circular framed logos simultaneously on desktop (`1440px`), fewer on mobile (`390px`), from 19 total logos.
- **Triggers:** Auto-rotates (`5000ms` interval, `wrap: true`); clicking `<` or `>` arrows advances/rewinds slides; touch swipe on mobile.
- **Transition:** Smooth horizontal track scroll (`400ms`).
- **Reference Limitation Addressed:** Reference site experienced `net::ERR_ABORTED` on 5 `90x90.webp` lazy-load srcset thumbnails during rapid switching. Avoid fragile lazy-srcset swaps on active carousel slides by eager-loading visible/adjacent slides cleanly.

---

## 5. Meet Our Consultants Carousel (`ConsultantsSection`)
- **Initial State:** 2 profile items visible side-by-side on desktop (`526.5px` width each), 1 item on mobile (`390px`), cycling through 9 profiles.
- **Reference Limitation Observed:** In the live reference, Owl Carousel `.owl-next` exists in the DOM but is hidden (`not visible`) and `.owl-dots` is empty (`0` dots), leaving users unable to discover or click carousel controls easily.
- **Implementation Rule:** Render clean, visible prev/next controls (and optional pagination dots) on desktop and swipe + arrows on mobile so all 9 consultants are easily browsable.

---

## 6. Frequently Asked Questions (`FaqSection`)
- **Initial State:** 8 collapsible items (`vc_toggle`). On initial inspection, items toggle independently without forcing other items closed.
- **Trigger:** Click / Enter / Space on any question row.
- **Resulting State:** Toggles `.vc_toggle_active` (`aria-expanded="true/false"`), rotates `+`/`-` or chevron indicator, and smoothly expands/collapses the answer panel (`250ms` height/opacity transition).
- **Mobile:** Full-width stacked list above the square FAQ illustration.

---

## 7. Request a Call Back Form & Map (`CallbackSection`)
- **Fields:**
  1. `Name` (required)
  2. `Email` (required, email format)
  3. `Phone` (required)
  4. `Subject` (optional)
  5. `Message` (required, textarea)
  6. `Submit` button
- **Trigger & Validation Behavior:**
  - Submitting with empty required fields prevents submission, highlights invalid fields with a red border, and displays `"This field is required."` directly under Name, Email, Phone, and Message (Subject shows no error).
  - Valid submission displays a clear confirmation state (since there is no backend WPForms endpoint in a static React+Vite frontend, show a realistic client-side submission confirmation + option to send via email/WhatsApp).
- **Reference Defect Fixed:** Ensure form labels (`Name *`, etc.) are `#FFFFFF` and validation errors are `#FCA5A5` (high contrast) over the dark architectural background, rather than the unreadable dark-on-dark labels present in WPForms on the reference site.
- **Map Embed Limitation:** In the reference site, the `google.com` iframe is blocked in sandboxed environments and uses `pointer-events: none`. Implement the map frame with a graceful fallback card showing PBCK Karachi office details and a direct `"Open in Google Maps"` external link.

---

## 8. Floating Overlays (`FloatingWidgets`)
1. **Chaty WhatsApp Widget (Bottom-Left, `left: 25px, bottom: 25px`):**
   - **Initial State:** `#49E670` circular WhatsApp icon with `#DD0000` badge (`1`) and `"Contact us"` tooltip pill.
   - **Trigger:** Click WhatsApp button (ensure full `<button>` hit area, fixing the reference `<a>` zero-hit-area quirk).
   - **Resulting State:** Opens compact card (`"Let's chat on WhatsApp / Pakistan Business Consultants / How can I help you? :)"`) with text input and send action linking to `https://wa.me/923340200347?text=...`, plus `✕` close button.
   - **Mobile Adjustment:** Compact/hide the `"Contact us"` text pill on `< 640px` so it does not overlap mobile form inputs or text.
2. **Cookie Consent Banner (Bottom-Right):**
   - **Initial State:** Consent bar/popup with `Accept` action.
   - **Trigger:** Click `Accept` -> collapses into a compact `"Cookie Settings"` pill at bottom-right (persisted in `localStorage`). Clicking `"Cookie Settings"` re-opens the consent preferences view.
3. **Scroll-to-Top Button (Bottom-Right):**
   - **Initial State:** Hidden at `scrollY === 0`.
   - **Trigger:** Appears when scrolled down (`scrollY > 200px`); clicking smoothly scrolls to `top: 0`.
4. **Footer Clearance:**
   - `Footer` uses bottom clearance (`pt-7 pb-44 md:pb-32`) and `FloatingWidgets` wrappers use `pointer-events-none` (with `pointer-events-auto` on interactive children) so fixed bottom-left/bottom-right floating widgets do not overlap or intercept clicks on footer links or copyright text when scrolled to the bottom of the page.

---

## 9. Explicitly Documented Reference Limitations (Do Not Invent Missing Behavior)
- **8 Placeholder `#` Links:** `Other Services` parent, `Budgeting & Forecasting`, `Legal`, `Registration Of Firm (Partnership Deed)`, `NGO OR NPO`, `Professional Tax`, `ISO Certification`, `EOBI`, `SESSI` all point to `#` in the live reference. No live page content exists for them on `pbck.pk`.
- **Blocked Google Maps Frame:** Exact interactive Google Maps pin behavior inside the reference iframe could not be exercised because third-party `google.com` framing was blocked (`permission-required`) and `pointer-events: none` was applied in inline CSS.
- **Hidden Owl Carousel Arrows:** Consultant carousel `.owl-next` was hidden in desktop DOM, so exact hover-reveal arrow styling was not observable.
