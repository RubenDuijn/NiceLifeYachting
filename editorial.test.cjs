const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const pages = ["index.html", "calendar.html", "en/discover/index.html", "en/discover/boot-dusseldorf-2027.html", "en/discover/ocean-race-alicante-2027.html"];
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
