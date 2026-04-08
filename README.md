# HDPE Product Page (Gushwork Assignment)

## Overview

This project is a responsive product landing page built using vanilla HTML, CSS, and JavaScript based on the provided Figma design.

The focus was on delivering a clean, structured implementation with strong interaction support and responsive behavior.

---

## Features

* Responsive layout across desktop, tablet, and mobile
* Interactive image carousel with:

  * Navigation controls
  * Thumbnail selection
  * Zoom functionality (scroll, buttons, drag)
* Sticky header with scroll-based visibility
* Structured content rendering using JSON
* Clean and modular CSS architecture

---

## Tech Stack

* HTML5 (semantic structure)
* CSS3 (Grid + Flexbox)
* Vanilla JavaScript (no frameworks)

---

## How to Run

1. Clone the repository
2. Run using a local server:

npx serve .

Or use VS Code Live Server.

---

## Key Decisions

### Content Management

Used a JSON-driven approach to separate content from UI for better maintainability and scalability.

### Layout System

CSS Grid was used for major layout sections to ensure better control over responsive behavior.

### Carousel & Zoom

Implemented custom logic for:

* Image navigation
* Zoom (wheel, buttons, drag)
* State synchronization

### Responsiveness

Used breakpoint-based adjustments with layout reordering for improved mobile UX.

---

## Notes

* Focus was placed on core interactions (carousel, zoom, responsiveness) rather than pixel-perfect alignment across all sections.
* Placeholder images were replaced with structured image handling for flexibility.

---

## Author

Yash Maheshwari
