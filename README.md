# 🚀 Cinematic Scroll Hero — Premium Motion Landing Page

A **cinematic scroll-driven hero section** built with **HTML, CSS, JavaScript, and GSAP**.

This project recreates the experience of a **high-end automotive launch page** using layered motion design, parallax depth, and smooth scroll-based animation.

The hero features a **futuristic neon sports car**, **sci-fi tunnel environment**, **floating glass stats**, and **premium cinematic typography**.

---

# 🌌 Live Experience Concept

When the page loads:

• Headline letters reveal with stagger animation
• The neon sports car fades in smoothly
• Cinematic glow and particle energy appear
• Glass stat cards animate one by one

When the user scrolls:

• The tunnel moves forward creating depth
• Glow layers shift subtly
• Particles drift through space
• The car floats slightly
• Stats move with parallax

This produces a **premium cinematic feel** similar to:

• Tesla launch pages
• Apple product reveal pages
• High-end portfolio landing pages

---

# 🧠 Technologies Used

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| HTML5         | Page structure                |
| CSS3          | Layout, design, glass effects |
| JavaScript    | Animation control             |
| GSAP          | High-performance animations   |
| ScrollTrigger | Scroll-driven motion          |

GSAP ensures **smooth GPU-accelerated animations at 60fps**.

---

# 📁 Project Structure

```text
ITZFIZZ
│
├── assets
│   ├── background.jpg
│   └── hero-object.png
│
└── scroll-hero-animation
    ├── index.html
    ├── style.css
    └── script.js
```

### assets/

Contains static visual assets.

| File            | Description                |
| --------------- | -------------------------- |
| background.jpg  | Sci-fi tunnel background   |
| hero-object.png | Futuristic neon sports car |

---

### scroll-hero-animation/

Main application code.

| File       | Purpose                          |
| ---------- | -------------------------------- |
| index.html | Hero section structure           |
| style.css  | Styling, layout, visual effects  |
| script.js  | GSAP animations and scroll logic |

---

# 🎬 Hero Layer Architecture

The hero section uses **layered motion design** to create cinematic depth.

```text
.hero-bg         → tunnel environment
.hero-overlay    → contrast gradient
.hero-glow       → cinematic lighting
.hero-particles  → light trails
.hero-car        → main hero object
.hero-content    → headline + subtitle
.stats           → glass stat cards
```

Layering allows **independent animation control**.

---

# ✨ Key Features

## 🎯 Cinematic Headline

• Large premium typography
• Wide letter spacing
• White glow for contrast
• Staggered reveal animation

Example headline:

```
DRIVE THE FUTURE
```

---

# 🚗 Floating Sports Car

The car behaves like a **hero object in a cinematic environment**.

Features:

• stays centered
• subtle floating animation
• slight rotation for realism
• smooth fade + scale intro

The **environment moves instead of the car** to create immersion.

---

# 🌌 Tunnel Depth Animation

Scroll creates the illusion of **moving forward through a sci-fi tunnel**.

Effects used:

• background scaling
• background-position shifting
• glow motion
• particle drift
• parallax layers

Powered by:

```
ScrollTrigger + GSAP
```

---

# 📊 Floating Glass Stats

Five premium glass cards appear near the bottom.

Example metrics:

• 98% CLIENT SATISFACTION
• 150+ PROJECTS SHIPPED
• 40+ GLOBAL PARTNERS
• 12 YEARS OF INNOVATION
• 5M+ USERS IMPACTED

Design style:

• glassmorphism
• hover elevation
• staggered animation
• responsive layout

---

# ⚡ Performance Optimizations

To ensure **smooth cinematic animation**, the project follows these rules:

• uses **transform instead of layout changes**
• animates **opacity instead of display**
• applies **will-change for GPU acceleration**
• avoids layout reflow
• keeps animations lightweight

Result: **smooth 60fps animation**.

---

# 🛠 Installation

Clone the repository:

```bash
git clone https://github.com/rajlaxmi12/cinematic-scroll-hero.git
```

Navigate into the project:

```bash
cd scroll-hero-animation
```

Run the project:

Open `index.html` in a browser
or use **VS Code Live Server**.

---

# 📦 Dependencies

GSAP is loaded via CDN.

```
https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js
https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js
```

No build tools required.

---

# 🎨 Customization

## Change Headline

Edit in `index.html`

```
<h1 class="headline">...</h1>
```

---

## Replace Background

Swap:

```
assets/background.jpg
```

Recommended resolution:

```
1920×1080 or higher
```

---

## Replace Car Image

Swap:

```
assets/hero-object.png
```

PNG with transparent background works best.

---

## Edit Stats

Modify stat cards inside:

```
index.html
```

---

# 🔮 Possible Improvements

Future enhancements could include:

• WebGL particle system
• Three.js tunnel environment
• mouse-driven parallax
• sound design for scroll interactions
• dynamic lighting shaders

---

# 👨‍💻 Author

**Raj Laxmi**

Frontend Developer focused on:

• motion design
• cinematic UI
• scroll storytelling
• premium web interactions

---

# 📄 License

Free to use for **personal and educational projects**.
