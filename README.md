# Austin Pinesh — Personal Portfolio

> **Next-Level Creative Technologist** · UI/UX · Full Stack Dev · Gen AI Workflows · Video & Graphic Design

A personal portfolio website showcasing projects, services, and experience — built with a dark, glassmorphic aesthetic, smooth scroll-reveal animations, and a fully interactive AI-powered chatbot.

---

## 🚀 Live Preview

<!-- Replace with your deployed URL when available -->
> 🔗 _Coming soon / [your-deployed-url.com](https://your-deployed-url.com)_

---

## ✨ Features

- **Dynamic Hero Section** — Animated counters, accent typography, and a scroll-triggered reveal system
- **Marquee Skills Band** — Infinitely scrolling ticker of disciplines
- **Bento Toolkit Grid** — Categorised tool cards (Design & Motion / AI & Gen-Tech / Development)
- **Services List** — Six core service offerings with hover effects
- **Dynamic Portfolio Grid** — Randomly samples 3 featured projects from `projects.html` on every load
- **Full Projects Page** — Tabbed gallery (Videos · Posters · AI Videos · Web Dev) with lightbox image viewer and iframe embeds
- **In-App AI Chatbot** — Glassmorphic chat widget with a custom knowledge base about Austin's work and services
- **Custom Cursor** — Expanding cursor with "VIEW" label on interactive elements
- **Scroll-Reveal Animations** — Staggered entrance animations on every section
- **Responsive Design** — Fully mobile-optimised with a hamburger nav and adaptive layouts
- **Contact CTA** — Direct mailto link in a full-width dark contact block

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | Vanilla CSS (custom design tokens, glassmorphism, animations) |
| Logic | Vanilla JavaScript (ES Modules) |
| Bundler / Dev Server | [Vite](https://vitejs.dev/) v8 |
| Fonts | Google Fonts — DM Sans, Syne |
| Icons | Google Material Symbols Outlined |

No frameworks. No dependencies beyond Vite.

---

## 📁 Project Structure

```
Portfolio/
├── index.html          # Main single-page portfolio
├── projects.html       # Full projects gallery page (Videos, Posters, AI Videos, Web Dev)
├── Logo.png            # Site logo / favicon source
├── package.json
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── images/         # Profile picture & other static images
│   └── Posters/        # Poster image assets
└── src/
    ├── style.css       # Main stylesheet (design tokens, all sections)
    ├── main.js         # Core JS (cursor, nav, scroll-reveal, stat counters)
    ├── chatbot.css     # Chatbot widget styles
    ├── chatbot.js      # Chatbot logic & knowledge base
    ├── projects.css    # Projects page specific styles
    ├── projects.js     # Projects page tab switching & lightbox logic
    └── assets/         # Additional static assets
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Austinpinesh/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The site will be available at `http://localhost:5173` (default Vite port).

### Build for Production

```bash
npm run build
```

Static output is placed in the `dist/` folder. Preview the production build with:

```bash
npm run preview
```

---

## 🤖 Chatbot

The built-in chat widget (`src/chatbot.js`) is fully self-contained — no external API keys required. It uses a curated local knowledge base to answer visitor questions about:

- Services offered
- Projects & experience
- Tech stack & tools
- Contact & availability

---

## 📬 Contact

| Channel | Link |
|---|---|
| Email | [austinpinesh5@gmail.com](mailto:austinpinesh5@gmail.com) |
| LinkedIn | [linkedin.com/in/austinpinesh](https://www.linkedin.com/in/austinpinesh) |
| GitHub | [github.com/Austinpinesh](https://github.com/Austinpinesh) |

---

## 📄 License

© 2026 Austin Pinesh. All rights reserved.  
This repository is for showcase purposes. Please do not clone or redistribute without permission.
