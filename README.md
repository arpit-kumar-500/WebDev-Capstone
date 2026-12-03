# Brightpath: Online Learning Platform (Capstone Project)

**Name:** Arpit Kumar
**Program:** B.Tech CSE (AIML) 2026-30
**Roll Number:** 2601730118
**GitHub ID:** arpit-kumar-500

**Theme:** Online Learning Platform
**Course:** Web Dev I, (Capstone: Responsive Website Project)

---

## Project Description

Brightpath is a fully responsive landing page for an online learning platform. It uses a light colour scheme of navy, teal and amber, semantic HTML5 structure, CSS3 Flexbox and Grid layouts, media queries for three breakpoints, and a small amount of vanilla JavaScript for course filters, the monthly/yearly pricing switch, the mobile menu and contact form validation.

## Sections Implemented

- **Header / Navigation:** brand logo, primary navigation links, log-in button, mobile hamburger menu and a "Skip to main content" link
- **Hero:** headline, tagline, call-to-action buttons, statistics and a photo with a rating badge
- **Courses:** category filter chips (All, Tech, Business, Creative) and a grid of six course cards with images, levels, durations, ratings and prices
- **Mentorship:** photo and feature checklist section
- **Learner Stories:** three testimonial cards using `<figure>` and `<blockquote>`
- **Pricing:** three plan cards (Starter, Pro, Team) with a monthly/yearly toggle
- **FAQ:** accordion built with `<details>` and `<summary>`
- **Contact Form:** labelled fields, `required` attributes, placeholders and validation messages
- **Footer:** site links, SVG social icons and copyright notice

## Semantic HTML Used

`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`, `<form>`, `<label>`, `<details>`, `<summary>`

## Breakpoints

| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Two-column hero, three-column course grid and pricing |
| Tablet | ≤ 1023px | Hero and contact sections stack, two-column course grid, single-column reviews |
| Mobile | ≤ 768px | Hamburger menu, single-column pricing and forms, two-column footer |
| Small phone | ≤ 480px | Single-column course cards, full-width buttons, horizontally scrolling filter chips |

## Layout Techniques

- **Flexbox:** header, navigation, buttons, filter chips, card footers, statistics row
- **CSS Grid:** hero layout, course grid, review grid, pricing table, contact layout and footer columns
- **CSS Variables:** colours, fonts, radius and shadows defined in `:root`
- **Relative Units:** `rem`, `%`, `vw` and `clamp()` for responsive typography and spacing
- **Animations and Effects:** hero fade-in keyframe, image zoom and card lift on hover, all with `transition: all 0.25s ease`
- **Accessibility:** visible focus styles, `aria-label` on icon links and toggles, `aria-pressed` on filters, `aria-live` status messages, and reduced-motion support

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, media queries, custom properties)
- JavaScript (vanilla, no libraries)
- Google Fonts (Poppins)

## Project Structure

```
capstone-Arpit-Kumar-lab5/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── hero.jpg
    ├── classroom.jpg
    ├── web-dev.jpg
    ├── design.jpg
    ├── analytics.jpg
    ├── python.jpg
    ├── marketing.jpg
    └── photography.jpg
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/arpit-kumar-500/capstone-Arpit-Kumar-lab5.git
   ```
2. Open the project folder.
3. Double-click `index.html`, or open it in any modern browser (Chrome, Edge, Firefox).

No build step, package manager or server is required. An internet connection is needed only to load the Google Fonts.

## Live Demo (GitHub Pages)

https://arpit-kumar-500.github.io/capstone-Arpit-Kumar-lab5/

## Screenshots

- `screenshot-desktop.png`
- `screenshot-mobile.png`

## Credits

Images from [Unsplash](https://unsplash.com). Fonts from [Google Fonts](https://fonts.google.com).
