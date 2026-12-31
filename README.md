# Personal Portfolio Website — Pratham Jaiswal

A responsive multi-page personal developer portfolio built with **HTML**, **CSS**, and **JavaScript**. It showcases my background, work experience, interactive skills grid, projects, and a working contact form powered by Web3Forms.

## Live Demo

- **Live Portfolio:** [View Website](https://prathamjaiswal399-ops.github.io/portfolio/)

## Preview

![Portfolio Home Page](media/port_folio.png)

## Pages & Features

- **Home (`index.html`):** Hero section with floating Resume & Hire Me buttons, infinite tech-stack marquee, featured projects, and services overview.
- **About (`about.html`):** Sticky profile sidebar with ScrollSpy navigation, animated proficiency bars, academic background, and direct resume download.
- **Work Experience (`experience.html`):** Staggered zig-zag SVG timeline drawn dynamically on scroll, highlighting remote and on-site roles including JAG Motors, Work Loyal Education, freelance projects, and Sristi Medicose (Marg ERP).
- **Skills (`skills.html`):** Interactive 18-skill honeycomb grid loaded dynamically from `skills.json` with a fixed dark detail panel.
- **Projects (`projects.html`):** Full-card clickable 2x2 project grid linking directly to GitHub repositories.
- **Contact (`contact.html`):** One-click email copy button and a functional contact form integrated with **Web3Forms**.

## Tech Stack

- **Frontend:** HTML5, CSS3 (Flexbox, Grid, Responsive Media Queries), Vanilla JavaScript
- **Data & APIs:** Local JSON (`skills.json`), Web3Forms API
- **Typography & Styling:** Urbanist font, glassmorphic cards, scroll-reveal animations

## Folder Structure

```text
portfolio/
├── index.html
├── about.html
├── experience.html
├── skills.html
├── projects.html
├── contact.html
├── style.css
├── script.js
├── skills.json
├── media/
│   ├── port_folio.png
│   ├── pratham_full_stack_dev.pdf
│   └── ... (icons & project images)
└── README.md