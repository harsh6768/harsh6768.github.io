# Harsh Chaurasiya — Portfolio

A static portfolio site with one primary design at the root and several alternative designs hosted under `styles/`. All designs read the same content from `data.js`, so you edit your details in one place.

No build step is needed. The pages load ES modules and Three.js from a CDN, so serve them over HTTP.

Live at **https://harsh6768.github.io**. Inspired by a "Royal pen portfolio" reel; built end to end by chatting with [Claude](https://claude.ai) (Claude Code), one prompt at a time.

## Build a portfolio like this

Also available as a single file: [BUILD-GUIDE.md](BUILD-GUIDE.md), or as a Word doc: [How-I-built-this-portfolio.docx](docs/How-I-built-this-portfolio.docx) (also linked in the site footer).

You don't need to write code yourself. You need a GitHub account, an AI coding agent that can edit a repo (I used Claude Code on claude.ai, connected to GitHub), and about an evening. Below are the steps I followed, with prompts you can copy. Swap the `<…>` parts for your own details.

### 1. Set up the repo

Create a public GitHub repo named `<your-username>.github.io`. Then turn on hosting: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. Also check that **Settings → General → Default branch** is `main`, so the code you merge is the code that goes live.

Connect the repo to Claude Code and start a session on it.

### 2. Ask for a design, preview first

> Update my portfolio and make a good one. Design it yourself; it should look fresh and classy. I don't have a reference, so research current portfolio trends. Show me a preview first, before you change any code.

Then push it to feel more alive:

> Make it more UX-friendly and lively. Add a dark/light theme switch if it helps.

### 3. Steal a look you love (from a reel)

Found a portfolio reel you like? Share it:

> Analyse this reel: <reel link>. Look at the styling of the portfolio in it (fonts, colours, animations, layout) and make a version of my site in that style. Keep my current design too, as a second option.

What that gave me here: cream dot-grid paper, a pen that writes my name, an ink line that draws itself as you scroll, and handwritten notes in the margins.

> Add a day theme as well. Pick day or night from the visitor's local time, and keep the toggle.

### 4. Fill in your content

All content lives in one file, `data.js`, so every design updates together.

> Add my products: <name> (<url>), which does <one line>, and <name 2> (<url>). Give each its own card in its brand colours.

> Add my Instagram <handle> and a contact section with my email <email>. Add a QR code for the Instagram profile too.

> Here's my résumé PDF. Add it to the repo so people can download it, and add a "View résumé" page on the site that shows exactly what's in the PDF, word for word.

> Highlight the key numbers and tech in my work experience, like the bold parts in my résumé.

Tip: tell it to use your résumé's words. I had to ask twice because it first rewrote my points.

### 5. Check it on a phone

> Does the portfolio work on mobile? Check it at phone width in both themes and fix anything that breaks.

### 6. Ship it

> Push both themes, but make <style name> the live one. Open a pull request to main.

Merge the pull request on GitHub. Pages publishes in about a minute. If the old page still shows, hard refresh (Cmd+Shift+R). This repo adds `?v=<date>` to its CSS and JS links so returning visitors get the new files.

### Style prompts

