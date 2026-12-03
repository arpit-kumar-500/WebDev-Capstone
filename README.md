# Brightpath – Online Learning Platform (Capstone Project)

**Student Name:** [Your Name]
**Theme:** Online Learning Platform
**Course:** Web Dev I – Lab Assignment 5

## Description
Brightpath is a responsive landing page for an online learning platform. It uses a light
colour scheme (navy, teal and amber), semantic HTML5, CSS3 Flexbox and Grid, and a small
amount of vanilla JavaScript.

## Sections Implemented
- **Header / Nav:** logo, primary navigation, log-in button, mobile menu, skip link
- **Hero:** headline, tagline, CTA buttons, stats and a photo with a rating badge
- **Courses:** category filter chips and a grid of six course cards with photos
- **Mentorship:** photo and feature list section
- **Learner Stories:** three review cards
- **Pricing:** three plans with a monthly/yearly switch
- **FAQ:** accordion built with `<details>` and `<summary>`
- **Contact Form:** labelled fields, required attributes and validation messages
- **Footer:** navigation, SVG social icons and copyright

## Breakpoints
| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Two-column hero, three-column course grid |
| Tablet | ≤ 1023px | Hero and contact stack, two-column courses, single-column reviews |
| Mobile | ≤ 768px | Hamburger menu, single-column pricing and forms |
| Small phone | ≤ 480px | Single-column courses, full-width buttons, scrolling filter chips |

## Layout Techniques
- **Flexbox:** header, navigation, buttons, filter chips, card footers, stats
- **CSS Grid:** hero, course grid, review grid, pricing table, contact and footer layouts
- **CSS variables** in `:root` for colours, fonts, radius and shadows
- **Relative units** (rem, %, clamp, vw-based sizing)
- **Animations:** hero fade-in keyframe, image zoom and card lift on hover (`transition: all 0.25s ease`)

## How to Run
1. Download or clone this repository.
2. Open `index.html` in any modern browser. No build step or server is needed.

## Live Demo (GitHub Pages)
https://[your-username].github.io/capstone-[StudentName]-lab5/