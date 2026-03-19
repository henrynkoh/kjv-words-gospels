# Manual — KJV Words Gospels

Full feature and usage guide.

---

## 1. Overview

**KJV Words Gospels** is a study site built around 10 moments in the KJV where Jesus clearly claimed divinity. Each moment has 2–3 passages; every passage is shown in full exactly once (no redundancy, no omissions). The **Audience-Tailored Talk Track** tool produces discussion prompts you can use to share these truths with different people and in different settings.

---

## 2. Pages

### Home (`/`)

- Short intro to the project.
- **The 10 Moments** — Grid of cards. Each card shows the moment title, subtitle, and category. Click to open the moment page.
- **Audience-Tailored Talk Track** — Generator with Moment (optional on home), Audience, Situation, and Knowledge level. "Generate Talk Track" returns explanation, talk track steps, application, prayer, and objections & responses.
- **What "tailored" means** — Brief explanation of how the generator adapts to audience, situation, and knowledge.

### Moments index (`/moments`)

- List of all 10 moments and the Talk Track generator (moment selector available).
- Use this to browse moments and generate talk tracks for any moment.

### Moment page (`/moments/[slug]`)

- **Header** — Moment title, subtitle, description, and "Back to moments" link.
- **KJV Passages** — Each passage for this moment in a card: reference (e.g. John 8:58) and full KJV text. Passages are unique to this moment in the UI (no duplication).
- **Talk Track Generator** — Same controls as elsewhere, but **Moment is locked** to the current moment so the generated content always matches the verses on the page.

---

## 3. Talk Track Generator

### Controls

| Control | Options | Purpose |
|--------|---------|--------|
| **Moment** | All 10 moments (or locked on moment page) | Which set of verses the talk track is based on. |
| **Audience** | Orthodox Jewish (skeptic), New believer (Gentile/anyone), Bible student (study), Debate-ready skeptic | Tone and focus of the explanation and steps. |
| **Situation** | Evangelism / witness, Personal doubt / fear, Discussion / Bible study, Debate objections, Discipleship & prayer | Context for how you will use the talk track. |
| **Knowledge level** | Beginner, Intermediate, Advanced | Depth and vocabulary of the content. |

### Output

After you click **Generate Talk Track**:

- **Explanation** — Short summary of the moment and how to anchor the discussion in the KJV.
- **Talk Track (steps)** — Ordered list of what to do or say (e.g. read a passage, ask a question, invite response).
- **Application** — Concrete ways to apply the passage (e.g. read daily, prepare one question, write a short testimony).
- **Prayer** — A short prayer tied to the moment and to speaking/listening in faith.
- **Objections & Responses** — Common objections (e.g. "sounds like blasphemy," "maybe metaphor") with Scripture-centered responses.

### With or without OpenAI

- **With `OPENAI_API_KEY`** — The server calls OpenAI to generate the talk track from the selected moment, audience, situation, and knowledge level. Verses are sent for context; the model is instructed not to output full verse text (only references).
- **Without** — The server uses built-in templates keyed to the same options. Output still references the exact passages on the moment page and stays KJV-centered.

---

## 4. Data and content

- **Moments** — Defined in `src/data/moments.ts` (id, slug, title, subtitle, category, description).
- **Passages** — Defined in `src/data/kjvPassages.ts`. Each entry has `ref`, `text` (normalized KJV), and `momentId`. There are 29 passages; each appears under exactly one moment.
- **Uniqueness** — The site is built so that the same verse text is not repeated in the verse lists; each passage is shown once in its moment.

---

## 5. Deployment

- **Build** — `npm run build`
- **Run** — `npm run start` (or use a platform like Vercel that runs `build` + `start`).
- **Env** — Set `OPENAI_API_KEY` in the deployment environment if you want AI-generated talk tracks in production.

---

## 6. Troubleshooting

| Issue | What to do |
|-------|------------|
| Generator returns error | If using OpenAI, check `OPENAI_API_KEY` and quota. If not, the fallback should still return a result; check browser console and network tab. |
| Moment page 404 | Ensure the slug in the URL matches one of the slugs in `src/data/moments.ts`. |
| Verses look wrong | Verse text is in `src/data/kjvPassages.ts`; normalize with `src/lib/normalizeKJV.ts` if you change sources. |

For a step-by-step walkthrough, see [Tutorial](TUTORIAL.md).
