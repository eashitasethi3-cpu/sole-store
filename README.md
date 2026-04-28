# SOLE — Premium Footwear Store

A modern, fully responsive e-commerce frontend for a premium shoe brand, built with React and Vite.

## Live Demo
> Deploy to Vercel and paste your link here

## Features
- Browse 12 products across 4 categories (Running, Casual, Boots, Sandals)
- Filter by category with instant UI updates
- Live search across product names and categories
- Add to cart with visual confirmation
- Slide-in cart sidebar with quantity controls and running total
- Smooth scroll from hero CTA to product section
- Fully responsive dark premium UI

## Tech Stack
- **React 18** — functional components, hooks (useState, useReducer, useContext, useMemo, useRef)
- **Vite** — fast dev server and build tool
- **React Context API** — global cart state with useReducer
- **CSS Variables** — consistent theming across components
- **Google Fonts** — Playfair Display + DM Sans

## Project Structure
```
src/
├── components/
│   ├── Navbar.jsx        # Sticky nav with search and cart button
│   ├── Hero.jsx          # Landing section with stats
│   ├── ProductGrid.jsx   # Filter bar + product grid
│   ├── ProductCard.jsx   # Individual product card
│   ├── Cart.jsx          # Slide-in cart sidebar
│   └── Footer.jsx        # Footer
├── context/
│   └── CartContext.jsx   # Cart state with useReducer
├── data/
│   └── products.js       # Product data and categories
├── App.jsx               # Root component
└── index.css             # Global styles
```

## Getting Started
```bash
git clone https://github.com/YOUR_USERNAME/sole-store.git
cd sole-store
npm install
npm run dev
```

## Deploy on Vercel
1. Push to GitHub
2. Go to vercel.com → New Project → Import repo → Deploy

---
Built by **Eashita Sethi**
