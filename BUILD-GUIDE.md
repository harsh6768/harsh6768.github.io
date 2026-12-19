# Build a portfolio like this

The steps and prompts behind https://harsh6768.github.io, by Harsh Chaurasiya (Instagram @_harsh.chaurasiya_). Source code: https://github.com/harsh6768/harsh6768.github.io

You don't need to write code yourself. You need a GitHub account, an AI coding agent that can edit a repo (I used Claude Code on claude.ai, connected to GitHub), and about an evening. Below are the steps I followed, with prompts you can copy. Swap the `<…>` parts for your own details.

## 1. Set up the repo

Create a public GitHub repo named `<your-username>.github.io`. Then turn on hosting: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. Also check that **Settings → General → Default branch** is `main`, so the code you merge is the code that goes live.

Connect the repo to Claude Code and start a session on it.

## 2. Ask for a design, preview first

> Update my portfolio and make a good one. Design it yourself; it should look fresh and classy. I don't have a reference, so research current portfolio trends. Show me a preview first, before you change any code.

Then push it to feel more alive:

> Make it more UX-friendly and lively. Add a dark/light theme switch if it helps.

## 3. Steal a look you love (from a reel)

Found a portfolio reel you like? Share it:

> Analyse this reel: <reel link>. Look at the styling of the portfolio in it (fonts, colours, animations, layout) and make a version of my site in that style. Keep my current design too, as a second option.

What that gave me here: cream dot-grid paper, a pen that writes my name, an ink line that draws itself as you scroll, and handwritten notes in the margins.

> Add a day theme as well. Pick day or night from the visitor's local time, and keep the toggle.

## 4. Fill in your content

All content lives in one file, `data.js`, so every design updates together.

> Add my products: <name> (<url>), which does <one line>, and <name 2> (<url>). Give each its own card in its brand colours.

> Add my Instagram <handle> and a contact section with my email <email>. Add a QR code for the Instagram profile too.

> Here's my résumé PDF. Add it to the repo so people can download it, and add a "View résumé" page on the site that shows exactly what's in the PDF, word for word.

> Highlight the key numbers and tech in my work experience, like the bold parts in my résumé.

Tip: tell it to use your résumé's words. I had to ask twice because it first rewrote my points.

## 5. Check it on a phone

> Does the portfolio work on mobile? Check it at phone width in both themes and fix anything that breaks.

## 6. Ship it

> Push both themes, but make <style name> the live one. Open a pull request to main.

Merge the pull request on GitHub. Pages publishes in about a minute. If the old page still shows, hard refresh (Cmd+Shift+R). This repo adds `?v=<date>` to its CSS and JS links so returning visitors get the new files.

## What it's made of

- Plain HTML, CSS and JavaScript (ES modules). No framework, no build step.
- Fonts: Pinyon Script (the pen-written name), Caveat (handwritten notes), Instrument Serif, Geist and Geist Mono.
- SVG stroke animations for the pen and the scroll-drawn ink line.
- A native `<dialog>` for the résumé view, with a print stylesheet.
- Hosted free on GitHub Pages.
