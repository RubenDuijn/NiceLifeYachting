const filters = document.querySelector("#calendar-filters");
const list = document.querySelector("#event-list");
const cards = Array.from(list.querySelectorAll(".event-card"));
const count = document.querySelector("#calendar-count");
const error = document.querySelector("#calendar-error");
const empty = document.querySelector("#calendar-empty");
const labels = {
  upcoming: "Upcoming",
  ongoing: "Within scheduled dates — check organiser",
  past: "Scheduled dates passed — check organiser",
  "start-today": "Start today — check race status",
  started: "Start date passed — check race status"
};
const priorities = { ongoing: 0, "start-today": 0, upcoming: 1, started: 2, past: 3 };

function updateCalendar() {
  const values = Object.fromEntries(new FormData(filters));
  const invalidRange = values.from && values.to && values.from > values.to;
  error.hidden = !invalidRange;
  error.textContent = invalidRange ? "The end date must be on or after the start date." : "";
  const now = new Date();
  const todayUTC = now.toISOString().slice(0, 10);
  let visible = 0;
  const rows = cards.map((card) => {
    const data = card.dataset;
    const status = CalendarLogic.eventStatus(data.start, data.end, CalendarLogic.localDate(now, data.timeZone));
    const stale = Date.parse(`${todayUTC}T00:00:00Z`) - Date.parse(`${data.verified}T00:00:00Z`) > 90 * 86400000;
    card.querySelector(".event-status").textContent = `Status: ${labels[status]}`;
    card.querySelector(".event-stale").hidden = !stale;
    const show = !invalidRange && CalendarLogic.matches({ ...data, status }, values);
    card.hidden = !show;
    if (show) visible += 1;
    return { card, status, start: data.start };
  });
  rows.sort((a, b) => priorities[a.status] - priorities[b.status] ||
    (priorities[a.status] >= 2 ? b.start.localeCompare(a.start) : a.start.localeCompare(b.start)));
  rows.forEach(({ card }, index) => {
    if (list.children[index] !== card) list.insertBefore(card, list.children[index] || null);
  });
  const countText = invalidRange ? "Please correct the date range." : `${visible} ${visible === 1 ? "event" : "events"} shown. Date filters use the listed race start when no end date is available.`;
  if (count.textContent !== countText) count.textContent = countText;
  empty.hidden = invalidRange || visible !== 0;
}

filters.addEventListener("input", updateCalendar);
filters.addEventListener("change", updateCalendar);
filters.addEventListener("reset", () => setTimeout(updateCalendar, 0));
function showLinkedEvent() {
  const card = document.getElementById(window.location.hash.slice(1));
  if (!card || !card.classList.contains("event-card")) return;
  filters.reset();
  filters.elements.period.value = "all";
  updateCalendar();
  card.scrollIntoView();
}
window.addEventListener("hashchange", showLinkedEvent);
updateCalendar();
filters.hidden = false;
showLinkedEvent();
setInterval(updateCalendar, 60000);
