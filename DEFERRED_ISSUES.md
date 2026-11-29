# DEFERRED_ISSUES.md — Known Issues Deferred for Future Phase

These issues were identified during Phase 5.1 live browser QA and are intentionally deferred.
They do not block the homepage or Phase 6 route implementation.
The project owner will address these in a future dedicated pass.

---

## Issue 1 — Google Maps Embed Blocked by Browser Sandbox

**Affected Component:** `CallbackSection.jsx`
**Observed Behaviour:** The `<iframe src="https://maps.google.com/maps?...">` is blocked by the browser's `permission-required` sandbox policy, rendering as a dark rectangle.
**Mitigation Already In Place:** A visually consistent Karachi office location card renders directly below the iframe with the full address, office hours, and a working `"Open in Google Maps"` link (`https://www.google.com/maps/search/?api=1&query=24.8679,67.0782`). Users can always access the map location.
**Future Resolution Options:**
- Upgrade to the official [Google Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started) with an API key.
- Replace with a static map image (`@googlemaps/js-api-loader`) + interactive location card.
- Use a third-party map library (e.g., Leaflet + OpenStreetMap) which does not require sandboxed iframe framing.

---

## Issue 2 — External `pbck.pk` Client Logos: Some Show Initials Fallback

**Affected Component:** `ClientsSection.jsx`, `src/data/clients.js`
**Observed Behaviour:** Of the 19 client logo entries, a subset (observed: Supreme Council of All Pakistan Transporters `SC`, Reon Energy Solutions `RE`, Pardhan Oil Industries `PO`, MI `MI`) failed to load from `pbck.pk` remote URLs in the browser environment and fell back to 2-letter monogram tiles.
**Cause:** The terminal shell cannot resolve `pbck.pk` DNS during automated downloads; images are fetched remotely at runtime. Network conditions or CORS/referrer restrictions from `pbck.pk` may cause sporadic load failures.
**Mitigation Already In Place:** Each `ClientLogo` component shows a styled navy-ringed circle with 2-letter initials when `onError` fires.
**Future Resolution Options:**
- Download all 19 `.webp` logos from `pbck.pk` manually or via a network-accessible environment and store in `public/images/clients/`.
- Update `src/data/clients.js` to use local paths.

---

## Issue 3 — Vite Production Build Chunk Size Warning

**Observed Warning:** `(!) Some chunks are larger than 500 kB after minification. Consider: Using dynamic import() to code-split the application...`
**Bundle Size:** `509.61 kB` JS (gzip: `160.01 kB`) — `9.61 kB` over Vite's default `500 kB` advisory threshold.
**Impact:** No runtime or build failure; this is a Vite advisory only. The gzip-compressed size of `160 kB` is within acceptable range for a production consultancy site.
**Future Resolution Options:**
- Route-level code splitting using `React.lazy()` + `<Suspense>` for secondary page components.
- Configure `build.chunkSizeWarningLimit` in `vite.config.js` to suppress the warning once code splitting is applied in Phase 6/7.

---

*Last updated: Phase 5.1 QA — deferred to future phase per project owner instruction.*
