# Robot Operating System: course website

Course site for 25PC1RA203 (B.Tech IV Semester, VNR VJIET). It is a static SvelteKit site:
lecture plan with references, lecture slides (HTML and PDF), unit notes, assignments, syllabus, resources and faculty.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in build/
```

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder as its root (`git remote add origin ...`, `git push -u origin main`).
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes to `https://<user>.github.io/<repo>/`.

The workflow sets `BASE_PATH=/<repo>` so links, assets and slides work under the project path.
For a user site (a repo named `<user>.github.io`) set `BASE_PATH` to an empty string in the workflow.
To test the Pages path locally: `BASE_PATH=/<repo> npm run build && BASE_PATH=/<repo> npm run preview`.

## Add content

| What | How |
|---|---|
| A new lecture deck | Build the deck in `../Lectures/`, then `npm run sync` (copies it to `static/slides/L<NN>.html` with the shared engine in `static/slides/deck/`), then `npm run pdf`. Commit `static/slides/`. |
| Slide PDFs | `npm run pdf` makes `static/slides/pdf/L<NN>.pdf` (one slide per page) with headless Chrome. `npm run pdf -- L03` does one deck. Set `CHROME=/path/to/chrome` if needed. |
| Unit notes | Notes are per unit. Put the PDF in `static/notes/` and add `'Unit I': { file: 'notes/unit-1.pdf' }` to `notes` in `src/lib/data/content.js` (keys `Unit I` to `Unit V`). The link then shows on the Notes page and in the unit heading of the lecture plan. |
| Assignments | Put the file in `static/assignments/` and add an object to `assignments` in `src/lib/data/content.js`. |
| Lecture plan or syllabus text | `src/lib/data/lectures.json` and `syllabus.json` (generated from the Markdown plan and syllabus in `../Syllabus/`). |
| Course facts, books, links, faculty | `src/lib/data/content.js`. |

A lecture row shows its slide and PDF links automatically when `slides` is set in `lectures.json`.
Slides need no server on GitHub Pages: they are plain HTML files, and YouTube embeds work over https.

## Look and feel

The palette is the gold and black of the VNR VJIET logo. Fonts: Space Grotesk (headings), IBM Plex Sans (text), JetBrains Mono (labels), all self-hosted through Fontsource.
The landing banner is a live ROS graph drawn on a canvas, and the course mark is a robot head built from dots. Both respect "reduce motion".