Every design in `styles/` came from one prompt. Pick the one you like, paste it, and add: "Use my content from data.js and keep it working on mobile." Live previews of each are at [harsh6768.github.io/styles](https://harsh6768.github.io/styles/).

**Inkwell** (the live one): ink on paper, classy and lively
> Make my portfolio look like a fountain pen on paper. Cream dot-grid paper by day, deep ink-black by night (pick by the visitor's local time, with a toggle). In the hero, a pen writes my name in Pinyon Script with an SVG stroke animation, then fills it in. As the visitor scrolls, one line of ink draws itself down the page, curling through the margins and the gaps between sections, never over text, with a nib that follows it. Add handwritten margin notes in Caveat, circled section numbers, and cards that look like taped paper. Body text in Geist, headings in Instrument Serif, a warm amber accent (#e0a85e). Highlight key numbers in my work with a highlighter-pen swipe.

**Monograph**: warm editorial dark
> Design an editorial portfolio like a printed monograph. Warm near-black background (#0d0c0a), cream text (#efe8da) and an amber accent (#e0a85e), with a day theme in cream paper. Huge Instrument Serif headlines with one italic word that rotates through my roles, Geist for body and Geist Mono for small labels. Soft aurora blobs behind the hero, stats that count up, a work index where each row expands, and project cards that tilt on hover.

**Founder**: blueprint sheets for a product founder
> Build a founder-first portfolio on a blueprint look: deep blue drafting paper (#17408f) with fine white grid lines and a yellow accent (#ffd166). Lead with my product <name>, show its tool categories as modules in a server rack, and add a working Cmd+K command palette to jump around the page. Headings in Oswald, everything else in Share Tech Mono.

**Clay**: soft and friendly
> Make a claymorphism portfolio: soft, puffy panels that look inflated, with inner shadows and rounded corners. Pastel blobs float in the background (pink #ffb3c6, peach #ffd3b6, mint #b8f2e6, periwinkle #c7d2fe) over a peach-to-lavender gradient. Rounded fonts: Fredoka for headings, Nunito for body. Buttons squish when pressed.

**Glassmorphism**: frosted glass in space
> Make a glassmorphism portfolio: frosted, blurred glass cards over a purple-teal aurora on a near-black background (#0b0a1f). In the hero, a 3D particle sphere (Three.js) slowly turns and reacts to the cursor. Violet accent (#a78bfa) with teal (#5eead4). Space Grotesk for text, JetBrains Mono for labels.

**Collage**: scrapbook energy
> Make a scrapbook collage portfolio: off-white paper sheets with tape at the corners, slightly rotated, on a kraft-paper background (#f3ead6). Marker headings in Permanent Marker, typewriter labels in Special Elite, notes in Patrick Hand. Pops of red (#e8473f), mustard (#f2b533) and teal (#3fb6a8). Add a set of 3D cubes that tumble in the hero.

**3D planets**: projects as a solar system
> Make a space portfolio where each of my projects is a planet orbiting in 3D (Three.js) on a dark starfield (#0b0a1f). Hovering a planet shows the project name, clicking opens its card. Violet and teal accents, Manrope for text, JetBrains Mono for labels.

**Pixel art**: retro game
> Make my portfolio look like a retro 8-bit game. Pixel frames with hard black outlines, a voxel terrain in the hero, my logo that builds itself block by block, and spinning coins. Press Start 2P for headings, VT323 for body. Colours: yellow #ffd166, green #06d6a0, pink #ef476f, blue #118ab2 on a dark navy (#0d0d1a).

**Retro VHS**: 80s synthwave
> Make an 80s synthwave portfolio: CRT scanlines and static, a neon grid floor running to a striped sunset sun, and VHS tapes that spin in 3D. Magenta (#ff2a95) and cyan (#00e5ff) neon on deep violet-black (#0b0214). Monoton for the big headings, VT323 for text. Add a slight chromatic glitch on hover.

**Blueprint**: engineering drawing
> Make my portfolio a technical drawing: blueprint-blue sheets (#17408f) with white grid lines, dimension arrows and labels. A server rack draws itself line by line, turns as you scroll, and pulls a module out when you hover a section. Oswald for headings, Share Tech Mono for everything else, yellow (#ffd166) for highlights.

**Glyph grid**: Swiss design
> Make a Swiss-style portfolio on a strict modular grid: off-white paper (#f2f0ea), black rules, one cobalt accent (#2b59ff). Behind the cells, a field of small glyph tiles waves, ripples out from the cursor and morphs as you scroll. Space Grotesk for headings, Space Mono for labels.

**Liquid glass**: glossy and modern
> Make a liquid-glass portfolio: frosted translucent panels with bright edges over a slowly drifting colour field, a rippling glass blob in the hero, and aurora rings. Violet (#7b5cff) and teal (#00c2b3) accents, Inter for all text.

Tip: to try several at once, ask "Build these as separate designs under styles/<name>/, all reading from the same data.js, plus a gallery page that links to each." Then "Make <name> the primary" when you've picked one.

### What it's made of

- Plain HTML, CSS and JavaScript (ES modules). No framework, no build step.
- Fonts: Pinyon Script (the pen-written name), Caveat (handwritten notes), Instrument Serif, Geist and Geist Mono.
- SVG stroke animations for the pen and the scroll-drawn ink line.
- A native `<dialog>` for the résumé view, with a print stylesheet.
- Hosted free on GitHub Pages.

## Project layout

```
index.html        Primary design (root of the site)
styles.css        Primary design styles
main.js           Primary design script
data.js           Shared content: profile, experience, education, projects, skills
styles/
  index.html      Gallery page listing every design at /styles/
  inkwell/        Ink on dot-grid paper, with a pen-written name and a scroll-drawn ink line (current primary)
  monograph/      Warm editorial design with serif type and day/night themes
  founder/        Founder design on the blueprint look
  clay/           Clay design
  glass/          Glassmorphism design
  collage/        Collage design
  planets/        3D planets design
  pixel/          Pixel art design
  retro-vhs/      Retro VHS design
  blueprint/      Blueprint design
  glyph-grid/     Glyph grid design
  liquid-glass/   Liquid glass design
scripts/
  set-primary.sh  Copies one style from styles/ to the root (the primary)
```

Each folder under `styles/` holds one complete design: `index.html`, `styles.css` and `main.js`. Those `main.js` files import `../../data.js`, which is the shared content file.

## Run locally

```bash
cd harsh6768.github.io
python3 -m http.server 8000
```

Then open:

- http://localhost:8000 for the primary design
- http://localhost:8000/styles/ for the gallery of all designs
- http://localhost:8000/styles/<name>/ for a single design, for example `/styles/glass/`

## Edit your content

Everything you see on the page comes from [data.js](data.js):

- `profile`: name, location, about text, LinkedIn URL, plus `role`, `headline` and `email` used by the founder design
- `venture`: the product you are building (name, URL, tagline, summary, features), shown first on the founder design
- `padharoji`: your second product, shown as its own card on Inkwell and Monograph
- `resume`: the on-page résumé (View résumé, or `/#resume`). Keep it in step with `resume/Harsh_Chaurasiya_Resume.pdf`, which the Download résumé buttons serve
- `profile.instagram`: your personal Instagram URL; its contact button stays hidden while this is empty
- `coreStack`: the few technologies you lead with; the rest of `skills` is listed after them
- `experience`: roles, companies, periods, bullet points
- `education`: schools, degrees, periods, details
- `projects`: name, description, language, stars, GitHub URL, optional live URL
- `skills`: the list shown as chips or in the marquee

Every design picks up these changes on the next page load.

## Change the primary style

The primary design is the one served at the site root. To switch it, copy a style from `styles/` to the root:

```bash
scripts/set-primary.sh inkwell
```

Valid names are `inkwell`, `monograph`, `founder`, `clay`, `glass`, `collage`, `planets`, `pixel`, `retro-vhs`, `blueprint`, `glyph-grid` and `liquid-glass`. The script copies that style's `index.html`, `styles.css` and `main.js` to the root, and it rewrites the data import path from `../../data.js` to `./data.js`.

After switching, review the change and commit it:

```bash
git diff
git add -A
git commit -m "Set glass as primary style"
git push
```

Commit your current state before running the script, so you can get back to it with `git checkout`.

## Edit a style

Edit the files in its folder under `styles/`. If that style is the primary, also run `scripts/set-primary.sh <name>` again to copy the changes to the root.

## Add a new style

1. Create a folder `styles/<name>/` with an `index.html`, `styles.css` and `main.js`.
2. In that `main.js`, import the shared content with `import { ... } from '../../data.js';`.
3. Add a card for it to `styles/index.html`, next to the other designs.
4. Check it in the browser at `/styles/<name>/`.
5. Optionally, make it primary with `scripts/set-primary.sh <name>`.

## Deploy

The site is plain static files, so any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages. Point the host at the repo root.

With GitHub Pages and a repo named `harsh6768.github.io`, the primary is served at `https://harsh6768.github.io`, and the gallery is at `https://harsh6768.github.io/styles/`.

## Accessibility

Every design turns off animation when the visitor has "reduce motion" enabled. Some designs also turn off the 3D scene's pointer effects on touch screens.
