import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {signed,type XY} from "./public-am-vector-notation-tools";

export type AmVelocityBearingsModel="amAxesBearing"|"amResolveTurn"|"amBearingParts"|"amReadVelocity"|"amJourneyClock";
const view:Limit=["View",0,2,1];
const speed:Limit=["Speed",1,20,1];
const angle:Limit=["Steps of 15°",0,23,1];
const east:Limit=["East component",-12,12,1],north:Limit=["North component",-12,12,1];
export const wrapTurn=(a:number)=>(360+a%360)%360;
export const bearingText=(a:number)=>String(wrapTurn(Math.round(a))).padStart(3,"0")+"°";
export function trueBearing([x,y]:XY){
  return x||y?wrapTurn(Math.atan2(x,y)*180/Math.PI):null;
}
const clean=(x:number)=>Math.abs(x)<1e-10?0:x;
export function resolveBearing(v:number,b:number):XY{
  const a=b*Math.PI/180;
  return [clean(v*Math.sin(a)),clean(v*Math.cos(a))];
}
export const toTwo=(n:number)=>signed(Number(n.toFixed(2)));
export const compassPoint=([x,y]:XY)=>!x&&!y?"Stationary":(y<0?"S":y>0?"N":"")+(x<0?"W":x>0?"E":"");
export function courseTrial(model:AmVelocityBearingsModel,v:number[]){
  const [a,b,c]=v,view=v.at(-1)!;
  const clock=model==="amJourneyClock",read=model==="amReadVelocity",turn=model==="amResolveTurn",axes=model==="amAxesBearing";
  const control=axes?0:turn||model==="amBearingParts"?1:clock?2:c;
  const angle=15*(axes?a:b),speed=axes?1:a;
  const u:XY=clock||read?[a,b]:resolveBearing(speed,turn?90-angle:angle);
  const r=Math.hypot(...u),bearing=trueBearing(u),hours=clock?c/4:1;
  const delta:XY=[hours*u[0],hours*u[1]];
  const legend=clock?"km/h":"m/s";
  const pair=([x,y]:XY)=>"E "+toTwo(x)+", N "+toTwo(y);
  const bText=bearing===null?"No bearing":"Bearing "+bearingText(bearing);
  const compass=compassPoint(u);
  let title=bText+" · "+speed+" m/s",note=pair(u)+" m/s";
  let explain="Measure clockwise from north. The east component uses sine and the north component uses cosine. Values are shown to at most two decimal places.";
  if(axes){
    title=bText;
    note="Direction "+compass+" · return "+bearingText(bearing!+180);
    explain="Turn clockwise from north. Reverse a journey by adding half a turn, then subtract 360° if necessary.";
  }else if(turn){
    title=angle+"° anticlockwise from E · "+speed+" m/s";
    explain="This angle starts at east. Cosine now gives the east component and sine gives the north component. Components are shown to at most two decimal places.";
  }else if(read||clock){
    title=pair(u)+" "+legend;
    note=clock?"After "+c*15+" min · "+pair(delta)+" km":"Speed "+toTwo(r)+" m/s · "+bText;
    explain=clock?"Convert the minutes into hours and multiply each component by that time. Tick marks represent equal time steps.":
      "Find the speed from the two perpendicular components. Choose the quadrant before measuring clockwise from north. The bearing is rounded to the nearest degree.";
  }
  return {title,view,control,angle,u,r,bearing,delta,compass,clock,axes,turn,read,explain,report:title+" · "+note};
}
export const amVelocityBearingsLabs:Record<AmVelocityBearingsModel,Activity>={
  amAxesBearing:{
    title:"Turn a compass bearing",fields:[angle,view],
    guide:["One tick is 15° clockwise from north. Find east, south and west on the dial.",
      "Choose an oblique direction and predict the signs of both components.",
      "Reverse the trip and check how the three-figure bearing changes."],
    result:v=>courseTrial("amAxesBearing",v).report
  },
  amResolveTurn:{
    title:"Resolve from the east axis",fields:[speed,angle,view],
    guide:["Measure anticlockwise from east. Predict the component adjacent to the angle.",
      "Move the angle through the four quadrants. Where is the horizontal component negative?",
      "Change the speed at a fixed angle. Which two quantities scale together?"],
    result:v=>courseTrial("amResolveTurn",v).report
  },
  amBearingParts:{
    title:"Resolve from north",fields:[speed,angle,view],
    guide:["Read the bearing clockwise from north. Draw a right triangle to the east axis.",
      "Compare equal turns east and west of north. Which component changes sign?",
      "Move to a whole quarter turn. Predict which component vanishes."],
    result:v=>courseTrial("amBearingParts",v).report
  },
  amReadVelocity:{
    title:"Recover a bearing",fields:[east,north,["Drag north component",0,1,1],view],
    guide:["Drag a component across zero. Read east and north as signed values.",
      "Choose the quadrant, then use a right triangle to find the acute reference angle.",
      "Try both components at zero. Explain why you cannot report a direction."],
    result:v=>courseTrial("amReadVelocity",v).report
  },
  amJourneyClock:{
    title:"Track a constant velocity",fields:[east,north,["Quarter hours",0,8,1],view],
    guide:["Choose a velocity in kilometres per hour. The full guide shows two hours of travel.",
      "Advance the clock by a quarter of an hour. Predict the changes of the two coordinates.",
      "Compare the displacement at 30 and 90 minutes. What stays constant?"],
    result:v=>courseTrial("amJourneyClock",v).report
  }
};
export const isAmVelocityBearingsModel=(key:string):key is AmVelocityBearingsModel=>Object.hasOwn(amVelocityBearingsLabs,key);
