const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { localDate, eventStatus, matches } = require("./calendar-logic.js");

function writeIllustrationFixtures(dir) {
  fs.mkdirSync(path.join(dir, "images", "calendar"), { recursive: true });
  for (const name of ["boat-show.svg", "ocean-racing.svg"]) fs.copyFileSync(path.join(__dirname, "images", "calendar", name), path.join(dir, "images", "calendar", name));
  const slots = {};
  for (const category of ["boat-shows", "ocean-racing", "regattas", "yacht-launches"]) {
    slots[category] = { src: `images/calendar/${["boat-shows", "yacht-launches"].includes(category) ? "boat-show" : "ocean-racing"}.svg`, alt: "", caption: "" };
  }
  fs.writeFileSync(path.join(dir, "calendar-image-slots.json"), JSON.stringify(slots));
}

test("event status uses event-local dates and includes both event days", () => {
  const instant = new Date("2027-01-22T23:30:00Z");
  assert.equal(localDate(instant, "Europe/Berlin"), "2027-01-23");
  assert.equal(localDate(instant, "America/New_York"), "2027-01-22");
  assert.equal(eventStatus("2027-01-23", "2027-01-31", "2027-01-22"), "upcoming");
  assert.equal(eventStatus("2027-01-23", "2027-01-31", "2027-01-23"), "ongoing");
  assert.equal(eventStatus("2027-01-23", "2027-01-31", "2027-01-31"), "ongoing");
  assert.equal(eventStatus("2027-01-23", "2027-01-31", "2027-02-01"), "past");
});

test("an offshore start without an end never implies race completion", () => {
  assert.equal(eventStatus("2027-01-17", "", "2027-01-16"), "upcoming");
  assert.equal(eventStatus("2027-01-17", "", "2027-01-17"), "start-today");
  assert.equal(eventStatus("2027-01-17", "", "2027-01-18"), "started");
});

test("filters use date overlap, category, region and start-only dates", () => {
  const filters = { period: "current", category: "shows", region: "mediterranean", from: "2027-05-01", to: "2027-05-31" };
  const show = { start: "2027-04-28", end: "2027-05-01", status: "upcoming", category: "shows", region: "mediterranean" };
  assert.equal(matches(show, filters), true);
  assert.equal(matches(show, { ...filters, from: "2027-05-02" }), false);
  assert.equal(matches(show, { ...filters, category: "racing" }), false);
  assert.equal(matches(show, { ...filters, region: "americas" }), false);
  assert.equal(matches({ ...show, status: "past" }, { ...filters, period: "past" }), true);
  assert.equal(matches({ ...show, status: "past" }, filters), false);
  const race = { start: "2027-04-28", end: "", status: "started", category: "racing", region: "mediterranean" };
  assert.equal(matches(race, { ...filters, period: "started", category: "racing" }), false);
  assert.equal(matches(race, { ...filters, period: "started", category: "racing", from: "2027-04-28" }), true);
  assert.equal(matches(race, { ...filters, period: "past", category: "racing", from: "" }), false);
});

test("calendar generator renders credited image references and rejects missing files", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nly-calendar-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const name of ["build-calendar.cjs", "calendar.html"]) fs.copyFileSync(path.join(__dirname, name), path.join(dir, name));
  writeIllustrationFixtures(dir);
  fs.writeFileSync(path.join(dir, "images", "calendar", "test.jpg"), "test fixture");
  const event = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-events.json"), "utf8"))[0];
  event.image = { src: "images/calendar/test.jpg", alt: "Yacht & sea", caption: "Photo: A & B" };
  fs.writeFileSync(path.join(dir, "calendar-events.json"), JSON.stringify([event]));
  const run = () => spawnSync(process.execPath, [path.join(dir, "build-calendar.cjs")], { encoding: "utf8" });
  assert.equal(run().status, 0);
  const html = fs.readFileSync(path.join(dir, "calendar.html"), "utf8");
  assert.match(html, /src="images\/calendar\/test\.jpg" alt="Yacht &amp; sea"/);
  assert.match(html, /Photo: A &amp; B/);
  assert.match(html, /reference=Route/);
  event.image.src = "images/calendar/missing.jpg";
  fs.writeFileSync(path.join(dir, "calendar-events.json"), JSON.stringify([event]));
  const failure = run();
  assert.notEqual(failure.status, 0);
  assert.match(failure.stderr, /Invalid event image/);
});

