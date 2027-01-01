const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "image-slots.js"), "utf8");

function run(images, cachedImage) {
  const slots = {};
  const errors = [];
  for (const name of ["hero", "destinations", "craftsmanship", "sailing", "network"]) {
    const listeners = {};
    const classes = new Set();
    const attributes = new Set(["aria-hidden"]);
    const img = { ...cachedImage, addEventListener: (type, callback) => { listeners[type] = callback; } };
    const source = {};
    slots[name] = {
      img, source, listeners, classes, attributes,
      classList: { add: (value) => classes.add(value), remove: (value) => classes.delete(value) },
      removeAttribute: (value) => attributes.delete(value),
      setAttribute: (value) => attributes.add(value),
      querySelector: (selector) => selector === "img" ? img : source
    };
  }
  vm.runInNewContext(script, {
    siteConfig: { images },
    document: { querySelector: (selector) => slots[selector.replace("#image-", "")] },
    console: { error: (message) => errors.push(message) }
  });
  return { slots, errors };
}

test("unconfigured image slots keep gradients without requesting images", () => {
  const { slots, errors } = run({ hero: null, destinations: null });
  assert.equal(slots.hero.img.src, undefined);
  assert.equal(slots.destinations.img.src, undefined);
  assert.equal(slots.hero.attributes.has("aria-hidden"), true);
  assert.deepEqual(errors, []);
});

test("configured images expose responsive sources only after loading", () => {
  const { slots, errors } = run({
    hero: {
      alt: "Sailing yacht at sea",
      desktop: [{ src: "images/hero/large.webp", width: 2400 }, { src: "images/hero/small.webp", width: 1200 }],
      mobile: [{ src: "images/hero/mobile.webp", width: 900 }]
    },
    destinations: { alt: "Coastal harbour", desktop: [{ src: "images/destinations/coast.webp", width: 1200 }] }
  });
  assert.equal(slots.hero.source.srcset, "images/hero/mobile.webp 900w");
  assert.equal(slots.hero.img.srcset, "images/hero/large.webp 2400w, images/hero/small.webp 1200w");
  assert.equal(slots.hero.img.src, "images/hero/large.webp");
  assert.equal(slots.hero.img.alt, "Sailing yacht at sea");
  assert.equal(slots.hero.attributes.has("aria-hidden"), true);
  slots.hero.listeners.load();
  assert.equal(slots.hero.classes.has("is-loaded"), true);
  assert.equal(slots.hero.attributes.has("aria-hidden"), false);
  slots.destinations.listeners.error();
  assert.equal(slots.destinations.classes.has("is-loaded"), false);
  assert.equal(slots.destinations.attributes.has("aria-hidden"), true);
  assert.match(errors[0], /Could not load configured image for destinations/);
});

test("the configured local hero uses a valid responsive image path", () => {
  const config = vm.runInNewContext(fs.readFileSync(path.join(__dirname, "config.js"), "utf8") + "\nsiteConfig");
  const { slots, errors } = run(config.images);
  assert.equal(slots.hero.img.src, "images/hero/nly-hero-sail-black.jpg");
  assert.equal(slots.hero.source.srcset, "images/hero/nly-hero-sail-black.jpg 1344w");
  assert.match(slots.hero.img.alt, /ai-generated|illustrative/i);
  assert.deepEqual(errors, []);
});

test("every configured homepage image path exists locally", () => {
  const config = vm.runInNewContext(fs.readFileSync(path.join(__dirname, "config.js"), "utf8") + "\nsiteConfig");
  for (const [name, image] of Object.entries(config.images)) {
    if (!image) continue;
    assert.ok(image.alt.trim(), `${name} needs descriptive alt text`);
    for (const source of [...image.desktop, ...(image.mobile || [])]) {
      assert.ok(fs.existsSync(path.join(__dirname, source.src)), `${name} image is missing: ${source.src}`);
    }
  }
});

test("homepage markup contains the approved images without JavaScript", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const config = vm.runInNewContext(fs.readFileSync(path.join(__dirname, "config.js"), "utf8") + "\nsiteConfig");
  for (const [name, image] of Object.entries(config.images)) {
    const slot = html.match(new RegExp(`<(?:picture|div)[^>]*id="image-${name}"[^>]*>[\\s\\S]*?</(?:picture|div)>`));
    assert.ok(slot, `${name} slot is present`);
    assert.ok(!slot[0].includes('aria-hidden="true"'), `${name} is not hidden`);
    const img = slot[0].match(/<img[^>]*>/)[0];
    assert.ok(img.includes(`src="${image.desktop[0].src}"`), `${name} has a static image source`);
    assert.ok(img.includes(`alt="${image.alt}"`), `${name} has static alt text`);
  }
});

test("already-complete images activate immediately and failed images show the fallback", () => {
  const images = { destinations: { alt: "Illustrative coast", desktop: [{ src: "images/destinations/coast.jpeg", width: 1344 }] } };
  const loaded = run(images, { complete: true, naturalWidth: 1344 });
  assert.equal(loaded.slots.destinations.classes.has("is-loaded"), true);
  assert.equal(loaded.slots.destinations.attributes.has("aria-hidden"), false);
  const failed = run(images, { complete: true, naturalWidth: 0 });
  assert.equal(failed.slots.destinations.classes.has("image-failed"), true);
  assert.equal(failed.slots.destinations.attributes.has("aria-hidden"), true);
  assert.match(failed.errors[0], /Could not load configured image/);
  failed.slots.destinations.listeners.load();
  assert.equal(failed.slots.destinations.classes.has("image-failed"), false);
});

