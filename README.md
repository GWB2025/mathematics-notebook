# Mathematics Notebook

A static, browser-based study app with guided problems, adjustable parameters, diagrams, hints, worked examples, answer checking and a mistake notebook.

**Launch after Pages is enabled:** https://gwb2025.github.io/mathematics-notebook/

## Courses

- **Functions and implicit differentiation:** 12 practice sets covering function notation, domains and ranges, composition, inverses, local branches, chain/product/quotient rules, both y/x and x/y, tangents and second derivatives.
- **Compartmental analysis and first-order differential equations:** 9 practice sets covering conservation laws, constant/filling/draining tanks, exponential and logistic populations, parameter estimation and numerical derivatives.

Definitions, propositions, key results, numerical calculations and assumptions/conditions are labelled separately. Expression answers are checked numerically at several points, not proved symbolically.

## GitHub Pages setup

In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/docs**, then **Save**. GitHub's built-in Pages workflow publishes the static files. No package installation, build step, API key or server is needed.

The main launch page links both courses. Direct links are `calculus.html` and `models.html` within the Pages site.

## Progress and moving from the original site

Each course saves its progress in localStorage in the current browser. The repository contains no saved answers, mistakes or progress. There is no automatic cloud or cross-device synchronisation.

To move progress from the original ChatGPT-hosted app:

1. Open the original course and select **Backup**.
2. Open the matching course on GitHub Pages in your chosen browser.
3. Select **Your progress → Restore a backup**, then choose the downloaded JSON file.
4. Check that the expected setups and progress are present before discarding any backups.

Repeat for the other course if required. Keep exports in a backed-up folder such as `Documents/Study/Mathematics-Notebook/Backups`.

## Local use and checks

Requires Node.js 20 or later for tests, and Python 3 for the optional local server. The app itself runs in a modern browser.

```sh
npm test
npm run check
npm run serve
```

Open http://localhost:8000/ after starting the server. No npm dependencies are required. Serve the files over HTTP; ES modules may be blocked when opening HTML directly with file://.

## Source organisation

- `docs/` — published app, course engines, styles and launch page.
- `engine.test.mjs` — original modelling calculations and parser checks.
- `calculus.test.mjs` — differentiation, functions, domain checks, independent slope verification and 96 parameter variations.
- `pages.test.mjs` — static paths, module imports and public-source checks.

The modelling course was developed from study notes based on *3.2 Compartmental Analysis*, College-Level Math and More (2024). The functions and implicit differentiation material consists of original explanatory lessons and exercises. No private study-note files or original hosting credentials are included.

This repository is the editable GitHub Pages version. Changes here do not automatically update the earlier ChatGPT-hosted Site.
