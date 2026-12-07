import type { OpeningHours } from "@/data/cafe";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "07:30" -> "7:30 am", "22:00" -> "10:00 pm" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Current weekday (0–6) and minutes since midnight in the café's time zone. */
function nowIn(timeZone: string, date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenState =
  | { open: true; closes: string }
  | { open: false; opens: string; daysAway: number; dayName: string };

/**
 * Works out whether the café is open right now.
 * When closed, `daysAway` is 0 if it reopens later today, 1 for tomorrow, and so on.
 */
export function openState(hours: OpeningHours[], timeZone: string, date = new Date()): OpenState {
  const { day, minutes } = nowIn(timeZone, date);
  const today = hours.find((h) => h.days.includes(day));

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, closes: formatTime(today.close) };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, opens: formatTime(today.open), daysAway: 0, dayName: DAY_NAMES[day] };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const next = hours.find((h) => h.days.includes(d));
    if (next) {
      return { open: false, opens: formatTime(next.open), daysAway: i, dayName: DAY_NAMES[d] };
    }
  }
  return { open: false, opens: "", daysAway: 0, dayName: "" };
}
