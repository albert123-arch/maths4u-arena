import type {Activity} from "./public-activities";
import {motionText,straightMotion} from "./public-am-motion-derivatives-tools";

export type AmMotionIntegralsModel="amInitialPlace"|"amLaterPlace"|"amInitialRate"|"amDoubleMotion"|"amSignedTravel";
type Datum=[time:number,reading:number];
// a(t) = b + mt. A velocity observation and a position observation fix the two constants.
type Run=[source:"v"|"a",rule:string,b:number,m:number,velocity:Datum,position:Datum];
const runs:Record<AmMotionIntegralsModel,Run[]>={
  amInitialPlace:[
    ["v","4+2t",2,0,[0,4],[0,-3]],
    ["v","5-t",-1,0,[0,5],[0,7]],
    ["v","3t^2-4t",-4,6,[0,0],[0,-2]],
    ["v","-4",0,0,[0,-4],[0,9]],
    ["v","6t^2-2",0,12,[0,-2],[0,5]]
  ],
  amLaterPlace:[
    ["v","2t+3",2,0,[0,3],[2,9]],
    ["v","10-4t",-4,0,[0,10],[1,-1]],
    ["v","3t^2-12t+8",-12,6,[0,8],[3,-6]],
    ["v","6t-5",6,0,[0,-5],[3,10]],
    ["v","3t^2+2",0,6,[0,2],[2,7]],
    ["v","6-2t",-2,0,[0,6],[2,0]]
  ],
  amInitialRate:[
    ["a","-3",-3,0,[0,11],[0,0]],
    ["a","6t-4",-4,6,[0,-1],[0,0]],
    ["a","4-2t",4,-2,[1,9],[0,0]],
    ["a","2t+1",1,2,[3,8],[0,0]],
    ["a","-4",-4,0,[2,6],[0,0]]
  ],
  amDoubleMotion:[
    ["a","4",4,0,[0,-3],[0,2]],
    ["a","6t-6",-6,6,[0,1],[0,-5]],
    ["a","2t",0,2,[1,4],[0,2]],
    ["a","-2",-2,0,[2,2],[2,9]],
    ["a","12t-6",-6,12,[0,-2],[1,6]],
    ["a","2",2,0,[0,3],[0,1]],
    ["a","6t-2",-2,6,[1,7],[0,-4]],
    ["a","-6",-6,0,[1,3],[2,8]]
  ],
  amSignedTravel:[
    ["v","8-4t",-4,0,[0,8],[1,5]],
    ["a","6t-12",-12,6,[1,-3],[0,0]],
    ["v","3t^2-6t-3",-6,6,[0,-3],[4,12]],
    ["a","2-2t",2,-2,[4,-5],[0,0]],
    ["v","3t^2-6t+2",-6,6,[0,2],[1,-3]],
    ["a","4t-8",-8,4,[1,3],[1,10]]
  ]
};

export function recoverMotion(b:number,m:number,[r,w]:Datum,[p,z]:Datum){
  const u=w-b*r-m*r*r/2;
  const c=z-u*p-b*p*p/2-m*p**3/6;
  return {u,c,...straightMotion([c,u,b/2,m/6])};
}

export function recoveryTrial(model:AmMotionIntegralsModel,[k,i,stage,variation,view]:number[]){
  const [source,rule,b,m,velocity,position]=runs[model][i-1];
  const given=recoverMotion(b,m,velocity,position);
  const u=given.u+(variation===1?2:0),c=given.c+(variation===2?2:0);
  const trial=straightMotion([c,u,b/2,m/6]);
  const base=stage?position[0]:velocity[0],t=k/2;
  const rate=stage?trial.v:trial.a,output=stage?trial.s:trial.v;
  const standard=stage?given.s:given.v,reference=output(base),delta=output(t)-reference;
  const v=trial.v(t),s=trial.s(t),unit=stage?"m":"m/s";
  const report="v = "+motionText(v)+" m/s · s = "+motionText(s)+" m · change "+motionText(delta)+" "+unit;
  return {k,i,stage,variation,view,source,rule,velocity,position,given,trial,rate,output,standard,
    t,u,c,base,reference,delta,v,s,unit,report,count:runs[model].length};
}

const setup=(id:AmMotionIntegralsModel,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[["Half seconds",0,12,1],["Journey",1,runs[id].length,1],["Integral",0,1,1],
    ["Initial adjustment",0,2,1],["View",0,2,1]],result:v=>recoveryTrial(id,v).report
});
export const amMotionIntegralsLabs:Record<AmMotionIntegralsModel,Activity>={
  amInitialPlace:setup("amInitialPlace","Set the starting position",[
    "Select Find position.","Slide time to compare change with final position.","Raise the starting position and see which graph shifts."
  ]),
  amLaterPlace:setup("amLaterPlace","Recover an earlier position",[
    "Locate the ring marking the known position.","Move time to its left.","Read the signed change when the upper limit comes first."
  ]),
  amInitialRate:setup("amInitialRate","Rebuild the velocity graph",[
    "Start at the velocity reading.","Trace the signed area on the acceleration graph.","Raise the initial velocity and inspect the two traces."
  ]),
  amDoubleMotion:setup("amDoubleMotion","Recover two constants",[
    "Read velocity from the first integral.","Select Find position for the second integral.","Compare raising the initial velocity with raising the starting position."
  ]),
  amSignedTravel:setup("amSignedTravel","Compare two readings",[
    "Choose the quantity you want to find.","Move through the time of the known reading.","Check which signed change must be added to that reading."
  ])
};
export const isAmMotionIntegralsModel=(key:string):key is AmMotionIntegralsModel=>Object.hasOwn(amMotionIntegralsLabs,key);
