# ASSETS_TODO — everything to supply or replace before launch

Each item below is a placeholder somewhere in the code. The site works
today with the placeholders, but launch is not complete until this list is done.

## 1. Logo and favicon

- [ ] **Official CBI logo — two versions needed** (SVG or PNG, transparent
  background): a light-background version replacing
  `assets/logo-placeholder.svg` (used in the JSON-LD and available for print/
  light contexts) and a **reversed/white version** replacing
  `assets/logo-placeholder-reverse.svg` (used in the navy header and footer
  of all three pages). If the filenames change, update the `<img>` tags in
  the header and footer of `index.html`, `about.html`,
  `partner-with-us.html`, and the `"logo"` URL in the JSON-LD block near the
  top of `index.html`.
- [ ] **Favicon** generated from the official mark.
  Replace `assets/favicon.svg` (keep the same filename and nothing else changes).

## 2. Founder photo and bio

- [ ] **Shanita Weeden headshot** (portrait orientation, ~800×1000px or larger).
  In `about.html`, replace the `<figure class="headshot-placeholder">` block —
  the swap instructions are in the HTML comment directly above it.
- [x] **Approved bio text.** ~~Received July 2026~~ — full biography, education,
  military service (confirmed in writing), certifications, memberships, honors,
  and media links are now live on `about.html`.
- [ ] **Publication titles.** Shanita's materials list self-published works
  (2010, 2012, 2023) without titles. Add the titles to the Publications list
  in `about.html` (marked with a TODO comment) when she provides them.

## 3. Capability Statement PDF (gated download)

- [ ] The capability statement is now behind a **lead-capture modal** (name,
  title, organization, institutional email) on every page. Add the PDF and
  set `CAPABILITY_STATEMENT_URL` at the top of `js/main.js` to reveal a
  download link after submission — or leave it empty and fulfil requests by
  email/autoresponder.
- [ ] **Honesty/IP note:** on a static site the modal is lead capture, NOT
  access control — anyone with the PDF's URL can open it directly. If real
  restriction matters, deliver the file only via the form backend or an email
  autoresponder (see the `TODO` in `js/main.js`) and don't host it at a
  guessable public path.
- [ ] Optional: have a matching, professionally designed capability statement
  PDF produced from the revised capability-statement content.

## 4. Form endpoints (Formspree) + delivery inbox

- [ ] **The `partnerships@cyclebreakerinitiative.com` inbox must be live** —
  all forms and on-site email links point there now. Create it with the
  domain host before launch or form replies will bounce.
- [ ] Create form(s) at <https://formspree.io> and replace every
  `YOUR_FORM_ID` in the `action` attributes:
  - `index.html` — impact-assessment form + capability modal (2 places)
  - `about.html` — capability modal (1 place)
  - `partner-with-us.html` — organization inquiry + facilitator/volunteer
    forms + capability modal (3 places)
- [ ] In the Formspree dashboard, set the delivery address to
  `partnerships@cyclebreakerinitiative.com` (never a personal Gmail).
- [ ] File uploads on the organization form need a paid Formspree plan.
  If staying free, delete the file field (marked with a comment in
  `partner-with-us.html`).

## 5. Contact details

- [x] ~~Public phone~~ — confirmed as (202) 340-1052 and live site-wide.
- [ ] **Business mailing address** (if CBI wants one published). Add it where the
  `TODO (client): add confirmed mailing address` comments sit — the contact
  list in `index.html` (#impact-assessment section) and the footer Contact
  column on all three pages. Otherwise leave omitted.
- [ ] **Social media URLs.** Uncomment the "Follow" block in each page's footer
  and fill in real profile URLs. Also add a `"sameAs": [...]` array to the
  Organization JSON-LD in `index.html`.

## 6. Business registrations

- [x] ~~NAICS code~~ — 541611 is displayed in the footer Business Information
  block per the capability statement, alongside DC LLC registration and
  active DC Tax Registration.
- [ ] Update the "Currently pursuing" line in the footer as each item lands:
  DC Basic Business License, DC Clean Hands Certification, DC Certified
  Business Enterprise (CBE), SAM.gov registration. Move an item up to a
  plain factual line only once it is actually obtained.
- [ ] **Trademark status:** the footer IP notice uses ™ (claimed marks).
  Only if USPTO federal registration is confirmed may it say "registered"
  or use ® — see the comment above the notice in each footer.

## 7. Featured video

- [ ] Supply a verified video link (e.g. a program recap or a verified news
  segment). Swap instructions are in the HTML comment above the
  "Featured Video" section in `index.html`.
  If no video is ready at launch, delete that whole `<section>` — the page
  reads fine without it.
- [x] ~~Media feature verification~~ — NBC Washington and Capital Area Food
  Bank links were supplied and are now live (framed as founder recognition)
  on `index.html` and `about.html`.
- [ ] **UDC Foundation feature link** — the Make-a-Way Scholarship feature is
  listed without a link; add one to the media list in `about.html` (marked
  with a TODO comment) if a URL exists.

## 7b. Recognition logos (optional upgrade)

- [ ] The "Founder Recognition" strip on `index.html` is intentionally
  **text-only**. Before swapping in organization logos (NBC Washington,
  Capital Area Food Bank, UDC/UDC Foundation, Thomas Edison State University,
  Google), obtain each organization's permission / check its brand guidelines —
  education and certification logos must represent earned credentials only and
  must not imply endorsement. Swap instructions are in the HTML comment above
  the strip.

## 8. Social-share image

- [ ] Replace `assets/og-image.png` (currently an auto-generated placeholder)
  with a branded 1200×630 image. Keep the filename, or update the
  `og:image` / `twitter:image` URLs in all three pages' `<head>`.

## 9. Future impact numbers

- [ ] The "Pilot Outcomes" band on `index.html` shows only the real pilot
  numbers (1 pilot, 100% completion, 2 partner organizations, 5 focus areas).
  As new verified numbers become available, update the `.impact-stat`
  values/labels there. **Do not add estimates or projections** — the honesty
  of this band is the point.

## Integrity reminders (do not undo these)

- No SDVOSB / MBE / Section 508 / FERPA / SOC 2 badges or claims — CBI does
  not currently hold these certifications. (Shanita's National Guard service
  is confirmed in writing and appears in her bio — but "veteran-owned"
  *certifications* like VOSB/SDVOSB remain unheld and must not be displayed
  as badges.)
- Founder recognition (NBC Washington, Capital Area Food Bank, UDC) is framed
  as recognition earned by Shanita — keep it framed that way; it is not a CBI
  client list or endorsement.
- No invented metrics, client counts, or media features.
