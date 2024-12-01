# RapidRide — Car Rental Website

> A clean, responsive multi-page car rental website built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

---

## File Structure

```
rapid-ride-website/
│
├── index.html                  ← Home page (hero carousel, stats, car cards, blog section, booking form)
│
├── pages/
│   ├── about.html              ← About Us page (story, mission/vision/value, partners, why choose us)
│   ├── contact.html            ← Contact page (topic selector, help form, contact info cards)
│   ├── booking.html            ← Booking page (validated booking form with date pickers)
│   ├── blogs.html              ← Blogs page (filter buttons, 9 blog cards, pagination)
│   └── rentals.html            ← Rentals page (filter sidebar, price range, 6 car cards, pagination)
│
├── assets/
│   ├── css/
│   │   └── style.css           ← All custom styles (counters, toast, hover effects, responsive)
│   └── js/
│       └── main.js             ← All custom JS logic (see features list below)
│
├── bootstrap.css               ← Bootstrap 5 CSS (local)
├── bootstrap.bundle.js         ← Bootstrap 5 JS bundle with Popper (local)
│
│   ── IMAGE FOLDERS (existing, at project root) ──
├── head logo/                  ← Logo.png
├── banner/                     ← car_line.png, Select.png, Group 1 1 (1).png
├── REntsl2/                    ← 1.png–4.png, uil-star.png, uil-car.png
├── Gateway/                    ← pngwing 21.png, plane icon.png, uil-user.png
├── 6 Cards/                    ← image (6).png
├── Customers/                  ← Ellipse 3.png, Vector.png, Subtract.png, Subtract (1).png
├── blogs 1/                    ← 1 (2).png – 9.png (blog thumbnails)
├── Booking/                    ← pngwing 22.png
├── Footer/                     ← Vector (2).png, Frame 173.png, Vector (1).png,
│                                  uil-map-marker.png, uil-envelope.png
├── Social Icons/               ← Instagram.png, Twitter.png, Dribbble.png, Linkedin.png
├── About page imges/           ← pngwing 4.png, uil-book-open.png, uil-eye.png, uil-heart.png
│   └── Partners/               ← logo01.png, BMW logo.png, logo03.png, Frame 172.png, logo05.png, logo06.png
├── Cards/                      ← 1.png, ic1.png, ic2.png
├── Conttact page/              ← pngwing 19.png, uil-phone-pause.png, uil-envelope-alt.png,
│                                  uil-map-marker.png, uil-clock-three.png
├── 112-page0001.jpg            ← Hero carousel background slide
├── 2.png                       ← Hero carousel slide 2 car image
├── Frame 309 (1).png           ← Hero carousel slide 1 car image
├── car photo with circle.png   ← Hero carousel slide 3 car image
├── Vector.png                  ← Arrow icon used in buttons
└── uil-check-circle.png        ← Check icon used in about/contact pages
```

---

## Technologies Used

- **HTML5** — Semantic markup, accessible forms with `aria-label`, `required`, `novalidate`
- **CSS3** — Custom properties, smooth scroll, responsive media queries, animations
- **Bootstrap 5** — Grid, navbar, carousel, cards, forms, validation, pagination, toasts
- **Vanilla JavaScript** — No frameworks or build tools required

---

## Features

### Navigation

- Sticky top navbar with mobile hamburger toggle (Bootstrap collapse)
- Active nav link dynamically highlighted based on current page filename
- Navbar auto-closes on mobile when a link is clicked
- Navbar gains drop shadow on scroll

### Home Page (`index.html`)

- **Hero Carousel** — 3 slides with auto-play (5s interval), prev/next controls, indicators
- **Stats Section** — "3+ Years", "100+ Cars", "1500+ Customers" with animated count-up effect on scroll
- **Top Picks** — 4 car cards with hover lift animation
- **Gateway Section** — Feature highlights with "About Us" CTA
- **Category Cards** — 6 vehicle category tiles linking to Rentals
- **Partners Band** — Partner logo strip
- **Testimonials** — 4 customer review cards
- **Latest Blogs** — 4 blog previews linking to Blogs page
- **Mini Booking Form** — Inline booking form with full HTML5 + JS validation and toast feedback

### About Page (`pages/about.html`)

- Hero banner, story section, offer checklist
- Mission / Vision / Value columns
- Partner logos
- "Why Choose Us" feature list

### Contact Page (`pages/contact.html`)

- **Topic Selector Buttons** — Click to highlight active topic (stored in hidden input)
- **Help Form** (`#contactHelpForm`) — Name + message fields with validation and toast
- 4 contact info cards (Phone, Email, Location, Hours)

### Booking Page (`pages/booking.html`)

- Full booking form (`#bookingForm`) with:
  - Required fields: Name, Phone, Email, Pick-up/Drop-off Location, Pick-up/Drop-off Date
  - `type="date"` pickers with today as minimum date
  - Cross-validation: drop-off must be ≥ pick-up date
  - Bootstrap `was-validated` pattern with inline error messages
  - Toast success on submit, form resets after submission

### Blogs Page (`pages/blogs.html`)

