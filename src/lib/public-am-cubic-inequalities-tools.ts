import type {Activity} from "./public-activities";
import {cubicData} from "./public-am-cubic-graphs-tools";
import type {Limit} from "./public-number-tools";

export type AmCubicInequalitiesModel="amCubicSign"|"amCubicLevel"|"amCubicContact"|"amCubicTransform"|"amCubicIntegers";
const root=(name:string):Limit=>[name,-4,4,0.5];
const fields:Limit[]=[root("First root"),root("Second root"),root("Third root"),["Reverse cubic",0,1,1],
  ["Line height",-32,32,0.5],["Comparison",0,3,1]];
const stage:Limit=["View",0,2,1];
const symbol=[">","≥","<","≤"];
type Region={lo?:number;hi?:number};
const zero=(x:number)=>Math.abs(x)<1e-9;
export const reading=(x:number)=>Number(x.toFixed(3));

// The cubic is monotone on each piece between stationary points. Include a
// stationary contact once, even if the signs on its two sides agree.
function intersections(curve:ReturnType<typeof cubicData>,d:number){
  const {roots,f,turning}=curve,pad=1+Math.cbrt(Math.abs(d)),g=(x:number)=>f(x)-d;
  const stops=[roots[0]-pad,...new Set(turning),roots[2]+pad],found:number[]=[];
  for(let i=1;i<stops.length;i++){
    let l=stops[i-1],r=stops[i];
    const a=g(l),b=g(r);
    if(zero(b))found.push(r);
    else if(!zero(a)&&Math.sign(a)!==Math.sign(b)){
      for(let step=0;step<60;step++){
        const mid=(l+r)/2;
        if(Math.sign(g(mid))===Math.sign(a))l=mid;
        else r=mid;
      }
      found.push((l+r)/2);
    }
  }
  return found.map(x=>zero(x-reading(x))?reading(x):x);
}

function testInput(lo?:number,hi?:number){
  if(lo===undefined)return Math.ceil(hi!)-1;
  if(hi===undefined)return Math.floor(lo)+1;
  const n=Math.floor(lo)+1;
  return n<hi?n:(lo+hi)/2;
}

function describe({lo,hi}:Region,closed:boolean){
  const less=closed?" ≤ ":" < ";
  if(lo===undefined)return "x"+less+reading(hi!);
  if(hi===undefined)return "x"+(closed?" ≥ ":" > ")+reading(lo);
  return lo===hi?"x = "+reading(lo):reading(lo)+less+"x"+less+reading(hi);
}

export function cubicInequality(model:AmCubicInequalitiesModel,values:number[]){
  const [a,b,c,flip,height,op,extra]=values,view=values.at(-1)!;
  const contact=model==="amCubicContact",transform=model==="amCubicTransform",samples=model==="amCubicIntegers";
  const trial=model==="amCubicSign"?extra:null;
  const curve=cubicData("amCubicAxes",[a,b,c,1,flip,trial??0,0]);
  const {f,turning}=curve;
  const d=contact&&extra?f(turning[extra-1]):height;
  const reversed=transform&&extra===1,comparison=reversed?(op+2)%4:op;
  const above=comparison<2,closed=op%2===1;
  const input=transform?"3 "+(reversed?"−":"+")+" 2f(x) "+symbol[op]+" "+(3+(reversed?-2:2)*d):null;
  const rule="f(x) "+symbol[comparison]+" "+reading(d);
  const points=intersections(curve,d);
  const test=(x:number)=>zero(f(x)-d)?closed:above?f(x)>d:f(x)<d;
  const gaps=Array.from({length:points.length+1},(_,i)=>{
    const lo=points[i-1],hi=points[i],x=testInput(lo,hi);
    return {lo,hi,x,y:f(x),allowed:test(x)};
  });
  const regions:Region[]=[];
  for(const [i,{lo,hi,allowed}] of gaps.entries()){
    if(allowed){
      if(closed&&i&&gaps[i-1].allowed)regions.at(-1)!.hi=hi;
      else regions.push({lo,hi});
    }else if(closed&&i&&!gaps[i-1].allowed)regions.push({lo,hi:lo});
  }
  const labels=regions.map(part=>describe(part,closed));
  const integers=samples?Array.from({length:2*extra+1},(_,i)=>i-extra):[];
  const accepted=integers.filter(test);
  const approximate=[...points,d].some(x=>!zero(x-reading(x)));
  const summary=samples?"Integers in range · "+(accepted.length?accepted.join(", "):"none"):
    trial!==null?"At x = "+trial+", "+(test(trial)?"included":"excluded"):
    points.length+" distinct "+(points.length===1?"meeting":"meetings");
  const report=(approximate?"Approximate readings · ":"")+labels.join(" or ")+". "+summary+".";
  return {curve,op,view,contact,transform,samples,trial,d,above,closed,input,rule,points,test,gaps,
    regions,labels,integers,accepted,approximate,summary,report};
}

export const amCubicInequalitiesLabs:Record<AmCubicInequalitiesModel,Activity>={
  amCubicSign:{
    title:"Test a vertical slice",fields:[...fields,["Test x",-5,5,0.5],stage],
    guide:["Predict which side of the dashed line contains the heights you want.",
      "Move Test x across a meeting. Compare Above and At least, then shade the inputs.",
      "What happens to a test point exactly on the line when you allow equality?"],
    result:v=>cubicInequality("amCubicSign",v).report
  },
  amCubicLevel:{
    title:"Move the horizontal line",fields:[...fields,stage],
    guide:["Predict whether the three roots of the cubic will still be the boundaries at a non-zero height.",
      "Mark meetings, then shade x. Move the line up or down and inspect one test in each gap.",
      "How can the number of intervals change even though the cubic stays fixed?"],
    result:v=>cubicInequality("amCubicLevel",v).report
  },
  amCubicContact:{
    title:"Stop the line at a tangent",fields:[...fields,["Snap to a stationary point",0,2,1],stage],
    guide:["Can equality add just one point to a solution?",
      "Snap the line to a horizontal tangent. Shade x and switch between strict and inclusive comparisons.",
      "When should two adjacent pieces join? When must the touching input stand alone?"],
    result:v=>cubicInequality("amCubicContact",v).report
  },
  amCubicTransform:{
    title:"Rearrange for the given curve",fields:[...fields,["Negative multiplier",0,1,1],stage],
    guide:["Undo the addition and multiplication to decide which heights to keep.",
      "Mark meetings to reveal the comparison with f(x). Switch from +2 to −2 while keeping the same line.",
      "Why can two inequalities have the same boundaries but select opposite sides of the line?"],
    result:v=>cubicInequality("amCubicTransform",v).report
  },
  amCubicIntegers:{
    title:"Keep only integer inputs",fields:[...fields,["Integer limit",1,6,1],stage],
    guide:["Use the limit n to restrict x to integers from −n to n, including both ends.",
      "Shade x and compare the continuous regions with the integer marks. Change the limit and comparison.",
      "How can the entire real solution change while the list of accepted integers stays fixed?"],
    result:v=>cubicInequality("amCubicIntegers",v).report
  }
};
export const isAmCubicInequalitiesModel=(key:string):key is AmCubicInequalitiesModel=>Object.hasOwn(amCubicInequalitiesLabs,key);
