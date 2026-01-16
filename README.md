# NEXUS-6 — Deep Tech Product Interface (v3.0)

NEXUS-6 is a high-end, desktop-first **Deep Tech product landing interface** inspired by advanced aerospace and quantum computing control systems.  
The project focuses on **precision geometry, restrained interaction, and enterprise-grade visual discipline** rather than decorative UI effects.

---

##  Overview

The interface centers around a **massive circular navigation system** that acts as both a visual anchor and an interaction surface.  
Each segment represents a distinct product module and reveals contextual information through **side-car panels** designed as functional workspaces rather than tooltips.

The design emphasizes:
- Clarity over ornamentation  
- Structure over animation  
- Intentional interaction over gimmicks  

---

##  Key Features

### Central HUD
- Large **annulus-based circular navigation** (80% of viewport height)
- Six SVG arc segments calculated using precise polar geometry
- Clear visual separation between segments for a disconnected “tech system” feel
- Centered brand identity (`NEXUS-6`) floating freely within the ring

### Interaction Model
- Hover-based segment focus with non-destructive dimming of inactive segments
- Subtle, controlled opacity transitions for professional motion language
- Accurate hit-zones with no false triggers in gaps or inner areas

### Side-Car Information Panels
- Fixed panels on the left or right edge of the viewport
- Panel side dynamically adapts based on the hovered segment’s position
- Comfortable reading width (~320px)
- **Grace period (hover persistence)** allowing users to move from the ring to the panel without it closing
- Panels remain interactive and suitable for future links or controls

### Text & Typography
- Horizontal, highly readable text (no rotated labels)
- Clear hierarchy between product name and description
- Enterprise tone using restrained font weights and spacing

---

##  Data-Driven Architecture

All visual and interactive elements are driven from a single structured data source:

- Each segment is defined by an ID, name, and description
- Geometry, labels, and side panels are generated dynamically
- Layout and interaction logic remain predictable and scalable

---

##  Tech Stack

- **React** (Vite)
- **SVG** for precise annulus geometry
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **HTML overlays** for readable, accessible text
- Modern React hooks (`useState`, `useRef`) for interaction control

---

##  Getting Started

### Install dependencies
```bash
npm install
