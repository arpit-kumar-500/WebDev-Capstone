# Brightpath: Online Learning Platform

**Name:** Arpit Kumar
**Program:** B.Tech CSE (AIML) 2026-30
**Roll Number:** 2601730118
**GitHub ID:** arpit-kumar-500

**Theme:** Online Learning Platform

---

## Project Description

Brightpath is a fully responsive landing page for an online learning platform. It uses a light colour scheme of navy, teal and amber, semantic HTML5 structure, CSS3 Flexbox and Grid layouts, media queries for three breakpoints, and vanilla JavaScript for course filtering, sorting, the monthly/yearly pricing switch, the mobile menu and contact form validation.

## Sections Implemented

- **Header / Navigation:** brand logo, primary navigation links, log-in button, mobile hamburger menu and a "Skip to main content" link
- **Hero:** headline, tagline, call-to-action buttons, statistics and a photo with a rating badge
- **Courses:** sidebar filter panel (search, category, level, price, certificate and sort), live result count, empty-state message with reset, and a responsive grid of six course cards with photos
- **Mentorship:** photo and feature checklist section
- **Learner Stories:** three testimonial cards using `<figure>` and `<blockquote>`
- **Pricing:** three plan cards (Starter, Pro, Team) with a monthly/yearly toggle
- **FAQ:** accordion built with `<details>` and `<summary>`
- **Contact Form:** labelled fields, `required` attributes, placeholders and validation messages
- **Footer:** site links, SVG social icons and copyright notice

## Semantic HTML Used

`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`, `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<details>`, `<summary>`

## Breakpoints

| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Two-column hero, filter sidebar beside a three-column course grid, three-column pricing |
| Tablet | ≤ 1023px | Hero and contact stack, filters move above courses in two columns, two-column course grid, single-column reviews |
| Mobile | ≤ 768px | Hamburger menu, single-column pricing and forms, two-column footer |
| Small phone | ≤ 480px | Single-column filters and course cards, full-width buttons, single-column footer |

## Layout Techniques

- **Flexbox:** header, navigation, buttons, filter heading, card footers, statistics row, hamburger icon
- **CSS Grid:** hero layout, course layout with filter sidebar, course grid, review grid, pricing table, contact layout and footer columns
- **CSS Variables:** colours, fonts, radius and shadows defined in `:root`
- **Relative Units:** `rem`, `%`, `vw` and `clamp()` for responsive typography and spacing
- **Animations and Effects:** hero fade-in keyframe, image zoom and card lift on hover, all with `transition: all 0.25s ease`
- **Accessibility:** visible focus styles, `aria-label` on icon links and toggles, `aria-live` result count and status messages, labelled filter groups, and reduced-motion support

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, media queries, custom properties)
- JavaScript (vanilla, no libraries)
- Google Fonts (Poppins)

## Project Structure

```
WebDev-Capstone/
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
   git clone https://github.com/arpit-kumar-500/WebDev-Capstone.git
   ```
2. Open the project folder.
3. Double-click `index.html`, or open it in any modern browser (Chrome, Edge, Firefox).

No build step, package manager or server is required. An internet connection is needed only to load the Google Fonts.

## Live Demo (GitHub Pages)

https://arpit-kumar-500.github.io/WebDev-Capstone/

## Screenshots

- `screenshot-desktop.png`
- `screenshot-mobile.png`

## Credits

Images from [Unsplash](https://unsplash.com). Fonts from [Google Fonts](https://fonts.google.com).
