# Clinic-Landing-page

A high-end, SaaS-style medical clinic landing page built with pure HTML, CSS, and Vanilla JavaScript — no frameworks.

## 🌐 Live Preview

> Open `index.html` directly in any browser — no build step required.

---

## ✨ Features

- 🌙 **Dark / Light Theme** — toggle with smooth transition, persisted in `localStorage`
- 🌍 **Arabic & English** — full RTL/LTR language switch, persisted in `localStorage`
- 🎨 **Glassmorphism Design** — backdrop-filter cards, soft shadows, gradient accents
- 📱 **Fully Responsive** — mobile-first, works on all screen sizes
- ⚡ **Scroll Animations** — IntersectionObserver-based fade-in with staggered delays
- 🔢 **Scroll Progress Bar** — gradient bar at the top of the page
- 🔝 **Back-to-Top Button** — smooth scroll, auto-show/hide

---

## 🏥 Page Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Glass effect, blur on scroll, theme & language toggles, CTA |
| 2 | **Hero** | Bold headline, gradient text, floating shapes, stats row |
| 3 | **Features** | 3 glass cards — Expert Doctors, Advanced Equipment, 24/7 Support |
| 4 | **Services** | 6-card grid — General Medicine, Cardiology, Dermatology, Orthopedics, Pediatrics, Neurology |
| 5 | **Doctors** | Profile cards with social hover overlay |
| 6 | **Testimonials** | Auto-sliding glass slider with touch support |
| 7 | **Appointment** | Floating-label form, JS validation, loading spinner, success state |
| 8 | **Contact** | Info cards, embedded Google Map, social icons with glow |
| 9 | **Footer** | Gradient separator, 4-column layout, copyright |

---

## 🎨 Design System

### Color Palette

| Mode | Background | Primary | Accent Gradient |
|------|-----------|---------|-----------------|
| ☀️ Light | `white → #e0f2fe` | `#3B82F6` | blue → cyan |
| 🌙 Dark  | `#0F172A`         | `#60A5FA` | blue → purple  |

### Typography

| Language | Font | Weight |
|----------|------|--------|
| English  | [Poppins](https://fonts.google.com/specimen/Poppins) | 300–800 |
| Arabic   | [Cairo](https://fonts.google.com/specimen/Cairo)   | 400–800 |

Responsive sizes via CSS `clamp()` — from `h1` down to body text.

---

## 🗂️ File Structure

```
Clinic/
├── index.html   # Semantic HTML structure (~370 lines)
├── style.css    # Full design system & animations (~720 lines)
└── script.js    # All interactivity & i18n (~390 lines)
```

---

## ⚙️ Technical Highlights

- **CSS Custom Properties** for full theme control (`--card-bg`, `--accent-gradient`, etc.)
- **`backdrop-filter: blur()`** for glassmorphism cards and navbar
- **IntersectionObserver API** for scroll reveal with per-element `transition-delay`
- **CSS `clamp()`** for fluid responsive typography
- **Ripple effect** on all CTA buttons (pure CSS + JS)
- **Parallax** on hero floating shapes (`scrollY * speed`)
- **Touch swipe** support on testimonial slider
- **Form validation** with inline error messages, regex checks, and future-date enforcement
- **RTL layout** switches automatically with `dir="rtl"` on `<html>`

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/abdokhafagy/Clinic-Landing-page.git

# Open in browser
cd Clinic-Landing-page
start index.html   # Windows
open index.html    # macOS
```

No dependencies. No build tools. No package manager needed.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built with ❤️ — NovaCare Clinic © 2026*
