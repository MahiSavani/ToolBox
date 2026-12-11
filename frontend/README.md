# ToolBox

ToolBox is a responsive collection of 12 free, browser-based tools. The homepage brings them together with search and category filters, and the site includes a light/dark theme and direct routes for every implemented tool.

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

Informational pages:

- `/about`
- `/contact`
- `/privacy-policy`

All tools run locally in the browser. Theme preference and Pomodoro session settings are stored in LocalStorage.

## SEO and production URL

The homepage, informational pages, and each tool route have their own title, description, canonical URL, and Open Graph and Twitter metadata in the initial response. The React app keeps those tags synchronized after navigation. The build also generates `dist/robots.txt` and `dist/sitemap.xml`, listing the homepage, informational pages, and implemented tool routes. The former `/tools` directory redirects to the homepage; the `/tools/pomodoro-timer` compatibility redirect and unknown routes are excluded from the sitemap. `vercel.json` rewrites direct visits to generated HTML shells so refreshes and crawlers receive route-specific metadata.

Set `VITE_SITE_URL` to the canonical production origin (scheme and host only) in the Vercel Production environment before deploying. For the current deployment, use `https://toolbox-free-online.vercel.app`. The same value can be set in `frontend/.env` for a local production build.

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
