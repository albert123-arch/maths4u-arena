import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {pointText,unitText,type XY} from "./public-am-vector-notation-tools";
import {vectorSum} from "./public-am-vector-operations-tools";
import {bearingText,trueBearing,toTwo} from "./public-am-velocity-bearings-tools";

export type AmVelocityCompositionModel="amGroundArrow"|"amUndoDrift"|"amStraightAcross"|"amRiverClock"|"amCompareTracks";
const f=(title:string,n=6):Limit=>[title,-n,n,1];
const view:Limit=["View",0,2,1];
const flow:Limit[]=[f("Flow east",4),f("Flow north",4),["Drag north flow",0,1,1],view];
const trials:[XY,XY,XY,XY][]=[
  [[-2,1],[2,0],[2,-3],[0,2]],
  [[-2,1],[2,0],[2,-3],[0,1]],
  [[0,0],[1,2],[6,3],[-1,1]],
  [[0,0],[1,0],[3,0],[1,0]],
  [[1,1],[2,-1],[-1,2],[0,0]],
  [[-1,3],[2,-1],[2,0],[0,1]],
  [[0,0],[2,0],[0,0],[0,2]]
];
export function afterTime(p:XY,v:XY,t:number):XY{return [p[0]+t*v[0],p[1]+t*v[1]];}
export function encounter(a:XY,u:XY,b:XY,w:XY){
  const dx=b[0]-a[0],dy=b[1]-a[1],vx=u[0]-w[0],vy=u[1]-w[1];
  if(!vx&&!vy)return !dx&&!dy?"Together throughout":"Constant separation";
  if(dx*vy!==dy*vx)return "No common time";
  const t=vx?dx/vx:dy/vy;
  if(t<0)return "Only before the start";
  return "Meet at "+t+" h · "+pointText(afterTime(a,u,t));
}
const coordinates=([x,y]:XY)=>"("+toTwo(x)+", "+toTwo(y)+")";
export function driftTrial(model:AmVelocityCompositionModel,v:number[]){
  const [x,y,c,d]=v,view=v.at(-1)!;
  if(model==="amCompareTracks"){
    const [A,u,B,w]=trials[x-1],time=y/2,P=afterTime(A,u,time),Q=afterTime(B,w,time);
    const title="Pair "+x+" · "+time+" h";
    const report=title+" · "+encounter(A,u,B,w);
    const explain="Compare both coordinates at one common time. A shared point on two tracks alone does not prove a meeting.";
    const info="A starts at "+pointText(A)+" with velocity "+unitText(u)+". B starts at "+pointText(B)+" with velocity "+unitText(w)+". Positions in km, velocities in km/h.";
    return {kind:"tracks",A,B,P,Q,u,w,info,title,control:1,view,report,explain} as const;
  }
  if(model==="amRiverClock"){
    const t=d/4,tip:XY=[y*t,x*t],landing:XY=[y*c/x,c];
    const title="Width "+c+" km · time "+d*15+" min";
    const info="Across "+x+" km/h, east component "+y+" km/h.";
    const report=title+" · first arrival "+toTwo(c/x)+" h · east shift "+toTwo(landing[0])+" km · "+(tip[1]<c?"Still crossing":tip[1]===c?"At the bank":"Past the bank");
    const explain="Only the north component reduces the distance to the opposite bank. The clock can continue the straight path beyond it. Values shown to at most two decimal places.";
    return {kind:"bank",tip,landing,width:c,info,title,control:3,view,report,explain} as const;
  }
  if(model==="amStraightAcross"){
    const cancel=!!c,feasible=Math.abs(y)<x,possible=Math.abs(y)<=x;
    const north=cancel?Math.sqrt(Math.max(0,x*x-y*y)):x;
    const boat:XY|null=cancel&&!possible?null:[cancel?-y:0,north],current:XY=[y,0];
    const ground=boat?vectorSum(boat,current):null;
    const title="Boat speed "+x+" · east current "+y;
    const info=cancel?"Aim to cancel drift.":"Point the bow north.";
    const note=!cancel?"Ground "+coordinates(ground!):feasible?"Boat "+coordinates(boat!)+" · north speed "+toTwo(north):
      possible?"No northward progress":"Flow too fast to cancel";
    const explain="To travel due north, use a west or east component opposite to the flow. The remaining north component follows from Pythagoras. Values shown to at most two decimal places.";
    return {kind:"aim",boat,current,ground,title,control:1,view,info,report:title+" · "+note,explain} as const;
  }
  const undo=model==="amUndoDrift",current:XY=[c,d],boat:XY=undo?[x-c,y-d]:[x,y];
  const ground=vectorSum(boat,current),b=trueBearing(ground);
  const title=(undo?"Ground "+unitText(ground):"Boat "+unitText(boat))+", flow "+unitText(current);
  const info="Thick arrow for the boat in still water, dashed for the ground velocity.";
  const note=undo?"Boat "+unitText(boat):"Ground "+unitText(ground);
  const report=title+" · "+note+" · ground speed "+toTwo(Math.hypot(...ground))+" · "+(b===null?"No bearing":"Bearing "+bearingText(b));
  const explain=(undo?"Subtract the current from the desired ground velocity.":"Add the current at the head of the velocity through the water.")+" Speed is shown to at most two decimal places and bearing to the nearest degree.";
  return {kind:"add",boat,current,ground,control:2+v[4],view,title,info,report,explain} as const;
}

