# NICE LIFE YACHTING

**Yachting Life. Nice Life!** A developing international yachting website bringing together yacht opportunities, Discover Yachting editorial content and a calendar of boat shows and ocean racing. Inform. Inspire. Enjoy.

The site uses static HTML, CSS and browser JavaScript, with no database, CMS, package installation or runtime dependencies. Calendar cards are generated locally from JSON using Node.js; the resulting HTML is static and is committed alongside the data. The site has not been deployed as part of this work.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `script.js`, `navigation.js` | Homepage, styling, filters, enquiry experience and shared navigation |
| `config.js` | Public, non-secret contact and form-service configuration |
| `calendar.html`, `calendar.css`, `calendar.js` | Calendar page and browser interactions |
| `calendar-events.json`, `build-calendar.cjs`, `calendar-logic.js`, `calendar-logic.test.cjs` | Event data, static generator, date logic and tests |
| `en/discover/`, `editorial.css` | Editorial hub and reviewed article pages |
| `images/` | Original project illustrations; unapproved local photography is ignored and not in the repository |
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
node --test calendar-logic.test.cjs
```

Commit `calendar-events.json` and the generated `calendar.html` together. The check and tests do not verify external event information or form delivery.

## Contact and form: not yet operational

`config.js` is the single place for the **approved public** `contactEmail` and `formspreeFormId`. Both are intentionally empty. The form is disabled by default and says so; with JavaScript disabled it remains disabled. If an email alone is configured, it is shown as a mail link, but the form remains disabled. Never put secrets, private addresses or credentials in this public file. A WhatsApp link should only be added if an approved business number and its ongoing management are available.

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

The original working directory retains the temporary photographs below, but they are **ignored by Git, not displayed and not included in the public repository**. New checkouts do not contain them. The site uses neutral CSS treatments and original illustrations instead. The artwork and favicon are original project graphics, not photographs; their ready status is technical, not approval of the remaining website.

| File | Former placement and purpose | Status |
| --- | --- | --- |
| `images/hero/hero-main.jpg` | Homepage hero, large variant | Temporary photograph; rights unverified |
| `images/hero/hero-main-900.jpg` | Homepage hero, small variant of the same view | Temporary photograph; rights unverified |
| `images/yachts/yacht-motor-01.jpg` | Demonstration motor yacht; homepage design topic; inert listing template | Temporary photograph; rights unverified |
| `images/yachts/yacht-motor-02.jpg` | Demonstration motor yacht | Temporary photograph; rights unverified |
| `images/yachts/yacht-sailing-01.jpg` | Demonstration sailing yacht | Temporary photograph; rights unverified |
| `images/destinations/destination-mediterranean-01.jpg` | Unused; not an appropriate yacht image | Temporary; do not use without checking provenance and suitability |
| `images/destinations/destination-mediterranean-02.jpg` | Homepage acquisition background | Temporary photograph; rights unverified |
| `images/destinations/destination-mediterranean-03.jpg` | Homepage destinations topic | Temporary photograph; rights unverified |
| `images/lifestyle/lifestyle-onboard-01.jpg` | Homepage sailing topic | Temporary photograph; rights unverified |
| `images/details/yacht-interior-01.jpg` | Homepage network section; actually a coastal village, not an interior | Temporary photograph; rights unverified |
| `images/branding/social-sharing.jpg` | Former social preview; 1200 × 630 | Ignored temporary derivative; underlying photo rights unverified |
| `images/branding/favicon.svg` | Browser and tab brand icon | Tracked original project graphic; ready for use |
| `images/calendar/boat-show.svg` | Calendar show cards, yacht examples, boot story and Discover hub | Tracked original generic illustration; not event or listing photography |
| `images/calendar/ocean-racing.svg` | Calendar race cards and hero, yacht example, race story and Discover hub | Tracked original generic illustration; not event or listing photography |

`images/destinations/destination-mediterranean-01.jpg` is unused and is not an appropriate yacht image. The temporary photographs are not verified listing photographs, and some were reused across placements. **Before publishing any of them, independently verify each photograph's provenance and rights, including identifiable vessels, property, people and trademarks, or use approved replacements.** The previous implementation downloaded temporary images from Unsplash URLs; the recorded source IDs for previously used images are `photo-1567899378494-47b22a2ae96a` (hero and copies), `photo-1569263979104-865ab7cd8d13` (motor yacht), `photo-1540946485063-a40da27545f8` (sailing yacht and copy), and `photo-1516483638261-f4dbaf036963` (coastal village and copy). Source URL pattern: `https://images.unsplash.com/<source-id>`. See the [Unsplash licence](https://unsplash.com/license); it does not remove the need to check other rights. Individual photo provenance and rights have not been independently verified here.

