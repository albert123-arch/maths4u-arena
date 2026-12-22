import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ParabolaModel="paShape"|"paTable"|"paMirror"|"paMatch"|"paRoots"|"paArch";
export const tidy=(n:number)=>Number(n.toFixed(5));
const factor=(n:number)=>n===0?"x":"(x "+(n>0?"−":"+")+" "+Math.abs(n)+")";
const lead=(a:number)=>a===1?"":a===-1?"−":String(a);
const constant=(n:number)=>n===0?"":(n>0?" + ":" − ")+Math.abs(n);
export const shapes=[[0,3,1],[0,2,-1],[2,0,1],[-2,-1,1],[1,4,-1]] as const;

export function quadratic(model:Exclude<ParabolaModel,"paArch">,v:number[]){
  const roots=model==="paRoots",match=model==="paMatch";
  const [h,k,a]=match?shapes[v[0]-1]:roots?[(v[0]+v[1])/2,-v[2]*((v[0]-v[1])/2)**2,v[2]]:v;
  const x=match?v[1]:v[3],at=(t:number)=>a*(t-h)**2+k;
  const formula=a===0?String(k):lead(a)+(roots?factor(v[0])+" × "+factor(v[1]):factor(h)+"²"+constant(k));
  const table=Array.from({length:7},(_,i)=>{const t=h+i-3;return [t,at(t)] as const;});
  return {h,k,a,x,y:at(x),at,formula,mirror:2*h-x,table};
}

export function arch([s,peak,percent,level]:number[]){
  const span=2*s,x=span*percent/100,at=(t:number)=>peak*(1-((t-s)/s)**2);
  const radius=level<=peak?s*Math.sqrt((peak-level)/peak):null;
  return {span,x,y:at(x),at,radius,width:radius===null?null:radius*2};
}
const centre:Limit=["Axis x",-5,5,0.5],height:Limit=["Turning height",-16,16,0.25],
  scale:Limit=["Coefficient a",-3,3,0.5],probe:Limit=["Trace x",-10,10,0.25];
const controls=(label:string):Limit[]=>[centre,height,scale,probe,[label,0,1,1]];
function curve(model:Exclude<ParabolaModel,"paArch">,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>{
    const {h,k,a,x,y,mirror,formula}=quadratic(model,v);
    if(a===0)return "Horizontal line y = "+k+" · no unique turning point";
    const detail=model==="paMirror"?" · mirror x = "+mirror:model==="paRoots"?" · "+(v[0]===v[1]?"one contact":"two crossings"):"";
    return "y = "+formula+" · turn ("+h+", "+k+") · trace ("+x+", "+y+")"+detail;
  }};
}
export const parabolaLabs:Record<ParabolaModel,Activity>={
  paShape:curve("paShape","Move a parabola",controls("Compare with square"),
    ["The solid curve is the current rule. Compare it with the dashed square graph.","Move the centre or the height by one. Reverse the sign of a, then set a to zero. The vertical scale adapts to the values.","Which changes move the turn? Which change reverses the direction of opening?"]),
  paTable:curve("paTable","Build a smooth curve",controls("Draw curve"),
    ["The seven plotted points are one unit apart horizontally.","Calculate a row before choosing its x button. Trace halfway between two columns and then show the smooth curve.","Why would joining the dots by line segments give a different height halfway between them?"]),
  paMirror:curve("paMirror","Reflect a point",controls("Show reflection"),
    ["Trace one point. Predict the point with equal height on the other side of the dashed line.","Reflect the point, then trace its partner. Move the axis while keeping the original x fixed.","How do the two x-coordinates give the position of the axis?"]),
  paMatch:curve("paMatch","Identify the hidden rule",[["Graph number",1,5,1],probe,["Reveal rule",0,1,1]],
    ["Read the lowest or highest point on each labelled graph.","Choose A to E. Trace one step from the turn, predict the sign of the square term, then reveal the rule.","Can two parabolas have the same turning point but open in opposite directions?"]),
  paRoots:curve("paRoots","From factors to intercepts",[["Root p",-5,5,1],["Root q",-5,5,1],scale,probe,["Mark roots",0,1,1]],
    ["Each factor is zero at its own root when the coefficient is non-zero.","Mark both roots and move one onto the other. Trace the midpoint, then change the coefficient.","Which changes keep the roots fixed? What happens at a repeated root?"]),
  paArch:{
    title:"Measure a curved opening",
    fields:[["Half-span (m)",1,10,1],["Peak (m)",1,16,0.5],["Position (%)",0,100,0.5],["Level (m)",0,18,0.25],["Show width",0,1,1]],
    guide:["Distances start at the left foot. The curve stops at the right foot. Both axes are in metres.","Move across the span from 0% to 100%. Change the level to test the width available for a horizontal bar. Readings use up to five decimal places.","Why does checking the centre alone fail to guarantee clearance for a wide load?"],
    result:v=>{const {x,y,width}=arch(v);return "Distance "+tidy(x)+" m · height "+tidy(y)+" m · "+(width===null?"above peak":"width ≈ "+tidy(width)+" m");}
  }
};
export const isParabolaModel=(model:string):model is ParabolaModel=>Object.hasOwn(parabolaLabs,model);
