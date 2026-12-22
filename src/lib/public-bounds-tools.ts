import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type BoundsModel="bdBand"|"bdIntegers"|"bdPair"|"bdPanel"|"bdFit"|"bdReliable";
export const steps=[0.00001,0.0001,0.001,0.01,0.1,0.5,1,2,5,10,20,50,100,1000];
const rounded=(x:number)=>Number(x.toFixed(6));
export function band([n,i,k]:number[]){
  const u=steps[i-1],scale=Math.round(u*100000);
  const point=(j:number)=>rounded((n*10+j)*scale/1000000);
  return {u,record:point(0),lo:point(-5),hi:point(5),trial:point(k),inside:k>=-5&&k<5};
}
export function whole([n,i]:number[]){
  const unit=[2,5,10,20,50,100][i-1],centre=n*unit;
  return {centre,unit,min:Math.ceil(centre-unit/2),max:Math.ceil(centre+unit/2)-1};
}

export const operations=["A + B","A − B","A × B","A ÷ B"];
export function extremes([a,b,op]:number[]){
  const l=2*a-1,h=l+2,m=2*b-1,n=m+2;
  const down=op===2||op===4;
  const calc=(p:number,q:number)=>[value(p+q,2),value(p-q,2),String(p*q/4),value(p,q)][op-1];
  return {lo:calc(l,down?n:m),hi:calc(h,down?m:n),closed:!down,down};
}
export function rectangle([a,b,which]:number[]){
  const x=a+(which-1)/2,y=b+(which-1)/2;
  return {x,y,p:2*(x+y),area:x*y};
}
export function testFit([a,b,r]:number[]){
  const left=a-.5,right=a+.5,limit=b-r/2,top=b+r/2;
  const verdict=right<=limit?"Always fits":left>=top?"Never fits":"May fit";
  return {left,right,limit,top,verdict};
}
// Hundredths of a unit. The upper endpoint is excluded throughout.
export function reliable([centre,half,mode]:number[]){
  const lo=centre-half,hi=centre+half,step=mode?10:100;
  const first=Math.floor((lo+step/2)/step)*step;
  const last=(Math.ceil((hi+step/2)/step)-1)*step;
  const width=Math.max(half*1.25,step*.8);
  return {lo,hi,first,last,step,width};
}
const toggle=(label:string):Limit=>[label,0,1,1];
const length=(label:string):Limit=>[label,1,99,1];
export const boundsLabs:Record<BoundsModel,Activity>={
  bdBand:{
    title:"Probe a rounding interval",fields:[["Unit count",1,9999,1],["Unit choice",1,steps.length,1],["Tenths away",-6,6,1],toggle("Label ends")],
    guide:["The record is a whole number of rounding units. Here halfway cases round upwards.","Move the pointer to both half-unit marks. The filled endpoint belongs and the hollow one does not.","How can two records with the same numerical value describe different intervals?"],
    result:v=>{const r=band(v);return r.lo+" ≤ x < "+r.hi+" · "+r.trial+(r.inside?" belongs":" outside");}
  },
  bdIntegers:{
    title:"Which whole counts are possible?",fields:[["Unit count",1,150,1],["Unit choice",1,6,1],toggle("Show integers")],
    guide:["The measurement is a count. Only integers are possible.","Mark the halfway points, then reveal the valid counts. Use the largest allowed integer for a maximum.","What changes when the rounding unit is odd?"],
    result:v=>{const {min,max}=whole(v);return "First "+min+" · last "+max+" · "+(max-min+1)+" possible counts";}
  },
  bdPair:{
    title:"Choose the limiting inputs",fields:[length("A recorded"),length("B recorded"),["Operation",1,4,1],toggle("Upper result")],
    guide:["Both positive readings are rounded to the nearest unit. The inputs vary independently.","Trace the selected endpoints for the lower or upper limit. Switch between multiplying and dividing.","Can the displayed limit be reached if one required endpoint is open?"],
    result:v=>{const r=extremes(v);return r.lo+(r.closed?" ≤ ":" < ")+operations[v[2]-1]+" < "+r.hi;}
  },
  bdPanel:{
    title:"Vary both dimensions",fields:[length("Length"),length("Width"),["Position",0,2,1]],
    guide:["Each recorded dimension is to the nearest cm. The dashed outline uses the recorded lengths.","Compare the lower rectangle with the limiting upper outline. Read both area and perimeter.","Why is adding a fixed 0.5 to the calculated area unreliable?"],
    result:v=>{const {p,area}=rectangle(v);return (v[2]===2?"Upper limit · ":"")+"perimeter "+p+" cm · area "+area+" cm²";}
  },
  bdFit:{
    title:"Will the insert fit?",fields:[length("Insert (mm)"),["Gap (mm)",3,99,1],["Gap span (mm)",1,5,1]],
    guide:["The insert is measured to the nearest millimetre. The gap has a stated interval centred on its reading. Equal widths fit.","Compare the largest possible extent of the insert with the smallest gap. Try making two interval ends coincide.","Does an overlap prove a fit for every pair of measurements?"],
    result:v=>{const p=testFit(v);return p.verdict+" · insert "+p.left+" to "+p.right+" · gap "+p.limit+" to "+p.top;}
  },
  bdReliable:{
    title:"Which digits survive?",fields:[["Centre × 100",51,9900,1],["Half-width × 100",1,50,1],toggle("Tenths")],
    guide:["The upper endpoint is excluded. Dashed marks separate rounding regions.","Switch from rounding to a whole number to rounding to tenths. Look for a boundary strictly inside the interval.","What if a rounding boundary is exactly at the excluded upper end?"],
    result:v=>{const r=reliable(v);return r.first===r.last?"One result · "+(r.first/100).toFixed(v[2]):"Different results · "+(r.first/100).toFixed(v[2])+" to "+(r.last/100).toFixed(v[2]);}
  }
};
export const isBoundsModel=(m:string):m is BoundsModel=>Object.hasOwn(boundsLabs,m);