`yacht-motor-02.jpg`, `destination-mediterranean-02.jpg` and the large hero are byte-identical; the lifestyle/sailing pair and network/destination pair are also duplicates. Replace each placement intentionally rather than assuming the files are different scenes.

### Photography plan and workflow

1. Prioritise a wide, welcoming hero with clear space for text; then genuine sailing yachts under sail, contemporary motor yachts and catamarans. Photograph real listings specifically, including exterior, deck, cockpit, interiors, details and any features described. Never use a stock image to represent a particular yacht.
2. Build an editorial library of marinas, coastlines, people and life at sea, and close-ups of design and craftsmanship. For calendar and articles, obtain event-specific images only with permission; retain the generic illustrations until then. Capture both landscape and portrait options where possible, and check crops on mobile.
3. Keep originals outside the deployed site. Record photographer, date, source, permission, scope, expiry, required credit and any identifiable people, vessels, property or trademark restrictions in a private rights register. Obtain written permission before publishing; do not assume ownership of a photograph permits every depicted use.
4. Export compressed, colour-correct JPEG/WebP copies, strip unnecessary location and personal metadata, and use descriptive filenames. For the hero, make the same crop in large (approximately 2200 px) and small (approximately 900 px) variants; generate a separate 1200 × 630 social crop. Replace all three to avoid stale mobile/social previews. Other images normally need 1000–1600 px width; avoid upscaling. Keep adequate quality while checking file sizes.
5. After rights approval, replace the homepage's CSS hero, story and network treatments in `index.html` and `styles.css` with approved images, using a responsive hero `srcset` and meaningful alt text for informative photos. Replace demonstration images only with genuine verified opportunities. Add an approved social image and `og:image` metadata to each HTML page; none is currently specified. For event-specific images use the calendar data workflow below; editorial pages contain their own images and captions. The image allowlist in `.gitignore` excludes all new visual files by default: explicitly allow each rights-cleared file there before adding it, then inspect the staged files. Never force-add an unreviewed image.
6. Add accurate captions and required photo credits, verify actual usage rights and vessel identity, then inspect the pages and crops at mobile and desktop sizes, check loading and social previews, and obtain editorial approval before publication.

## Yacht opportunities

The three current cards are clearly identified demonstrations, not available listings. The inert `yacht-listing-template` in `index.html` is the sample structure; it is not a real or published opportunity. It includes a main image, optional gallery, name, builder, model, year, length, other verified specifications, location, authorised price, opportunity type, status, source, verification date and enquiry reference.

When an opportunity is authorised: copy the template's `<article>` into `.listing-grid`; replace every placeholder and the template images with genuine, permission-cleared yacht-specific material; set `data-type` to `motor`, `sailing` or `catamaran`; identify whether it is brokerage or an introduction without implying unauthorised relationships; and give its enquiry link a unique, non-sensitive reference. Remove optional gallery images or specifications that are unavailable. Use “On request” unless price publication is authorised. Display the source only when authorised, or describe it as privately verified while retaining evidence privately. Publish only verified current status and a real `<time datetime="YYYY-MM-DD">` date. Remove the demonstration cards and notice when real opportunities replace them. Reconfirm permissions, details and availability regularly, update or withdraw promptly, and test the reference and real form delivery before accepting enquiries.

## Discover Yachting

The editorial hub is `en/discover/index.html`; it currently links only the two source-linked event previews. Plan future reviewed articles under the same directory, organised editorially around builders and models, design and craftsmanship, yacht types and ownership, destinations and marinas, and life at sea. Boat shows and ocean racing connect through the calendar. No category requires a placeholder page or a CMS.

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

To add or update an event:

