# Deekshith Naik — Portfolio Website

A fast, static portfolio site. No build step, no frameworks — just `index.html`, `style.css`, and `script.js`. This means it will run on **literally any** static host.

## 📁 Files

```
portfolio/
├── index.html      ← all content lives here (edit this to update text/projects)
├── style.css       ← all styling
├── script.js       ← nav toggle + scroll animations
├── favicon.ico
├── favicon-32.png
└── favicon-16.png
```

---

## 🚀 Deploy — pick any one (all free)

### Option 1: GitHub Pages (recommended — ties into your GitHub profile)

1. Create a new repo on GitHub, e.g. `Deeksh022/portfolio` (or `Deeksh022.github.io` for a root-domain URL like `deeksh022.github.io`)
2. Upload all files from this folder to the repo root
3. Go to **Settings → Pages**
4. Under "Source", select **Deploy from a branch** → branch `main` → folder `/ (root)`
5. Save. Your site will be live at:
   - `https://deeksh022.github.io/portfolio/` (if repo name is `portfolio`)
   - `https://deeksh022.github.io/` (if repo is named exactly `Deeksh022.github.io`)

It can take 1-2 minutes to go live after the first deploy.

```bash
# Quick terminal version
git clone https://github.com/Deeksh022/portfolio.git
cd portfolio
# copy index.html, style.css, script.js, favicon files here
git add .
git commit -m "Add portfolio site"
git push
```

---

### Option 2: Netlify (drag-and-drop, fastest)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `portfolio` folder onto the page
3. Done — you get an instant live URL (e.g. `random-name-123.netlify.app`)
4. Optional: click "Site settings" → "Change site name" to get a nicer URL like `deekshith-naik.netlify.app`

No account needed for the first deploy, but sign up (free) to keep it live permanently and get custom domains.

---

### Option 3: Vercel

1. Go to [vercel.com](https://vercel.com) → sign up with GitHub
2. Push this folder to a GitHub repo (see Option 1 steps 1-2)
3. On Vercel: **Add New Project** → import the repo → click Deploy
4. No build settings needed (it's static HTML) — Vercel auto-detects it
5. Live at `your-project.vercel.app`

---

### Option 4: Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect your GitHub repo (same as Option 1)
3. Build command: leave blank · Output directory: `/`
4. Deploy → live at `your-project.pages.dev`

---

## ✏️ How to edit content

Everything is in **`index.html`** — no templating, just plain HTML. Key sections to update over time:

| Section | What to change |
|---|---|
| `<section class="hero">` | Name, tagline, status text |
| `<section id="about">` | Bio paragraphs, facts (location, education, role) |
| `<section id="work">` | Add/edit `<article class="project">` blocks — each is self-contained |
| `<section id="skills">` | Adjust `style="--val:XX%"` on `.skill__fill` to change bar length |
| `<section id="certs">` | Add/edit `<div class="cert">` blocks |
| `<footer id="contact">` | Email, GitHub, LinkedIn links |

### To add a new project
Copy one `<article class="project">...</article>` block, replace the SVG illustration (or swap in a real screenshot via `<img>`), update the text, tags, and links.

### To change colors
Edit the CSS variables at the top of `style.css`:
```css
:root {
  --ink: #11161D;     /* dark background / text */
  --paper: #F5F2EA;   /* light background */
  --accent: #FF6A2B;  /* orange highlight */
  --teal: #3FA89C;    /* secondary accent */
}
```

---

## 🔗 After deploying

Add the live URL to:
- Your **LinkedIn profile** → "Contact info" → Website, and in your About section
- Your **GitHub profile README** (pin a repo or add to your bio)
- Your **resume** header

---

## ♿ Notes
- Fully responsive (mobile, tablet, desktop)
- Respects `prefers-reduced-motion`
- Works with JavaScript disabled (content still visible via `<noscript>` fallback)
- Uses Google Fonts (Space Grotesk, Inter, JetBrains Mono) — loaded via CDN, no install needed
