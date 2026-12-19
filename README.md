# Subramaniyan S — Portfolio

A premium, dark-themed personal portfolio built with React, Vite, Tailwind CSS,
and Framer Motion.

## Before you launch it — 3 things to do

1. **Add your resume.** Put `resume.pdf` in the `public/` folder (see
   `public/ADD_YOUR_FILES_HERE.txt`). The Hero section's "Download Resume"
   button links straight to it.
2. **Add your photo (optional).** Put `profile.jpg` in `public/` and follow
   the two-line swap described in the same file — otherwise the hero keeps
   the "SS" placeholder circle.
3. **Connect the contact form.** The form in the Contact section is wired
   to submit to [Formspree](https://formspree.io) (free tier, no backend
   needed). Create a form there, copy the endpoint it gives you (looks like
   `https://formspree.io/f/abcdwxyz`), and paste it into
   `FORM_ENDPOINT` near the top of `src/components/Contact.jsx`. Until you
   do this, the form will show a message telling visitors it isn't
   connected yet, rather than pretending to send.

Everything else — your name, project descriptions, skills, certifications,
education, and the CivicFix feature checklist — lives in one file:
`src/data/content.js`. Edit it there and the whole site updates.

One more thing worth checking yourself: in `src/data/content.js`, the
CivicFix project objectives all default to `done: false` since only you
know which parts are actually working right now. Flip the ones that are
finished to `done: true` before you publish.

## Install dependencies

Requires [Node.js](https://nodejs.org) 18 or later.

```bash
npm install
```

## Run locally

```bash
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) with
hot reload.

## Build for production

```bash
npm run build
```

This outputs a static, production-ready site into the `dist/` folder.
Preview it locally with:

```bash
npm run preview
```

## Deploy

### Option A — Vercel (recommended, easiest)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click
   "Add New Project".
3. Select your repository. Vercel auto-detects Vite — leave the build
   command as `npm run build` and the output directory as `dist`.
4. Click Deploy. You'll get a live URL in about a minute, and every push to
   `main` redeploys automatically.

### Option B — GitHub Pages

1. Install the gh-pages helper:
   ```bash
   npm install --save-dev gh-pages
   ```
2. In `package.json`, add:
   ```json
   "homepage": "https://<your-github-username>.github.io/<repo-name>",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run:
   ```bash
   npm run deploy
   ```
4. In your GitHub repo settings, under **Pages**, set the source branch to
   `gh-pages`.

## Project structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── ADD_YOUR_FILES_HERE.txt   (resume.pdf and profile.jpg go here)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── content.js            (all editable text content)
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── TypingText.jsx
        ├── GridBackground.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectCard.jsx
        ├── Certifications.jsx
        ├── Experience.jsx
        ├── Education.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── BackToTop.jsx
        ├── Reveal.jsx
        └── SectionHeading.jsx
```

## Notes on accessibility & performance

- Respects `prefers-reduced-motion`: animations are disabled system-wide
  for visitors who have that OS setting on.
- Semantic HTML (`header`, `main`, `section`, `footer`) and visible focus
  rings throughout.
- No external image dependencies — all visuals are CSS/SVG, so there's
  nothing to break if an external host goes down.
