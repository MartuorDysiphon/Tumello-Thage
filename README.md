<div align="center">

# Tumello Phage

**AI & Cybersecurity Engineer · Red Teamer · Offensive Security Researcher**

[![TryHackMe](https://img.shields.io/badge/TryHackMe-Top_1%25_Global-ff1e1e?style=flat-square&labelColor=111111)](https://github.com/prxncessZA)
[![SANReN CSC 2025](https://img.shields.io/badge/SANReN_CSC_2025-3rd_National-ff1e1e?style=flat-square&labelColor=111111)](#sections)
[![Location](https://img.shields.io/badge/Location-Johannesburg%2C_South_Africa-ff1e1e?style=flat-square&labelColor=111111)](#overview)

> *"Break to understand. Build to endure."*

</div>

---

## Overview

A minimalist, responsive personal portfolio built with React and Vite. This clean, modular single-page application presents Tumello's profile, skills, projects, achievements and education.

*A birthday gift, built with care.*

| About | Details |
| :--- | :--- |
| **TryHackMe** | Top 1% globally (alias: `prxncessZA`) |
| **Competition** | 3rd place nationally, SANReN Cyber Security Challenge 2025 (team N0T0R10S, CUT, Cape Town) |
| **Studying** | Postgraduate Diploma in Computer Networking, Central University of Technology, Free State |
| **Certifications** | AZ-900 (Microsoft Azure Fundamentals), CNSP (Certified Network Security Practitioner) |
| **Base** | Johannesburg, Gauteng, South Africa (open to relocation) |

## Features

| Feature | Description |
| :--- | :--- |
| **Modular architecture** | Every section is an independent, reusable React component |
| **Fully responsive** | Scales cleanly from small phones (320px) to tablets and desktops |
| **Minimalist design** | White canvas, bright red accent (`#ff1e1e`) and editorial typography |
| **Vite-powered** | Instant dev server, fast builds and modern tooling |
| **Subtle interactions** | Scroll progress bar, active navigation highlighting and smooth anchor scrolling |
| **Accessible** | Semantic HTML, visible focus states and reduced-motion support |
| **Instant render** | No preloader or opening animation, so every section is visible immediately |

## Sections

| No. | Section | What it shows |
| :---: | :--- | :--- |
| 01 | **Hero** | Name, role, short introduction, quote and folder-shaped portrait in a full first viewport (`100vh`) |
| 02 | **Profile** | Background and focus, with a fact panel covering alias, handle, status and base |
| 03 | **Core Skills** | Offensive Security, Network & Infrastructure, Languages and Platforms |
| 04 | **Selected Projects** | Three featured repositories with descriptions, tags and GitHub links |
| 05 | **Experience & Achievements** | A timeline of competitions, forums, awards and certifications |
| 06 | **Education** | Postgraduate Diploma, Advanced Diploma and Diploma in Computer Networking |
| 07 | **Contact** | [GitHub](https://github.com/prxncessZA), [LinkedIn](https://www.linkedin.com/) and [X](https://x.com/saint_ree) |

<!-- Replace the LinkedIn link above with the full profile URL. -->

## Tech Stack

| Technology | Role |
| :--- | :--- |
| **React 18** | Component-based user interface |
| **Vite 5** | Development server and build tool |
| **CSS3** | Custom properties, Grid, Flexbox and `clamp()` for fluid responsive sizing |
| **JavaScript (ES6+)** | Lightweight interactivity |

## Project Structure

```text
tumello-phage/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Profile.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── components.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm or pnpm

### Installation

```bash
git clone https://github.com/prxncessZA/tumello-phage.git
cd tumello-phage
npm install
```

### Run Locally

```bash
npm run dev
```

The development server opens at `http://localhost:5173`.

### Build

```bash
npm run build
```

The production files are written to `dist/`.

### Preview

```bash
npm run preview
```

This serves the production build locally, so you can check it before deployment.

## Customisation

| What | Where |
| :--- | :--- |
| **Portrait** | `src/components/Hero.jsx` |
| **Content** | Data objects inside each section component |
| **Colours** | CSS custom properties in `src/styles/global.css` (`--accent`, `--white`, `--ink` and others) |
| **Typography** | Fraunces, Inter and JetBrains Mono via Google Fonts |

## Design Notes

- **Palette:** a white background with a bright red accent (`#ff1e1e`).
- **Hero:** fills the first viewport (`100vh`), with a folder-shaped portrait built from a single `clip-path` polygon.
- **Portrait outline:** a thin red line traces the folder's tab and body.
- **Layout:** sections use natural height, comfortable padding and a shared container (maximum width 1120px).
- **Motion:** there is no opening animation, and the page renders instantly.
- **Responsiveness:** designed for small, mid-size and large phones, as well as tablets.
- **Fonts:** Fraunces for display headings, Inter for body text and JetBrains Mono for monospaced details, all from Google Fonts.

## Licence

This project is a personal portfolio. All content belongs to Tumello Phage.

---

<div align="center">

Built with React, Vite, and care.

</div>