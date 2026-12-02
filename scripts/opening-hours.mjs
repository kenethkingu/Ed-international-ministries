const WEEKDAYS = new Set([
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]);
const TIME_PATTERN = /^(\d{1,2})(?::(\d{2}))?(?: (AM|PM))?$/;
const RANGE_SEPARATOR = " to ";
const HALF_DAY_HOURS = 12;
const SCHEMA_DAY_BASE = "https://schema.org/";

function parseTime(text) {
  const match = TIME_PATTERN.exec(text.trim());
  if (!match) {
    return null;
  }
  return { hour: Number(match[1]), minute: match[2] ?? "00", meridiem: match[3] };
}

function to24Hour({ hour, minute }, meridiem) {
  const base = (hour % HALF_DAY_HOURS) + (meridiem === "PM" ? HALF_DAY_HOURS : 0);
  return `${String(base).padStart(2, "0")}:${minute}`;
}

function parseRange(range) {
  const [start, end] = range.split(RANGE_SEPARATOR).map(parseTime);
  if (!start || !end?.meridiem) {
    return null;
  }
  return {
    opens: to24Hour(start, start.meridiem ?? end.meridiem),
    closes: to24Hour(end, end.meridiem),
  };
}

function specifications(day) {
  if (!WEEKDAYS.has(day.day?.en)) {
    return [];
  }
  const ranges = day.main ? [day.main] : (day.slots ?? []);
  return ranges
    .map((entry) => parseRange(entry.time))
    .filter(Boolean)
    .map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `${SCHEMA_DAY_BASE}${day.day.en}`,
      ...hours,
    }));
}

export function openingHours(schedule) {
  return schedule.flatMap(specifications);
}
