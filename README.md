# NexTour — Frontend (UI) Build

**NexTour: Your next journey starts here.**

A static, self-contained frontend for the NexTour travel-agency website, built on the *Turie* HTML template and aligned to the client PRD. This deliverable is **UI only** (no server/DB yet); it covers the public website, customer portal, and static Admin + Vendor (homestay-owner) dashboards.

---

## Tech stack
Pure static **HTML / CSS / JS** — no build step required.
- **Bootstrap 5.3.8** grid + the template's custom `main.css` (SCSS-compiled, `tp-` prefixed).
- jQuery 3.7.1, Swiper 8, Magnific Popup, daterangepicker, range-slider, nice-select, PureCounter, WOW.js, Typed.js.
- Contact form uses the bundled **PHPMailer** endpoint (the only server-side piece retained).

## Run it
Any static server from this folder, e.g.:
```
npx serve          # or:  python -m http.server 8000
```
Then open `index.html`.

---

## Branding (neutralized palette)
The template's orange (`#FD4621`) was replaced with a **blue** brand palette (`#1781FE`). Because the theme is CSS-variable driven, the whole site re-themes from a few tokens.
- Primary `--tp-theme-1: #1781FE` (blue); secondary/accent `--nx-accent: #0B3D91` (navy) — used for discount/"sale" badges. No orange anywhere.
- Change the palette in **`assets/css/nextour-theme.css`** (the `:root` block). Orange literals in `main.css` / `range-slider.css` were also swapped.
- Logos: `assets/img/logo/nextour-logo.svg` (dark) and `nextour-logo-white.svg` (footer/sidebar).

## Files added on top of the template
| File | Purpose |
|---|---|
| `assets/css/nextour-theme.css` | Palette override + button/footer/service-tile polish |
| `assets/css/homestay.css` | Homestay cards, room rows, amenities, house rules, availability calendar, status pills |
| `assets/css/dashboard.css` | The `nx-` dashboard shell (sidebar, topbar, cards, stat tiles, tables, badges, upload) |
| `assets/js/nextour.js` | External-service redirect config (click2pays.com), homestay card sliders, inline availability calendar, active-nav |
| `assets/js/dashboard.js` | Dashboard sidebar toggle, active link, counters, image-upload preview |

---

## Page inventory (54 pages)

### Public website (flat)
`index.html` (hybrid home: video hero + homestay search + Domestic/International package tabs + **external-service redirect tiles** + FAQ + offers/testimonials/blog) · `about.html` · `contact.html` · `faq.html` · `gallery.html` · `testimonial.html` · `blog.html` · `blog-details.html` · `privacy-policy.html` · `offers.html`

### Holiday Packages (native module)
`packages.html` (filterable listing) · `packages-domestic.html` · `packages-international.html` · `package-details.html` (itinerary, highlights, inclusions/exclusions, gallery, map, FAQ, reviews) · `package-enquiry.html` (enquiry — **no payment gateway**)

### Homestay Marketplace (core native module)
`homestay-list.html` (browse/search/filter by price-per-night, amenities, property type, guests, rating) · `homestay-details.html` (gallery, property specs, **Amenities**, **Room Types**, **Availability calendar**, **House Rules**, host, reviews, **Request-to-Book** sidebar) · `homestay-booking.html` (booking **request** — no payment) · `homestay-booking-success.html` · `become-a-host.html`

### External services → redirect (no engine)
Flight / Hotel / Bus / Cruise / Visa / Insurance / Airport Transfer / Car Rental all link out to **click2pays.com** (`data-nx-redirect` attributes; base URL configured in `assets/js/nextour.js`). No API, no data transfer, no SSO — per PRD.

### Auth
`login.html` · `register.html` · `forgot.html` · `vendor-register.html` (host signup — subject to admin approval)

### Customer portal (flat, `account-*`)
`account-dashboard.html` · `account-bookings.html` · `account-booking-details.html` (status timeline) · `account-profile.html` · `account-notifications.html`

### Admin panel (`admin/`, 15 screens)
`dashboard.html` · `packages.html` + `package-form.html` · `homestays.html` + `homestay-review.html` · `bookings.html` · `customers.html` · `vendors.html` · `blogs.html` + `blog-form.html` · `offers.html` + `offer-form.html` · `reviews.html` · `cms.html` · `settings.html`

### Vendor / homestay-owner dashboard (`vendor/`, 10 screens)
`dashboard.html` · `booking-requests.html` (accept/decline) · `properties.html` + `property-form.html` (name, location, Google-map, amenities, house rules, photos) · `rooms.html` + `room-form.html` · `images.html` · `pricing.html` · `availability.html` (calendar) · `profile.html`

> Dashboards use `../assets/...` (they live in subfolders); all other pages use `assets/...`.

---

## Homestay booking model (per PRD)
**Option B — request → owner confirms → pay on arrival.** There is **no payment-gateway UI** anywhere. The booking flow submits a request and shows a "you'll pay at the property on arrival" reassurance throughout.

---

## Known items / next steps
- **Imagery is demo Unsplash photography.** All ~415 photo placeholders were replaced in place with dimension-matched travel photos from Unsplash (and the hero video uses an Unsplash poster since the template's demo video URL is offline). These are for **preview/testing** — before going live, replace them with the client's own or properly-licensed photography (Unsplash's license is free but attribution/brand-fit is the client's call). Decorative shapes, logos and flags were left untouched.
- **External redirect URLs** default to `https://click2pays.com` (root). Set exact per-service deep links in `assets/js/nextour.js` → `NEXTOUR_REDIRECTS` once confirmed.
- **Backend is a later phase.** Auth, database, real booking/availability logic, admin/vendor server actions, CMS storage, and RBAC are not implemented — the dashboards are static UI. Forms post to `#`.
- **Payment** stays disabled (Option B). If Option A (Razorpay) is ever chosen, the online-payment step would be added to the homestay flow.
- Some reused inner-content still shows sample/tour-style text (e.g. "Similar homestays" names) — replace with real content during CMS population.
# NexTour
# NexTour
