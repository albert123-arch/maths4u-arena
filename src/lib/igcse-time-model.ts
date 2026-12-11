import { formatClock, formatWeekTime } from "./igcse-clock-format";
import { checkIgcseFormat, compareRationalValues, type IgcseAnswerFormat } from "./igcse-answer-format";

export type TimeLab = "units" | "clock" | "twelve" | "timeline" | "timetable" | "zones";
export type TimeControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);
export type TimeFigure =
  | { kind: "clock"; minutes: number }
  | { kind: "timeline"; start: number; duration: number }
  | { kind: "timetable"; departures: number[] }
  | { kind: "table"; rows: [string,string | number][] };

type Prediction = { prompt: string; answer: string; explanation: string; format: IgcseAnswerFormat; figure?: TimeFigure };
const clockFormat = {kind:"clock-time",notation:"24-hour"} as const;

function offsetLabel(offset: number) {
  return "UTC"+(offset < 0 ? "−" : "+")+Math.abs(offset);
}

export function timePrediction(lab: TimeLab, values: Record<string,string | number>): Prediction {
  switch (lab) {
    case "units": {
      const hours = Number(values.h), minutes = Number(values.m), seconds = Number(values.s);
      return { prompt:`Convert ${hours} h ${minutes} min ${seconds} s to total seconds.`,
        answer:String(hours*3600+minutes*60+seconds), format:{kind:"exact-rational"},
        explanation:`Multiply ${hours} by 3600 and ${minutes} by 60, then add the ${seconds} seconds.`,
        figure:{kind:"table",rows:[[`${hours} hours in seconds`,hours*3600],[`${minutes} minutes in seconds`,minutes*60],["Remaining seconds",seconds]]} };
    }
    case "clock": {
      const hours = Number(values.h), minutes = Number(values.m), time = hours*60+minutes;
      return { prompt:`Read this ${hours<12 ? "a.m." : "p.m."} clock in 24-hour format.`,
        answer:formatClock(time), format:clockFormat,
        explanation:`The minute hand shows ${minutes} minutes. The hour hand advances between each pair of hour numbers.`,
        figure:{kind:"clock",minutes:time} };
    }
    case "twelve": {
      const hour = Number(values.h), minute = Number(values.m);
      const minuteText = String(minute).padStart(2,"0");
      const time = (hour%12+(values.pm==="p.m." ? 12 : 0))*60+minute;
      return { prompt:`Convert ${hour}:${minuteText} ${values.pm} to 24-hour time.`, answer:formatClock(time), format:clockFormat,
        explanation:"Midnight starts with 00 and noon starts with 12. For other p.m. hours add 12 to the hour number.",
        figure:{kind:"clock",minutes:time} };
    }
    case "timeline": {
      const start = Number(values.start), duration = Number(values.duration), finish = start+duration;
      return { prompt:`A session starts at ${formatClock(start)} and lasts ${duration} minutes. Give the finish clock time.`,
        answer:formatClock(finish), format:clockFormat,
        explanation:finish>=1440 ? "The elapsed minutes take the finish into the next day. Subtract 1440 minutes to read the next day's clock."
          : "Add the duration to the starting time. The finish is on the same day.",
        figure:{kind:"timeline",start,duration} };
    }
    case "timetable": {
      const arrival = 480+Number(values.arrival), transfer = Number(values.transfer);
      const earliest = arrival+transfer;
      const departures = [500,520,540,560,580];
      const selected = departures.find(time=>time>=earliest)!;
      return { prompt:`You arrive at ${formatClock(arrival)} and need at least ${transfer} minutes to transfer. Which is the earliest feasible departure?`,
        answer:formatClock(selected), format:clockFormat,
        explanation:`You are ready at ${formatClock(earliest)}. A departure at that time or later is feasible.`,
        figure:{kind:"timetable",departures} };
    }
    case "zones": {
      const start = Number(values.start), duration = Number(values.dur), origin = Number(values.a), destination = Number(values.b);
      const arrival = start-origin*60+duration+destination*60;
      return { prompt:`Leave a city at ${offsetLabel(origin)} on Monday at ${formatClock(start)}. The flight lasts ${duration} minutes and arrives in a city at ${offsetLabel(destination)}. Give the local arrival day and 24-hour time.`,
        answer:formatWeekTime(arrival), format:{kind:"clock-time",notation:"day-and-time"},
        explanation:`Subtract the origin offset to find the UTC departure. Add the flight duration and then the destination offset.`,
        figure:{kind:"table",rows:[[`Origin (${offsetLabel(origin)})`,formatWeekTime(start)],
          ["UTC departure",formatWeekTime(start-origin*60)],["UTC arrival",formatWeekTime(arrival-destination*60)],
          [`Destination (${offsetLabel(destination)})`,formatWeekTime(arrival)]]} };
    }
  }
}

export function checkTimePrediction(prediction: Prediction, input: string) {
  return checkIgcseFormat(prediction.format,input,prediction.answer,(a,b)=>compareRationalValues(a,b)===0);
}
