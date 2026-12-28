const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { localDate, eventStatus, matches } = require("./calendar-logic.js");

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
  fs.mkdirSync(path.join(dir, "images", "calendar"), { recursive: true });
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
