# COMPONENT_MAP.md — Architecture, Folder Structure & Component Inventory

## 1. Proposed Project Folder Structure

```text
c:\Users\Maryam\Desktop\Production code\
├── AGENTS.md
├── PLAN.md
├── DESIGN_TOKENS.md
├── COMPONENT_MAP.md
├── INTERACTIONS.md
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── assets/                 # Logos, hero photos, client logos, consultant avatars, PDF profile
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               # Tailwind import + @theme / CSS custom properties + font imports
    ├── data/
    │   ├── assets.js           # Centralized asset paths & source registry
    │   ├── navigation.js       # Top-level nav items, multi-level dropdowns, footer links, social links
    │   ├── heroSlides.js       # 8 hero slides (title, subtitle, checklist, CTA, background image)
    │   ├── services.js         # 6 core service cards + detail page structured content
    │   ├── servicePages.js     # (Phase 6 ✅) Structured content for 28+ Taxation, Customs, Corporate, Accounts & Other Service routes
    │   ├── clients.js          # 19 client logo entries
    │   ├── consultants.js      # 9 consultant profiles
    │   ├── faqs.js             # 8 FAQ items
    │   └── news.js             # Latest news / blog posts
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.jsx          # Wraps TopBar, Header, <Outlet />, Footer, FloatingWidgets
    │   │   ├── TopBar.jsx          # #0B1A56 strip with 6 social icon links
    │   │   ├── Header.jsx          # Logo row + NavBar + Mobile header trigger
    │   │   ├── NavBar.jsx          # Desktop horizontal menu + dropdowns + SearchToggle
    │   │   ├── MobileDrawer.jsx    # Off-canvas mobile navigation + accordion submenus + search
    │   │   ├── Footer.jsx          # Navy footer bar with copyright & quick links
    │   │   └── FloatingWidgets.jsx # WhatsApp Chaty widget, ScrollToTop button, CookieConsent
    │   ├── ui/
    │   │   ├── Container.jsx       # 1170px max-width centered container
    │   │   ├── SectionHeading.jsx  # Standardized H2/H3 + optional subtitle/accent
    │   │   ├── Button.jsx          # Solid brand blue (#0088CC) & hero pill variants
    │   │   ├── ServiceCard.jsx     # (Phase 4) Cyan-rail icon box with title, description, lucide icon & Link/anchor
    │   │   ├── BlogCard.jsx        # (Phase 5 ✅) Shadowed news card (570/278 thumbnail, title, meta, fallback)
    │   │   ├── Accordion.jsx       # (Phase 5 ✅) Reusable accessible FAQ toggle with framer-motion transition
    │   │   └── Breadcrumbs.jsx     # (Phase 6 ✅) Subpage breadcrumb bar with dark header variant
    │   └── sections/
    │       ├── HeroSlider.jsx          # Embla 6-slide hero carousel (arrows, dots, autoplay, keyboard nav, dark scrim)
    │       ├── AboutSection.jsx        # 2-col company overview, service links, regulatory links, PDF CTA, 2 images
    │       ├── WhyChooseSection.jsx    # 2-col narrative (3 paragraphs) + 3D-shadow team photo
    │       ├── ServicesSection.jsx     # (Phase 4 ✅) 3-col desktop / 2-col tablet / 1-col mobile grid of 6 ServiceCards
    │       ├── ClientsSection.jsx      # (Phase 4 ✅) OUR CLIENT: intro copy + 5-up Embla logo carousel, autoplay 5000ms, navy arrows, circular navy frames
    │       ├── ConsultantsSection.jsx  # (Phase 4 ✅) MEET OUR CONSULTANTS: intro copy + 2-up desktop / 1-up mobile Embla carousel, no autoplay, visible arrows
    │       ├── FaqSection.jsx          # (Phase 5 ✅) 8 Accordions + 3D-shadow square photo
    │       ├── LatestNewsSection.jsx   # (Phase 5 ✅) Intro copy + 3-col BlogCard grid
    │       └── CallbackSection.jsx     # (Phase 5 ✅) Dark architectural section: MapPanel + location card + RequestCallbackForm
    └── pages/
        ├── HomePage.jsx            # Composes all 9 home sections (Phases 2–5 active)
        ├── RouteShellPage.jsx      # Active route shell for secondary pages pending Phase 6 templates
        ├── PlaceholderPage.jsx     # Documented temporary placeholder for reference `#` nav items
        ├── SearchPage.jsx          # Interactive client-side navigation/service search route
        ├── ServicePage.jsx         # (Phase 6 ✅) Reusable template for Taxation, Customs, Corporate, Accounts & aliases
        ├── AboutPage.jsx           # (Phase 6 ✅) Dedicated About Us route
        ├── BlogPage.jsx            # (Phase 6 ✅) News listing route
        ├── BlogPostPage.jsx        # (Phase 6 ✅) News article detail route
        ├── ContactPage.jsx         # (Phase 6 ✅) Contact details, map & callback form route
        ├── CareerPage.jsx          # (Phase 6 ✅) Career opportunities informational route
        └── NotFoundPage.jsx        # Graceful fallback for unmatched routes
