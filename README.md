# Cycle Breaker Initiative LLC — Website

A static, no-build-step website for Cycle Breaker Initiative LLC.
Plain HTML + CSS + a small amount of vanilla JavaScript. No framework,
no bundler, no server code — the whole site is this folder.

## What's in the folder

| File / folder | What it is |
|---|---|
| `index.html` | Home page (includes the Discovery Consultation form) |
| `about.html` | About the Founder & CEO |
| `partner-with-us.html` | Engagement models + partner and facilitator/volunteer intake forms |
| `css/style.css` | All styling |
| `js/main.js` | Navigation, forms, and small interactions — **client settings at the top** |
| `assets/` | Logo, favicon, social-share image (currently placeholders) |
| `ASSETS_TODO.md` | Checklist of everything still to supply or replace before launch |

## Try it locally

Double-click `index.html`. That's it — everything runs in the browser.
(The Google Fonts load from the internet; offline, the site falls back to
system fonts and still works.)

## Hosting option 1 — Netlify drag-and-drop (easiest, free)

1. Go to <https://app.netlify.com/drop> (create a free account if asked).
2. Drag this entire folder onto the page.
3. Netlify gives you a live URL immediately. To use `cyclebreakerinitiative.com`,
   open **Domain settings → Add custom domain** and follow the DNS instructions.

To update the site later: make your edits, then drag the folder onto the
same page again (or connect the folder to a Git repository for automatic deploys).

## Hosting option 2 — Vercel

1. Go to <https://vercel.com/new> and sign up (free).
2. Choose **Deploy without Git → Upload**, and upload this folder
   (or install the Vercel CLI and run `vercel` inside the folder).
3. Add your custom domain under **Settings → Domains**.

## Hosting option 3 — cPanel / any shared host

1. Log in to your hosting control panel and open the **File Manager**
   (or connect with FTP using the credentials your host gave you).
2. Open the website root folder — usually `public_html/`.
3. Upload **the contents of this folder** (not the folder itself), keeping the
   structure intact: `index.html` at the top level, with the `css/`, `js/`,
   and `assets/` folders beside it.
4. Visit your domain — the site is live.

## Making the forms work (required before launch)

The forms (institutional impact assessment, partnership inquiry,
facilitator/volunteer interest, and the capability-statement capture modal
that appears on every page) are wired for **Formspree**:

1. **Make sure `partnerships@cyclebreakerinitiative.com` exists** at your
   domain host — every form and email link on the site points there.
2. Create a free account at <https://formspree.io> and set its delivery
   address to `partnerships@cyclebreakerinitiative.com`.
3. Create a form for each intake (or one shared form) and copy its ID —
   it looks like `https://formspree.io/f/abcdwxyz`.
4. Replace every `YOUR_FORM_ID` in the forms' `action` attributes:
   two in `index.html`, one in `about.html`, three in `partner-with-us.html`.

Until you do this, the forms deliberately show a "not connected yet" notice
with your email address instead of pretending to send — nothing is lost silently.

The capability statement itself is delivered after the modal form is
submitted: set `CAPABILITY_STATEMENT_URL` at the top of `js/main.js` to show
a download link, or leave it empty and email the PDF to each requester.
(Heads-up: on a static site the modal is lead capture, not real access
control — see the notes in `js/main.js` and `ASSETS_TODO.md`.)

Note: the optional file-upload field on the partnership form requires a paid
Formspree plan. On the free plan, delete that field (marked with a comment)
and partners can email documents instead.

## Before you launch

Work through `ASSETS_TODO.md` — it lists every placeholder (logo, headshot,
bio, capability statement PDF, form IDs, social links) and exactly where each
one lives in the code.
