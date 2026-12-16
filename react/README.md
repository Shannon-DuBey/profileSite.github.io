# Portfolio — React version

The portfolio site rebuilt in React (Vite). Opened from the landing page at the repo root.

## Run (landing page with HTML and React)
```sh
cd react
npm install       # first time only
npm run dev       # serves the landing page at / plus /html/ and /react/
```
Open the URL Vite prints (usually http://localhost:5173/). If that port is busy, Vite uses the next free one. On the landing page, click **HTML** or **React** to open each version from the same server.
```sh
npm run build     # production build in react/dist
npm run preview   # serve the build, including the landing page and /html/
```
A plain static server (such as `python3 -m http.server` at the repo root) serves the landing page and the HTML version, but not this React app. React needs Vite.
The dev server also serves the shared root files (`index.html`, `/css`, `/js`, `/images`, `/docs`, `/html`, `/data`).
## Shared (global) assets

- Styles: `../css/styles.css`, imported once in `src/main.jsx`. Components use the global class names and have no CSS of their own.
- Images: `../images`, referenced as `/images/...` through the helpers in `src/data/site.js`.
- Content: all page text lives in `../data/site.json`, shared with the HTML version. `src/data/site.js` imports it and exports the sections.

## Structure (atomic design)

```
src/
  main.jsx, App.jsx
  data/site.js          imports ../../data/site.json + image path helpers
  hooks/                useTheme, useReveal, useActiveId
  components/
    atoms/              Button, DateBadge, Divider, Email, Link, Location, ProfileImage,
                        SectionHeadline, SectionLabel, SmallLogo, TechChip, Text
    molecules/          AboutBio, AccordionToggle, BulletList, CardEntry, ContactLinks, ImagePreview,
                        JobIndex, JobIndexItem, JobMeta, SectionHeader, SkillButton, SkillGroup,
                        TechChips
    organisms/          InfoCard, ProjectInfo, WorkHistoryCard
    sections/           Nav, Hero, About, Skills, Experience, Projects, Background,
                        Contact, Footer
```

## Work left to do
Sections and components that still render raw markup instead of shared components:
- [ ] **Nav** (`sections/Nav.jsx`): split out a nav link list (use `Link`), a `ThemeToggle` button (the sun/moon SVGs are inline) and a `MenuToggle` (hamburger) button.
- [ ] **Hero** (`sections/Hero.jsx`): move the name heading (first name + accented last name), role line and tagline into `Text` variants.
- [ ] **Footer** (`sections/Footer.jsx`): use `Text` for the copyright line and a `BackToTop` link component (holds the scroll-to-top handler).
- [ ] **Shared rich text**: `Hero` (tagline) and `BulletList` both turn `['plain', 'bold', 'plain']` arrays into text with `<strong>`. Move that into one `RichText` atom.
