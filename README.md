# Loop

Learn anything in 10 minutes a day, and never make the same mistake twice.

> Screenshots: add images here · Live demo: https://USERNAME.github.io/REPO_NAME/

Loop pairs bite-sized learning plans with a mistake journal. Review cards come back at spaced intervals, so the ideas and lessons that matter stay close.

## Features

- Daily Review → Learn → Check flow and a ready-to-try Python sample topic
- Flashcard reviews with Again, Hard, Good, and Easy grading; keyboard shortcuts
- Mistake journal with searchable status lanes and scheduled resurfacing
- Manual topic and lesson creation, plus optional prompt generation
- Browser-local storage, JSON backup/import, responsive layout, offline PWA shell
- Local insights and configurable daily goals

## How it works

Loop schedules review cards with a lightweight SM-2 inspired engine. Missed quiz answers are saved to the journal and become due tomorrow. Two successful recalls mark a mistake as improving; repeated successful recalls retire it from the active queue while keeping it searchable.

## Local setup

```sh
npm install
npm run dev
```

Run `npm test`, `npm run lint`, and `npm run build` before publishing.

## GitHub Pages

Push to `main`, then in repository Settings → Pages choose **GitHub Actions** as the source. The included workflow builds with the repository sub-path and deploys the `dist` directory.

## AI modes

Loop is fully usable without AI. A Zod plan schema and prompt builder are included as a starting point for a copy-and-paste workflow. The complete prompt import and provider call screens are not yet wired into the app. Never use a personal key on a shared device.

## Privacy

There is no account, analytics, tracking, or application server. Your study data is stored in this browser. Export a backup periodically; clearing browser data will remove local data.

## Tech stack

Vite, React, TypeScript, React Router, Zustand, Dexie, Zod, Tailwind, Lucide, Vitest, and vite-plugin-pwa.

## Roadmap

- Expand manual lesson authoring and prompt import workflow
- Provider-specific optional AI generation
- More detailed review history and insight visualizations

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and pull requests are welcome.

## License

MIT. See [LICENSE](LICENSE).
