# TODO

## In Progress
- [ ] Add verse data (29 unique passages) and moment taxonomy

## Pending
 - [ ] Create landing page listing 10 "Jesus claimed divinity" moments
- [ ] Create `/moments/[slug]` page rendering verses (no duplication) for each moment
 - [ ] Add "Audience / Situation / Knowledge level" selectors
- [ ] Implement `/api/talk-track` endpoint (OpenAI) to generate talk tracks
- [ ] Wire UI to generate and display results
- [ ] Add graceful fallback when `OPENAI_API_KEY` is missing
- [ ] Quick sanity check: every verse passage appears exactly once in the UI

## Review
- [ ] Verify exact KJV verse text (no ellipses / no omissions)
- [ ] Run `npm run lint` and `npm run build`

