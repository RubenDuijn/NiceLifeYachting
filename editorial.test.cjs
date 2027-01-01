const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const pages = ["index.html", "calendar.html", "pacific-expedition.html", "pacific-milk-run.html", "expedition-san-blas.html", "expedition-galapagos.html", "expedition-marquesas.html", "en/discover/index.html", "en/discover/boot-dusseldorf-2027.html", "en/discover/ocean-race-alicante-2027.html", "en/discover/finding-your-way-by-the-stars.html"];
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");

test("page navigation, editorial topic links and local resources resolve", () => {
  for (const file of pages) {
    const html = read(file);
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const url = new URL(match[1].replaceAll("&amp;", "&"), `http://localhost/${file}`);
      if (url.origin !== "http://localhost") continue;
      const target = decodeURIComponent(url.pathname.slice(1)) || "index.html";
      assert.ok(fs.existsSync(path.join(__dirname, target)), `${file}: missing local target ${match[1]}`);
      if (url.hash && target.endsWith(".html")) {
        const id = decodeURIComponent(url.hash.slice(1));
        assert.ok(read(target).includes(`id="${id}"`), `${file}: missing fragment ${match[1]}`);
      }
    }
  }
});

test("approved contact email is visible statically on all pages while the form stays disabled", () => {
  const config = vm.runInNewContext(read("config.js") + "\nsiteConfig");
  for (const file of pages) {
    const footer = read(file).match(/<footer\b[\s\S]*?<\/footer>/)[0];
    assert.ok(footer.includes(`href="mailto:${config.contactEmail}"`), `${file}: footer email must work without JavaScript`);
    assert.ok(footer.includes(`>${config.contactEmail}</a>`), `${file}: footer email must be visible`);
  }
  const homepage = read("index.html");
  const contact = homepage.match(/<p class="contact-email"[^>]*>[\s\S]*?<\/p>/)[0];
  assert.ok(!contact.includes("hidden"));
  assert.ok(contact.includes(`href="mailto:${config.contactEmail}"`));
  assert.equal(config.formspreeFormId, "");
  assert.match(homepage, /<button[^>]*type="submit"[^>]*disabled/);
  assert.match(homepage, /The enquiry form is not yet available/);
});

test("all pages share a text-only header identity and a single footer image disclosure", () => {
  const disclosure = "Certain images on this website are AI-generated illustrations and are used for illustrative purposes. They do not necessarily depict actual yachts, events, locations or experiences.";
  for (const file of pages) {
    const html = read(file);
    const header = html.match(/<header\b[\s\S]*?<\/header>/)[0];
    const brand = header.match(/<a class="brand"[^>]*>([\s\S]*?)<\/a>/)[1];
    assert.equal(brand.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), "NICE LIFE YACHTING", `${file}: final header name`);
    assert.doesNotMatch(brand, /<(?:img|svg)\b/, `${file}: no symbol beside the name`);
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)[0];
    assert.ok(footer.includes(`<p class="footer-disclosure">${disclosure}</p>`), `${file}: visible footer disclosure`);
    assert.equal(html.split(disclosure).length - 1, 1, `${file}: disclosure appears once`);
    assert.doesNotMatch(html, /class="image-disclosure"|>Illustrative image</, `${file}: no repetitive image label`);
    const content = html.replace(/<footer\b[\s\S]*?<\/footer>|<head>[\s\S]*?<\/head>|<template\b[\s\S]*?<\/template>/g, "").replace(/<[^>]+>/g, " ");
    assert.doesNotMatch(content, /AI-generated|AI artwork|AI illustration|AI yacht illustration|Illustrative (?:interior|coastal lifestyle|life aboard)/i, `${file}: image notices are footer-only`);
  }
});

