# KJV Words Gospels — Rightly Dividing the Word of Truth

**Landing page:** `docs/index.html` is a modern one-page overview with a **left sidebar** (scrollable nav to sections) and a **bottom-right GitHub link**. Enable GitHub Pages from the **docs** folder so it is served as the project landing (e.g. `https://<username>.github.io/kjv-words-gospels/`).

A Next.js study site focused on **10 moments where Jesus claimed divinity** in the KJV. Every provided verse is shown in full, with no redundancy or omissions. Use the **Audience-Tailored Talk Track** generator to get Scripture-centered discussion prompts for different audiences, situations, and knowledge levels.

## Features

- **10 Moments** — Each moment groups 2–3 KJV passages where Jesus speaks directly about who He is (e.g. "Before Abraham was, I am," "I and my Father are one").
- **29 unique KJV passages** — Rendered once across the site; no duplicate verse text.
- **Talk Track Generator** — Pick audience (e.g. Orthodox Jewish skeptic, new believer, Bible student), situation (evangelism, debate, discipleship), and knowledge level. Get explanation, step-by-step talk track, application, prayer, and objections & responses.
- **Works without API** — If `OPENAI_API_KEY` is not set, the generator uses built-in templates that still reference the exact verses on each moment page.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: set `OPENAI_API_KEY` in `.env.local` for AI-generated talk tracks.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start dev server         |
| `npm run build`| Production build        |
| `npm run start`| Start production server |
| `npm run lint` | Run ESLint              |

## Project structure

- `src/app/` — Pages: home, `/moments`, `/moments/[slug]`, and `/api/talk-track`.
- `src/components/` — MomentCard, MomentGrid, VersePassage, TalkTrackGenerator.
- `src/data/` — `moments.ts`, `kjvPassages.ts` (all 29 passages and moment taxonomy).
- `src/lib/` — Talk types, fallback templates, OpenAI integration, KJV text normalizer.

## Docs

- [Quick Start](docs/QUICKSTART.md) — Get running in under 5 minutes.
- [Manual](docs/MANUAL.md) — Full feature and usage guide.
- [Tutorial](docs/TUTORIAL.md) — Step-by-step walkthrough for study and sharing.

## Tech

- **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS 4**
- **OpenAI** (optional) for talk track generation; **Zod** for validation

## License

Private. KJV text is public domain.
