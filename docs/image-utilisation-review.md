# NICE LIFE YACHTING image utilisation review

## Current visual implementation — 30 December 2026

All 31 project image files were inventoried: 25 distinct active AI illustrations,
three original-quality calendar backups and three existing SVG assets.
The 25 active compositions were visually reviewed. **21 are used and four are
reserved.** No image was generated, purchased, modified, moved or deleted in
this pass. Source quality and original Downloads files remain untouched.

### Current image-to-location assignments

All filenames below retain their existing NLY prefix and original format.
The [CSV inventory](image-inventory.csv) records full paths, dimensions, original
names and individual HTML locations, excluding inert templates
from the visible-use count.

| Filename | Visible location(s) |
| --- | --- |
| `nly-hero-sail-black.jpg` | Homepage hero, unchanged |
| `nly-hero-motor-blue.jpg` | Homepage Our Network; complete 16:9 composition with centred contain fitting, preserving yacht and lettering |
| `nly-hero-motor-white.jpg` | Southampton calendar card only; never a demonstration sale listing |
| `nly-dark-sailed-yacht-at-sea.jpeg` | Demonstration sailing listing 02; Vendée Globe calendar card |
| `nly-white-motor-yacht-coastal-bay.jpeg` | Unbranded demonstration motor listing 01; Miami calendar card |
| `nly-sailing-yacht-turquoise-bay.jpeg` | Homepage destinations, unchanged |
| `nly-yacht-helm-navigation-detail.jpeg` | Homepage yachts/design; METSTRADE equipment-themed calendar card |
| `nly-white-sailed-yacht-underway.jpeg` | Homepage sailing, unchanged |
| `nly-couple-sailing-cockpit.jpeg` | Discover banner, unchanged |
| `nly-black-sailing-yacht-at-sea.jpeg` | Discover builder-category figure, explicitly not a named builder's yacht |
| `nly-sailing-yacht-golden-hour.jpeg` | Discover model-category figure, explicitly not any named model |
| `nly-yacht-salon-sea-view.jpeg` | Unbranded interior for demonstration motor listing 03; Discover space/systems design card; Venice design-themed calendar card |
| `nly-mediterranean-marina-waterfront.jpeg` | Discover visit-planning card; Singapore and Vilamoura calendar cards |
| `nly-yachting-dinner-at-sea.jpeg` | Discover life-aboard/sailing card |
| `nly-mediterranean-sailing-yacht.jpeg` | Genoa calendar card |
| `nly-offshore-sailing-crew-heavy-weather.jpeg` | Sydney Hobart calendar card |
| `nly-offshore-sailing-yacht-spray.jpeg` | Fastnet calendar card; Ocean Race article body |
| `nly-yacht-salon-wide.jpeg` | boot article body, unchanged |
| `nly-calendar-boat-shows.jpeg` | boot, Palm Beach, Palma, Cannes, Monaco and Fort Lauderdale cards; boot preview and sidebar |
| `nly-calendar-ocean-racing.jpeg` | Route du Rhum, Ocean Race and Transat Café L'Or cards; Ocean Race preview and sidebar |
| `nly-calendar-regattas.jpeg` | Calendar banner and Admiral's Cup card |

The primary category images remain the shared defaults. Ten explicitly assigned
generic variations add variety without changing factual event content or filter
categories. There are no adjacent repeated images in the complete chronological
calendar or in either full category view. Narrow custom filters may still bring
reused images together; stable, relevant assignments are preferable to changing
an event's artwork whenever filters change.

Listings retain their non-sale notice and unverified specification placeholders.
The latest branding refinement replaces repetitive **Illustrative image** labels
with one discreet, identical AI-image disclosure in each of the five footers.
The sale-section notice explicitly describes illustrative images,
not photographs of actual yachts offered, and card headings identify
**Demonstration 01–03**. Our Network has no generic caption below its image.
Calendar categories appear as elegant text in the card body, not
black image badges. All 27 dark image tags/badges have been removed while keeping
their information. Existing hero headlines and readability gradients remain
unchanged, as do the already-external editorial captions. No yacht is offered
for sale. Calendar variations
are recorded as `illustration`, not the `image` property reserved for genuine,
authorised event photography. Each has meaningful alt text and an explicit
generic AI/non-event caption. Neither visitors, venues, equipment, competing
crews nor real yachts are authenticated by these illustrations.

