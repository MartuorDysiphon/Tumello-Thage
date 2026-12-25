<div align="center">

# Tumello Phage

**AI & Cybersecurity Engineer · Red Teamer · Offensive Security Researcher**

[![TryHackMe](https://img.shields.io/badge/TryHackMe-Top%201%25%20Global-ff1e1e?style=flat-square&labelColor=111111)](https://tryhackme.com/)
[![SANReN CSC](https://img.shields.io/badge/SANReN%20CSC%202025-3rd%20National-ff1e1e?style=flat-square&labelColor=111111)](https://www.sanren.ac.za/)
[![Location](https://img.shields.io/badge/Johannesburg-South%20Africa-ff1e1e?style=flat-square&labelColor=111111)](#)

*"Break to understand. Build to endure."*

</div>

---

## Overview

A minimalist, responsive personal portfolio for **Tumello Phage**, built with **React** and **Vite**. Designed as a clean, modular single-page application to present a cybersecurity and AI engineer's profile, skills, projects, achievements, and education.

> A birthday gift, built with care.

---

## Features

| | |
|---|---|
| **Modular architecture** | Every section is an independent, reusable React component. |
| **Fully responsive** | Scales cleanly from small phones to tablets and desktops using Grid, Flexbox, and `clamp()`. |
| **Minimalist design** | White canvas, bright red accent (`#ff1e1e`), editorial typography. |
| **Vite-powered** | Instant dev server, fast builds, modern tooling. |
| **Subtle interactions** | Scroll progress bar, active nav highlighting, smooth anchor scrolling. |
| **Accessible** | Semantic HTML, focus states, reduced-motion support. |
| **Instant render** | No preloader or opening animation — every section is visible immediately. |

---

## Sections

| # | Section | Description |
|---|---|---|
| 01 | **Hero** | Name, role, short intro, quote, and a folder-shaped portrait. Fills the first viewport. |
| 02 | **Profile** | Summary of background and focus, plus a fact panel (alias, handle, status, base). |
| 03 | **Core Skills** | Offensive Security · Network & Infrastructure · Languages · Platforms. |
| 04 | **Selected Projects** | Three featured repositories with descriptions, tags, and GitHub links. |
| 05 | **Experience & Achievements** | Timeline of competitions, forums, awards, and certifications. |
| 06 | **Education** | Postgraduate, Advanced, and standard Diplomas in Computer Networking. |
| 07 | **Contact** | GitHub · LinkedIn · X. |

---

## Tech Stack

<p>
  <img alt="React" src="https://img.shields.io/badge/React-18-ff1e1e?style=flat-square&labelColor=111111&logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-ff1e1e?style=flat-square&labelColor=111111&logo=vite&logoColor=white" />
  <img alt="CSS" src="https://img.shields.io/badge/CSS3-ff1e1e?style=flat-square&labelColor=111111&logo=css3&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES6+-ff1e1e?style=flat-square&labelColor=111111&logo=javascript&logoColor=white" />
</p>

---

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
Getting Started
Prerequisites
Node.js 18 or higher

npm or pnpm

Installation
bash
git clone https://github.com/prxncessZA/tumello-phage.git
cd tumello-phage
npm install
Run Locally
bash
npm run dev
Open the URL shown in the terminal (typically http://localhost:5173).

Build for Production
bash
npm run build
The optimised output is generated in the dist folder.

Preview the Build
bash
npm run preview
Customisation
What	Where
Portrait	src/components/Hero.jsx
Content	Data objects inside each section component
Colours	CSS custom properties in src/styles/global.css (--accent, --white, --ink, etc.)
Typography	Fraunces, Inter, JetBrains Mono (Google Fonts)
Design Notes
White background, bright red accent (#ff1e1e).

Hero fills the first viewport (100vh) with a folder-shaped portrait built from a single clip-path polygon and a thin red outline.

Sections use natural height and comfortable padding, aligned to a shared container width.

No opening animation — the page renders instantly.

Fully responsive across small phones, mid-size phones, large phones, and tablets.

Licence
This project is a personal portfolio. All content belongs to Tumello Phage.

<div align="center">
Built with React, Vite, and care.

</div> ```