test("calendar illustration categories preserve defaults and require raster disclosures", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nly-illustrations-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const name of ["build-calendar.cjs", "calendar.html"]) fs.copyFileSync(path.join(__dirname, name), path.join(dir, name));
  writeIllustrationFixtures(dir);
  fs.writeFileSync(path.join(dir, "images", "calendar", "nly-test.jpg"), "fixture");
  const event = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-events.json"), "utf8"))[0];
  const slots = JSON.parse(fs.readFileSync(path.join(dir, "calendar-image-slots.json"), "utf8"));
  const save = () => {
    fs.writeFileSync(path.join(dir, "calendar-events.json"), JSON.stringify([event]));
    fs.writeFileSync(path.join(dir, "calendar-image-slots.json"), JSON.stringify(slots));
  };
  const run = () => spawnSync(process.execPath, [path.join(dir, "build-calendar.cjs")], { encoding: "utf8" });
  save();
  assert.equal(run().status, 0);
  assert.match(fs.readFileSync(path.join(dir, "calendar.html"), "utf8"), /src="images\/calendar\/ocean-racing\.svg" alt=""/);
  event.illustrationCategory = "regattas";
  slots.regattas = { src: "images/calendar/nly-test.jpg", alt: "Generic sailing illustration", caption: "AI illustration, not a real regatta & not a competitor." };
  save();
  assert.equal(run().status, 0);
  const html = fs.readFileSync(path.join(dir, "calendar.html"), "utf8");
  assert.match(html, /nly-test\.jpg" alt="Generic sailing illustration"/);
  assert.doesNotMatch(html, /AI illustration, not a real regatta/);
  slots.regattas.caption = "";
  save();
  const missingDisclosure = run();
  assert.notEqual(missingDisclosure.status, 0);
  assert.match(missingDisclosure.stderr, /Raster illustrations need alt text and a disclosure caption/);
  slots.regattas.caption = "Generic illustration.";
  event.illustrationCategory = "unrecognised";
  save();
  const invalidCategory = run();
  assert.notEqual(invalidCategory.status, 0);
  assert.match(invalidCategory.stderr, /Invalid illustration category/);
});

test("library illustrations require local NLY assets and AI disclosures without overriding real photos", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nly-library-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const name of ["build-calendar.cjs", "calendar.html"]) fs.copyFileSync(path.join(__dirname, name), path.join(dir, name));
  writeIllustrationFixtures(dir);
  fs.mkdirSync(path.join(dir, "images", "yachts"));
  fs.writeFileSync(path.join(dir, "images", "yachts", "nly-yacht.jpeg"), "fixture");
  fs.writeFileSync(path.join(dir, "images", "calendar", "photo.jpg"), "fixture");
  const event = JSON.parse(fs.readFileSync(path.join(__dirname, "calendar-events.json"), "utf8"))[0];
  event.illustration = { src: "images/yachts/nly-yacht.jpeg", alt: "Generic yacht", caption: "AI-generated generic illustration, not this event." };
  const run = () => {
    fs.writeFileSync(path.join(dir, "calendar-events.json"), JSON.stringify([event]));
    return spawnSync(process.execPath, [path.join(dir, "build-calendar.cjs")], { encoding: "utf8" });
  };
  assert.equal(run().status, 0);
  assert.match(fs.readFileSync(path.join(dir, "calendar.html"), "utf8"), /src="images\/yachts\/nly-yacht.jpeg"/);
  event.illustration.caption = "Undisclosed illustration.";
  assert.match(run().stderr, /Invalid generic illustration/);
  event.illustration.caption = "AI-generated generic illustration.";
  event.illustration.src = "images/yachts/../../outside.jpeg";
  assert.match(run().stderr, /Invalid generic illustration/);
  event.illustration.src = "images/yachts/nly-missing.jpeg";
  assert.match(run().stderr, /Invalid generic illustration/);
  event.illustration.src = "images/yachts/nly-yacht.jpeg";
  event.image = { src: "images/calendar/photo.jpg", alt: "Authorised event photo", caption: "Photo: credited photographer" };
  assert.equal(run().status, 0);
  assert.match(fs.readFileSync(path.join(dir, "calendar.html"), "utf8"), /src="images\/calendar\/photo.jpg"/);
  assert.match(fs.readFileSync(path.join(dir, "calendar.html"), "utf8"), /Photo: credited photographer/);
});