New contextual figures use responsive 16:9 cover crops. Original 3:2 lifestyle
artwork is cropped in CSS, not resized or stretched. Listings preserve their
existing 4:3 desktop / 16:11 mobile frames. The calendar banner now fills the
entire hero with the regatta image, using cover crops and a readability gradient,
plus the existing generic-artwork note. Desktop uses a centred crop; tablet and
mobile use a 62% horizontal focal point. Typography is unchanged. Supporting images use
lazy loading and asynchronous decoding; the selected homepage hero remains
high-priority. Versioned stylesheet and configuration references avoid stale
local-cache assignments.

### Reserved images

| Filename | Reason / future context |
| --- | --- |
| `nly-dark-sailing-yacht-sunset.jpeg` | Suitable future sailing feature or alternate banner; another similar sailing composition is unnecessary now |
| `nly-sailing-yacht-coastal-cove.jpeg` | Suitable anchorage/destination editorial; existing destination imagery already covers the current content |
| `nly-sailing-yacht-rocky-turquoise-cove.jpeg` | Suitable aerial anchorage editorial; do not add another similar cove solely to consume an asset |
| `nly-branded-sailing-yacht-under-sail.jpeg` | Reserved brand illustration; secondary model-like lettering could create a misleading yacht identity |

These are not rejected. All remain available at original quality.

### Deliberately unillustrated or inactive locations

- Individual builder/model briefs: contextual category images now precede them,
  but exact Wally, Swan, Oyster, Sanlorenzo and Beneteau depictions require
  correctly identified, authorised photographs. Generic AI yachts are not
  presented as those builders' actual products.
- Source-archive news and the Elium materials note: remain text-led. The library
  contains no actual shipyard, named launch or resin-production imagery, and
  generic yacht pictures would not substantiate these announcements.
- Inert listing template/gallery: existing SVG examples are not rendered.
  Future actual listings require photographs of the exact authorised yacht.
- Unused yacht-launch category: no launch event currently needs it; its existing
  SVG fallback remains.
- Catamaran filter: has no demonstration listing and shows the existing empty
  message. No catamaran image or listing is invented.
- Introduction, acquisition invitation, contact, footer and article title
  banners: intentional typography/brand backgrounds, not unfilled image slots.
- Social sharing: homepage metadata now reuses the existing Sail Black hero at
  its original 1344 × 756 dimensions; no separate image was created.

There are no remaining visible SVG image placeholders. Existing fallback
gradients remain beneath loaded images for resilience, not as substitutes for
assigned artwork. No new public page, section or listing was introduced.

### Validation

- `node --test calendar-logic.test.cjs image-slots.test.cjs editorial.test.cjs`:
  21 tests passed, including the external-label/image-only-frame regression.
- `node build-calendar.cjs --check`: all 20 event cards current.
- Regression checks cover local paths, AI disclosures, illustrative listing
  labels, source precedence, invalid/missing illustration rejection and adjacent
  calendar repetition.
- At the earlier local review, all raster assets and protected backups remained
  Git-ignored. The subsequent approved launch packaging below includes the 21
  used images while keeping unused assets and backups excluded.
- Browser review covered all five pages at 1440, 768, 375 and 320 px. Scrolling
  triggered lazy loading normally; every visible image decoded successfully.
  No broken images, stretched 16:9 frames, horizontal overflow, visible SVG
  placeholders, console/page errors or failed image responses were found.
- Calendar filters returned 13 show cards, seven racing cards and 20 total;
  the two already-passed race starts and empty scheduled-past view remained
  correct for the review date. Full-category views had no adjacent repeats.
- The clean-image refinement was rechecked on all five pages at 1440, 768 and
  375 px: all listing/network disclosures and 20 calendar category labels are
  outside their images, with transparent backgrounds and normal document flow.
  Listing and calendar screenshots confirmed clean photographs and tidy spacing.
- No commit, push, publication, deployment, DNS, hosting or paid service changes.

### Approved launch packaging — 30 December 2026

