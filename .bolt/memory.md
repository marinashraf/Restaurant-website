# Project memory

## Product intent & audience

- **Ember & Oil** — a premium fast-food restaurant website, front-end only.
- Audience: trend-conscious, youthful diners seeking a polished, appetizing digital experience.
- No backend, database, auth, or payments — all interactions driven by mock data and React state.

## Brand personality & voice

- Fire-grilled, modern, premium-yet-approachable fast-food identity.
- Voice is energetic and appetite-driven; copy is bold and punchy across hero, CTAs, categories, and offers.

## Visual design & UX direction

- Color palette: warm orange, vibrant red, creamy white, dark charcoal — with gradients and subtle shadows.
- Typography: bold, clear visual hierarchy; large appetizing headlines.
- Imagery: high-quality realistic food photography with rounded corners; large hero food images. Currently using Unsplash URLs as placeholders (Pexels was unavailable during initial build).
- Layout: rounded corners, generous spacing, balanced grids, card-based product layout.
- Components & patterns: sticky responsive navbar (pill active indicator + mobile hamburger), slide-in cart drawer, toast notifications, back-to-top button, wishlist counter.
- Motion: Framer Motion — page transitions, scroll-reveal, fade/slide-up, staggered product cards, hover effects, subtle floating hero food elements, smooth modal/drawer transitions. Kept smooth and professional, not excessive.
- Responsive: fully adaptive across desktop, laptop, tablet, mobile — no horizontal scroll.
- Accessibility: interactive elements with visible states; star-rating inputs; forms with clear labels.

## Decisions, constraints & rationale

- Framework: Vite + React + TypeScript + Tailwind CSS (per template).
- Routing: React Router across four pages (Home, Menu, Reviews, Contact).
- Animation: Framer Motion added for the required animation set.
- Icons: lucide-react only (no extra icon packages).
- Imports use `@/` alias → `src/`.
- State: global cart + wishlist + toasts via AppContext and React hooks.
- Menu data: 20 realistic dishes across Burgers, Pizza, Sandwiches, Fries, Chicken, Drinks with prices, ratings, and descriptions.
- Image source decision: Unsplash food photo URLs chosen as stable placeholders because the Pexels image API was down at build time — user has been informed and may swap for real menu photos.
- Build passes and type-checks cleanly.

## Open questions & assumptions

- Assuming Unsplash image URLs remain stable and load correctly in production; may need a dedicated image solution or local assets.
- Assuming all four pages share the same navbar/footer/cart/toast scaffolding (consistency expectation).
- Real menu item photos may be provided later to replace placeholders.
- Brand name "Ember & Oil" was inferred during build — confirm or rename if needed.
- No real payment/ordering flow; demo checkout only — confirm if a future phase should integrate APIs.