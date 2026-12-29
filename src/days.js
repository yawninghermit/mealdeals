// Stored days use these two-letter codes, in whatever order the poster tapped them.
export const DAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const NAMES = { Mo: "Mon", Tu: "Tue", We: "Wed", Th: "Thu", Fr: "Fri", Sa: "Sat", Su: "Sun" };

// ["Fr","Mo","Tu","We","Th"] reads "Mon–Fri", and Sunday joins on to Monday, so a deal
// that skips Friday and Saturday reads "Sun–Thu". No days saved means nobody said.
export const daysLabel = (days) => {
  const on = WEEK.map(d => (days || []).includes(d));
  if (!on.includes(true)) return "";
  if (!on.includes(false)) return "Every day";

  const runs = [];
  on.forEach((isOn, i) => {
    if (!isOn || on[(i + 6) % 7]) return; // only start where the day before is off
    const run = [];
    for (let j = i; on[j % 7]; j++) run.push(NAMES[WEEK[j % 7]]);
    runs.push(run.length > 2 ? `${run[0]}–${run.at(-1)}` : run.join(", "));
  });
  return runs.join(", ");
};

export const runsToday = (deal, now = new Date()) =>
  !deal.expiredAt && (deal.days || []).includes(DAYS_SHORT[now.getDay()]);
