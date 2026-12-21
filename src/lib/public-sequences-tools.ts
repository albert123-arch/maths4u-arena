import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type SequencesModel="sqWalk"|"sqPair"|"sqLine"|"sqFind"|"sqDiff"|"sqRatio"|"sqBuild"|"sqIndex"|"sqMix";
export const multipliers=[-3,-2,-1,2,3,4,5,10,1/2,1/3,1/4];
export const actions=["Add",...multipliers.map(x=>x>0&&x<1?"÷ "+1/x:"× "+x)];
export const builds=["Joined squares","Table seats","Dot triangle","Rectangle","Square border","Tile cross"];
export const mixes=["Squares + line","Cubes + line","Powers of 2 + line","Two lines"];
export const indices=["Linear","Quadratic","Cubic"];
export const signed=(x:number)=>x<0?" − "+(-x):" + "+x;
export function sequenceTerm(m:SequencesModel,v:number[],i:number){
  const [a,b,c,d]=v;
  let p=0,q=1;
  switch(m){
    case "sqWalk":{
      const r=multipliers[b-2];
      if(b===1)p=a+(i-1)*c;
      else if(r>0&&r<1){p=a;q=(1/r)**(i-1);}
      else p=a*r**(i-1);
      break;
    }
    case "sqPair":{
      let x=a,y=b;
      for(let j=1;j<i;j++)[x,y]=[y,x+y];
      p=x;
      break;
    }
    case "sqLine":
    case "sqFind":p=a*i+b;break;
    case "sqDiff":p=a*i**d+b*i+c;break;
    case "sqRatio":p=a*i+b;q=c*i+d;break;
    case "sqBuild":p=[3*i+1,2*i+2,i*(i+1)/2,i*(i+b),4*i+4,4*i+1][a-1];break;
    case "sqIndex":p=b*i**a+c;break;
    case "sqMix":p=b*[i*i,i**3,2**i,i][a-1]+c*i+d;break;
  }
  return {p,q,y:p/q,label:value(p,q)};
}
export function locate([a,b,target]:number[]){
  if(a===0)return b===target?"Every positive position":"No position";
  const n=(target-b)/a;
  return Number.isInteger(n)&&n>=1?"Position "+n:"No position";
}
export function position(m:SequencesModel,v:number[]){
  if(m==="sqFind"){
    const n=v[0]?(v[2]-v[1])/v[0]:1;
    return Math.max(1,Math.round(n));
  }
  return v[v.length-1];
}
export function sequenceSeries(m:SequencesModel,v:number[]){
  const n=position(m,v),start=Math.max(1,n-3);
  return Array.from({length:6},(_,i)=>{
    const j=start+i;
    return {index:j,...sequenceTerm(m,v,j)};
  });
}
export function differences(row:number[]){
  const out=[row];
  while(out.length<4){
    const last=out[out.length-1];
    out.push(last.slice(1).map((x,i)=>x-last[i]));
  }
  return out;
}
const positionField=(end:number):Limit=>["Position",1,end,1];
const coef:Limit=["Scale",-6,8,1],step:Limit=["Step",-15,15,1],offset:Limit=["Offset",-40,40,1];
const read=(m:SequencesModel,v:number[])=>{
  const n=position(m,v);
  return "Term "+n+" = "+sequenceTerm(m,v,n).label+".";
};
export const sequencesLabs:Record<SequencesModel,Activity>={
  sqWalk:{title:"From one term to the next",fields:[["First",-100,100,1],["Action",1,12,1],step,positionField(8)],
    guide:["Set the first value and choose a repeated operation.","Step controls the change for Add. To subtract, choose a negative step. For multiplication or division the step is unused.","Use the next position to test a prediction. Can the same first two terms fit two rules?"],
    result:v=>read("sqWalk",v)},
  sqPair:{title:"Use the previous two terms",fields:[["First",-20,30,1],["Second",-20,30,1],positionField(16)],
    guide:["Set two starting terms.","Add each neighbouring pair to get the term after it. Try changing just the second starting term.","How could you find the previous term from two consecutive values?"],
    result:v=>read("sqPair",v)},
  sqLine:{title:"Steps and starting value",fields:[step,offset,positionField(120)],
    guide:["The rule is step × position + offset. A sequence starts at position 1.","Select a distant term. Change the offset and then the step.","Which change moves every term by the same amount?"],
    result:v=>read("sqLine",v)},
  sqFind:{title:"Does the target occur?",fields:[step,offset,["Target",-100,600,1]],
    guide:["Set a step and offset. The horizontal line marks the target.","Find the closest positive position. Check the terms on either side.","A position must be a positive whole number. What happens with a zero step?"],
    result:v=>locate(v)+" for "+v[2]+"."},
  sqDiff:{title:"Build a difference table",fields:[coef,step,offset,["Power",2,3,1],positionField(20)],
    guide:["Start with scale × position to the chosen power. Add step × position and the offset.","Read down a column. Each difference is the next entry minus the current entry.","Change the offset, then the step, then the scale. Which differences change?"],
    result:v=>read("sqDiff",v)},
  sqRatio:{title:"Build a fraction term",fields:[["Top step",-5,8,1],["Top offset",-12,12,1],["Base step",1,6,1],["Base offset",0,12,1],positionField(30)],
    guide:["Generate the numerator and denominator separately from the same position.","Keep each fraction in its original form until you recognise both rules.","When do different-looking fractions in your sequence have the same value?"],
    result:v=>read("sqRatio",v)},
  sqBuild:{title:"Grow a pattern",fields:[["Design",1,6,1],["Extra columns",1,4,1],positionField(8)],
    guide:["Choose a design and follow the pattern through several positions.","Count what stays fixed and what the next stage adds. Extra columns sets the width of Rectangle relative to its height.","Which designs grow by the same amount each time?"],
    result:v=>builds[v[0]-1]+" · "+read("sqBuild",v)},
  sqIndex:{title:"Read the subscript",fields:[["Power",1,3,1],coef,offset,positionField(30)],
    guide:["The subscript tells you which position to use.","Compare the next term with one more than the current value.","When does increasing the subscript by one also increase the value by one?"],
    result:v=>read("sqIndex",v)+" Next term = "+sequenceTerm("sqIndex",v,v[3]+1).label+"."},
  sqMix:{title:"Combine two sequences",fields:[["Family",1,4,1],coef,step,offset,positionField(10)],
    guide:["Choose a base sequence and scale it.","Add a linear sequence at the same positions. A negative step can subtract a growing amount.","Set the scale to zero. Which part of the original sequence remains?"],
    result:v=>read("sqMix",v)}
};
export const isSequencesModel=(m:string):m is SequencesModel=>Object.hasOwn(sequencesLabs,m);
