# Shannon E. DuBey — Portfolio

Personal developer portfolio in plain HTML/CSS/JS, React (Vite), and React Native Web. All versions use `data/site.json` as their shared content source.
## Run the landing page with both versions
The landing page links to the HTML and React versions. React needs the Vite server, so use that one server for everything:
```sh
cd react
npm install      # first time only
npm run dev
```
Then open the URL Vite prints (usually http://localhost:5173/). If port 5173 is busy, Vite picks the next free port and prints it. The landing page opens at `/`. Click **HTML** to open `/html/` or **React** to open `/react/`.
Buttons for versions that aren't built yet are greyed out.

## Run the React Native Web version
The Expo app is in `reactNative/` and shares the portfolio content and assets. Use Node.js 22.13.x, matching the GitHub Actions runtime:
```sh
cd reactNative
npm install
npm run web
```
See [reactNative/README.md](./reactNative/README.md) for remaining conversion work and static-export commands. The landing page detects the `/react-native-web/` build and enables its link after Pages publishes it.
## Run only the HTML version
The HTML version needs no build, but it must be served over HTTP (opening the file directly fails, because the browser blocks loading `data/site.json`).
```sh
python3 -m http.server
```
Then open http://localhost:8000. The landing page and **HTML** button work here. The **React** button does not, because a plain Python server can't build React. Use the Vite server above for that.

## Deploy to GitHub Pages
The `main` branch deploys automatically with GitHub Actions. The workflow builds the React and React Native Web versions, publishing them alongside the root landing page, shared assets, and HTML version. React Native Web is published at `/react-native-web/`; Vite's `/react/` asset base is intentional. The landing page enables a version link when its path serves HTML.

To move `shannondubey.com` here, first remove that custom domain from the current `sdubeyAuthor` Pages settings. Then, in this repository's **Settings → Pages**, set the custom domain to `shannondubey.com`. With an Actions workflow, configure the domain in Pages settings; a `CNAME` file is not required. Keep the existing DNS records if they already point to GitHub Pages, and enable **Enforce HTTPS** after GitHub provisions the certificate. Do not change the separate `1107Designs.com` configuration. The domain is not configured in this repository until that handoff is made.

The workflow configures Pages to deploy from GitHub Actions. Its first run publishes the site; later pushes to `main` update it automatically.

## Edit content
Change text, projects and links in `data/site.json`. The email is stored as two parts, `"email": { "user": "you", "domain": "example.com" }`, so the full address never appears in the files (this helps against email-harvesting bots). Both versions pick it up on reload. Put images in `images/` and the résumé at `files/SDuBey26.pdf` (the Resume buttons open it in a new tab).

The page title and description (`profile.title` and `profile.description`) go into the `<head>`. The React version writes them in at build time, so run `npm run build` in `react/` after changing them.
## Show or hide content
These settings in `data/site.json` change both versions. Nothing is deleted when you hide something.
- **Featured Projects:** `"show": false` in `projects` hides the section and its **Work** nav link. Set it to `true` (or delete the line) to bring it back.
- **About picture:** `about.image` picks the file in `images/`. It is set to `avatar-old.png`, the avatar from the old 1107designs.com site. `about.imageStyle: "figure"` shows a tall cut-out with no crop, frame, or shadow. To go back to the placeholder, set `about.image` to `avatar.svg` and delete the `imageStyle` line. The picture sits left of the bio text, is never taller than that text, and is hidden on phones (640px and narrower).
- **GitHub link:** `profile.showGithub` shows or hides the GitHub link in Contact. `profile.github` holds the URL.
## My Path page
`html/my-path.html` is a longer career story. It is one static page that both versions link to, from the end of the About text and from the footer. Its text is in `data/my-path.json`.

To remove it, delete `data/my-path.json`. Both versions then leave out the links. Then delete `html/my-path.html`, `js/my-path.js`, and `css/my-path.css`. If the Vite server is running, restart it after deleting the JSON.
## Structure

```
data/site.json      ALL page text (name, bio, skills, jobs, projects, labels). Edit here; every version reads it
data/work-history.json  Work history cards (one entry per job). Edit here to add or change jobs
data/my-path.json   My Path page text and the labels of the links to it (optional, see above)
index.html          Landing page linking to each framework version
css/styles.css      Global styles, light and dark theme colors (shared by all versions)
css/landing.css     Styles for the landing page
css/my-path.css     Styles for the My Path page
js/render.js        Builds the HTML version's content from data/site.json
js/main.js          Plain-JS behavior for the HTML version
js/my-path.js       Builds the My Path page from data/my-path.json
html/index.html     Original plain HTML/CSS/JS version
html/my-path.html   My Path page, shared by every version
react/              React (Vite) version. Run: cd react && npm install && npm run dev
reactNative/        Expo + React Native Web setup; conversion plan in reactNative/README.md
images/             Site images, including avatar-old.png (About picture) and the avatar.svg placeholder
images/skills/      Skill logos
files/             Résumé PDF (linked from the site) and Word version
```

## To do
- **Featured Projects (`projects` in `data/site.json`):** still the template content (titles, taglines, descriptions, tags, images, and links). Replace it with real projects, then set `projects.show` to `true`.
- **Link-preview image:** the pages point to `images/og-image.png`, but only `og-image.svg` exists. Add a PNG (1200×630 is the usual size) so shared links show an image.
- **Landing page text:** `landing.description` and `landing.lede` mention four or five versions, including Angular and Svelte, which don't exist yet.
- **Oxford comma:** a few lists in `data/work-history.json` and `landing.description` still leave it out.
- **Résumé:** check that `files/SDuBey26.pdf` and the Word version match the site's dates (freelance 2002–2019, full-time since 2012).
- **GitHub:** `profile.github` is still a placeholder. The old site used https://github.com/Shannon-DuBey.
- **React components:** keep breaking the larger components into smaller ones.
## Credits

- Skill logos from [Devicon](https://devicon.dev/) (MIT). Brand logos belong to their owners.
- Font: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via Google Fonts (SIL Open Font License).
