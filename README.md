# Deutsch Studieren

[![Live site](https://img.shields.io/badge/live%20site-GitHub%20Pages-2ea44f?logo=github)](https://unknown-x0.github.io/Deutsch-Studieren/)
[![Checks](https://github.com/UNKNOWN-X0/Deutsch-Studieren/actions/workflows/checks.yml/badge.svg)](https://github.com/UNKNOWN-X0/Deutsch-Studieren/actions/workflows/checks.yml)
[![Version](https://img.shields.io/github/v/tag/UNKNOWN-X0/Deutsch-Studieren?label=version)](https://github.com/UNKNOWN-X0/Deutsch-Studieren/tags)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A browser-based German vocabulary trainer with typed answers, multiple choice, matching pairs, and performance-weighted word practice.

**[Open Deutsch Studieren →](https://unknown-x0.github.io/Deutsch-Studieren/)**

![Deutsch Studieren](assets/preview.png)

## Features

- **Two directions:** practice German-to-English or English-to-German.
- **Four modes:** typed answers, multiple choice, der/die/das, or matching pairs.
- **Fair answers:** every listed meaning counts. You can leave out the article, "to" and notes in brackets, and type `tuer` for *Tür*; the feedback shows the full form.
- **Two vocabulary sources:** the bundled word list, or topic-based words fetched online.
- **Progress tracking:** correct answers, practice streaks, and progress per word.
- **Spaced repetition:** words you miss come back more often.

## Getting started

### Use it online

Open the [live app](https://unknown-x0.github.io/Deutsch-Studieren/), choose a vocabulary source, category or topic, direction, and practice mode, then select **Start Practice**.

### Run it yourself

Download or clone the repository and open `index.html` in a modern browser. No build step or package installation is required.

```sh
git clone https://github.com/UNKNOWN-X0/Deutsch-Studieren.git
open Deutsch-Studieren/index.html
```

The bundled vocabulary works without network access; online topic vocabulary needs an internet connection.

## Usage

### Online vocabulary

Topic-based vocabulary uses [Datamuse](https://www.datamuse.com/api/) to find related English words and [MyMemory](https://mymemory.translated.net/) to translate them into German. Online results depend on those services and your network connection. The bundled vocabulary is available as a separate source.

## Privacy

Practice progress is stored in your browser's local storage under `germanSRS`. If progress is damaged, the app keeps readable entries and backs up the original value as `germanSRS.broken` before saving new answers. If it can't preserve the original or storage is unavailable, you can still practice in memory. Reset Progress and clearing browser storage remove both values.

Online mode sends the requested topic to Datamuse and the vocabulary terms to MyMemory. Nothing else leaves the browser.

## Tests

```sh
tests/quick.sh
```

The script needs [Node.js](https://nodejs.org/). It checks the syntax of `words.js` and every file in `js/`, then runs `tests/*.test.cjs` with Node's test runner. The tests cover setup, practice modes, scoring, saved progress, stubbed online vocabulary, bundled word data, and link previews. Each check prints PASS or FAIL with its time. Run `node --test tests/*.test.cjs` to see individual results, including TODOs for known faults.

The workspace's full check also runs `BrowserTests/tests/deutsch.spec.js` in Chromium and WebKit. It exercises the app through the browser UI and stubs the online vocabulary requests.

The Checks workflow runs the same script on every pull request and push to `main`. A push to `main` deploys the site to GitHub Pages only after they pass; there is no Jekyll build.

## Project structure

```text
index.html, styles.css                      Page structure and visual styling
words.js                                    Bundled German vocabulary
js/state.js, js/dom.js                      Shared state and DOM references
js/setup.js                                 Initialization and event wiring
js/practice.js, js/answers-and-progress.js  Practice flow, scoring, and progress
js/answers.js                               What counts as a right answer
js/multiple-choice.js, js/matching.js       Practice mode behavior
js/spaced-repetition.js                     Word weights and local progress storage
js/vocabulary-api.js                        Topic search and translation requests
tests/                                      Quick check script and functionality regression tests
assets/preview.png                          Screenshot for this README
assets/og-card.html, og-image.png           Link preview card source and its 1200×630 render
assets/icon.svg, favicon-32.png,
  apple-touch-icon.png                      Browser tab and home-screen icons
```

The app uses classic browser scripts. Keep the script order in `index.html` when changing module files.

Link previews (LinkedIn, Slack, iMessage, X) use the `og:` and `twitter:` tags in `index.html`. Their `og:url` and `og:image` are absolute GitHub Pages addresses, so change them if the site moves. After editing `assets/og-card.html`, screenshot it at 1200×630 into `assets/og-image.png`; the tests check that the quoted word and category counts match `words.js`.

## Project documents

| File | What it covers |
| --- | --- |
| [ROADMAP.md](ROADMAP.md) | What is planned next, with an issue per item |

## License

MIT. See [LICENSE](LICENSE).
