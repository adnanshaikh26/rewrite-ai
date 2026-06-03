# RewriteAI

AI-powered writing assistant built with React, Tailwind CSS, and Google Gemini.

## Features

- AI text paraphrasing, grammar correction, tone shift, shorten, expand (Gemini)
- Copy rewritten text
- Word and character counter
- Dark mode
- Responsive two-panel layout

## API integration

The app calls Gemini from the browser using `VITE_GEMINI_API_KEY` and `VITE_GEMINI_MODEL` (see `.env.example`). Prompts live in `src/services/promptTemplates.js`; HTTP calls in `src/services/geminiClient.js`; orchestration in `src/services/rewriteService.js`. Use `useRewrite()` or `useApp().runRewrite` from components under `AppProvider`.

## Roadmap

- Secure backend proxy for API keys (production)
- History, streaming, tests/CI

## Prerequisites

- Node.js 18+
- npm 9+
- [Google AI Studio](https://aistudio.google.com/) API key

## Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local and set VITE_GEMINI_API_KEY

# Start dev server
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format with Prettier |

## Project structure

```
src/
├── components/   # UI, layout, panels, controls, feedback
├── context/      # React context providers
├── hooks/        # Custom hooks
├── services/     # Gemini API & rewrite logic
├── constants/    # Modes, tones, limits
└── utils/        # Helpers (cn, textStats, formatError)
```

## Security warning

**MVP mode** stores the API key in `VITE_GEMINI_API_KEY`, which is embedded in the client bundle. This is acceptable for **local development only**.

Before any public deployment:

1. Complete Phase 8 (backend proxy)
2. Rotate any exposed API key
3. Never commit `.env.local`

## License

MIT
