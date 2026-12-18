# React Native Web portfolio

This Expo app is the React Native Web version of the portfolio, alongside the
existing HTML and React versions. It uses the same content data and shared
assets as the other versions.

## Run locally

Use Node.js 22.13.x for local work, matching the GitHub Actions Node 22
runtime. Expo SDK 58 also supports Node 24.3+, 26.x, and 27+:

```sh
npm install
npm run web
```

Create and serve the production web export:

```sh
npm run build
npm run preview
```

The preview server opens the app at `http://localhost:8082/react-native-web/`,
matching its deployed GitHub Pages path.

The GitHub Pages URL is reserved as `/react-native-web/`. Expo's base URL is
configured for that path. The current Pages workflow does not yet publish this
app, so the landing-page version link remains disabled until the workflow is
updated.

## Conversion plan

1. **Foundation (complete):** use Expo with React Native Web, Expo Router,
   static web output, and a GitHub Pages base URL. The app reads shared
   portfolio data from the repository root instead of copying it.
2. **Design system (complete):** translate the React app's global CSS palette,
   spacing, typography, and layout rules into shared theme tokens and
   responsive React Native styles.
3. **Content and components (complete):** port the React `sections/`, `organisms/`,
   `molecules/`, and `atoms/` in their existing hierarchy. Use
   `View`, `Text`, `Image`, `ScrollView`, and `Pressable` rather than DOM
   elements; retain `data/site.json` and `data/work-history.json` as the source
   of truth. The screen now renders the shared navigation, hero, about, skills,
   experience, highlights, contact, and footer sections.
4. **Behavior (in progress):** section links and work-history accordions are
   ported. The accessible light/dark toggle respects the system theme until
   changed and persists the selection in browser storage. Still to do: a
   collapsible mobile menu and scroll effects.
5. **Assets and parity (in progress):** shared images, resume, and My Path page
   are wired in. Verify that all versions show the same sections, content, and
   working interactions at mobile and desktop widths. The global favicon now
   uses an `SD` mark with the site's navy and mint colors; verify it after
   deployment across the landing page and all versions. All versions use
   `images/favicon.svg`; Expo's static HTML points to that shared file.
6. **Publish (not started):** export the app into the site artifact at
   `_site/react-native-web/`, update the GitHub Pages workflow, and verify that
   the landing-page link detects the deployed version.

## Remaining work

- Add a collapsible mobile navigation menu and the planned scroll effects.
- Compare the HTML, React, and React Native Web versions on desktop and mobile,
   checking content, assets, links, theme behavior, and accessibility.
- Add the Expo static export to the GitHub Pages workflow under
   `_site/react-native-web/`; deploy and verify the landing-page link and
   favicon on the published site.

## Setup notes

- `src/app/` contains Expo Router routes. Shared components, hooks, and data
  adapters belong outside this route directory as the port grows.
- `src/data/site.js` imports the repository's existing `data/site.json`.
  `metro.config.js` watches the shared data and images directories so Metro can
  resolve those files from outside this app folder.
- `src/theme/tokens.js` contains the light/dark palettes, type, spacing,
  breakpoints, radii, and shadows. `PageContainer` applies the shared maximum
  width and fluid page gutters; the app follows the system color scheme until
  a user selects and saves a theme preference.
- Plus Jakarta Sans is bundled with Expo Font so the same typeface is available
  on web and native platforms.
- Expo exports a static website at `dist/`; the `baseUrl` in `app.json` makes
  its generated asset URLs work under `/react-native-web/`. The build script
  copies the shared images, files, and HTML into `dist/` so the export contains
  regular files rather than machine-specific symlinks.
- `images/favicon.svg` is the shared favicon for the existing site pages.
  Expo's static export also references that shared file. Expo's development
  server requires a PNG fallback at `assets/favicon.png`, kept visually
  matched to the shared SVG.
