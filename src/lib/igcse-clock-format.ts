const minutesPerDay = 24*60;
const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const wrap = (value: number, period: number) => ((value % period) + period) % period;

export type ClockNotation = "24-hour" | "12-hour" | "day-and-time";

export function formatClock(minutes: number) {
  const time = wrap(minutes,minutesPerDay);
  const hours = String(Math.floor(time/60)).padStart(2,"0");
  return hours+":"+String(time%60).padStart(2,"0");
}

export function formatWeekTime(minutesFromMonday: number) {
  return days[wrap(Math.floor(minutesFromMonday/minutesPerDay),days.length)]+" "+formatClock(minutesFromMonday);
}

function clock24(input: string) {
  const match = /^(\d{1,2})\s*:?\s*(\d{2})$/.exec(input);
  if (!match) return;
  const hour = Number(match[1]), minute = Number(match[2]);
  if (hour < 24 && minute < 60) return hour*60+minute;
}

export function readClock(input: string, notation: ClockNotation) {
  const value = input.trim().toLowerCase();
  if (notation === "24-hour") return clock24(value);
  if (notation === "12-hour") {
    const match = /^(\d{1,2})\s*[:.]\s*(\d{2})\s*([ap])\s*\.?\s*m\.?$/.exec(value);
    if (!match) return;
    const hour = Number(match[1]), minute = Number(match[2]);
    if (hour >= 1 && hour <= 12 && minute < 60) return (hour%12 + (match[3]==="p" ? 12 : 0))*60+minute;
    return;
  }
  const match = /^([a-z]+),?\s+(.+)$/.exec(value);
  if (!match) return;
  const day = days.findIndex(name=>name.toLowerCase()===match[1]);
  const time = clock24(match[2]);
  if (day >= 0 && time !== undefined) return day*minutesPerDay+time;
}
