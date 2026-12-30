# NICE LIFE YACHTING

**Yachting Life. Nice Life!** A developing international yachting website bringing together yacht opportunities, Discover Yachting editorial content and a calendar of boat shows and ocean racing. Inform. Inspire. Enjoy.

The site uses static HTML, CSS and browser JavaScript, with no database, CMS, package installation or runtime dependencies. Calendar cards are generated locally from JSON using Node.js; the resulting HTML is static and is committed alongside the data. The site has not been deployed as part of this work.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `script.js`, `navigation.js` | Homepage, styling, filters, enquiry experience and shared navigation |
| `config.js`, `image-slots.js`, `image-slots.test.cjs` | Public contact configuration and optional homepage photography slots |
| `calendar.html`, `calendar.css`, `calendar.js` | Calendar page and browser interactions |
| `calendar-events.json`, `build-calendar.cjs`, `calendar-logic.js`, `calendar-logic.test.cjs` | Event data, static generator, date logic and tests |
| `calendar-image-slots.json` | Four reusable generic illustration categories with existing SVG fallbacks |
| `en/discover/`, `editorial.css` | Editorial hub and reviewed article pages |
| `docs/editorial-launch-plan.md`, `editorial.test.cjs` | Researched launch collection, templates, prompts and navigation/contact regression checks |
| `images/` | Curated image library; 21 used approved AI assets included for launch, unused images and source backups ignored |
| `docs/image-inventory.csv` | Image names, dimensions, visual description, intended placement and review status |
| `CNAME`, `robots.txt`, `sitemap.xml` | Prepared domain and search metadata, not a deployment |

Yacht opportunities currently use clearly labelled demonstration cards and an inert HTML template, not a listing database. The enquiry form is disabled pending configuration; see the launch requirements below.

## Local preview

From this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://localhost:4173/`. HTML, CSS and JavaScript are maintained directly. Google Fonts are requested from Google; visitors' browsers therefore contact Google. System-font fallbacks work if fonts are unavailable. Review this external request for privacy compliance or self-host appropriately licensed fonts before publication.

## Build and test

With Node.js 18 or newer, from this directory:

```sh
node build-calendar.cjs          # regenerate cards after changing event data
node build-calendar.cjs --check  # verify generated HTML matches the data
node --test calendar-logic.test.cjs image-slots.test.cjs editorial.test.cjs
```

Commit `calendar-events.json` and the generated `calendar.html` together. The check and tests do not verify external event information or form delivery.

## Contact email available; form not yet operational

`config.js` contains the **approved public** `contactEmail`, now `nicelifeyachting@gmail.com`, and an intentionally empty `formspreeFormId`. The email is visible as a `mailto:` link in Contact and all five page footers, with static HTML fallbacks that also work without JavaScript. Keep those fallbacks consistent with the configuration. The form remains disabled and explicitly says so. No submission or inbox-delivery test has been performed; a mail link opens a visitor's mail client, not a verified delivery pipeline. Never put secrets, private addresses or credentials in this public file. A WhatsApp link should only be added if an approved business number and its ongoing management are available.

