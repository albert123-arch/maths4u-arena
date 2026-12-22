import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {bearingText,compassPoint,rounded} from "./public-scale-drawings-tools";

export type BearingsModel="brTurn"|"brReturn"|"brMap"|"brJoin";
export type Place={x:number;y:number};
export const stationNames=["A","B","C","D","E"];
// One grid interval is 1 cm at 1 : 50 000. Use screen coordinates with north upwards.
export const stations:Place[]=[{x:1,y:5},{x:5,y:1},{x:9,y:1},{x:9,y:5},{x:5,y:5}];
export const cardinal=["north","east","south","west"];
export const turn=([start,angle,right]:number[])=>(90*start+(right?angle:-angle)+360)%360;
export function segment(a:Place,b:Place){
  const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
  if(length<1e-10)return null;
  const angle=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;
  return {length,angle,bearing:bearingText(Math.round(angle))};
}
export function joined([u,r,v,s]:number[]){
  const a=compassPoint(u,r),b=compassPoint(v,s);
  return {a,b,join:segment(a,b),angle:Math.min(Math.abs(u-v),360-Math.abs(u-v))};
}
const flag=(name:string):Limit=>[name,0,1,1];
const heading=(name:string):Limit=>[name,0,359,1];
export const bearingsLabs:Record<BearingsModel,Activity>={
  brTurn:{
    title:"Read clockwise from north",fields:[["Start axis (N E S W)",0,3,1],["Turn in degrees",0,90,1],flag("Clockwise"),flag("Trace bearing")],
    guide:["Point along the named axis. Predict the quadrant of the new direction.","Change between clockwise and anticlockwise. Trace the full bearing from north.","Why can a turn of just 5° give a bearing greater than 350°?"],
    result:v=>"Bearing "+bearingText(turn(v))+" · return "+bearingText(turn(v)+180)
  },
  brReturn:{
    title:"Move north to the other end",fields:[heading("Outward bearing"),flag("Start at B"),flag("Two north lines")],
    guide:["Imagine standing at A. Find B and predict the direction of the walk back.","Add the second north line. Switch ends and check which angle is measured clockwise.","Why do return bearings always differ by half a turn?"],
    result:([a,back])=>(back?"B → A · ":"A → B · ")+bearingText(a+180*back)
  },
  brMap:{
    title:"Plot a trail between stations",fields:[["From (A to E)",1,5,1],["To (A to E)",1,5,1],flag("Join stations"),flag("Trace bearing")],
    guide:["North is up. Each grid interval represents 0.5 km. Identify the start before you draw the line.","Choose stations by number or use the buttons. Join them, then trace clockwise from the north line at the start.","Which part of the result stays the same when you reverse a trail?"],
    result:([i,j])=>{
      const route=segment(stations[i-1],stations[j-1]);
      return route?stationNames[i-1]+" → "+stationNames[j-1]+" · "+route.bearing+" · "+rounded(route.length/2)+" km":"Same station · 0 km · no bearing.";
    }
  },
  brJoin:{
    title:"Join two destinations",fields:[heading("OA bearing"),["OA (km)",1,10,1],heading("OB bearing"),["OB (km)",1,10,1],flag("Join A to B")],
    guide:["Draw two rays from O. Predict whether triangle OAB is isosceles.","Join the outer points. Change one distance without changing the bearings. Look at the new direction from A.","Which angle stays fixed when the distances change? When is there no bearing from A to B?"],
    result:v=>{
      const {join,angle}=joined(v);
      return join?"Angle at O "+angle+"° · A → B "+join.bearing+" · "+rounded(join.length)+" km":"A and B coincide · 0 km · no bearing.";
    }
  }
};
export const isBearingsModel=(model:string):model is BearingsModel=>Object.hasOwn(bearingsLabs,model);