```

---

## 2. Component Hierarchy & Relationships

```text
App (BrowserRouter)
└── Routes
    └── Layout
        ├── TopBar (hidden < 992px)
        ├── Header
        │   ├── BrandLogo -> Link("/")
        │   ├── NavBar (desktop >= 992px) -> DropdownMenu (recursive for nested items) + SearchBar
        │   └── MobileMenuButton (< 992px) -> controls MobileDrawer
        ├── MobileDrawer (portal/overlay)
        │   ├── AccordionNavItems (+ / - toggles)
        │   └── MobileSearchForm
        ├── <Outlet /> (Page Views)
        │   ├── HomePage
        │   │   ├── HeroSlider -> Embla + SlideContent + Button(pill)
        │   │   ├── AboutSection -> Container + Button(solid)
        │   │   ├── WhyChooseSection -> Container
        │   │   ├── ServicesSection -> Container + 6x ServiceCard
        │   │   ├── ClientsSection -> Container + Embla(5-up desktop)
        │   │   ├── ConsultantsSection -> Container + Embla(2-up desktop / 1-up mobile)
        │   │   ├── FaqSection -> Container + 8x Accordion
        │   │   ├── LatestNewsSection -> Container + 3x BlogCard
        │   │   └── CallbackSection -> Container + MapPanel + RequestCallbackForm
        │   ├── ServicePage (receives slug/data from services/routes data)
        │   ├── AboutPage / BlogPage / ContactPage / CareerPage
        │   └── NotFoundPage
        ├── Footer -> Container + copyright + 4 quick links
        └── FloatingWidgets
            ├── WhatsAppWidget (button + toggleable composer card)
            ├── CookieConsent (bottom bar <-> Cookie Settings pill)
            └── ScrollToTopButton (visible when scrollY > 300)
```

---

## 3. Component Specifications & Data Mapping

| Component | Props / Data Source | Reference Mapping |
|---|---|---|
| `TopBar` | `socialLinks[]` (6 items) | `#topbar` (`1425x56px` navy bar, 6 circular 24px icons) |
| `NavBar` | `navItems[]` (9 top-level items + nested children) | `#masthead` `#menu-primary-1` + search toggle |
| `HeroSlider` | `heroSlides[]` (8 slides including 12-item *Industries We Cover* checklist) | Slider Revolution 7 (`SR7_7_1`, `1425x622px` desktop, `375x264px` mobile) |
| `AboutSection` | Static/structured copy, 6 service links, FBR/SRB/SECP external links, PDF CTA, 2 images | WPBakery Row 1 (`528x740` desk photo + `1000x600` SECP emblem) |
| `WhyChooseSection` | Copy, inline `/contact/` link, `2560x1706` photo | WPBakery Row 2 |
| `ServiceCard` | `{ id, title, description, icon, to, openInNewTab }` | `.vc_do_message.vc_message_box-solid-icon.vc_color-alert-info` (6 total: Income Tax, Sales Tax Supplies, Sales Tax Services, Customs Services, Corporate Services, Business Advisory) |
| `ClientsSection` | `clients[]` (19 `.webp` circular logos, `332x327` aspect) | WPBakery Row 5 (`OUR CLIENT` + `vc_images-carousel`) |
| `ConsultantsSection` | `consultants[]` (9 profiles: name, role, avatar, bio) | WPBakery Row 6 (`MEET OUR CONSULTANTS` + Owl Carousel) |
| `FaqSection` | `faqs[]` (8 Q&A items) + `business-consultants-faq.webp` (`1254x1254`) | WPBakery Row 7 (`Frequently Asked Question`) |
| `LatestNewsSection` | `newsPosts[]` (3 featured posts, `570x278` thumbnails) | WPBakery Row 8 (`LATEST NEWS`) |
| `CallbackSection` | `phoneNumbers[]`, Google Map URL/fallback address, form fields | WPBakery Row 9 (`ban2_h5.jpg` backdrop, Map left, WPForms 4628 right) |
| `Footer` | `footerLinks[]` (4 links), copyright text | `#colophon` navy footer |
