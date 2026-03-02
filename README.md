# Aurora Luxury Showcase

## 1. Project Overview
A premium, frontend-only product showcase website developed for **Aurora**, a luxury Parisian niche fragrance house. The project focuses entirely on delivering a high-end editorial and sensual aesthetic without relying on backend infrastructure or complex database integrations. It features a curated landing page, a product masonry/grid collection view, a split-layout product details page, and a graceful error state.

## 2. Brand Concept
* **Brand Name:** Aurora
* **Category:** Luxury Fragrance (Positioned with the precision of a Luxury Watch brand)
* **Positioning:** Modern Parisian niche fragrance house. Minimal, sensual, refined.
* **Tone:** Elegant, understated, editorial, not flashy.

## 3. Tech Stack + Why
* **React 18:** Used to build a clean component-based architecture for reusable UI elements.
* **Vite:** Chosen for its extremely fast local development server and optimized production build process.
* **TypeScript:** Provides static typing around the local JSON product data to ensure robust data access and prevent runtime property errors throughout the UI.
* **React Router v6:** Implemented to provide snappy, frontend-only client routing between the landing, collection, and product views.
* **Vanilla CSS (CSS Modules):** Chosen explicitly to prevent style leakage, avoid bloated UI library overhead, and ensure 100% bespoke control over the strictly defined layout rules and micro-animations.

## 4. Setup Instructions
Open a terminal in the root of the project directory and run the following commands sequentially:

```bash
# 1. Install all dependencies
npm install

# 2. Start the local development server
npm run dev
```
After running the development server, open the URL provided in the terminal (typically `http://localhost:5173`) in your web browser.

To build the project for production, run:
```bash
npm run build
```

## 5. Design Decisions
Implementation of the design system followed strict boundary rules to maintain the premium brand feel:
* **Typography:** A two-font system. `Cormorant` (serif) is used exclusively for headings to provide an elegant, editorial feel. `Inter` (sans-serif) drives body copy and navigational elements for hyper-clean legibility.
* **Spacing:** A strict, mathematical scale (`8px`, `16px`, `24px`, `32px`, `48px`, `72px`) prevents visual clutter and adheres to high-end whitespace rules.
* **Color Palette:** Restricted to 4 core CSS variables—a deep moody background (`#0d0d0c`), an off-white body text (`#f4f0ea`), a subtly lighter surface tone for cards/images (`#1a1a19`), and a muted gold for select accents (`#d4af37`). No random colors exist in the codebase.
* **Motion:** Animations are restricted to slow, subtle 250-300ms fade-ins and minimal `<img />` scales to maintain a sensual, non-distracting user flow.

## 6. Folder Structure
```text
aurora_lux/
├── src/
│   ├── components/       # Reusable UI elements
│   │   ├── Button/       # Base button with variants
│   │   ├── Container/    # Responsive wrapper for max-widths
│   │   ├── Footer/       # Global site footer
│   │   ├── Header/       # Global fixed brand navigation
│   │   └── ProductCard/  # Reusable product grid item
│   ├── data/
│   │   └── products.json # Static JSON representing the fragrance line
│   ├── pages/            # Route level components
│   │   ├── CollectionPage/ # Full grid and price sorting
│   │   ├── LandingPage/    # High-impact Hero and curated collection
│   │   └── ProductPage/    # Split-screen product view & error state
│   ├── App.tsx           # Main application routing layer
│   ├── index.css         # Global resets, Variables, Typography
│   └── main.tsx          # React entry point
├── public/               # Static base assets
├── package.json          # Dependency management
└── tsconfig.json         # TypeScript rules
```

## 7. Known Limitations
* **Static Data:** The site reads entirely from local `src/data/products.json`. Adding new products requires a code change rather than a CMS update.
* **Cart Functionality:** The "Add to Cart" and "Cart (0)" buttons are structurally available but purely visual, keeping within the strict frontend-only parameters.
* **Search Functionality:** The search button in the navigation header is non-functional.

## 8. Future Improvements
* **Headless CMS Integration:** Migrate `products.json` to a platform like Sanity or Contentful, enabling non-technical staff to update fragrance notes, prices, or imagery seamlessly.
* **State Management for Cart:** Implement React Context or Zustand to bring functional logic to the User Cart, calculating totals and holding selected sizes in session memory.
* **Page Transitions:** Add `framer-motion` for complex, high-end routing animations (like cross-fading hero images into the product page) to further elevate the brand experience.
