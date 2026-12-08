<div align="center">

# Rohit Dosa Centre

**A vibrant, mobile-first South Indian food showcase and interactive menu.**

[![Live Demo](https://img.shields.io/badge/Live%20Site-Vercel-cf2618?style=for-the-badge&logo=vercel&logoColor=white)](https://rohit-dosa-centre.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-e34f26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-3D%20%26%20Grid-1572b6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-f4ae4f?style=for-the-badge&logo=javascript&logoColor=21160f)](#tech-stack)

[Explore Live Site](https://rohit-dosa-centre.vercel.app) · [View Menu Photo](assets/menu-reference.jpg)

</div>

---

## Visual Preview

| Crisp Dosa | Soft Idli | Golden Uttapam |
| :---: | :---: | :---: |
| <img src="assets/dosa-hero.jpg" alt="Illustrative masala dosa with chutney and sambar" width="280" /> | <img src="assets/idli-photo.jpg" alt="Illustrative soft steamed idli with sambar and coconut chutney" width="200" /> | <img src="assets/uttapam-photo.jpg" alt="Illustrative golden vegetable uttapam" width="200" /> |
| **9 Dosa Varieties (₹50–₹90)** | **Steamed Classics (₹30–₹45)** | **Tawa & Morning Bites (₹25–₹60)** |

---

## Key Features

| Feature | Description |
| :--- | :--- |
| **Hero Food Slideshow** | Full-screen hero cross-fading every 5.5s between dosa, idli, and uttapam with manual selector controls. |
| **Scroll-Driven 3D Dosa Card** | Hinged 3D panels unfold open smoothly as you scroll down, plus desktop pointer-driven 3D tilt and glare. |
| **Sequential Scroll Reveals** | Gallery tiles, info cards, visual spotlight cards, and menu rows animate in cleanly via `IntersectionObserver`. |
| **20-Item Bilingual Menu** | All 20 items preserved in English + Marathi/Devanagari with `₹` prices and live category filters (**All**, **Dosa**, **More Bites**, **Drinks**). |
| **Visit & Menu Photo** | Links directly to the shop's [original menu photo](assets/menu-reference.jpg) with clearly marked placeholders for owner-approved contact details. |
| **Accessible & Resilient** | Visible keyboard focus, `aria-live` filter announcements, `prefers-reduced-motion` support, and full readability without JS. |

---

## Color Palette & Typography

| Role | Value | Usage |
| :--- | :--- | :--- |
| **Vivid Red** | `#cf2618` / `#db2a1b` | Outer frame, primary CTAs, headings, Visit section |
| **Warm Cream** | `#fff8eb` / `#f5e8d0` | Page background, menu section, info cards |
| **Dark Roast Ink** | `#21160f` / `#5d4a3a` | High-contrast body text and borders |
| **Dosa Gold** | `#f4ae4f` | Focus rings, price badges, highlights |
| **Display & Body** | `Barlow Condensed` + `DM Sans` | Bold uppercase headings with clean mobile-friendly copy |

---

## Project Structure

```text
.
├── index.html               # Semantic HTML5 page structure and 20-item menu
├── style.css                # Responsive layout, red/cream theme, 3D & scroll styles
├── script.js                # Menu filtering, slideshow controls, scroll reveals, 3D tilt/unfold
├── .vercelignore            # Excludes assignment docs from Vercel deployment
└── assets/
    ├── dosa-hero.jpg        # Optimized dosa illustration (153 KB)
    ├── idli-photo.jpg       # Optimized idli illustration (243 KB)
    ├── uttapam-photo.jpg    # Optimized uttapam illustration (255 KB)
    └── menu-reference.jpg   # Original photographed shop menu board (302 KB)
```

---

## Local Preview

```bash
python -m http.server 8765
```

Open `http://localhost:8765/` in your browser.

---

## Notes & Attribution

- **Menu Accuracy:** Item names and prices were transcribed from the shop's photographed menu (`assets/menu-reference.jpg`). Customers should confirm current prices and availability at the counter.
- **Imagery:** Food photographs on the website are AI-generated illustrations and are disclosed as such in the footer.
- **Owner Confirmation:** Shop address, opening hours, and contact details are kept as placeholders until confirmed by the shop owner.
