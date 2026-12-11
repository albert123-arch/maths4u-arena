import { terminatingDecimal } from "./equivalent-forms-model";
import { calculateRational, rationalText } from "./four-operations-model";
import { compareRationalValues } from "./igcse-answer-format";

export type RatesLab = "unit-rate" | "currency" | "flow" | "fuel" | "compound" | "density" | "speed" | "units" | "journey" | "avg" | "method";
export type RatesControl = { key: string; label: string } & (
  { options: [string, string][]; value: string } | { min: number; max: number; step: number; value: number }
);
export type RatesMethod = [question: string, answer: string, explanation: string];
export type RatesFigure =
  | { kind: "table"; rows: [string, string | number][] }
  | { kind: "tank"; initial: number; final: number; capacity: number }
  | { kind: "bars"; labels: [string, string]; readings: [string, string]; sizes: [number, number]; unit: string }
  | { kind: "cuboid"; length: number; width: number; height: number }
  | { kind: "timeline"; times: [number, number, number]; distances: [number, number] };

type Prediction = {
  prompt: string; answer: string; explanation: string;
  options?: string[]; figure?: RatesFigure; hiddenControl?: string;
};

function fraction(numerator: number, denominator: number) {
  const result = calculateRational(String(numerator), String(denominator), "÷")!;
  return terminatingDecimal(result.n, result.d) ?? rationalText(result);
}

const compoundMeasures = {
  d: ["mass (g)", "volume (cm³)", "density (g/cm³)"],
  p: ["force (N)", "area (m²)", "pressure (N/m²)"],
  n: ["population", "area (km²)", "population density (people/km²)"],
} as const;