The prepared integration uses [Formspree](https://formspree.io/) as an optional hosted form endpoint: it does not require a server, but requires an account, an approved receiving email and a form ID. Check the provider's current plan, quotas, terms, privacy, data location, retention, spam protections and any costs before choosing it. No account has been created. To configure it after approval:

1. Create a form in Formspree and configure and verify the authorised recipient there. Copy its public form ID from the endpoint `https://formspree.io/f/FORM_ID`.
2. Set `formspreeFormId` to that ID in `config.js` and set `contactEmail` only if approved for public display. Do not enter a password or API secret.
3. Configure and review the provider's spam filtering. The form includes Formspree's `_gotcha` honeypot, a limited supplementary control, not a guarantee against spam. Client-side checks are not server-side security or rate limiting.
4. Before launch, prepare a real privacy notice covering the controller, contact, purposes, lawful basis, Formspree as processor, international transfers where applicable, retention, and data-subject rights. Review the provider agreement and applicable privacy requirements. The short form notice is not a complete privacy policy.
5. After obtaining permission to send test messages, test a real submission to the approved recipient, check the provider dashboard **and the recipient inbox**, including spam folders; also test validation, failure, quotas and mobile use. HTTP acceptance alone does not prove email delivery.

On a successful HTTP response, the site reports acceptance by the form service, not confirmed inbox delivery. On a network/service failure it retains the entered content and displays an error. Service-side filtering, inbox delivery, availability and privacy compliance have not been independently verified. An appropriately configured alternative form service can be integrated later if Formspree is unsuitable.

The form offers general, buying, selling/introduction, partnership and editorial/event subjects, plus an optional editable yacht, article or event reference. Article and calendar links prefill the subject and reference when JavaScript is enabled. A future yacht link can use `index.html?subject=Buying%20a%20yacht&reference=REFERENCE#contact`; URL-encode the subject and a non-sensitive reference, and use one of the form's exact subject options. The fields are submitted with the enquiry; visitors may edit them. Do not put personal or confidential information in URLs. Without JavaScript, the visitor can enter a reference manually, but the form cannot submit. After a successful service response the form resets, including its reference.

## Photography

### Inventory

The image files described in [`docs/image-inventory.csv`](docs/image-inventory.csv) are project copies. Following the owner's launch approval, `.gitignore` explicitly allows the **21 used approved AI images** into the launch commit. The four unused images and three original-quality calendar backups remain local and ignored. The original generic event SVGs remain in `images/calendar/`; they are not event photographs.

The local homepage now uses the selected `images/hero/nly-hero-sail-black.jpg` hero plus configured images for destinations, yacht design/craftsmanship, sailing and the network section. All configured images have descriptive alternative text and use the existing responsive slot loader; below-the-fold slots are lazy-loaded, while the hero is high-priority. The hero uses the same original 1344 × 756 image on desktop and mobile, with a mobile-specific CSS focal crop. No image was resized, recompressed or converted.

The owner approved the generated image library for illustrative and editorial brand use. These are not genuine photographs: do not present them as actual yachts for sale, verified locations, real people or official boat-show/race coverage. All five page footers carry the same discreet AI-image disclosure; visible image-specific AI notices have been removed from heroes, articles, calendar events and other sections. The sale-section notice identifies illustrative demonstration images, not actual yachts offered; card headings say “Demonstration 01–03”. Our Network displays the complete branded yacht in a centred 16:9 frame with `object-fit: contain`, without clipping the lettering or distorting the image. Calendar categories appear in the card content, not as badges on the image. Keep photographs free of dark tags and badge overlays; retain necessary information outside their frames. Existing hero headlines and readability gradients remain unchanged. Image alt text and internal provenance remain intact. The calendar generator retains captions/credits for actual authorised event photographs, but does not display generic illustration captions. Event dates, source checks, warnings and links are unaffected.

Headers use only the two-line name, with NICE LIFE in white and the YACHTING subtitle enlarged to 13 px desktop / 11 px mobile in champagne gold (`#d4c39f`). No monogram, initials or symbol appears beside the name. Header heights remain 82 px desktop and 72 px mobile; the existing footer wordmark styling is unchanged.

The inventory records incoming and current filenames, dimensions, subject, asset type, suggested use and status. Approved entries mean approved for illustrative/editorial use only, not factual reference material. Removed duplicate, unreferenced and rights-unverified project copies are recorded for traceability; their original Downloads files were not changed. The directories `hero/`, `yachts/`, `destinations/`, `lifestyle/`, `details/`, `interiors/` and `calendar/` group the retained library. Original-quality calendar sources are protected in `images/calendar/backups/`.

The complete [image utilisation review](docs/image-utilisation-review.md) records the current assignments and deliberately unchanged locations. Of 25 active AI images, 21 are used and four reserved. The project also contains three protected source backups and three retained SVG assets. Our Network uses the branded blue motor yacht. Discover includes clearly disclosed builder/model category imagery, interiors, marina life and life aboard; no AI image depicts a named model or authentic announcement. Ten calendar variations complement the three primary category images, eliminating adjacent repeats in the full calendar and full category views. The banner also uses generic artwork. The CSV includes actual visible locations, used/reserved flags and all project image files; inactive templates are excluded from visible use.

### Photography plan and workflow

1. Prioritise a wide, welcoming hero with clear space for text; then genuine sailing yachts under sail, contemporary motor yachts and catamarans. Photograph real listings specifically, including exterior, deck, cockpit, interiors, details and any features described. Never use a stock image to represent a particular yacht.
2. Build an editorial library of marinas, coastlines, people and life at sea, and close-ups of design and craftsmanship. For calendar and articles, obtain event-specific images only with permission; retain the generic illustrations until then. Capture both landscape and portrait options where possible, and check crops on mobile.
3. Keep originals outside the deployed site. Record photographer, date, source, permission, scope, expiry, required credit and any identifiable people, vessels, property or trademark restrictions in a private rights register. Obtain written permission before publishing; do not assume ownership of a photograph permits every depicted use.
4. Export compressed, colour-correct JPEG/WebP copies, strip unnecessary location and personal metadata, and use descriptive filenames. For the hero, prepare a wide desktop composition and a separate portrait mobile composition, each in appropriate responsive sizes; create a separate 1200 × 630 social crop. Other images normally need 1000–1600 px width; avoid upscaling. Keep adequate quality while checking file sizes.
5. Homepage image slots are configured locally; their existing CSS gradients remain the fallback if an image fails. Clearly labelled demonstration listings may use approved illustrations; actual listings require genuine, verified yacht-specific photographs. Homepage Open Graph and Twitter large-image metadata reuse `https://nicelifeyachting.com/images/hero/nly-hero-sail-black.jpg` at its original 1344 × 756 dimensions, without resizing or distortion. WhatsApp may cache earlier previews; metadata verification does not guarantee an immediate refresh in the app. For event-specific images use the calendar data workflow below; keep generic illustrations until authentic, relevant and appropriately credited event photography is available. The image allowlist in `.gitignore` excludes local visual files by default; explicitly allow each rights-cleared file there before adding it, then inspect the staged files. Never force-add an unreviewed image.
6. Add accurate captions and required photo credits, verify actual usage rights and vessel identity, then inspect the pages and crops at mobile and desktop sizes, check loading and social previews, and obtain editorial approval before publication.

### Homepage image slots

All five approved homepage images are present directly in `index.html`, including their `src`, `srcset`, dimensions and descriptive alt text, so they render without JavaScript. `config.js` retains matching image settings for progressive enhancement; keep both files consistent when changing an assignment. The hero uses the same local 1344 × 756 image for desktop and mobile; CSS adjusts its mobile focal crop without modifying the source. The slot loader accepts responsive `srcset` candidates with matching source widths and descriptive alt text. For a future approved hero with separate desktop/mobile compositions, use a structure such as:

```js
hero: {
  alt: "Describe the approved photograph accurately",
  desktop: [
    { src: "images/hero/hero-sailing-yacht-desktop-1200.webp", width: 1200 },
    { src: "images/hero/hero-sailing-yacht-desktop-2400.webp", width: 2400 }
  ],
  mobile: [
    { src: "images/hero/hero-sailing-yacht-mobile-480.webp", width: 480 },
    { src: "images/hero/hero-sailing-yacht-mobile-900.webp", width: 900 }
  ]
}
```

These are example paths, not supplied files. Width descriptors must match the actual image widths, and every listed file must exist. Use the same `alt` and `desktop` structure for `destinations`, `craftsmanship`, `sailing` and `network`; their `mobile` field is not used. Only local `images/` JPG, JPEG, PNG or WebP filenames using letters, numbers, underscores, hyphens and subfolders are accepted. Each image needs a meaningful description. A `null` setting leaves the static HTML image unchanged; to deliberately return a slot to a gradient, also remove its HTML image sources.

The hero selects its mobile composition at 560 px and below, uses `srcset` and `sizes`, and is discoverable at high priority directly from HTML. Other homepage images use responsive widths and lazy loading. Images are not hidden pending JavaScript initialization; existing gradients remain underneath as fallbacks, and the loader logs loading failures and hides failed images. Already-cached images are handled immediately. The prior port-4173 preview reproduced stale cached configuration with four `null` slots; versioned CSS/config/loader references refresh those assets. Increment the reference version when changing these assets and reload the local page. Test actual rendered images and crops, not just configuration or path checks.

## Yacht opportunities

The three current cards are clearly identified demonstrations, not available listings. The inert `yacht-listing-template` in `index.html` is the sample structure; it is not a real or published opportunity. It includes a main image, optional gallery, name, builder, model, year, length, other verified specifications, location, authorised price, opportunity type, status, source, verification date and enquiry reference.

When an opportunity is authorised: copy the template's `<article>` into `.listing-grid`; replace every placeholder and the template images with genuine, permission-cleared yacht-specific material; set `data-type` to `motor`, `sailing` or `catamaran`; identify whether it is brokerage or an introduction without implying unauthorised relationships; and give its enquiry link a unique, non-sensitive reference. Remove optional gallery images or specifications that are unavailable. Use “On request” unless price publication is authorised. Display the source only when authorised, or describe it as privately verified while retaining evidence privately. Publish only verified current status and a real `<time datetime="YYYY-MM-DD">` date. Remove the demonstration cards and notice when real opportunities replace them. Reconfirm permissions, details and availability regularly, update or withdraw promptly, and test the reference and real form delivery before accepting enquiries.

## Discover Yachting

The editorial hub is `en/discover/index.html`, organised into six topic anchors: Yacht Brands & Builders, Yacht Models, Design & Innovation, Yachting News, Boat Shows & Events, and Sailing & Ocean Racing. It contains five expandable, source-linked builder briefs (Wally, Nautor Swan, Oyster Yachts, Sanlorenzo and Beneteau), five published-specification model briefs, three explicitly dated source-archive notes and the two existing event previews. Briefs are not long-form reviews or independent sea trials; proposed analysis and historical announcements are labelled separately. No current late-December news is fabricated, and no generic AI image represents a named builder/model.

The [editorial launch plan](docs/editorial-launch-plan.md) records five profile plans, five model features, five researched news/analysis topics, primary sources, remaining research, standards and four unexecuted Nano Banana category prompts. Wally's directly fetched pages were unavailable; its briefs transparently identify indexed official-source verification, and a full feature requires a directly readable technical dossier. The hub's inert `yacht-model-article-template` provides the reusable article body; it is not a published page. Native topic links and expandable briefs work without JavaScript. Preserve the current visual language and create standalone articles only when substantive reviewed content is ready.

For each article, copy an existing article page as the reusable layout, give it a descriptive slug and replace **all** inherited content. Include: a headline and introduction; substantive reviewed text under clear headings; approved photography with descriptive alt text, accurate `<figcaption>` and credit; named sources and links; publication or factual review date; a unique `<title>`, description, canonical and Open Graph title, description, URL and appropriate image; relevant existing related stories; and an optional contextual yacht enquiry. A minimal image pattern is:

```html
<figure>
  <img src="../../images/details/approved-photo.jpg" alt="Describe the photograph" loading="lazy">
  <figcaption>Accurate caption. Photo: authorised credit.</figcaption>
</figure>
```

Replace the example path and text with approved material; it is not a published article. Link only completed stories from the hub, add them to `sitemap.xml`, and connect relevant events via `relatedArticles`. For an enquiry, use the contextual link pattern above with an appropriate subject and public reference. Keep original language and translation metadata accurate. Do not imply brand partnerships. Recheck event previews before publication and after the event; update or archive them rather than presenting past previews as current.

## Yachting calendar

The static `calendar.html` page is linked from the main navigation and Discover Yachting. The editable source of truth is `calendar-events.json`; its generated event cards are also present in the HTML, so visitors and search engines can see them without JavaScript. JavaScript adds date, category and region filters and date-based statuses. The two illustrations in `images/calendar/` are original generic visuals, not event photographs. Use only original or appropriately licensed photos if replacing them.

`calendar-image-slots.json` defines reusable `boat-shows`, `ocean-racing`, `regattas` and `yacht-launches` illustration slots. The generator consumes this file. Optional event `illustrationCategory` selects a generic slot without changing the `shows`/`racing` filter schema. Approved raster illustrations require an existing local file, descriptive `alt` and an explicit illustrative `caption`. The event-specific `image` object still takes precedence and is reserved for authentic, authorised and credited event photography. Prompts and integration instructions are in the editorial launch plan.

The three supplied JPEG defaults are `nly-calendar-boat-shows.jpeg`, `nly-calendar-ocean-racing.jpeg` and `nly-calendar-regattas.jpeg`. All are 1344 x 756, 16:9, with descriptive alt text and visible AI/non-event disclosures. Their incoming names were `images/hero/1.JPEG`, `2.JPEG` and `3.JPEG`, respectively. Original-quality project copies are preserved under `images/calendar/backups/`; delivery JPEGs were modestly compressed without resizing in the earlier task. The current variation assignments leave six show cards, three offshore cards and Admiral's Cup on those primary defaults; ten other cards use contextual library illustrations. The calendar banner uses the regatta artwork. SVGs remain untouched for inactive templates and the unused launch slot. Used raster assets are now explicitly included for launch; unused images and backups remain Git-ignored. No Downloads originals were touched.

For a generic variation, use the optional event `illustration` object with `src`, meaningful `alt` and a caption containing `AI-generated` and an explicit non-event disclaimer. Only existing lowercase NLY raster files directly under the established subject folders are accepted. This does not change the event's factual category or any dates. Selection order is authorised event `image`, explicit generic `illustration`, then `illustrationCategory`/category default. Do not place AI imagery in `image`, which is reserved for authentic event photography. Keep assignments stable when visitors filter the calendar. Rebuild the HTML and review adjacent cards in chronological and category views.

To add or update an event:

1. Check the organiser's current official information, including its edition, dates, venue, country, time zone and any cancellation or postponement. Use `YYYY-MM-DD` for `start`, `end` and `verifiedAt`; update `verifiedAt` only after a real source check. Use `dateConfidence: "provisional"` for unconfirmed dates and explain the uncertainty in `description`. The Genoa 2027 entry is provisional because the organiser's directly accessed site returned a security check, including on 28 December 2026; its indexed organiser result showed the dates. Confirm it directly before publication. Singapore's old 2026 site was replaced by the current official 2027 site on 28 December 2026.
2. Set `category` to `shows` or `racing`; `region` to `northern-europe`, `atlantic-europe`, `mediterranean`, `americas` or `asia-pacific`; and `timeZone` to an IANA zone for the start location. Set `end` to `null` when only a race start is confirmed. Never invent a finish date: the site will show “start date passed — check race status” after the start rather than claiming the race has ended. The date filters use the start date alone for these events. A specified `end` must be the end of the **listed event period**, not an estimated race finish.
3. Give each event a unique lowercase `id`, a concise original description, an HTTPS `officialUrl`, and `relatedArticles: []`. When an editorial page exists, add objects such as `{"title":"Article title","url":"en/discover/article-slug.html"}`; only existing local editorial HTML pages are accepted. Do not create placeholder articles. To replace a card's generic illustration with an approved event photo, add an optional object such as `{"src":"images/calendar/approved-event.jpg","alt":"Describe the event photograph","caption":"Accurate caption. Photo: authorised credit."}` as its `image` property. The file must exist directly in `images/calendar/` and use JPG, JPEG, PNG or WebP; alt text and caption are required. Omit the property to retain the illustration. The event card uses a 16:9 crop.
4. Run `node build-calendar.cjs`, then `node build-calendar.cjs --check` and `node --test calendar-logic.test.cjs` from this directory. Review the rendered page, links, wording and filters locally. Commit the source data and generated HTML together when authorised; do not edit the generated cards directly.

The calendar is **not a live feed**. Assign an editor to review organiser pages at least monthly and shortly before each event, correct postponements and cancellations promptly, and add new editions as organisers confirm them. Each card displays its source-check date; JavaScript flags checks older than 90 days. That warning is not a substitute for editorial review, and visitors should always consult organisers. Statuses describe scheduled local calendar dates only: “scheduled dates passed” is not a claim that an event was held or completed. No event is automatically marked completed; organisers must independently verify actual completion, cancellations and results before editorially reporting them. Related reports and articles must be researched and checked separately.

## Hosting and launch

### First public version

The current site is intended to launch as an illustrative editorial website with email contact. Real photography, a submitting enquiry form and further editorial expansion are optional future improvements, not launch requirements or dated commitments. The form is visibly unavailable and disabled; mailto links are present on all five pages. Demonstration opportunities remain clearly marked in their headings and section notice, and are not actual sale offers. Their images are unbranded; NLY-branded yachts are not used in sale demonstrations. The blue brand yacht remains in Our Network. A single discreet footer disclosure appears on every page rather than repeated generic image labels.

The calendar hero uses full-section cover artwork and a readability gradient, with centred desktop and 62% tablet/mobile focal crops. The branding/disclosure follow-up passes all 22 tests, including the new five-page footer/header regression. All 20 official event links were reachable (Venice required browser verification because curl received 403). Responsive review covers desktop, tablet and mobile. This is local readiness, not certification of a live deployment or every current organiser fact.

The owner has authorised the launch commit and push to `RubenDuijn/NiceLifeYachting`, branch `main`. All 21 used AI assets are now individually allowed for inclusion. Unused originals, source backups and local development files remain excluded. Preserve the disabled form unless an actual delivery integration is separately approved and tested.

Deployment inspection on 30 December 2026 found no configured GitHub Pages site (authenticated Pages API returned 404), no Actions workflows and no repository deployments. The intended domain currently resolves to `3.33.130.190` and `15.197.148.33` and serves a parking page, not this website. Valid HTTPS on that parking page does not verify the approved site.

Publication therefore requires a hosting decision and configuration. One possible existing-repository route is GitHub Pages with branch `main` and folder `/ (root)`, followed by domain ownership verification, custom-domain setup, DNS routing and HTTPS provisioning. These are not already configured and have not been enabled or changed. Do not assume the parking records can be replaced without confirming domain control and existing services. After the approved hosting is configured, verify all five live pages, images, links, contact and mobile layouts over HTTPS.

### Hosting reference — only after separate authorisation

`CNAME` records the intended apex domain and `robots.txt`, `sitemap.xml`, canonical and Open Graph URLs assume `https://nicelifeyachting.com/`. These are preparation only. This is a separate site repository with `index.html` and assets at its root. GitHub Pages can serve that root from a configured branch or an approved Actions artifact, but nothing should be enabled or published without explicit approval. Confirm the GitHub account, Pages availability and source before proceeding. When using an Actions workflow, configure the custom domain in Pages settings; GitHub ignores the repository's `CNAME` file for Actions deployments.

After publication and DNS changes are explicitly authorised:

1. Confirm domain ownership, existing DNS/hosting, mail records and the chosen GitHub Pages repository/account. Verify the domain in the GitHub account; configure the apex `nicelifeyachting.com` in that Pages site's settings **before** pointing DNS to GitHub. Avoid disturbing other sites and mail.
2. At the DNS provider, after reviewing existing conflicting records, set four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Optionally add all four `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
3. Set `www` CNAME to the chosen owner’s `<username>.github.io` (for example `rubenduijn.github.io` **only if** that owner hosts the Pages site), not the repository path. Do not use wildcard DNS. With both records correctly configured and the apex set as custom domain, GitHub Pages should redirect `www` to the apex.
4. Wait for DNS and the certificate to provision, enable **Enforce HTTPS**, and verify both hostnames, redirects, certificate, assets, canonical tags, `robots.txt`, `sitemap.xml`, and social preview on the live site. GitHub notes propagation and HTTPS availability can take up to 24 hours. An existing `CNAME` file alone does not set up hosting, DNS or TLS.
5. For the first email-only version, verify the visible contact address, correct mailto links, unavailable form notice, image disclosures and demonstration/non-sale wording. An operational form, real listings and dedicated Open Graph artwork are not required. Before later enabling those features, verify their delivery, permissions, privacy handling and factual details. Do not submit a sitemap for indexing until the live site is ready.

Official references: [custom domains and DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), [publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
