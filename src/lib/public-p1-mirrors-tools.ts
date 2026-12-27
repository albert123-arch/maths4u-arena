import type {Activity} from "./public-activities";

export type P1MirrorsModel="p1SwapPair"|"p1MirrorLine"|"p1MirrorRoot"|"p1MirrorEnds"|"p1MirrorPoles";
type End={x:number;closed:boolean};
type Rule={tex:string;domain:string;one:boolean;f:(x:number)=>number;spans:[number,number][];ends:End[];gap?:[number,number]};
const signed=(n:number)=>n>0?"+"+n:n<0?String(n):"";
const fmt=(v:number)=>Number(v.toFixed(4))===v?String(v):"≈"+Number(v.toFixed(4));
const pair=(x:number,y:number)=>"("+fmt(x)+", "+fmt(y)+")";
const rule=(tex:string,domain:string,f:Rule["f"],spans:Rule["spans"]=[[-6,6]],ends:End[]=[],one=true):Rule=>
  ({tex,domain,f,spans,ends,one});

function lines(i:number){
  const [a,b]=[[2,1],[-1,4],[.5,-2],[-2,-1],[1,2]][i-1];
  const graph=rule(["2x+1","4-x","x/2-2","-2x-1","x+2"][i-1],"All real x",x=>a*x+b);
  return {graph,slope:a,extra:"Inverse gradient: "+fmt(1/a)+". "+(a===1?"No fixed point.":"Fixed x: "+fmt(b/(1-a))+".")};
}
function roots(i:number,t:number){
  const [a,h,k,dir]=[[1,0,0,1],[1,1,-1,1],[1,-1,-2,-1],[-1,0,4,1],[1,0,0,0]][i-1];
  const tex=(a<0?"-":"")+(h?"(x"+signed(-h)+")":"x")+"^2"+signed(k);
  const domain=dir?"x "+(dir>0?"≥ ":"≤ ")+h:"All real x";
  const graph=rule(tex,domain,x=>a*(x-h)**2+k,[[dir>0?h:-6,dir<0?h:6]],dir?[{x:h,closed:true}]:[],!!dir);
  const x=h+(dir?dir*(t+4)/4:t/2);
  return {graph,x,extra:dir?"Inverse endpoint: "+pair(k,h)+". Domain: t "+(a>0?"≥ ":"≤ ")+k+".":
    "The reflection fails the vertical line test."};
}
function segment(i:number,t:number){
  const [lo,hi,left,right]=[[-2,2,0,1],[-2,2,1,0],[-1,1,0,0],[-1,1,1,0]][i-1];
  const name=(a:number,b:number,j:number,k:number,v:string)=>a+(j?" ≤ ":" < ")+v+(k?" ≤ ":" < ")+b;
  const graph=rule(["2x+1","2-x","(x+1)^2-2","(x-1)^2-1"][i-1],name(lo,hi,left,right,"x"),
    x=>[2*x+1,2-x,(x+1)**2-2,(x-1)**2-1][i-1],[[lo,hi]],[{x:lo,closed:!!left},{x:hi,closed:!!right}]);
  const x=lo+(hi-lo)*t/4,a=graph.f(lo),b=graph.f(hi);
  const domain=a<b?name(a,b,left,right,"t"):name(b,a,right,left,"t");
  return {graph,x,extra:"Inverse domain: "+domain+". Range: "+graph.domain+"."};
}
function reciprocal(i:number,t:number){
  const [h,k,c]=[[1,-2,3],[-2,1,-2],[1,1,2],[0,0,-4]][i-1];
  const graph=rule("\\frac{"+c+"}{x"+signed(-h)+"}"+signed(k),"x ≠ "+h,x=>k+c/(x-h),[[-6,h-.1],[h+.1,6]]);
  graph.gap=[h,k];
  return {graph,x:h+t,extra:"Inverse asymptotes: x = "+k+" and y = "+h+"."};
}

export function mirrorTrial(model:P1MirrorsModel,[step,index,layer,view]:number[]){
  const base={step,index,layer,view};
  const spec=model==="p1SwapPair"?{graph:null,x:step,extra:""}:model==="p1MirrorLine"?{...lines(index),x:step}:
    model==="p1MirrorRoot"?roots(index,step):model==="p1MirrorEnds"?segment(index,step):reciprocal(index,step);
  const {graph,x}=spec,blocked=graph?.gap?.[0]===x;
  const y=blocked?null:graph?graph.f(x):index;
  const closed=!blocked&&!graph?.ends.some(e=>e.x===x&&!e.closed);
  const midpoint=y===null?null:(x+y)/2;
  const source=y===null?"No point at x = "+x:pair(x,y);
  const image=y===null?"No reflected point":pair(y,x);
  const status=blocked?"Input excluded.":!closed?"Open endpoint.":x===y?"Fixed point.":"Reflected pair.";
  const hint=model==="p1SwapPair"?"The midpoint of a pair is on y = x. A non-zero joining segment has gradient −1.":
    model==="p1MirrorLine"?"A rise becomes a run. Check a point on each axis, then look for fixed points.":
    model==="p1MirrorRoot"?"Reflect the selected branch only. Try reflecting the full parabola and count heights at one input.":
    model==="p1MirrorEnds"?"A circle keeps its open or closed status after reflection. Check which end becomes the minimum.":
    "Swap the equations of the vertical and horizontal asymptotes. They mark missing values.";
  const extra=!graph&&midpoint!==null?"Midpoint: "+pair(midpoint,midpoint)+".":spec.extra;
  return {...base,graph,x,y,source,image,closed,midpoint,hint,report:source+" → "+image+". "+status+" "+extra};
}
function lab(model:P1MirrorsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["Layer",0,2,1],["View",0,2,1]],guide,result:v=>mirrorTrial(model,v).report};
}
export const p1MirrorsLabs:Record<P1MirrorsModel,Activity>={
  p1SwapPair:lab("p1SwapPair","Reflect a point",[["First coordinate",-5,5,1],["Second coordinate",-5,5,1]],[
    "Use the grid to predict the partner.","Show the join and follow the midpoint as the point moves.","Describe the points that stay fixed."
  ]),
  p1MirrorLine:lab("p1MirrorLine","Exchange rise and run",[["Input",-2,2,1],["Line",1,5,1]],[
    "Locate a point on the line.","Reflect it and compare gradients.","Explain why a decreasing line can coincide with its inverse."
  ]),
  p1MirrorRoot:lab("p1MirrorRoot","Reflect one branch",[["Position",-4,4,1],["Curve",1,5,1]],[
    "Identify the turning point and the permitted side.","Reflect the endpoint and trace the new curve.","Compare with the reflection of the unrestricted square."
  ]),
  p1MirrorEnds:lab("p1MirrorEnds","Move open and closed ends",[["Position",0,4,1],["Arc",1,4,1]],[
    "Find the open circles before reflecting.","Move from one boundary to the other.","Use the reflected interval to state the new domain."
  ]),
  p1MirrorPoles:lab("p1MirrorPoles","Exchange asymptotes",[["Offset",-3,3,1],["Rule",1,4,1]],[
    "Locate the two dashed asymptotes.","Reflect both branches and their asymptotes.","Test the missing input and describe the missing output."
  ])
};
export const isP1MirrorsModel=(key:string):key is P1MirrorsModel=>Object.hasOwn(p1MirrorsLabs,key);
