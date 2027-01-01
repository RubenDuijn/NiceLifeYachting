const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const site = path.join(root, ".publication", "site");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "publication-files.json"), "utf8"));
const pages = manifest.filter(file => file.endsWith(".html"));
const read = file => fs.readFileSync(path.join(site, file), "utf8");
const decode = value => value.replaceAll("&amp;", "&");

function listFiles(dir, prefix = "") {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    assert.ok(!entry.isSymbolicLink(), `Unexpected symlink: ${relative}`);
    return entry.isDirectory() ? listFiles(path.join(dir, entry.name), relative) : [relative];
  });
}

function checkReference(file, value) {
  const url = new URL(decode(value), `https://nicelifeyachting.com/${file}`);
  if (url.origin !== "https://nicelifeyachting.com") return;
  let target = decodeURIComponent(url.pathname.slice(1));
  if (!target || target.endsWith("/")) target += "index.html";
  assert.ok(manifest.includes(target), `${file}: missing artifact target ${value}`);
  if (url.hash && target.endsWith(".html")) {
    const id = decodeURIComponent(url.hash.slice(1));
    assert.ok(read(target).includes(`id="${id}"`), `${file}: missing fragment ${value}`);
  }
}

test("artifact contains exactly the allowlisted, unmodified files", () => {
  assert.deepEqual(listFiles(site).sort(), [...manifest].sort());
  for (const file of manifest) {
    assert.deepEqual(fs.readFileSync(path.join(site, file)), fs.readFileSync(path.join(root, file)), file);
    assert.doesNotMatch(file, /(?:^|\/)(?:docs|tests?|node_modules|backups|new-images)(?:\/|$)|(?:\.test\.|\.cjs$|\.json$|README)/i);
  }
});

test("all artifact pages, images, srcsets, styles and internal fragments resolve", () => {
  for (const file of pages) {
    const html = read(file);
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) checkReference(file, match[1]);
    for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
      for (const candidate of match[1].split(",")) checkReference(file, candidate.trim().split(/\s+/)[0]);
    }
    for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(image, /\balt="[^"]*"/, `${file}: image lacks alt attribute`);
    }
  }
  for (const file of manifest.filter(name => name.endsWith(".css"))) {
    for (const match of read(file).matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      checkReference(file, match[1]);
    }
  }
  for (const file of manifest.filter(name => name.endsWith(".js"))) {
    for (const match of read(file).matchAll(/["'](images\/[a-zA-Z0-9_/-]+\.(?:jpg|jpeg|png|svg|webp))["']/g)) {
      checkReference(file, match[1]);
    }
  }
});

test("all pages use local fonts without external font services", () => {
  for (const file of pages) {
    const html = read(file);
    assert.match(html, /href="(?:\.\.\/)*fonts\/fonts\.css"/, file);
    assert.doesNotMatch(html, /fonts\.(?:googleapis|gstatic)\.com/i, file);
    assert.doesNotMatch(html, /<script\b[^>]*\bsrc=["']https?:\/\//i, file);
  }
  for (const file of manifest.filter(name => name.endsWith(".css"))) {
    assert.doesNotMatch(read(file), /fonts\.(?:googleapis|gstatic)\.com/i, file);
    assert.doesNotMatch(read(file), /@import\s+(?:url\()?["']?https?:\/\//i, file);
  }
  const faces = [...read("fonts/fonts.css").matchAll(/@font-face\s*\{([^}]+)\}/g)].map(match => match[1]);
  for (const [family, weights] of [["Cormorant Garamond", [500, 600]], ["Manrope", [400, 500, 600]]]) {
    for (const weight of weights) {
      assert.ok(faces.some(face => face.includes(`font-family: '${family}'`) &&
        face.includes(`font-weight: ${weight};`) && /src:\s*url\((?!https?:)/i.test(face)),
      `${family} ${weight} must be served locally`);
    }
  }
  assert.match(read("fonts/cormorant-garamond/OFL.txt"), /SIL OPEN FONT LICENSE Version 1\.1/);
  assert.match(read("fonts/manrope/OFL.txt"), /SIL OPEN FONT LICENSE Version 1\.1/);
});

test("canonical URLs, social images, sitemap and robots reference the artifact", () => {
  const sitemap = read("sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const expected = pages.map(file => file === "index.html"
    ? "https://nicelifeyachting.com/"
    : `https://nicelifeyachting.com/${file}`);
  assert.deepEqual([...urls].sort(), expected.sort());
  assert.match(read("robots.txt"), /Sitemap:\s*https:\/\/nicelifeyachting\.com\/sitemap\.xml/i);
  for (const file of pages) {
    const html = read(file);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(canonical, `${file}: missing canonical`);
    assert.equal(canonical[1], file === "index.html" ? "https://nicelifeyachting.com/" : `https://nicelifeyachting.com/${file}`);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /<meta property="og:title" content="[^"]+"/);
    assert.match(html, /<meta property="og:description" content="[^"]+"/);
    assert.equal(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1], canonical[1], `${file}: Open Graph URL`);
    for (const match of html.matchAll(/<meta (?:property|name)="(?:og:image|og:image:secure_url|twitter:image)" content="([^"]+)"/g)) {
      checkReference(file, match[1]);
    }
  }
});

test("generated artifact retains every current calendar event and AI disclosure", () => {
  const events = JSON.parse(fs.readFileSync(path.join(root, "calendar-events.json"), "utf8"));
  const html = read("calendar.html");
  const cards = [...html.matchAll(/<article class="event-card" id="([^"]+)"/g)].map(match => match[1]);
  assert.equal(events.length, 20);
  assert.deepEqual(cards.sort(), events.map(event => event.id).sort());
  assert.match(html, /Certain images on this website are AI-generated illustrations/);
  assert.match(html, /src="calendar-logic\.js"/);
  assert.match(html, /src="calendar\.js"/);
});
