# REFLECT

**Your algorithm, reflected.**

An editorial concept site for REFLECT, a speculative AI-powered mirror that understands personal style through the fashion inspiration people save. This is not a product and nothing is for sale. It's an idea, explored in nine chapters.

Built with React, TypeScript, Vite and Framer Motion. No backend, no paid APIs, no videos. Photos are composited in code (mirror flip, glass tint, sheen, taped polaroids), and anything without a photo falls back to a drawing. The code itself is about 110 KB compressed.

---

## Put it online for free (GitHub Pages)

You don't need to buy a domain. Your site will live at:

```
https://YOUR-USERNAME.github.io/reflect/
```

### First time setup (about 10 minutes)

1. **Create a GitHub account** at github.com if you don't have one. Free.
2. **Create a new repository.** Click **+** (top right) → **New repository**.
   - Name it `reflect` (this becomes the end of your URL).
   - Set it to **Public**. GitHub Pages is free for public repos.
   - Don't add a README; this project has one.
3. **Upload the project.** Choose one:
   - **No command line:** on the empty repo page, click **uploading an existing file** and drag in everything inside this folder, *including the hidden `.github` folder*. Do not upload `node_modules` or `dist` if they exist. (On a Mac, press `Cmd + Shift + .` in Finder to show hidden folders.)
   - **Command line:**
     ```bash
     cd reflect
     git init
     git add .
     git commit -m "First version of REFLECT"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/reflect.git
     git push -u origin main
     ```
4. **Turn on Pages.** In the repo, go to **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. **Wait about two minutes.** Open the **Actions** tab to watch it build. When the run shows a green check, your site is live at the URL above.

From then on, **every change you push to `main` redeploys automatically.**

> If the Actions run fails on the first try, it's usually because step 4 happened after the push. Go to **Actions**, open the failed run, and click **Re-run all jobs**.

### Optional: your own domain later
If you ever buy one, add it under **Settings → Pages → Custom domain**. Nothing in the code needs to change.

---

## Run it on your computer

You need [Node.js](https://nodejs.org) version 20 or newer.

```bash
npm install      # once
npm run dev      # opens a local preview that updates as you edit
npm run build    # production build into /dist (what GitHub runs)
```

---

## Where to change things

All the words live in `src/content/`. You can edit those files without touching any layout code.

| To change… | Edit |
|---|---|
| Your name, contact link, start date | `src/content/site.ts` |
| Chapter titles and order | `src/content/site.ts` → `chapters` |
| **Journal entries** | `src/content/journal.ts` |
| The four personas (Chapter 05) | `src/content/personas.ts` |
| Simulation profiles and wardrobes (Chapter 04) | `src/content/profiles.ts` |
| Privacy principles (Chapter 07) | `src/content/privacy.ts` |
| Retail ideas (Chapter 06) | `src/content/retail.ts` |
| Business models, competition map, roadmap, open questions (Chapter 08) | `src/content/viability.ts` |
| Moodboard tiles (hero and Chapter 01) | `src/content/pins.ts` |
| Colors, fonts, type sizes | `src/styles/tokens.css` |

### Add a journal entry
Open `src/content/journal.ts` and add a new object **at the top** of the list:

```ts
{
  date: '2027-01-15',
  type: 'Interview',          // Research | Interview | Design | Experiment | Prototype | Discovery
  title: 'First interview: the collector is real.',
  body: 'First paragraph.\n\nSecond paragraph.',
  image: './images/interview-01.jpg',   // optional
},
```

New types appear as filter buttons automatically.

### Photos
The site ships with **17 free Unsplash photos** already wired in, loaded straight from Unsplash's servers at the exact size each spot needs. They're listed in `src/content/images.ts`, and photographers are credited automatically in the footer.

- **Swap a photo:** replace its `id` in `src/content/images.ts`. The ID is the part after `photo-` in any Unsplash image address.
- **Use your own:** drop a file into `src/assets/photos/` named after the slot (e.g. `hero-bg.jpg`). Your file wins over the Unsplash one. Keep files under ~300 KB.
- Only use photos from `images.unsplash.com` (free). Skip `plus.unsplash.com` (paid Unsplash+), brand product shots and Pinterest pins.

Slots: `hero-bg`, `closet`, `store`, `persona-collector`, `persona-searcher`, `persona-closet`, `persona-experimenter`, `pin-01` to `pin-10`, plus optional `hero-reflection` and `room` (a bedroom photo turns on the Chapter 03 room mockup).

Journal images can go in `public/images/` and be referenced as `'./images/your-file.jpg'`.

### Fill in your contact link
In `src/content/site.ts`, set `contact: 'mailto:you@example.com'`. It stays hidden while empty.

### Add a chapter
1. Create a component in `src/chapters/`, for example `Prototype.tsx`.
2. Add it to the `chapters` list in `src/content/site.ts` with a plain one-word `id`.
3. Place it in `src/App.tsx`. It joins the side index automatically.

---

## How it's organized

```
src/
  chapters/      one file per chapter
  components/    shared pieces: Steps (pinned scroll scenes), Panel (rounded media),
                 Glass (the mirror's frosted cards), mirror drawing, header
  content/       all copy and data ← edit here
  sim/           the mirror simulation: scoring rule, figure, interface
  styles/        tokens.css (colors and type), global.css, chapters.css
```

### About the simulation
Chapter 04's "Try the mirror" uses invented profiles and a readable scoring rule in `src/sim/engine.ts`, not a real AI model. Each garment gets a score from how strongly its descriptors appear in the profile; the Familiar/Experimental slider blends toward or away from that score. "More like this" and "Not me" nudge the weights. That honesty is stated on the page.

---

## Design notes

- **Reference:** joinaurora.co, for its dark cinematic chapters and serif/sans pairing. Aurora's videos are what make it slow, so this site uses none.
- **Mirrored type:** big headlines carry a faded reflection beneath them. Chapter 02's question arrives in mirror-writing and turns to face you as you scroll.
- **Palette:** silvered glass `#E4E7E3`, mercury `#A3AAB0`, mirror-edge green `#2F5A52` (the green on a real mirror's cut edge), night `#172022`, lamp `#E9CFA6`.
- **Type:** Bodoni Moda (the Didone of fashion editorials) with Hanken Grotesk.
- **Claim markers:** small symbols label statements as Observation, Assumption, Open research, Proposed design, Hypothetical or Future ambition.
- **Accessibility:** keyboard navigable, visible focus, respects reduced-motion settings, adapts to dark mode.

## Facts to re-verify before presenting

- Instagram Basic Display API shutdown (December 4, 2024) and Pinterest API access tiers. Checked December 2026.
- Products named on the competition map (Chapter 08). These are my reading of the landscape, not measurements.

---

REFLECT is a concept by Alastaire.