test("homepage sharing metadata uses the existing hero over HTTPS with a large-image card", () => {
  const html = read("index.html");
  const head = html.match(/<head>[\s\S]*?<\/head>/)[0];
  const tags = [...head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)">/g)];
  const metadata = new Map(tags.map(([, key, value]) => [key, value]));
  for (const key of ["og:image", "og:title", "og:description", "og:url", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]) {
    assert.equal(tags.filter(([, name]) => name === key).length, 1, `${key} appears once in static HTML`);
    assert.ok(metadata.get(key).trim(), `${key} is populated`);
  }
  const canonical = head.match(/<link rel="canonical" href="([^"]+)">/)[1];
  assert.equal(metadata.get("og:url"), canonical);
  const image = new URL(metadata.get("og:image"));
  assert.equal(image.protocol, "https:");
  assert.equal(image.origin, new URL(canonical).origin);
  const hero = html.match(/id="image-hero"[\s\S]*?<img\b[^>]*>/)[0];
  const heroSource = hero.match(/\bsrc="([^"]+)"/)[1];
  assert.equal(image.href, new URL(heroSource, canonical).href);
  assert.ok(fs.existsSync(path.join(__dirname, heroSource)));
  assert.equal(metadata.get("og:image:width"), hero.match(/\bwidth="(\d+)"/)[1]);
  assert.equal(metadata.get("og:image:height"), hero.match(/\bheight="(\d+)"/)[1]);
  assert.equal(metadata.get("og:image:alt"), hero.match(/\balt="([^"]+)"/)[1]);
  assert.equal(metadata.get("og:image:secure_url"), image.href);
  assert.equal(metadata.get("og:image:type"), "image/jpeg");
  assert.equal(metadata.get("twitter:card"), "summary_large_image");
  for (const field of ["title", "description", "image", "image:alt"]) {
    assert.equal(metadata.get(`twitter:${field}`), metadata.get(`og:${field}`));
  }
});