- **Filter Buttons** — Click any to toggle active state (Recommended, Latest, etc.)
- Search input
- 9 blog cards in 3 rows × 3 columns
- Bootstrap pagination

### Rentals Page (`pages/rentals.html`)

- Filter sidebar: Price range slider (live display), Mileage, Seating Capacity, Engine Type, Transmission (all accessible checkboxes with unique IDs)
- Date/location search form with "Return to different address" toggle (shows/hides drop-off field)
- 6 car cards with hover animation
- Pagination
- All "Book Now" links go to `booking.html`

### Newsletter (all pages)

- Footer newsletter form: validates email and shows toast confirmation

### Global JS

- Toast notifications (success/danger) — self-dismissing at 4.5s
- Bootstrap Tooltips auto-initialised for `[data-bs-toggle="tooltip"]`
- Bootstrap Carousels auto-started with 5s interval

---

## How to Run

1. Clone or download the project folder
2. Open `index.html` in any modern browser
3. No build tools, no npm, no installs required — just open and use

---

## 🖼️ Images To Replace

The following image files are referenced in the HTML and should be present in their respective folders. If any are missing, replace the `src` with `https://picsum.photos/[width]/[height]` as a temporary placeholder:

| Image File                                            | Used In                   | Approx Size |
| ----------------------------------------------------- | ------------------------- | ----------- |
| `head logo/Logo.png`                                  | All pages — navbar brand  | 120×40      |
| `Vector.png`                                          | Buttons (arrow icon)      | 16×16       |
| `uil-check-circle.png`                                | About, Contact pages      | 22×22       |
| `banner/car_line.png`                                 | CTA buttons               | 20×16       |
| `banner/Select.png`                                   | "Contact Us" button       | 16×16       |
| `112-page0001.jpg`                                    | Hero carousel background  | 1920×560    |
| `Frame 309 (1).png`                                   | Hero slide 1 car          | 500×400     |
| `2.png`                                               | Hero slide 2 car          | 500×400     |
| `car photo with circle.png`                           | Hero slide 3 car          | 500×500     |
| `REntsl2/1.png` – `4.png`                             | Home car cards            | 270×180     |
| `REntsl2/uil-star.png`                                | Rating icon               | 22×22       |
| `REntsl2/uil-car.png`                                 | Seat icon                 | 19×19       |
| `Gateway/pngwing 21.png`                              | Gateway/About section     | 500×400     |
| `Gateway/plane icon.png`                              | Feature icons             | 30×30       |
| `Gateway/uil-user.png`                                | "About Us" button         | 16×16       |
| `6 Cards/image (6).png`                               | Category tiles            | 270×180     |
| `Customers/Ellipse 3.png`                             | Customer avatar           | 80×80       |
| `Customers/Vector.png`                                | Quote icon                | 30×20       |
| `Customers/Subtract.png`                              | Next testimonial          | 30×30       |
| `Customers/Subtract (1).png`                          | Prev testimonial          | 30×30       |
| `blogs 1/1 (2).png` – `9.png`                         | Blog card thumbnails      | 350×220     |
| `Booking/pngwing 22.png`                              | Booking page illustration | 400×350     |
| `Footer/Vector (2).png`                               | Footer logo mark          | 30×30       |
| `Footer/Frame 173.png`                                | Footer text logo          | 100×30      |
| `Footer/Vector (1).png`                               | Phone icon                | 16×16       |
| `Footer/uil-map-marker.png`                           | Location icon             | 16×16       |
| `Footer/uil-envelope.png`                             | Email icon                | 16×16       |
| `Social Icons/Instagram.png`                          | Social link               | 24×24       |
| `Social Icons/Twitter.png`                            | Social link               | 24×24       |
| `Social Icons/Dribbble.png`                           | Social link               | 24×24       |
| `Social Icons/Linkedin.png`                           | Social link               | 24×24       |
| `About page imges/pngwing 4.png`                      | About journey section     | 400×350     |
| `About page imges/uil-book-open.png`                  | Mission icon              | 30×30       |
| `About page imges/uil-eye.png`                        | Vision icon               | 30×30       |
| `About page imges/uil-heart.png`                      | Value icon                | 30×30       |
| `About page imges/Partners/logo01.png` – `logo06.png` | Partner logos             | 100×50      |
| `About page imges/Partners/BMW logo.png`              | BMW partner logo          | 100×50      |
| `About page imges/Partners/Frame 172.png`             | Partner logo              | 100×50      |
| `Conttact page/pngwing 19.png`                        | Contact page illustration | 400×400     |
| `Conttact page/uil-phone-pause.png`                   | Phone card icon           | 50×50       |
| `Conttact page/uil-envelope-alt.png`                  | Email card icon           | 50×50       |
| `Conttact page/uil-map-marker.png`                    | Location card icon        | 50×50       |
| `Conttact page/uil-clock-three.png`                   | Hours card icon           | 50×50       |
| `Cards/1.png`                                         | Rentals page car images   | 270×180     |
| `Cards/ic1.png`                                       | Star/rating icon          | 22×22       |
| `Cards/ic2.png`                                       | Car/seat icon             | 19×19       |
