# Quick Start — KJV Words Gospels

Get the site running in under 5 minutes.

## 1. Install

```bash
cd kjv-words-gospels
npm install
```

## 2. Run

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## 3. What you see

- **Home** — Intro, grid of 10 "Jesus claimed divinity" moments, and the Talk Track generator.
- **Moments** — Click any moment card to open its page with full KJV verses and the generator (locked to that moment).
- **Generate** — Choose Audience, Situation, and Knowledge level, then click "Generate Talk Track." You get explanation, steps, application, prayer, and objections/responses.

## 4. Optional: AI talk tracks

To use OpenAI for generated talk tracks (instead of built-in templates):

1. Create `.env.local` in the project root.
2. Add: `OPENAI_API_KEY=your_key_here`
3. Restart `npm run dev`.

Without the key, the generator still works using verse-based templates.

## 5. Build for production

```bash
npm run build
npm run start
```

Done. For more detail, see [Manual](MANUAL.md) and [Tutorial](TUTORIAL.md).