test("expedition page presents the proposed route and links only to available stories", () => {
  const homepage = read("index.html");
  const html = read("pacific-expedition.html");
  assert.match(homepage, /href="pacific-expedition\.html">Explore the expedition/);
  assert.match(html, /project in preparation[\s\S]*target departure in 2031–2032/i);
  assert.match(html, /journey has not yet begun/i);
  const route = html.match(/<ol class="route-stages">([\s\S]*?)<\/ol>/)[1];
  const names = ["Caribbean", "Panama", "Galápagos", "Marquesas", "Tuamotus", "Society Islands", "Cook Islands", "Tonga", "Fiji", "New Zealand", "Australia"];
  const stages = [...route.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(match => match[1]);
  assert.equal(stages.length, names.length);
  names.forEach((name, index) => assert.ok(stages[index].includes(name), `${name} is stage ${index + 1}`));
  const destinations = [...html.matchAll(/<article class="destination-card">([\s\S]*?)<\/article>/g)];
  assert.equal(destinations.length, 6);
  const stories = ["expedition-san-blas.html", "expedition-galapagos.html", "expedition-marquesas.html"];
  for (const [index, [, card]] of destinations.entries()) {
    assert.match(card, /<img class="destination-photo"/);
    assert.match(card, /class="photo-credit"[\s\S]*creativecommons\.org[\s\S]*resized and cropped/);
    const links = [...card.matchAll(/<a (?:class="[^"]+" )?href="([^"]+)"/g)].map(([, href]) => href).filter(href => !href.startsWith("https://"));
    assert.deepEqual(links, index < stories.length ? [stories[index]] : []);
  }
  assert.match(html, /href="pacific-milk-run\.html"/);
  const sitemap = read("sitemap.xml");
  for (const file of ["pacific-expedition.html", "pacific-milk-run.html", ...stories]) {
    assert.ok(sitemap.includes(`https://nicelifeyachting.com/${file}`), `${file} belongs in the sitemap`);
  }
});

test("expedition pages consistently describe the departure as a 2031–2032 target", () => {
  for (const file of ["index.html", "pacific-expedition.html", "pacific-milk-run.html", "expedition-san-blas.html", "expedition-galapagos.html", "expedition-marquesas.html"]) {
    const html = read(file);
    assert.match(html, /target departure 2031–2032/i, `${file}: tentative departure is visible`);
    assert.doesNotMatch(html, /\b2030\b/, `${file}: no outdated expedition date`);
  }
  assert.match(read("pacific-expedition.html"), /timing and itinerary are still to be determined/i);
});

test("expedition articles cite their sources and visibly credit every photograph", () => {
  for (const file of ["pacific-milk-run.html", "expedition-san-blas.html", "expedition-galapagos.html", "expedition-marquesas.html"]) {
    const html = read(file);
    assert.match(html, /class="article-sources"><h2>Sources and further reading<\/h2>/);
    assert.match(html, /href="pacific-expedition\.html"/);
    const figures = [...html.matchAll(/<figure class="editorial-figure">([\s\S]*?)<\/figure>/g)];
    assert.ok(figures.length, `${file} has destination photography`);
    for (const [, figure] of figures) {
      assert.match(figure, /<img[^>]+alt="[^"]+"/);
      assert.match(figure, /<figcaption>[\s\S]*commons\.wikimedia\.org[\s\S]*creativecommons\.org[\s\S]*resized/);
    }
  }
});

test("industry notes expose original publication dates and primary source links", () => {
  const html = read("en/discover/index.html");
  const notes = [...html.matchAll(/<article class="editorial-brief news-note"[^>]*>[\s\S]*?<\/article>/g)];
  assert.ok(notes.length > 0, "The news destination needs actual sourced notes");
  for (const [note] of notes) {
    const date = note.match(/<time datetime="(\d{4}-\d{2}-\d{2})">/);
    assert.ok(date, "Each news note needs an original publication date");
    assert.equal(new Date(date[1]).toISOString().slice(0, 10), date[1]);
    assert.match(note, /Source archive/);
    assert.match(note, /Source: <a href="https:\/\/(?:oysteryachts\.com|www\.nautorswan\.com)\//);
  }
  assert.match(html, /not newly breaking news/);
});

test("celestial navigation article is discoverable and has consistent sharing metadata", () => {
  const file = "en/discover/finding-your-way-by-the-stars.html";
  const html = read(file);
  const canonical = `https://nicelifeyachting.com/${file}`;
  assert.ok(read("en/discover/index.html").includes('href="finding-your-way-by-the-stars.html"'));
  assert.ok(read("pacific-expedition.html").includes(`href="${file}"`));
  assert.ok(read("pacific-milk-run.html").includes(`href="${file}"`));
  assert.ok(read("sitemap.xml").includes(canonical));
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
  assert.ok(html.includes(`<meta property="og:url" content="${canonical}">`));
  for (const tag of ["og:title", "og:description", "twitter:card", "twitter:title", "twitter:description"]) {
    assert.match(html, new RegExp(`<meta (?:name|property)="${tag}" content="[^"]+">`));
  }
});

test("celestial navigation images load from local assets and use the sharing crop", () => {
  const html = read("en/discover/finding-your-way-by-the-stars.html");
  const figures = [...html.matchAll(/<figure class="editorial-figure"><img ([^>]+)><\/figure>/g)];
  const names = ["celestial-navigation-sextant-sight.jpg", "marine-sextant-detail.jpg", "celestial-navigation-chart-table.jpg", "ocean-horizon-nautical-twilight.jpg"];
  assert.equal(figures.length, names.length);
  for (const [index, [, attributes]] of figures.entries()) {
    assert.ok(attributes.includes(`src="../../images/editorial/${names[index]}"`));
    assert.match(attributes, /alt="AI-generated illustration[^"]+"/);
    assert.ok(fs.existsSync(path.join(__dirname, "images/editorial", names[index])));
  }
  const social = "https://nicelifeyachting.com/images/editorial/celestial-navigation-social.jpg";
  assert.ok(html.includes(`<meta property="og:image" content="${social}">`));
  assert.ok(html.includes(`<meta name="twitter:image" content="${social}">`));
  assert.ok(html.includes('<meta property="og:image:width" content="1200">'));
  assert.ok(html.includes('<meta property="og:image:height" content="630">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.ok(fs.existsSync(path.join(__dirname, "images/editorial/celestial-navigation-social.jpg")));
});
