# ToolBox

ToolBox is a responsive collection of 12 free, browser-based tools. The homepage supports search and category filtering, and the site includes a light/dark theme and direct routes for every implemented tool.

Tool routes:

- `/tools/countdown-timer`
- `/tools/stopwatch`
- `/tools/pomodoro`
- `/tools/age-calculator`
- `/tools/percentage-calculator`
- `/tools/word-counter`
- `/tools/date-difference`
- `/tools/discount-calculator`
- `/tools/case-converter`
- `/tools/remove-extra-spaces`
- `/tools/random-number-generator`
- `/tools/random-name-picker`

All tools run locally in the browser. Theme preference and Pomodoro session settings are stored in LocalStorage.

## SEO and production URL

The site updates canonical, description, keyword, Open Graph, and Twitter metadata for each route. The build also generates `dist/robots.txt` and `dist/sitemap.xml`, listing the homepage and implemented tool routes. The `/tools/pomodoro-timer` compatibility redirect and unknown routes are excluded from the sitemap. `vercel.json` rewrites tool routes to the SPA entry point so direct visits and refreshes work.

Set `VITE_SITE_URL` to the canonical production origin (scheme and host only) in the Vercel Production environment before deploying. For the current deployment, use `https://tool-qvqjapaft-mahi-df39.vercel.app`; if you configure a custom domain, use that domain instead. The same value can be set in `frontend/.env` for a local production build.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts.

## Verify

```sh
npm run lint
npm run build
```

The production-ready static site is generated in `dist/`.