test("all static page image references resolve to local assets", () => {
  for (const file of ["index.html", "calendar.html", "pacific-expedition.html", "pacific-milk-run.html", "expedition-san-blas.html", "expedition-galapagos.html", "expedition-marquesas.html", "en/discover/index.html", "en/discover/boot-dusseldorf-2027.html", "en/discover/ocean-race-alicante-2027.html"]) {
    const html = fs.readFileSync(path.join(__dirname, file), "utf8");
    for (const img of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g)) {
      assert.ok(fs.existsSync(path.resolve(__dirname, path.dirname(file), img[1])), `${file} has a missing image: ${img[1]}`);
    }
  }
});

test("calendar category artwork matches previews and sidebars without visible per-image notices", () => {
  const events = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-events.json"), "utf8"));
  const slots = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-image-slots.json"), "utf8"));
  const html = fs.readFileSync(path.join(__dirname, "calendar.html"), "utf8");
  for (const event of events) {
    const slot = event.image || event.illustration || slots[event.illustrationCategory || (event.category === "shows" ? "boat-shows" : "ocean-racing")];
    const card = html.match(new RegExp(`<article class="event-card" id="${event.id}"[\\s\\S]*?</article>`))[0];
    assert.ok(card.includes(`src="${slot.src}"`), `${event.id} uses its category artwork`);
    assert.doesNotMatch(card.replace(/<[^>]+>/g, ""), /AI-generated/);
    assert.ok(fs.existsSync(path.join(__dirname, slot.src)));
  }
  const hub = fs.readFileSync(path.join(__dirname, "en/discover/index.html"), "utf8");
  for (const [category, article] of [["boat-shows", "boot-dusseldorf-2027.html"], ["ocean-racing", "ocean-race-alicante-2027.html"]]) {
    const src = slots[category].src;
    assert.ok(hub.includes(`src="../../${src}"`));
    const page = fs.readFileSync(path.join(__dirname, "en/discover", article), "utf8");
    assert.ok(page.includes(`src="../../${src}"`));
    assert.match(page, /class="footer-disclosure"/);
  }
  assert.equal(events.find(event => event.id === "admirals-cup-2027").illustrationCategory, "regattas");
});

test("visible demonstrations are illustrated and retain their non-sale disclosures", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const listings = [...html.matchAll(/<article class="listing reveal"[\s\S]*?<\/article>/g)].map(match => match[0]);
  assert.equal(listings.length, 3);
  const sources = new Set();
  const unbrandedSources = new Set([
    "images/yachts/nly-white-motor-yacht-coastal-bay.jpeg",
    "images/yachts/nly-dark-sailed-yacht-at-sea.jpeg",
    "images/interiors/nly-yacht-salon-sea-view.jpeg"
  ]);
  for (const listing of listings) {
    const image = listing.match(/<img[^>]+>/)[0];
    const src = image.match(/src="([^"]+)"/)[1];
    assert.ok(unbrandedSources.has(src), `Demonstrations must not use NLY-branded yachts: ${src}`);
    assert.match(image, /not a yacht offered for sale/);
    assert.match(listing, /<h3>Demonstration 0[123]<\/h3>/);
    sources.add(src);
  }
  assert.equal(sources.size, 3);
  assert.match(html, /They are not yachts offered for sale/);
  assert.match(html, /demonstration examples with illustrative images, not photographs of actual yachts offered/);
});

test("image labels are outside photographs while disclosure and category information remains", () => {
  const homepage = fs.readFileSync(path.join(__dirname, "index.html"), "utf8").replace(/<template\b[\s\S]*?<\/template>/g, "");
  const frames = [...homepage.matchAll(/<div class="listing-image">([\s\S]*?)<\/div>/g)];
  assert.equal(frames.length, 3);
  for (const frame of frames) assert.match(frame[1].trim(), /^<img\b[^>]*>$/);
  assert.doesNotMatch(homepage, /class="image-disclosure"|>Illustrative image</);
  const network = homepage.match(/<figure class="network-figure reveal">([\s\S]*?)<\/figure>/)[1];
  assert.match(network.trim(), /^<div\b[^>]*><img\b[^>]*><\/div>$/);
  const calendar = fs.readFileSync(path.join(__dirname, "calendar.html"), "utf8");
  const cards = [...calendar.matchAll(/<article class="event-card"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.ok(cards.length > 0);
  for (const card of cards) {
    assert.match(card[1], /<div class="event-visual"><img\b[^>]*><\/div>/);
    assert.match(card[1], /<div class="event-content">\s*<p class="event-category">[^<]+<\/p>/);
  }
});

test("calendar images avoid adjacent repetitions in all dates and category views", () => {
  const events = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-events.json"), "utf8"));
  const slots = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-image-slots.json"), "utf8"));
  const ordered = [...events].sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name));
  const image = event => (event.image || event.illustration || slots[event.illustrationCategory || (event.category === "shows" ? "boat-shows" : "ocean-racing")]).src;
  for (const category of ["all", "shows", "racing"]) {
    const selected = ordered.filter(event => category === "all" || event.category === category);
    for (let i = 1; i < selected.length; i++) {
      assert.notEqual(image(selected[i]), image(selected[i - 1]), `${category}: adjacent ${selected[i - 1].id} and ${selected[i].id}`);
    }
  }
});

test("invalid sources or missing alt text do not activate a slot", () => {
  const { slots, errors } = run({
    hero: { alt: "", desktop: [{ src: "images/hero/large.webp", width: 2400 }], mobile: [{ src: "images/hero/mobile.webp", width: 900 }] },
    sailing: { alt: "Yacht", desktop: [{ src: "https://example.com/image.jpg", width: 900 }] }
  });
  assert.equal(slots.hero.img.src, undefined);
  assert.equal(slots.sailing.img.src, undefined);
  assert.equal(errors.length, 2);
});
