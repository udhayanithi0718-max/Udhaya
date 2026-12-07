# Dream and Delight Bakery — Website

A mobile-first, static React + Vite + Tailwind CSS website for **Dream and Delight Bakery** in Gandhi Nagar, Kavalangate, Kanchipuram, Tamil Nadu.

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production static files (outputs to ./dist)
npm run build

# Preview the production build locally
npm run preview
```

## How to Edit Content (No Coding Required)

All editable business details, menu items, custom cake options, gallery photos, reviews, and story text live in `src/data/`:

| File | What You Can Edit |
| :--- | :--- |
| `src/data/siteConfig.js` | Business name, tagline, address, phone/WhatsApp number, opening & closing hours (`openHour`, `closeHour`), daily schedule table, announcement bar (`enabled: true/false`), **Cake of the Week** banner, and Instagram/Facebook links. |
| `src/data/menuData.js` | **Our Specialties** cards, menu categories, item names, descriptions, prices, veg/eggless tags, and image paths. |
| `src/data/customCakeData.js` | Custom cake occasions, flavours, weights (`0.5 kg`–`3 kg+`), shapes, eggless options, and advance-booking note. |
| `src/data/galleryData.js` | Gallery photos, categories (`Cakes`, `Birthday`, `Fountain Cakes`, `Vibe/Ambience`), captions, and alt text. |
| `src/data/reviewsData.js` | Google rating (`4.7 ★`, `73` reviews), praise highlight chips, and customer testimonials. |
| `src/data/aboutData.js` | Brand story paragraphs and core value cards. |

### Replacing Images

All images are stored in `public/images/`:
- **Actual shop photo**: `public/images/shop-interior.jpg`
- **Generated food photos**: `hero-bakery.jpg`, `lava-cake.jpg`, `black-forest-cake.jpg`, `panini-sandwich.jpg`, `chocolate-almond.jpg`, `custom-birthday-cake.jpg`
- **Illustrated placeholders to swap with real photos**: `fountain-cake.svg`, `ice-cream.svg`, `snacks-bakes.svg`

To swap any photo, place your compressed `.jpg` or `.webp` image in `public/images/` and update the matching `image:` path in `src/data/menuData.js`, `src/data/galleryData.js`, or `src/data/siteConfig.js`.

### Editing Opening Hours

Open `src/data/siteConfig.js` and edit `hours.openHour` / `hours.closeHour` (24-hour format, currently `9` and `23` for 9:00 AM – 11:00 PM). The live **Open now / Closed** badge in the header and Visit Us section automatically updates from this single config.

## Deploying (Zero Config)

This project compiles to a static `dist/` folder and deploys with zero configuration on:
- **Vercel**: Connect the repository; framework preset is auto-detected as **Vite** (`npm run build`, output `dist`).
- **Netlify**: Connect the repository; build command `npm run build`, publish directory `dist`.

> **Before going live**: Replace placeholder menu prices, placeholder reviewer names in `src/data/reviewsData.js`, the illustrated `.svg` placeholders in `public/images/`, and placeholder Instagram/Facebook URLs in `src/data/siteConfig.js`.