The subsequent branding follow-up keeps NICE LIFE white and enlarges YACHTING
to 13 px desktop / 11 px mobile in champagne gold, without a symbol or monogram.
Header heights remain 82/72 px. The complete blue yacht and full-width calendar
hero are retained. Generic image labels are consolidated into all-five-footer
disclosures. The later footer-only refinement removes visible image-specific
AI notices from all heroes, articles and events, while preserving informative
caption text, accessibility descriptions and internal provenance. Actual photo
credits and factual event information remain. The sale
notice and demonstration headings preserve the distinction from actual offers.
The follow-up passes 22 automated tests and 25 five-page responsive checks at
1440, 1024, 768, 375 and 320 px, without broken images, overflow or browser errors.
Mobile navigation, listing/calendar filters and article/event enquiry prefill
passed. The form remains disabled; no message was submitted. All 20 organiser
links were reachable, with Venice verified in-browser after curl returned 403.
Deployment settings are unchanged.

The owner subsequently authorised committing and pushing the first version.
This supersedes the earlier local-only/Git-ignored safeguards recorded below.
The 21 used approved AI assets are individually allowlisted in `.gitignore`;
the four unused images and three original-quality backups remain excluded.
No original image was modified, resized or deleted.

Our Network no longer uses fixed 620/450/360 px heights or a horizontal cover
crop. Its centred 16:9 contain frame displays the entire yacht and NICE LIFE
lettering. The figure is vertically centred beside the desktop copy; mobile
retains the existing stacked layout. Geometry checks passed at 1440, 768, 375
and 320 px without clipping, stretching or horizontal overflow.

Authenticated deployment inspection found no Pages site, Actions workflow or
repository deployment. The intended domain is currently parked. Hosting/domain
configuration and verification of the actual live website remain outstanding;
no hosting or DNS settings were changed.

### First-launch readiness

The branded blue motor yacht remains in Our Network. All three demonstration
cards now use reviewed unbranded illustrations; no NLY-branded vessel is
presented as an actual sale listing. The first motor card uses the coastal yacht
and the third uses an interior to avoid duplicating the same exterior.

The full-width calendar image was measured against the complete hero rectangle
at 1440, 768, 375 and 320 px: image-container edges and dimensions match, with
`object-fit: cover`, successful loading and no horizontal overflow. The five
pages passed responsive image, disclosure, email and no-badge checks at those
widths. The existing automated suite passes 21 tests.

All 20 official event URLs were reachable: 19 returned HTTP 200 to curl; Venice
returned 403 to curl but loaded its English organiser page with HTTP 200 in the
browser. This verifies link reachability, not a complete re-verification of all
event facts or independent confirmation that events occurred.

Contact is email-only for this first version. The visible mailto links are
correct; the form explicitly says unavailable and its submit button remains
disabled. No enquiry was submitted or inbox delivery tested. Demonstration
specifications and source-labelled editorial research are intentional, not real
sale offers or fabricated finished reviews.

No local visual/functionality blocker was found for an illustrative, email-only
first version. The subsequent launch approval includes all 21 used images in
the repository, but actual publication is blocked by missing hosting/domain
configuration. All five intended HTTPS URLs currently return a parking-page
script, not the approved website. Configure the chosen hosting and domain, then
verify the live site/HTTPS after publishing. Hosting, DNS and publication
settings were not changed or certified. A submitting form, new AI images,
model-specific photography, social artwork and future genuine photography are
optional improvements, not prerequisites or dated promises for this launch.

## Historical review — before calendar artwork and visual completion

The remainder records the earlier eight-of-22 state and is superseded by the
current assignments above. Its earlier unchanged locations and optional prompts
are not descriptions of today's implementation.

### Historical implemented assignments

Eight of the 22 approved AI-generated images now support the five existing pages.
All are illustrations, not verified yachts, locations, customers or event photographs.
No new sections, galleries, articles or listings were created.

