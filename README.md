# Rohit Dosa Centre

A responsive, image-led static website for **Rohit Dosa Centre**, a local South Indian food shop, built with **HTML5**, **CSS3**, and **vanilla JavaScript** (no frameworks, component libraries, or build tools).

## Features

- **Hero Food Slideshow:** Full-screen hero with a 5.5-second cross-fade between dosa, idli, and uttapam photography, manual slide selector controls, and a direct **Explore our menu** call to action.
- **Our Food & Gallery:** Short introduction paired with a three-image gallery (**Crisp Dosa**, **Soft Idli**, **Golden Uttapam**) that stays visible across desktop and mobile viewports.
- **At a Glance & Visual Spotlight:** Highlights key menu offerings (9 dosa varieties, morning and snack bites, hot tea and coffee, and bilingual English + Marathi/Devanagari names) with scroll-triggered reveal animations.
- **Scroll-Driven 3D Dosa Card:** Two 3D-hinged fold panels swing open as you scroll down to reveal the masala dosa showcase, with gentle pointer-driven 3D tilt on desktop.
- **Interactive 20-Item Menu:** Preserves all 20 items and Indian Rupee (`₹`) prices transcribed from the shop's photographed menu, with live category filters (**All (20)**, **Dosa**, **More Bites**, **Drinks**) and an accessible status announcement.
- **Visit & Contact Section:** Links to the original shop menu photo (`assets/menu-reference.jpg`) and reserves clearly marked placeholders for owner-confirmed phone/WhatsApp, address, and opening hours.
- **Accessibility & Progressive Enhancement:** Semantic HTML5 landmarks, visible keyboard focus rings, `prefers-reduced-motion` support, and full content readability even if JavaScript is disabled.

## Project Structure

```text
.
├── index.html               # Semantic HTML5 page structure and 20-item menu
├── style.css                # Responsive layout, red/cream/dark-brown theme, 3D & scroll styles
├── script.js                # Menu filtering, slideshow controls, scroll reveals, 3D tilt/unfold
└── assets/
    ├── dosa-hero.jpg        # Optimized hero & dosa showcase illustration
    ├── idli-photo.jpg       # Optimized idli illustration
    ├── uttapam-photo.jpg    # Optimized uttapam illustration
    └── menu-reference.jpg   # Original photographed shop menu board
```

## Tech Stack

- **HTML5** — Semantic markup and ARIA attributes
- **CSS3** — Custom properties, CSS Grid, Flexbox, 3D transforms, and `prefers-reduced-motion`
- **Vanilla JavaScript** — `IntersectionObserver` scroll reveals, `requestAnimationFrame` scroll-unfold, category filtering, and slideshow controls
- **Hosting** — Static files ready for **GitHub Pages**

## Local Preview

Run any static file server from the project root:

```bash
python -m http.server 8765
```

Then open `http://localhost:8765/` in your browser.

## Notes & Attribution

- **Menu Accuracy:** Item names and prices were transcribed from the shop's photographed menu (`assets/menu-reference.jpg`). Customers should confirm current prices and availability at the counter.
- **Imagery:** Food photographs used on the site are AI-generated illustrations and are disclosed as such in the footer.
- **Owner Confirmation:** Shop address, opening hours, and contact details are kept as placeholders until confirmed by the shop owner.