export const amVelocityCompositionLabs:Record<AmVelocityCompositionModel,Activity>={
  amGroundArrow:{
    title:"Add the current",fields:[f("Boat east"),f("Boat north"),...flow],
    guide:["Set the velocity of a boat through the water in km/h. Drag one component of the current.",
      "Predict the direction of the dashed arrow. Check the bearing after choosing a quadrant.",
      "Set the current opposite to the boat velocity and test the zero case."],
    result:v=>driftTrial("amGroundArrow",v).report
  },
  amUndoDrift:{
    title:"Work back from a track",fields:[f("Ground east"),f("Ground north"),...flow],
    guide:["Set a ground velocity. Predict which way to steer if the water moves east.",
      "Drag the current and keep the dashed ground arrow fixed.",
      "Check the two components of the required boat velocity by adding back the flow."],
    result:v=>driftTrial("amUndoDrift",v).report
  },
  amStraightAcross:{
    title:"Aim straight across",fields:[["Boat speed",1,13,1],f("East current",12),["Cancel drift",0,1,1],view],
    guide:["Point north with a sideways current. Compare the dashed ground arrow with your heading.",
      "Cancel drift and test how much northward speed remains.",
      "Try a current equal to the boat speed. Then make the current faster."],
    result:v=>driftTrial("amStraightAcross",v).report
  },
  amRiverClock:{
    title:"Measure a river crossing",fields:[["North speed",1,8,1],f("East current"),["River width",1,8,1],["Quarter hours",0,12,1],view],
    guide:["The horizontal line marks the opposite bank. Advance the clock in quarter hours.",
      "Change only the current. Predict whether the time across changes.",
      "Calculate the exact arrival and compare it with the nearest clock reading."],
    result:v=>driftTrial("amRiverClock",v).report
  },
  amCompareTracks:{
    title:"Run the same clock",fields:[["Track pair",1,7,1],["Half hours",0,8,1],view],
    guide:["Move two markers together. Each tick advances both by half an hour.",
      "Compare the first two pairs at the same crossing point. Observe where each traveller is at that instant.",
      "Find a meeting between whole hours. Test a stationary marker and parallel motion too."],
    result:v=>driftTrial("amCompareTracks",v).report
  }
};
export const isAmVelocityCompositionModel=(key:string):key is AmVelocityCompositionModel=>Object.hasOwn(amVelocityCompositionLabs,key);