| Page/location | Filename | Purpose and crop |
| --- | --- | --- |
| Homepage hero | `nly-hero-sail-black.jpg` | Selected brand image; cover crop, centered desktop and 56% horizontal focal point on smaller screens |
| Homepage destinations | `nly-sailing-yacht-turquoise-bay.jpeg` | Inspirational anchorage; centered cover crop, not an identified Mediterranean location |
| Homepage yachts & design | `nly-yacht-helm-navigation-detail.jpeg` | Materials and helm detail; centered cover crop, not technical equipment guidance |
| Homepage sailing | `nly-white-sailed-yacht-underway.jpeg` | Sailing atmosphere; centered cover crop |
| Homepage network | `nly-white-motor-yacht-coastal-bay.jpeg` | Elegant motor-yacht atmosphere; centered cover crop, not a listed yacht |
| Discover Yachting existing header | `nly-couple-sailing-cockpit.jpeg` | People enjoying sailing; cover crop at 60% horizontal focal point, navy text-readability overlay and explicit AI notice |
| boot Düsseldorf article, yacht-comparison advice | `nly-yacht-salon-wide.jpeg` | Space and materials as comparison considerations; uncropped responsive 16:9 figure, explicitly not an exhibited yacht or event photograph |
| Ocean Race article, discussion of offshore scale | `nly-offshore-sailing-yacht-spray.jpeg` | General offshore-sailing atmosphere; uncropped responsive 16:9 figure, explicitly not the race, real competitors or safety guidance |

Each image is used once in visible page content. Headers are high-priority; supporting
figures and homepage images below the fold are lazy-loaded. Static image sources
remain available without JavaScript. Original image files, formats and quality
are unchanged.

## Still available: 14 reserved images

These are deliberately reserved, not overlooked. Existing slots already have a
stronger match, or an appropriate researched article does not yet exist.

| Filename | Suitable future context / reason not inserted now |
| --- | --- |
| `nly-sailing-yacht-golden-hour.jpeg` | Sailing editorial or an alternative banner; avoid another similar sailing image on the current homepage |
| `nly-dark-sailing-yacht-sunset.jpeg` | Sunset sailing editorial or alternative banner |
| `nly-hero-motor-white.jpg` | Motor-yacht editorial or alternative brand banner; current motor slot already covered |
| `nly-hero-motor-blue.jpg` | Motor-yacht editorial or alternative brand banner; current motor slot already covered |
| `nly-mediterranean-marina-waterfront.jpeg` | Marina/coastal-life editorial; no current marina-specific article |
| `nly-sailing-yacht-coastal-cove.jpeg` | Anchorage editorial; current destination slot already covered |
| `nly-sailing-yacht-rocky-turquoise-cove.jpeg` | Anchorage/editorial aerial-style composition; current destination slot already covered |
| `nly-mediterranean-sailing-yacht.jpeg` | Sailing/destination editorial; current slots already covered |
| `nly-yacht-salon-sea-view.jpeg` | Interior/design editorial; avoid repeating salon imagery in the same short article |
| `nly-yachting-dinner-at-sea.jpeg` | Life-aboard/dining editorial; no current dining article or experience feature |
| `nly-offshore-sailing-crew-heavy-weather.jpeg` | General offshore editorial only; one offshore figure is sufficient for the current preview |
| `nly-black-sailing-yacht-at-sea.jpeg` | Sailing/design editorial; current sailing slot already covered |
| `nly-dark-sailed-yacht-at-sea.jpeg` | Sailing/design editorial; current sailing slot already covered |
| `nly-branded-sailing-yacht-under-sail.jpeg` | Brand illustration only; generated secondary lettering is garbled, so prefer cleaner alternatives |

The machine-readable [inventory](image-inventory.csv) records actual locations,
used/reserved flags and additional-image requirements for every retained image.
It also preserves the 16 earlier removal records. No images were removed during
this review.

## Intentionally unchanged locations

| Location | Current treatment | Reason |
| --- | --- | --- |
| Homepage opportunity cards 01, 02 and 03 | Generic SVG illustrations and demonstration labels | AI yachts must not imply actual sale availability |
| Inert yacht-listing template and gallery | Generic SVG placeholders | Future authorised listings need genuine yacht-specific photography |
| Calendar banner, 20 event cards and archive | Generic boat-show/ocean-racing SVGs | No authentic event photography in the AI library |
| Discover hub's two event-preview cards | Generic event SVGs | Do not imply an actual event or competitor is depicted |
| Both articles' “In the calendar” panels | Generic event SVGs | These are event-specific panels, unlike the separately labelled editorial figures |
| Homepage introduction, acquisition invitation, contact and footer | Existing text and decorative brand treatment | Not empty photography slots; adding images would clutter or change their layout |
| Article headers | Existing navy text banners | Already coherent; event-specific hero artwork could confuse illustrative and documentary coverage |

## Additional image opportunities