export function ratesPrediction(lab: RatesLab, values: Record<string, string | number>, methods: RatesMethod[]): Prediction {
  const a = Number(values.a), b = Number(values.b);
  switch (lab) {
    case "unit-rate": {
      const hours = Number(values.h), minutes = Number(values.m), hourly = Number(values.p);
      const elapsed = 60*hours+minutes, time = fraction(elapsed,60), pay = fraction(hourly*elapsed,60);
      return { prompt: `How much is earned, in dollars, for ${hours} h ${minutes} min at $${hourly} per hour?`,
        answer: pay, explanation: `Convert ${elapsed} minutes to ${time} hours and multiply by the hourly pay.`,
        figure: { kind: "table", rows: [["Time (h)",time],["Rate ($/h)",hourly],["Pay ($)",pay]] } };
    }
    case "currency": {
      const tenths = Number(values.r), rate = fraction(tenths,10), forward = values.dir === "f";
      const converted = forward ? fraction(a*tenths,10) : fraction(a*10,tenths);
      return { prompt: `At the fictional exchange rate of $1 = ${rate} Q, convert ${a} ${forward ? "dollars to Q" : "Q to dollars"}. Give an exact value.`,
        answer: converted, explanation: `${forward ? "Multiply" : "Divide"} by the number of Q per dollar, ${rate}.`,
        figure: { kind: "table", rows: [["Given", a],["Operation",(forward ? "× " : "÷ ")+rate],["Converted",converted]] } };
    }
    case "flow": {
      const initial = Number(values.s), inflow = Number(values.in), outflow = Number(values.out), minutes = Number(values.t);
      const net = inflow-outflow, final = initial+net*minutes;
      return { prompt: `A 120 L tank holds ${initial} L. Inflow is ${inflow} L/min and outflow is ${outflow} L/min. How many litres does it hold after ${minutes} min?`,
        answer: String(final), explanation: `Net flow is ${net} L/min. Add the change of ${net*minutes} L to the initial volume.`,
        figure: {kind:"tank",initial,final,capacity:120} };
    }
    case "fuel": {
      const distance = Number(values.d);
      const useA = fraction(a*distance,100), useB = fraction(distance,b), order = compareRationalValues(useA,useB);
      return { prompt: `A uses ${a} L per 100 km. B travels ${b} km per litre. Which uses less fuel over ${distance} km?`,
        answer: order === -1 ? "A" : order === 1 ? "B" : "Equal", options: ["A","B","Equal"],
        explanation: `For the same distance, A uses ${useA} L and B uses ${useB} L.`,
        figure: { kind: "bars", labels: ["Vehicle A","Vehicle B"], readings: [useA,useB], sizes: [a*distance/100,distance/b], unit: "L" } };
    }
    case "compound": {
      const [numerator,denominator,measure] = compoundMeasures[values.kind as keyof typeof compoundMeasures];
      const rate = fraction(a,b), task = values.task;
      const question = task === "a" ? `Given ${measure} ${rate} and ${denominator} ${b}, find ${numerator}.`
        : task === "b" ? `Given ${numerator} ${a} and ${measure} ${rate}, find ${denominator}.`
        : `Given ${numerator} ${a} and ${denominator} ${b}, find ${measure}.`;
      const explanation = task === "a" ? "Multiply the rate by the denominator quantity."
        : task === "b" ? "Divide the numerator quantity by the rate." : "Divide the numerator quantity by the denominator quantity.";
      return { prompt: `${measure} = ${numerator} ÷ ${denominator}. ${question}`, explanation,
        answer: task === "a" ? String(a) : task === "b" ? String(b) : rate,
        hiddenControl: task === "a" || task === "b" ? task : undefined,
        figure: { kind: "table", rows: [[numerator,a],[denominator,b],[measure,rate]] } };
    }
    case "density": {
      const mass = Number(values.m), length = Number(values.l), width = Number(values.w), height = Number(values.h);
      const volume = length*width*height;
      return { prompt: `A cuboid has mass ${mass} g and dimensions ${length} × ${width} × ${height} cm. Calculate the exact density in g/cm³ using density = mass ÷ volume.`,
        answer: fraction(mass,volume), explanation: `Volume is ${volume} cm³. Divide ${mass} g by ${volume} cm³.`,
        figure: { kind: "cuboid", length,width,height } };
    }
    case "speed": {
      const speed = Number(values.s), minutes = Number(values.m), task = values.task;
      const distance = fraction(speed*minutes,60);
      const question = task === "s" ? `A traveller covers ${distance} km in ${minutes} min. Find the speed in km/h.`
        : task === "d" ? `A traveller moves at ${speed} km/h for ${minutes} min. Find the distance in kilometres.`
        : `A traveller covers ${distance} km at ${speed} km/h. Find the time in minutes.`;
      const explanation = task === "t" ? "Divide distance by speed to find hours, then multiply by 60 to find minutes."
        : `Convert ${minutes} minutes to ${fraction(minutes,60)} hours. ${task === "s" ? "Divide distance by time." : "Multiply speed by time."}`;
      return { prompt: question, explanation, answer: task === "s" ? String(speed) : task === "d" ? distance : String(minutes),
        hiddenControl: task === "s" ? "s" : task === "t" ? "m" : undefined,
        figure: { kind: "table", rows: [["Distance (km)",distance],["Speed (km/h)",speed],["Time (min)",minutes]] } };
    }
    case "units": {
      const value = Number(values.v), forward = values.dir === "f";
      const converted = forward ? fraction(value*18,5) : fraction(value*5,18);
      return { prompt: `Convert ${value} ${forward ? "m/s to km/h" : "km/h to m/s"}. Give an exact value.`,
        answer: converted,
        explanation: `There are 3600 seconds per hour and 1000 metres per kilometre. ${forward ? "Multiply" : "Divide"} by 3.6.`,
        figure: { kind: "table", rows: [[forward ? "Given (m/s)" : "Given (km/h)",value],
          ["Conversion",forward ? "× 3.6" : "÷ 3.6"],[forward ? "Result (km/h)" : "Result (m/s)",converted]] } };
    }
    case "journey": {
      const first = Number(values.d1), second = Number(values.d2);
      const times = [Number(values.t1),Number(values.stop),Number(values.t2)] as [number,number,number];
      const distance = first+second, elapsed = times[0]+times[1]+times[2];
      return { prompt: `A journey covers ${first} km in ${times[0]} min, stops for ${times[1]} min, then covers ${second} km in ${times[2]} min. Find the exact average speed in km/h.`,
        answer: fraction(distance*60,elapsed), explanation: `The whole journey covers ${distance} km in ${elapsed} minutes. Divide by ${fraction(elapsed,60)} hours.`,
        figure: { kind: "timeline",times,distances:[first,second] } };
    }
    case "avg": {
      const distance = Number(values.d), average = fraction(2*a*b,a+b), mean = fraction(a+b,2);
      return { prompt: `A return trip covers ${distance} km each way, at ${a} km/h outward and ${b} km/h returning. Find the exact average speed in km/h.`,
        answer: average, explanation: `The total distance is ${2*distance} km and the total time is ${fraction(distance*(a+b),a*b)} hours.`,
        figure: { kind: "bars", labels: ["Actual average","Simple mean"], readings: [average,mean], sizes: [2*a*b/(a+b),(a+b)/2], unit: "km/h" } };
    }
    case "method": {
      const [prompt,answer,explanation] = methods[Number(values.q)];
      return { prompt,answer,explanation,options: methods.map(method=>method[1]) };
    }
  }
}

export function checkRatesPrediction(prediction: Prediction, input: string) {
  return prediction.options ? input === prediction.answer : compareRationalValues(input,prediction.answer) === 0;
}
