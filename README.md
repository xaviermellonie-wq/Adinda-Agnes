# Transform Your Body, Change Your Life

A healthy lifestyle website (website-sehat) built with TanStack Start and deployed on Netlify. The site covers body transformation topics including physical health, mental wellness, and healthy food ideas — presented in Indonesian.

## Tech Stack

- **Framework**: TanStack Start (React 19, TanStack Router v1)
- **Build**: Vite 7
- **Styling**: Tailwind CSS 4 + inline styles (green health theme)
- **Language**: TypeScript 5.7 (strict mode)
- **Deployment**: Netlify

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`. When using Netlify CLI for local emulation (including Netlify Functions):

```bash
netlify dev
```

This starts the site at `http://localhost:8888`.

## Building for Production

```bash
npm run build
```

Output goes to `dist/client/` (configured in `netlify.toml`).