1. Check the organiser's current official information, including its edition, dates, venue, country, time zone and any cancellation or postponement. Use `YYYY-MM-DD` for `start`, `end` and `verifiedAt`; update `verifiedAt` only after a real source check. Use `dateConfidence: "provisional"` for unconfirmed dates and explain the uncertainty in `description`. The Genoa 2027 entry is provisional because the organiser's directly accessed site returned a security check, including on 28 December 2026; its indexed organiser result showed the dates. Confirm it directly before publication. Singapore's old 2026 site was replaced by the current official 2027 site on 28 December 2026.
2. Set `category` to `shows` or `racing`; `region` to `northern-europe`, `atlantic-europe`, `mediterranean`, `americas` or `asia-pacific`; and `timeZone` to an IANA zone for the start location. Set `end` to `null` when only a race start is confirmed. Never invent a finish date: the site will show “start date passed — check race status” after the start rather than claiming the race has ended. The date filters use the start date alone for these events. A specified `end` must be the end of the **listed event period**, not an estimated race finish.
3. Give each event a unique lowercase `id`, a concise original description, an HTTPS `officialUrl`, and `relatedArticles: []`. When an editorial page exists, add objects such as `{"title":"Article title","url":"en/discover/article-slug.html"}`; only existing local editorial HTML pages are accepted. Do not create placeholder articles. To replace a card's generic illustration with an approved event photo, add an optional object such as `{"src":"images/calendar/approved-event.jpg","alt":"Describe the event photograph","caption":"Accurate caption. Photo: authorised credit."}` as its `image` property. The file must exist directly in `images/calendar/` and use JPG, JPEG, PNG or WebP; alt text and caption are required. Omit the property to retain the illustration. The event card uses a 16:9 crop.
4. Run `node build-calendar.cjs`, then `node build-calendar.cjs --check` and `node --test calendar-logic.test.cjs` from this directory. Review the rendered page, links, wording and filters locally. Commit the source data and generated HTML together when authorised; do not edit the generated cards directly.

The calendar is **not a live feed**. Assign an editor to review organiser pages at least monthly and shortly before each event, correct postponements and cancellations promptly, and add new editions as organisers confirm them. Each card displays its source-check date; JavaScript flags checks older than 90 days. That warning is not a substitute for editorial review, and visitors should always consult organisers. Statuses describe scheduled local calendar dates only: “scheduled dates passed” is not a claim that an event was held or completed. No event is automatically marked completed; organisers must independently verify actual completion, cancellations and results before editorially reporting them. Related reports and articles must be researched and checked separately.

## Hosting and launch

`CNAME` records the intended apex domain and `robots.txt`, `sitemap.xml`, canonical and Open Graph URLs assume `https://nicelifeyachting.com/`. These are preparation only. This is a separate site repository with `index.html` and assets at its root. GitHub Pages can serve that root from a configured branch or an approved Actions artifact, but nothing should be enabled or published without explicit approval. Confirm the GitHub account, Pages availability and source before proceeding. When using an Actions workflow, configure the custom domain in Pages settings; GitHub ignores the repository's `CNAME` file for Actions deployments.

After publication and DNS changes are explicitly authorised:

1. Confirm domain ownership, existing DNS/hosting, mail records and the chosen GitHub Pages repository/account. Verify the domain in the GitHub account; configure the apex `nicelifeyachting.com` in that Pages site's settings **before** pointing DNS to GitHub. Avoid disturbing other sites and mail.
2. At the DNS provider, after reviewing existing conflicting records, set four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Optionally add all four `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
3. Set `www` CNAME to the chosen owner’s `<username>.github.io` (for example `rubenduijn.github.io` **only if** that owner hosts the Pages site), not the repository path. Do not use wildcard DNS. With both records correctly configured and the apex set as custom domain, GitHub Pages should redirect `www` to the apex.
4. Wait for DNS and the certificate to provision, enable **Enforce HTTPS**, and verify both hostnames, redirects, certificate, assets, canonical tags, `robots.txt`, `sitemap.xml`, and social preview on the live site. GitHub notes propagation and HTTPS availability can take up to 24 hours. An existing `CNAME` file alone does not set up hosting, DNS or TLS.
5. Verify the real enquiry pipeline, photography rights, approved Open Graph image, privacy notice, approved contact details and any real listings before launch. Do not submit a sitemap for indexing until the live site is ready.

Official references: [custom domains and DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), [publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
