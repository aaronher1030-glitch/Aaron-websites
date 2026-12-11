# mltype

**Live site:** <https://mltype-4fa.pages.dev>

A Monkeytype-style typing trainer for machine learning code. Snippets follow
the [HSGuide2AI roadmap](https://hsguide2ai.vercel.app/roadmap), plus the Kaggle
notebook loop: read the files, inspect the data, train a baseline, verify the
submission.

## Run

```bash
bun install
bun run dev        # http://127.0.0.1:5173
```

## Checks

```bash
bun run build           # typecheck + production build
bun test                # typing engine tests
bun run check:snippets  # every snippet parses as Python and follows house style
```

## Layout

- `src/data/snippets.ts` - the snippet library (code, task, teaching note)
- `src/data/topics.ts` - roadmap topics and guide links
- `src/lib/engine.ts` - pure typing math (wpm, accuracy, consistency)
- `src/lib/useTypingTest.ts` - keyboard state machine
- `src/components` - practice, topics, cheatsheet, stats
- `scripts` - snippet QA

Results are stored in `localStorage` only. There is no backend.

## Deploy

Hosted on Cloudflare Pages (project `mltype`, `dist/` output).

```bash
bun run deploy   # build, then upload dist/ to Cloudflare Pages
```