There is no essential AI-image gap in the current pages. The following are
optional refinements or conditional future requirements, not a request to
generate more images now.

### 1. Authorised yacht opportunities — high, only when real listings are added

- **Location:** Homepage opportunity cards and future listing galleries.
- **Needed:** Genuine exterior, interior, deck and detail photographs of each
  exact authorised yacht, with permission and verified identity.
- **Format:** Landscape; 4:3 card crops and 3:2 gallery compositions.
- **Nano Banana prompt:** Not applicable. Generated artwork cannot fulfil this
  documentary requirement or replace real listing photographs.

### 2. Homepage mobile hero composition — medium, optional

- **Location:** Existing homepage hero's mobile `<source>`.
- **Needed:** A portrait version of the selected Sail Black brand composition
  with the yacht retained and quiet space for the headline.
- **Format:** Portrait; 4:5, approximately 1200 × 1500. Current cover crop works,
  so this is not a launch blocker.
- **Nano Banana prompt:** “Using the approved NLY Sail Black hero as a reference,
  create a 4:5 portrait editorial brand illustration. Retain the dark sailing
  yacht and calm blue coastal atmosphere. Keep the yacht visible in the lower
  right and quiet dark water or sail space on the left for a headline. Premium
  but approachable, contemporary and optimistic. No added text, logos or real
  yacht identity; this is not a yacht-for-sale image.”

### 3. Dedicated social-sharing composition — medium, optional

- **Location:** Optional future dedicated social crop; current Open Graph and
  Twitter metadata reuse the existing Sail Black hero.
- **Needed:** A crop-safe NLY brand composition at 1200 × 630. First try a crop
  of an existing approved image; new generation is not necessary.
- **Format:** Landscape; 1.91:1.
- **Nano Banana prompt, only if a crop is inadequate:** “Using the approved NLY
  Sail Black image as a reference, create a wide 1.91:1 sailing brand
  illustration with navy water, warm light and a clearly visible yacht.
  Keep important content inside the central safe area. Leave quiet space for
  separately typeset NICE LIFE YACHTING branding. No generated text or extra
  logos; no real vessel, listing or event claim.”

### 4. Authentic event photography — low, optional while generic artwork remains

- **Location:** Calendar banner/cards, event-preview cards and article calendar panels.
- **Needed:** Authentic photographs of the relevant edition, organiser,
  exhibition or race, appropriately credited and permission-cleared.
- **Format:** Landscape; 16:9, generally 1600 × 900 or larger.
- **Nano Banana prompt:** Not applicable. AI artwork cannot create authentic
  event photography. Retain the current generic SVGs until real material is available.

### 5. Catamaran editorial illustration — low, future content only

- **Location:** A future researched yacht-types article; there is no current
  catamaran image slot to fill and no catamaran image in the library.
- **Needed:** Clear twin-hull sailing composition suitable for inspiration,
  not a listing or technical diagram.
- **Format:** Landscape; 16:9.
- **Nano Banana prompt:** “Contemporary sailing catamaran cruising on calm blue
  water, clear twin-hull silhouette, plausible sails and rigging, warm natural
  light and an understated Mediterranean-style coastline. Premium,
  approachable editorial illustration, 16:9. No vessel name, logos, listing
  information or identifiable real destination.”

Do not generate any of these automatically. Real-event, real-listing and
documentary customer/location requirements must be fulfilled with genuine
photography, never generated substitutes.

## Verification

- Reviewed all five pages at 320, 375, 768 and 1440 px in the local browser.
- Checked the expected image counts, successful decoding, computed visibility,
  image opacity, accessibility hiding, broken paths and horizontal overflow.
  All eight assigned AI images render; no broken images or overflow were found.
- Visually inspected the new Discover banner and both article figures and captions.
- No console errors, page errors or failed requests were reported during the final checks.
- `node --test image-slots.test.cjs calendar-logic.test.cjs`: 12 tests passed.
- `node build-calendar.cjs --check`: all 20 event cards remain current.
- CSV audit: 22 unique retained image records, eight used, 14 reserved,
  and 16 historical removal records; used flags match actual HTML references.
- `git diff --check` passed. Local image files remain Git-ignored.
- No image generation, image changes/deletions, Downloads access, paid services,
  commits, pushes, publication, deployment or DNS/hosting changes.
