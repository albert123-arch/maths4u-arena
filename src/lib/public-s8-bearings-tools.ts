import type {Activity} from "./public-activities";
import {bearingText,rounded} from "./public-scale-drawings-tools";

export type BearingsStage8Model="s8LakeSurvey"|"s8WaypointTurn";
export function lakeDistance8([angle,cm,scale]:number[]){
  const km=cm*scale;
  return {km,miles:km/1.6,back:bearingText(angle+180)};
}
export function waypoint8([start,turn,right]:number[]){
  const end=(360+start+(right?turn:-turn))%360;
  const back=(start+180)%360;
  return {end,back,inside:180-turn};
}
export const bearingsStage8Labs:Record<BearingsStage8Model,Activity>={
  s8LakeSurvey:{
    title:"Plot a lakeside station",
    fields:[["Direction from the pier",0,359,1],["Map length in cm",1,10,.5],["Kilometres per cm",.5,5,.5],["Show distance circle",0,1,1]],
    guide:["Face north at the pier. Predict a possible station position from the direction and the map length.",
      "Rotate the ray without changing its length. Compare the distance circle for several possible directions. Then change only the scale.",
      "Use 1 mile ≈ 1.6 km. Explain which changes affect the return bearing and which affect the actual distance."],
    result:v=>{const p=lakeDistance8(v);return p.km+" km · about "+rounded(p.miles)+" miles · back "+p.back}
  },
  s8WaypointTurn:{
    title:"Change direction at a waypoint",
    fields:[["Arrival bearing",0,359,1],["Turn at the marker",0,180,1],["Right turn",0,1,1],["Show the reverse ray",0,1,1]],
    guide:["The arrow arrives at the centre and continues along the dotted line. Turn from that forward direction.",
      "Switch between right and left. Show the ray back to the start. Compare the turning angle with the angle inside the route.",
      "Predict a turn across north. Which measurement must be reduced by a full turn? Explain why the interior angle and the turn add to 180°."],
    result:v=>{const x=waypoint8(v);return "Departure "+bearingText(x.end)+" · back "+bearingText(x.back)+" · interior "+x.inside+"°"}
  }
};
export const isBearingsStage8Model=(m:string):m is BearingsStage8Model=>Object.hasOwn(bearingsStage8Labs,m);
