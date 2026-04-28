# AGENTS.md

This document describes the project architecture and conventions for AI agents working on this codebase.

## Project Overview

A healthy lifestyle website (website-sehat) built on TanStack Start, converted from a plain HTML design into a React/TypeScript application. Content is in Indonesian and covers body transformation, fitness routines, and healthy food ideas.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline styles |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── data/
│   └── products.ts         # Healthy food catalog (6 items with calories, price in IDR)
├── routes/
│   ├── __root.tsx          # Root layout, HTML shell, page title
│   ├── index.tsx           # Homepage: hero, content sections, food grid
│   └── products/
│       └── $productId.tsx  # Food detail page
├── router.tsx              # TanStack Router setup
└── styles.css              # Global styles (Tailwind + green body theme)
public/
└── placeholder.png         # Used as food image placeholder (replace with real photos)
```

## Key Conventions

### Routing
- File-based routing via TanStack Router
- `index.tsx` → `/`
- `products/$productId.tsx` → `/products/:id`

### Data
- `src/data/products.ts` exports a typed `Product[]` array
- The `Product` interface includes `id`, `name`, `image`, `description`, `shortDescription`, `price` (IDR integer), and `calories` (string like "± 400–450 kalori")
- Product IDs are 1-indexed integers

### Styling
- Tailwind CSS 4 is available but page-specific styling uses React inline `style` props to stay faithful to the original HTML green health theme
- Primary green palette: `#1b5e20` (dark), `#2e7d32` (mid), `#388e3c` (light)
- Background: `#f4f8f3`; accent yellow: `#fbc02d`

### Language
- All user-facing content is in Indonesian
- Prices are displayed in IDR with `toLocaleString('id-ID')`

## Non-Obvious Decisions

- **Inline styles over Tailwind**: The original HTML design used custom CSS classes. Inline styles were used to preserve the exact design quickly without re-mapping every rule.
- **Placeholder images**: No actual food photos were provided. All food cards use `/placeholder.png`. Replace the `image` field in `src/data/products.ts` once real images are available.
- **No AI assistant**: The Marketing template includes a TanStack AI chat widget, but it was omitted here as the site is informational.

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
netlify dev      # Start with Netlify emulation (port 8888)
```
