const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const events = JSON.parse(fs.readFileSync(path.join(root, "calendar-events.json"), "utf8"));
const pagePath = path.join(root, "calendar.html");
const page = fs.readFileSync(pagePath, "utf8");
const startMarker = "<!-- CALENDAR EVENTS START -->";
const endMarker = "<!-- CALENDAR EVENTS END -->";
const categoryLabels = { shows: "Boat shows & yachting events", racing: "Ocean racing & regattas" };
const regions = new Set(["northern-europe", "atlantic-europe", "mediterranean", "americas", "asia-pacific"]);
const ids = new Set();
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function isDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function displayDate(value) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${value}T00:00:00Z`));
}

if (!Array.isArray(events)) throw new Error("Calendar data must be an array.");
if (page.split(startMarker).length !== 2 || page.split(endMarker).length !== 2 || page.indexOf(startMarker) > page.indexOf(endMarker)) {
  throw new Error("Calendar page must contain one correctly ordered pair of event markers.");
}

for (const event of events) {
  if (!/^[a-z0-9-]+$/.test(event.id) || ids.has(event.id)) throw new Error(`Invalid or duplicate event id: ${event.id}`);
  ids.add(event.id);
  if (!categoryLabels[event.category] || !regions.has(event.region)) throw new Error(`Invalid category or region: ${event.id}`);
  if (!isDate(event.start) || (event.end !== null && (!isDate(event.end) || event.end < event.start))) throw new Error(`Invalid event dates: ${event.id}`);
  if (!isDate(event.verifiedAt) || !["confirmed", "provisional"].includes(event.dateConfidence)) throw new Error(`Invalid verification details: ${event.id}`);
  if (!event.name || !event.description || !event.location) throw new Error(`Missing event content: ${event.id}`);
  new Intl.DateTimeFormat("en", { timeZone: event.timeZone });
  const official = new URL(event.officialUrl);
  if (official.protocol !== "https:" || official.username || official.password) throw new Error(`Invalid official URL: ${event.id}`);
  if (event.image !== undefined &&
    (!event.image || typeof event.image !== "object" ||
      !/^images\/calendar\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(event.image.src) ||
      !fs.existsSync(path.join(root, event.image.src)) ||
      typeof event.image.alt !== "string" || !event.image.alt.trim() ||
      typeof event.image.caption !== "string" || !event.image.caption.trim())) {
    throw new Error(`Invalid event image, alt text or caption: ${event.id}`);
  }
  if (!Array.isArray(event.relatedArticles) || event.relatedArticles.some((article) =>
    !article.title || !/^(?:en\/discover\/)[a-z0-9/-]+\.html$/.test(article.url) || !fs.existsSync(path.join(root, article.url)))) {
    throw new Error(`Related articles must be existing local editorial pages: ${event.id}`);
  }
}

const cards = [...events].sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name)).map((event) => {
  const duration = event.end
    ? `${Math.round((Date.parse(`${event.end}T00:00:00Z`) - Date.parse(`${event.start}T00:00:00Z`)) / 86400000) + 1} days`
    : "Start date only · Duration varies";
  const dates = event.end
    ? `<time datetime="${escape(event.start)}">${escape(displayDate(event.start))}</time> – <time datetime="${escape(event.end)}">${escape(displayDate(event.end))}</time>`
    : `Start: <time datetime="${escape(event.start)}">${escape(displayDate(event.start))}</time>`;
  const related = event.relatedArticles.length
    ? `<p class="event-related">Related: ${event.relatedArticles.map((article) => `<a href="${escape(article.url)}">${escape(article.title)}</a>`).join(" · ")}</p>`
    : "";
  const visual = event.image ? event.image.src : `images/calendar/${event.category === "shows" ? "boat-show.svg" : "ocean-racing.svg"}`;
  const caption = event.image ? `<p class="event-verification">${escape(event.image.caption)}</p>` : "";
  const enquiry = `index.html?${new URLSearchParams({ subject: "Editorial or event enquiry", reference: event.name })}#contact`;
  return `        <article class="event-card" id="${escape(event.id)}" data-category="${escape(event.category)}" data-region="${escape(event.region)}" data-start="${escape(event.start)}" data-end="${escape(event.end || "")}" data-time-zone="${escape(event.timeZone)}" data-verified="${escape(event.verifiedAt)}">
          <div class="event-visual"><img src="${escape(visual)}" alt="${escape(event.image ? event.image.alt : "")}" loading="lazy" width="640" height="360"><span>${escape(categoryLabels[event.category])}</span></div>
          <div class="event-content">
            <p class="event-date">${dates}</p>
            <p class="event-duration">${escape(duration)} · ${event.dateConfidence === "confirmed" ? "Date confirmed when checked" : "Provisional — reconfirm with organiser"}</p>
            <h3>${escape(event.name)}</h3>
            <p class="event-location">${escape(event.location)}</p>
            <p class="event-description">${escape(event.description)}</p>
            ${caption}
            <p class="event-status">Status: check organiser</p>
            <p class="event-verification">Source checked: <time datetime="${escape(event.verifiedAt)}">${escape(displayDate(event.verifiedAt))}</time><span class="event-stale" hidden> · Recheck overdue</span></p>
            ${related}
            <a class="event-link" href="${escape(event.officialUrl)}">Official event information <span aria-hidden="true">↗</span></a>
            <a class="event-enquiry" href="${escape(enquiry)}">Enquire about this event <span aria-hidden="true">→</span></a>
          </div>
        </article>`;
}).join("\n");

const output = page.slice(0, page.indexOf(startMarker) + startMarker.length) + "\n" + cards + "\n        " + page.slice(page.indexOf(endMarker));
if (process.argv.includes("--check")) {
  if (output !== page) throw new Error("Calendar HTML is out of date. Run node build-calendar.cjs.");
  console.log(`Calendar is up to date (${events.length} events).`);
} else {
  fs.writeFileSync(pagePath, output);
  console.log(`Built ${events.length} calendar events.`);
}
