# GrantFlow Landing Page

A production-ready marketing landing page for **GrantFlow** — a grant management application for nonprofits, foundations, government agencies, and universities.

## Stack

- React 18 + Vite
- Tailwind CSS 3
- React Router DOM v6
- Framer Motion
- lucide-react
- react-hook-form

## Getting Started

```bash
cd grantflow-landing
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Pages

- `/` — Landing page with all marketing sections
- `/demo-request` — Demo request form (client-side only)
- `*` — 404 page

## Project Structure

```
src/
├── components/       # Section components + ui/ primitives
├── data/               # Content arrays (features, pricing, FAQ, etc.)
├── hooks/              # Shared hooks (motion preferences)
├── pages/              # Route-level page components
├── App.jsx
├── main.jsx
└── index.css
```

## License

MIT
