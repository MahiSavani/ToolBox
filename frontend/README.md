# ToolBox

ToolBox is a responsive collection of free everyday online tools. It includes a searchable homepage and browser-based Countdown Timer, Stopwatch, Pomodoro Timer, Age Calculator, Percentage Calculator, and Word Counter.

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
