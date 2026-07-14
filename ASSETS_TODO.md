# ASSETS_TODO — everything to supply or replace before launch

Each item below is a placeholder somewhere in the code. The site works
today with the placeholders, but launch is not complete until this list is done.

## 1. Logo and favicon

- [ ] **Official CBI logo** (SVG or PNG, transparent background).
  Replace `assets/logo-placeholder.svg`. If the filename changes, update the
  `<img src="assets/logo-placeholder.svg">` in the header **and** footer of
  `index.html`, `about.html`, `partner-with-us.html`, and the `"logo"` URL
  in the JSON-LD block near the top of `index.html`.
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

## 3. Capability Statement PDF

- [ ] Add the PDF to `assets/` (e.g. `assets/cbi-capability-statement.pdf`),
  then set `CAPABILITY_STATEMENT_URL` at the top of `js/main.js` to that path.
  Until then, "Download Capability Statement" buttons open a pre-written
  email request instead of a dead link.

## 4. Form endpoints (Formspree)

- [ ] Create form(s) at <https://formspree.io> and replace every
  `YOUR_FORM_ID` in the `action` attributes:
  - `index.html` — discovery consultation form (1 place)
  - `partner-with-us.html` — organization inquiry + facilitator/volunteer forms (2 places)
- [ ] File uploads on the organization form need a paid Formspree plan.
  If staying free, delete the file field (marked with a comment in
  `partner-with-us.html`).

## 5. Contact details

- [ ] **Business mailing address** (if CBI wants one published). Add it where the
  `TODO (client): add confirmed mailing address` comments sit — the contact
  list in `index.html` (#consultation section) and the footer Contact column
  on all three pages. Otherwise leave omitted.
- [ ] **Social media URLs.** Uncomment the "Follow" block in each page's footer
  and fill in real profile URLs. Also add a `"sameAs": [...]` array to the
  Organization JSON-LD in `index.html`.

## 6. NAICS / PSC codes — only if confirmed

- [ ] Confirm whether CBI is registered in SAM.gov and under which NAICS codes.
  **Only if confirmed**, uncomment the "Registered NAICS codes" block in the
  footer of each page and list the actual registered codes.
  If not registered, leave the block commented out — do not list codes
  (and never present them as certifications or badges).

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
