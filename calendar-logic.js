(function (root, factory) {
  const logic = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  else root.CalendarLogic = logic;
})(globalThis, function () {
  function localDate(now, timeZone) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone, year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(now);
    const get = (type) => parts.find((part) => part.type === type).value;
    return `${get("year")}-${get("month")}-${get("day")}`;
  }

  function eventStatus(start, end, today) {
    if (today < start) return "upcoming";
    if (!end) return today === start ? "start-today" : "started";
    return today <= end ? "ongoing" : "past";
  }

  function matches(event, filters) {
    if (filters.period === "current" && !["upcoming", "ongoing", "start-today"].includes(event.status)) return false;
    if (filters.period === "started" && event.status !== "started") return false;
    if (filters.period === "past" && event.status !== "past") return false;
    if (filters.category !== "all" && filters.category !== event.category) return false;
    if (filters.region !== "all" && filters.region !== event.region) return false;
    if (filters.from && (event.end || event.start) < filters.from) return false;
    if (filters.to && event.start > filters.to) return false;
    return true;
  }

  return { localDate, eventStatus, matches };
});
