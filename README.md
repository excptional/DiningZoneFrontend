# Dining Zone — Restaurant App (React + TypeScript + Tailwind)

A single responsive React app that covers both the **mobile app UI** and the
**website (desktop) UI** for the Dining Zone restaurant experience — order
food, book tables, and explore cuisines — built from the Stitch UI designs
you provided.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS (design tokens ported 1:1 from the Stitch `DESIGN.md` — emerald
  `#0B6E4F` / `#00543B` primary, off-white `#F9F9F7` surface, Inter font,
  Material Symbols icons)
- React Router v7 (client-side routing)
- React Context for cart state and a global favorites store synced across the whole app
- A mock **service layer** (`src/services`) that simulates async API calls
  over demo data (`src/data/mockData.ts`) — swap these out for real API
  calls later without touching any components.
- Shimmer/skeleton loading states (`src/components/ui/Skeleton.tsx`) instead of spinners or "Loading..." text
- A shared `Image` component (`src/components/ui/Image.tsx`) that every image in the app uses — it shows a neutral on-brand placeholder icon instead of a broken-image icon whenever a photo URL fails to load
- A custom `Dropdown` component (`src/components/ui/Dropdown.tsx`) styled to match the app instead of the browser's native `<select>`

## Demo data

The restaurant list is built around **Bhoj - The Bengali Kitchen**, the
flagship restaurant, alongside a set of international cuisines (Italian,
Japanese, Chinese, Mexican, American, healthy, desserts) so the app still
demonstrates broad cuisine browsing. Bhoj's menu includes authentic Bengali
dishes - Shorshe Ilish, Kosha Mangsho, Chingri Malai Curry, Luchi Aloor Dom,
Cholar Dal, Rosogolla, Mishti Doi, Sandesh, and more - with matching reviews,
a sample order, and a sample table reservation already in the demo data.

## How it's responsive

Every page is a **single component** that renders a mobile layout below the
`md` breakpoint (bottom nav, stacked cards, sticky mobile CTAs — matching the
mobile app screens) and a desktop layout at `md`+ (top navbar, footer,
multi-column grids, sidebars — matching the website screens). This mirrors
the two Stitch design sets while sharing one codebase, data layer, and cart
state.

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project Structure

```
src/
  types/            Domain types (Restaurant, MenuItem, Order, Booking, User...)
  data/mockData.ts   Demo data (restaurants, menu items, reviews, user, orders, bookings)
  services/          Simulated API layer (restaurantService, orderService,
                      bookingService, userService, authService)
  context/            CartContext (global cart state)
  components/
    layout/           DesktopNavbar, MobileHeader, BottomNav, Footer, Layout
    ui/                Button, Icon, StarRating, Chip, Stepper
    cards/             RestaurantCard, FoodItemCard, CuisineCard, ReviewCard
  pages/
    Onboarding.tsx      Mobile-first onboarding slides
    Login.tsx           Phone/OTP + social login
    Home.tsx             Home screen (mobile) / Homepage (desktop)
    RestaurantListing.tsx  Cuisine & search listing with filters
    RestaurantDetail.tsx   Restaurant page with Menu/Reviews/Photos/Info tabs
    Menu.tsx              Food ordering screen with category nav + cart
    Cart.tsx               Cart / checkout with address & payment selection
    TableBooking.tsx       Date, time-slot, guest reservation flow
    Confirmation.tsx       Order or booking confirmation
    OrderTracking.tsx      Live status stepper + delivery partner card
    Dashboard.tsx           Profile / account (orders, bookings, addresses,
                            payment methods, settings) - mobile menu list /
                            desktop sidebar dashboard
    Search.tsx              Search with trending & recent chips
    Favorites.tsx           Saved restaurants
```

## Swapping in a real backend

Every page calls a function from `src/services/*` (e.g.
`restaurantService.getAll()`), never the mock data directly. To connect a
real API, rewrite the bodies of the functions in `src/services` to call
`fetch`/`axios` against your backend - the pages and components don't need
to change.

## Design tokens

Colors, spacing, radii, and typography are defined in `tailwind.config.js`
and reused via Tailwind utility classes exactly as in the Stitch design
system (e.g. `bg-primary`, `text-on-surface-variant`, `rounded-xl`,
`text-headline-lg`, `shadow-card`).
