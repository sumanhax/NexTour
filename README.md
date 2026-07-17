# NexTour — Frontend (UI) Build

**NexTour: Your next journey starts here.**

A static, self-contained frontend for the NexTour travel-agency website, built on the *Turie* HTML template and aligned to the client PRD. It covers the public website, customer portal, and the Admin + Vendor (homestay-owner) dashboards. The dashboards are **UI only** apart from **sign-in/session**, which is wired to the Express API in `../backend`.

---

## Tech stack
Pure static **HTML / CSS / JS**. The public site needs no build step; the dashboard CSS has one (below).
- **Public site** — **Bootstrap 5.3.8** grid + the template's custom `main.css` (SCSS-compiled, `tp-` prefixed); jQuery 3.7.1, Swiper 8, Magnific Popup, daterangepicker, range-slider, nice-select, PureCounter, WOW.js, Typed.js.
- **Dashboards + sign-in** — **Tailwind** (WowDash), Flowbite, ApexCharts, Remixicon. Self-contained in `assets/dash/`; the two stacks never mix on a page.
- Contact form uses the bundled **PHPMailer** endpoint.

## Run it
Any static server from this folder, e.g.:
```
npx serve -l 5500          # or:  python -m http.server 5500
```
Then open `index.html`. Use port **5500** if you want the dashboard sign-in to work — it must match `CLIENT_URL` in `backend/.env` for CORS. See [Dashboard UI + sign-in](#dashboard-ui-wowdash--sign-in).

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
| `assets/js/nextour.js` | External-service redirect config (click2pays.com), homestay card sliders, inline availability calendar, active-nav |
| `assets/dash/` | The **WowDash** admin UI kit (Tailwind `style.css`, Remixicon, Flowbite, ApexCharts) — powers every dashboard + `sign-in.html` |
| `assets/dash/js/nextour-dash.js` | Chart init + session glue (fills the profile chip from `/me`, wires Log Out, bounces signed-out visitors to sign-in) |
| `sign-in.html` | Dashboard sign-in, wired to the Express auth API (see below) |

> `assets/css/dashboard.css` and `assets/js/dashboard.js` are the **superseded** first-pass dashboard shell. Nothing references them any more (the WowDash port replaced them) — safe to delete.

---

## Page inventory (55 pages)

### Public website (flat)
`index.html` (hybrid home: video hero + homestay search + Domestic/International package tabs + **external-service redirect tiles** + FAQ + offers/testimonials/blog) · `about.html` · `contact.html` · `faq.html` · `gallery.html` · `testimonial.html` · `blog.html` · `blog-details.html` · `privacy-policy.html` · `offers.html`

### Holiday Packages (native module)
`packages.html` (filterable listing) · `packages-domestic.html` · `packages-international.html` · `package-details.html` (itinerary, highlights, inclusions/exclusions, gallery, map, FAQ, reviews) · `package-enquiry.html` (enquiry — **no payment gateway**)

### Homestay Marketplace (core native module)
`homestay-list.html` (browse/search/filter by price-per-night, amenities, property type, guests, rating) · `homestay-details.html` (gallery, property specs, **Amenities**, **Room Types**, **Availability calendar**, **House Rules**, host, reviews, **Request-to-Book** sidebar) · `homestay-booking.html` (booking **request** — no payment) · `homestay-booking-success.html` · `become-a-host.html`

### External services → redirect (no engine)
Flight / Hotel / Bus / Cruise / Visa / Insurance / Airport Transfer / Car Rental all link out to **click2pays.com** (`data-nx-redirect` attributes; base URL configured in `assets/js/nextour.js`). No API, no data transfer, no SSO — per PRD.

### Auth
`sign-in.html` (**dashboard sign-in — wired to the backend**) · `login.html` · `register.html` · `forgot.html` · `vendor-register.html` (host signup — subject to admin approval)

### Customer portal (flat, `account-*`)
`account-dashboard.html` · `account-bookings.html` · `account-booking-details.html` (status timeline) · `account-profile.html` · `account-notifications.html`

### Admin panel (`admin/`, 15 screens)
`dashboard.html` · `packages.html` + `package-form.html` · `homestays.html` + `homestay-review.html` · `bookings.html` · `customers.html` · `vendors.html` · `blogs.html` + `blog-form.html` · `offers.html` + `offer-form.html` · `reviews.html` · `cms.html` · `settings.html`

### Vendor / homestay-owner dashboard (`vendor/`, 10 screens)
`dashboard.html` · `booking-requests.html` (accept/decline) · `properties.html` + `property-form.html` (name, location, Google-map, amenities, house rules, photos) · `rooms.html` + `room-form.html` · `images.html` · `pricing.html` · `availability.html` (calendar) · `profile.html`

> Dashboards use `../assets/...` (they live in subfolders); all other pages use `assets/...`.

---

## Dashboard UI (WowDash) + sign-in

All 30 dashboard screens and `sign-in.html` use the **WowDash** Tailwind admin layout (from `../TailwindDashboard`), recoloured to the NexTour blue. Sidebar, topbar, cards, tables, charts and forms are the template's own markup — only the brand colour, logo and content changed. **No functionality was added: the sections per role are exactly as before.**

### Rebuilding `assets/dash/css/style.css`
WowDash ships a **purge-compiled** stylesheet containing only the classes *their* demo pages use. Any class our pages need but theirs don't (`bg-orange-600`, `whitespace-nowrap`, arbitrary values like `max-w-[420px]`) would silently do nothing. So the CSS is recompiled from the template's own SCSS with our pages added to Tailwind's `content` glob:

```
cd ../TailwindDashboard
npm install            # first time only
node build-nextour-css.js      # -> NexTour/assets/dash/css/style.css (recolour applied)
```
Re-run this **after adding new Tailwind classes** to any dashboard page, or they won't exist in the CSS.

### Sign-in / auth
`sign-in.html` talks to the Express API in `../backend` (cookie session — the JWT is an httpOnly cookie, so every request uses `credentials: "include"`).

| Step | Call |
|---|---|
| Sign in | `POST /api/auth/sign-in` `{email, password}` → 200 sets the `token` cookie; 401 invalid; 403 deactivated |
| Resolve role | `GET /api/auth/me` → `{isLoggedIn, user:{role, ...}}` |
| Log out | `POST /api/auth/sign-out` (profile dropdown → Log Out) |

Landing page by role: **admin** → `admin/dashboard.html` · **vendor** → `vendor/dashboard.html` · **customer** → `account-dashboard.html`.

**Running it locally**
```
cd ../backend && npm install && npm start     # API on :7500
```
Serve this folder on **http://localhost:5500** — the API's CORS `origin` is `CLIENT_URL` in `backend/.env`, so a different port is rejected. The API base URL is `window.NEXTOUR_API` (default `http://localhost:7500/api/auth`, set in `assets/dash/js/nextour-dash.js`).

**Auth guard:** dashboards redirect to `sign-in.html` when the API is reachable and says you're not signed in. If the API is **offline** they still render as a static design preview — deliberate, so the UI can be reviewed without a server.

> ⚠️ **The backend has no `vendor` role.** `backend/src/schema/user-schema.js` allows `'customer' | 'admin'` only, so nobody can currently log in *to* the vendor dashboard. The frontend already routes `vendor` correctly — adding the role to the schema enum is a backend decision, so it was left alone.

---

## Homestay booking model (per PRD)
**Option B — request → owner confirms → pay on arrival.** There is **no payment-gateway UI** anywhere. The booking flow submits a request and shows a "you'll pay at the property on arrival" reassurance throughout.

---

## Known items / next steps
- **Imagery is demo Unsplash photography.** All ~415 photo placeholders were replaced in place with dimension-matched travel photos from Unsplash (and the hero video uses an Unsplash poster since the template's demo video URL is offline). These are for **preview/testing** — before going live, replace them with the client's own or properly-licensed photography (Unsplash's license is free but attribution/brand-fit is the client's call). Decorative shapes, logos and flags were left untouched.
- **External redirect URLs** default to `https://click2pays.com` (root). Set exact per-service deep links in `assets/js/nextour.js` → `NEXTOUR_REDIRECTS` once confirmed.
- **Only auth is wired to the backend.** `sign-in.html` + role redirect + Log Out talk to the real API. Everything else (booking/availability logic, admin/vendor server actions, CMS storage, RBAC) is still static UI — dashboard forms post to `#`, and table/chart figures are sample data.
- **`vendor` role missing in the backend** — see the sign-in section above.
- **Sign-up is 3-step + OTP** in the API (`/sign-up/send-otp` → `/verify-otp` → `/complete`); the static `register.html` is **not** wired to it yet.
- **Payment** stays disabled (Option B). If Option A (Razorpay) is ever chosen, the online-payment step would be added to the homestay flow.
- Some reused inner-content still shows sample/tour-style text (e.g. "Similar homestays" names) — replace with real content during CMS population.
