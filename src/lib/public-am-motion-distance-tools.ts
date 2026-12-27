import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import {areaPieces} from "./public-am-axis-areas-tools";
import {straightMotion} from "./public-am-motion-derivatives-tools";

export type AmMotionDistanceModel="amTrackJourney"|"amJourneyTurns"|"amJourneySpeed"|"amJourneyParts"|"amJourneyAverage";
// v = u + bt + wt², with s(0) fixed independently.
export type Journey=[source:"s"|"v",label:string,u:number,b:number,w:number,s0:number,start:number,end:number];
const journeys:Record<AmMotionDistanceModel,Journey[]>={
  amTrackJourney:[
    ["v","3",3,0,0,-5,0,4],
    ["v","-2",-2,0,0,8,0,5],
    ["v","4-2t",4,-2,0,0,0,4],
    ["v","2t-6",-6,2,0,5,0,4],
    ["v","-3",-3,0,0,10,1,4]
  ],
  amJourneyTurns:[
    ["v","t^2-5t+4",4,-5,1,0,0,6],
    ["v","(t-2)^2",4,-4,1,0,0,4],
    ["v","t(t-3)",0,-3,1,0,0,6],
    ["v","t^2-6t+5",5,-6,1,0,2,6],
    ["s","-t^3+9t^2-15t+4",-15,18,-3,4,0,6],
    ["v","t^2-4t+4",4,-4,1,0,1,4]
  ],
  amJourneySpeed:[
    ["v","6-2t",6,-2,0,0,0,6],
    ["v","3t-3",-3,3,0,0,0,4],
    ["v","4t-10",-10,4,0,0,0,6],
    ["v","2-t",2,-1,0,0,1,5],
    ["s","t^2-6t+8",-6,2,0,8,0,6],
    ["v","5t-10",-10,5,0,0,0,6]
  ],
  amJourneyParts:[
    ["v","3(t-1)(t-3)",9,-12,3,0,0,4],
    ["v","t^2-6t+8",8,-6,1,0,0,6],
    ["s","-2t^3+15t^2-24t+9",-24,30,-6,9,0,6],
    ["v","-3(t-2)(t-5)",-30,21,-3,0,1,7],
    ["v","3(t-1)(t-5)",15,-18,3,0,0,6],
    ["v","-2t^2+12t-16",-16,12,-2,0,2,4]
  ],
  amJourneyAverage:[
    ["v","8-4t",8,-4,0,0,0,4],
    ["v","t-4",-4,1,0,0,0,6],
    ["v","5-t",5,-1,0,0,2,6],
    ["v","-2t-1",-1,-2,0,0,0,3],
    ["v","3t^2-9t+6",6,-9,3,0,0,4],
    ["v","2t-2",-2,2,0,2,0,3],
    ["s","4t^3-36t^2+81t+2",81,-72,12,2,0,6]
  ]
};

// Each selected time is a multiple of 1/12. All turns in the journeys are on that same grid.
export function tripText(n:number,divisor=1){
  if(divisor===0)return "no elapsed time";
  const scale=6*12**3;
  return value(Math.round(n*scale),Math.round(divisor*scale)).replace("-","−");
}
export function tripMotion([source,label,u,b,w,s0,start,end]:Journey){
  const {s,v,a}=straightMotion([s0,u,b/2,w/3]);
  const disc=b*b-4*u*w;
  const roots=w?disc<0?[]:disc===0?[-b/(2*w)]:[(-b-Math.sqrt(disc))/(2*w),(-b+Math.sqrt(disc))/(2*w)]:b?[-u/b]:[];
  const zeros=roots.filter(t=>t>=start&&t<=end).sort((x,y)=>x-y);
  const turns=zeros.filter(t=>t>start&&t<end&&a(t)!==0);
  const measure=(t:number)=>areaPieces(s,start,t,turns);
  const speed=(t:number)=>Math.abs(v(t));
  const net=(t:number)=>s(t)-s(start);
  const distance=(t:number)=>measure(t).area;
  const instant=(k:number)=>start+(end-start)*k/12;
  const points=[start,...turns,end].map(s);
  const lo=Math.min(...points),hi=Math.max(...points);
  return {s,v,a,source,label,start,end,s0,zeros,turns,measure,speed,net,distance,instant,lo,hi};
}
export function journeyTrial(model:AmMotionDistanceModel,[k,i,graph,view]:number[]){
  const d=tripMotion(journeys[model][i-1]),t=d.instant(k),elapsed=t-d.start;
  const current=d.measure(t),position=d.s(t);
  const report="Change "+tripText(current.net)+" m · distance "+tripText(current.area)+" m · position "+tripText(position)+" m";
  const means=elapsed?"Mean velocity "+tripText(current.net,elapsed)+" m/s · mean speed "+tripText(current.area,elapsed)+" m/s":"Move the clock to find an average.";
  return {...d,k,i,graph,view,t,elapsed,position,current,report,means,count:journeys[model].length};
}

const setup=(id:AmMotionDistanceModel,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[["Clock step",0,12,1],["Journey",1,journeys[id].length,1],["Graph",0,2,1],["View",0,2,1]],
  result:v=>journeyTrial(id,v).report
});
export const amMotionDistanceLabs:Record<AmMotionDistanceModel,Activity>={
  amTrackJourney:setup("amTrackJourney","Trace the journey",[
    "Move the clock from start to finish.","Follow each leg of the track in order.","Compare the final position with the length travelled."
  ]),
  amJourneyTurns:setup("amJourneyTurns","Check a possible turn",[
    "Find a zero on the velocity graph.","Check which side of the time axis the curve lies on before and after.","Count a turn only when the direction changes."
  ]),
  amJourneySpeed:setup("amJourneySpeed","Reflect velocity to obtain speed",[
    "Compare the two sides of a zero.","Choose Speed and watch the negative part flip.","Compare the shaded areas on the two graphs."
  ]),
  amJourneyParts:setup("amJourneyParts","Add the legs in order",[
    "Stop the clock at each reversal.","Read the signed change of each leg.","Use Totals to check the sum of their lengths."
  ]),
  amJourneyAverage:setup("amJourneyAverage","Compare the averages",[
    "Move past a reversal.","Compare both totals over the elapsed time.","Decide when mean speed exceeds the magnitude of mean velocity."
  ])
};
export const isAmMotionDistanceModel=(key:string):key is AmMotionDistanceModel=>Object.hasOwn(amMotionDistanceLabs,key);
