import type {Activity} from "./public-activities";
export type DistanceUnits8Model="s8MileScale"|"s8TwoTrips"|"s8JourneyTime"|"s8MetricStrip";
export const tidyDistance8=(n:number)=>Number(n.toFixed(6));
export function distancePair8([amount,fromKm]:number[]){
  const miles=fromKm?amount*5/8:amount,km=fromKm?amount:amount*8/5;
  return {miles:tidyDistance8(miles),km:tidyDistance8(km)};
}
export function trips8([a,b]:number[]){
  const diff=tidyDistance8(a*1.6-b);
  return {first:tidyDistance8(a*1.6),second:b,gap:Math.abs(diff),longer:diff>0?"A":diff<0?"B":"equal"};
}
export function ride8([speed,minutes,kmSpeed]:number[]){
  const {km,miles}=distancePair8([speed,kmSpeed]);
  return {kmh:km,mph:miles,km:km*minutes/60,miles:miles*minutes/60};
}
export const distanceUnits8Labs:Record<DistanceUnits8Model,Activity>={
  s8MetricStrip:{
    title:"Read the same length in two units",
    fields:[["Length in millimetres",1,2000,1],["Mark centimetres",0,1,1]],
    guide:["Imagine a strip with one millimetre as its smallest division.",
      "Compare the numbers for the same endpoint, then mark groups of ten. The drawing is a model, not a physical ruler.",
      "Explain why a longer unit gives a smaller numerical measurement."],
    result:([mm])=>mm+" mm · "+mm/10+" cm · "+mm/1000+" m"
  },
  s8MileScale:{
    title:"Align the mile and kilometre scales",
    fields:[["Starting length",.025,500,.025],["Start in kilometres",0,1,1],["Reveal matching measure",0,1,1]],
    guide:["Use the approximation 5 miles ≈ 8 km. Decide which reading should have the larger number.",
      "Trace the marker between the two scales. Keep the starting number and change its unit. Reveal the corresponding measurement.",
      "Explain why multiplying and dividing by 1.6 undo one another. Test a distance below one mile."],
    result:v=>{const p=distancePair8(v);return p.miles+" miles ≈ "+p.km+" km"}
  },
  s8TwoTrips:{
    title:"Compare two routes in one unit",
    fields:[["Route A in miles",.125,500,.125],["Route B in km",.125,800,.125],["Show kilometres for A",0,1,1]],
    guide:["Use 5 miles ≈ 8 kilometres. Predict which route is longer before calculating.",
      "Match both lengths against the same horizontal scale. Change B until the bars have the same endpoint.",
      "Explain how a shorter number can represent a longer route. What happens to the gap if both journeys double?"],
    result:v=>{const p=trips8(v);return "A "+p.first+" km · B "+p.second+" km · gap "+p.gap+" km · "+p.longer}
  },
  s8JourneyTime:{
    title:"Follow a journey at constant speed",
    fields:[["Speed per hour",1,140,1],["Elapsed minutes",1,240,1],["Use km/h",0,1,1]],
    guide:["Predict the one-hour distance in both units using 5 miles ≈ 8 kilometres.",
      "Change the elapsed time. Inspect the marker at 30, 60 and 90 minutes. Its height shows distance in kilometres.",
      "Explain the straight line. Which measurement changes if you express the same speed and distance in miles?"],
    result:v=>{const r=ride8(v);return "Distance ≈ "+tidyDistance8(r.km)+" km · "+tidyDistance8(r.miles)+" miles"}
  }
};
export const isDistanceUnits8Model=(m:string):m is DistanceUnits8Model=>Object.hasOwn(distanceUnits8Labs,m);
