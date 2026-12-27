# Sonal Sai's portfolio

The code behind [sonalsai.vercel.app](https://sonalsai.vercel.app): five apps shown as small working 3D models, a page about each one, live GitHub activity, and contact details.

Built with React 19, Vite, Three.js and SCSS modules, and hosted on Vercel.

> Looking for the README in the top folder? That one is my GitHub profile page, because this repository has the same name as my account. This guide is about the code.

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Local site, including the GitHub activity feed |
| `npm run build` | Builds the site into `dist/`, with the finished HTML of every page |
| `npm run preview` | Shows that build, without the activity feed |
| `npm run lint` | Checks the code style |
| `npm test` | Tests the scroll positions and the activity feed |

For the contribution calendar, copy `.env.example` to `.env.local` and add a GitHub token. On Vercel, add the same `GITHUB_TOKEN` under Project Settings > Environment Variables, then redeploy. Without it, visitors see a link to the GitHub profile instead.

## Where things are

| Folder | What is in it |
|---|---|
| `src/constants/site.js` | Links, the five apps, work history and skills |
| `src/constants/projects.jsx` | The long text and pictures for each app's page |
| `src/modules/Home/` | The home page. `FiveApps.jsx` is the 3D section |
| `src/modules/ProjectPage/` | The page for each app, and the "Nothing here" page |
| `src/modules/GitHubActivity/` | The contribution calendar |
| `src/scene/` | The 3D: `models.js` builds the models, `fiveModels.js` arranges them, `stage.js` draws |
| `src/components/Seo/`, `src/constants/schema.js` | What Google and link previews read: titles, descriptions, addresses, structured data |
| `scripts/prerender.jsx` | The last build step. Writes the HTML of each page, and stops the build if one comes out empty |
| `api/`, `server/` | The Vercel function that asks GitHub, so the token never reaches the browser |
| `public/` | Pictures, icons, font and CV. **Everything here goes on the public website** |
| `docs/images/` | The pictures in the GitHub profile README |

## Common changes

**Text, links or skills:** edit `src/constants/site.js`.

**CV:** replace `public/SonalSai_Full_Stack_Developer_Resume.pdf`, keeping the same name.

**An app's page:** edit its entry in `src/constants/projects.jsx`. Put pictures in `public/projects/` as `.webp`, and set the right `width` and `height` so the page does not jump while loading.

**Swap or add an app:**
1. Change `apps` in `src/constants/site.js` and add the same `slug` to `src/constants/projects.jsx`.
2. Build its model in `src/scene/models.js`. The models must be in the same order as `apps`.
3. For a sixth app, also update `COUNT`, `REST_TURN` and `places` in `src/scene/fiveModels.js`, the height of `.show` in `FiveApps.module.scss`, and the words "five apps".
4. Add its address to `public/sitemap.xml`.

**After changing the words on a page:** put the new date in its `<lastmod>` in `public/sitemap.xml`, so Google knows to read it again.

**Pictures of the site:** `public/five-models.webp` (shown when 3D is not available), `public/all-work.webp` and `public/og-image.jpg` (shown when a link is shared) are screenshots, and so are the pictures in `docs/images/`. Take new ones when the design changes.

## Keep it this way

- Text appears before the 3D loads, and the 3D stops drawing when it is off screen.
- The site works with a keyboard, with reduced motion, and without 3D.
- Page code stays under 110 KB and the 3D under 150 KB, compressed. `npm run build` prints the sizes.
- `/about`, `/projects` and older addresses such as `/projects/devdesk` still lead to the right place.

## Going live

Vercel publishes `main`. The build writes one HTML file per page, so they can all be opened directly. Any other address gets `404.html`. `vercel.json` holds the redirects from old addresses.
