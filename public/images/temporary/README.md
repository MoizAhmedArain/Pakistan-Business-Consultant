# Temporary Assets Registry

## Phase 4 — Remote Assets (not downloaded locally)

Client logos (19) and consultant avatars (8 of 9) use remote URLs from `pbck.pk` with graceful initials-based fallback on load failure. See `src/data/clients.js` and `src/data/consultants.js` for full URL lists.

- **Muhammad Waqas avatar:** Uses local PBC logo (`pbck-logo.png`) — matches reference.
- **All other consultant avatars:** Remote from `https://pbck.pk/wp-content/uploads/` (various years).
- **19 client logos:** Remote from `https://pbck.pk/wp-content/uploads/2025/10/*.webp` (332×327).

---

## Phase 3 — Local Images

| Local Path | Unsplash Photo ID / Source | Section / Usage | Dimensions | Status |
|---|---|---|---|---|
| `public/images/temporary/pbck-logo.png` | `https://pbck.pk/wp-content/uploads/2025/10/new-main_logo-color-png.png` | Header & Mobile Drawer brand logo | Variable | Active (official PBCK logo) |
| `public/images/temporary/hero-1-business-advisors.jpg` | `photo-1454165804606-c3d57bc86b40` (Helloquence / Unsplash) | Hero Slide 1 — "We're More Than Just Business Advisors" | 1600px wide | TEMPORARY — replace with approved PBCK hero image |
| `public/images/temporary/hero-2-tax-consultants.jpg` | `photo-1611974789855-9c2a0a7236a3` (ThisisEngineering / Unsplash) | Hero Slide 2 — "Tax Consultants in Karachi" | 1600px wide | TEMPORARY |
| `public/images/temporary/hero-3-industries.jpg` | `photo-1486406146926-c627a92ad1ab` (Jose Lebron / Unsplash) | Hero Slide 3 — "Industries We Cover" | 1600px wide | TEMPORARY |
| `public/images/temporary/hero-4-consulting-future.jpg` | `photo-1497366216548-37526070297c` (Adolfo Félix / Unsplash) | Hero Slide 4 — "We Build Consulting Practices Of The Future" | 1600px wide | TEMPORARY |
| `public/images/temporary/hero-5-best-for-success.jpg` | `photo-1507003211169-0a1dd7228f2d` (Ben White / Unsplash) | Hero Slide 5 — "Giving Our Best For Your Success" | 1600px wide | TEMPORARY |
| `public/images/temporary/hero-6-move-business-forward.jpg` | `photo-1552664730-d307ca884978` (Jason Goodman / Unsplash) | Hero Slide 6 — "Our Business Consultants Move Your Business Forward" | 1600px wide | TEMPORARY |
| `public/images/temporary/about-tax-consultant-desk.jpg` | `photo-1554224155-6726b3ff858f` (Nataliya Vaitkevich / Unsplash) | About Section — Desk photo (528×740 portrait aspect) | 800px wide | TEMPORARY |
| `public/images/temporary/about-compliance-office.jpg` | `photo-1521737604893-d14cc237f11d` (Marvin Meyer / Unsplash) | About Section — SECP/Compliance photo (1000×600 landscape aspect) | 1000px wide | TEMPORARY |
| `public/images/temporary/why-choose-pbc-team.jpg` | `photo-1600880292203-757bb62b4baf` (LinkedIn Sales Solutions / Unsplash) | Why Choose PBC — Team photo (3:2 landscape) | 1600px wide | TEMPORARY |

## Notes
- All Unsplash images are licensed under the Unsplash License (free for commercial use; attribution appreciated but not required).
- Replace all TEMPORARY images with approved PBCK branded photography or licensed imagery before production launch.
- Asset paths are centralized in `src/data/assets.js` for easy replacement.
