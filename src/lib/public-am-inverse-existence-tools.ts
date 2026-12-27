import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {intersections} from "./public-trig-graphs-tools";
import {waveAngle,waveNumber} from "./public-am-amplitude-period-tools";
import {pickBubble} from "./public-am-mapping-functions-tools";

export type AmInverseExistenceModel="amUndoBubbles"|"amHorizontalTest"|"amFindPair"|"amTrimDomain"|"amRestrictWave";
const arrows=[[3,1,3,2],[4,2,1,3],[2,2,2,2],[2,3,2,3]];
const labels=["x + 1","2 − x","|x|","x² − 1","x³","1"];
const windows=[[0,360],[-90,90],[0,180],[90,270],[0,90],[180,360],[0,120]];
const sign=(x:number)=>x?(x<0?" − ":" + ")+Math.abs(x):"";
const unique=(a:number[])=>[...new Set(a)].sort((a,b)=>a-b);
const inBounds=(x:number,lo:number,hi:number)=>x>=lo&&x<=hi;
const claim=(yes:boolean)=>yes?"Inverse exists on the range":"No inverse function";
const number=(t:number)=>Math.abs(t*1000-Math.round(t*1000))<1e-8?waveNumber(t):"≈ "+waveNumber(t);

export function inverseExistence(model:AmInverseExistenceModel,v:number[]){
  const [i,j,k,m]=v,view=v.at(-1)!;
  if(model==="amUndoBubbles"){
    const inputs=[1,2,3,4].filter(x=>x!==j),rule=arrows[i],back=!!m;
    const hits=(y:number)=>inputs.filter(x=>rule[x-1]===y);
    const images=unique(inputs.map(x=>rule[x-1])),matches=hits(k);
    const shared=images.filter(y=>hits(y).length>1),ok=!shared.length;
    const header=back?"Reverse from the range":"Follow the arrows";
    const note=matches.length?"Output "+k+" from "+matches.join(", "):"Output "+k+" is outside the range";
    const result=claim(ok);
    const explain=ok?"Every reached output points back to one input. Values outside the range are unused.":
      "Output "+shared[0]+" comes from inputs "+hits(shared[0]).join(", ")+". Read backwards, that one output would require several answers.";
    const report=note+". "+result+". "+explain;
    return {kind:"arrows" as const,view,inputs,images,matches,rule,back,selected:k,shared,ok,header,note,result,explain,report};
  }
  const scan=model==="amHorizontalTest",pair=model==="amFindPair",trim=model==="amTrimDomain",trig=model==="amRestrictWave";
  const h=pair?j:trim?i:0,dist=pair?m:0;
  const rad=trig&&!!m,angle=(x:number)=>waveAngle(x,rad);
  const [xmin,xmax]=trig?[-90,360]:[h-2,h+2];
  const [lo,hi]=trig?windows[j]:trim?[h-j,h+k]:[xmin,xmax];
  const [bottom,top]=trig?[-1,1]:scan?(i===4?[-8,8]:[-4,4]):[-2,6];
  let level=v.at(-2)!,roots:number[]=[],ok=false,segment=false,expression:string,explain:string;
  let f:(x:number)=>number;
  if(scan){
    expression=labels[i];
    f=x=>[x+1,2-x,Math.abs(x),x*x-1,x**3,1][i];
    if(i===0)roots=[level-1];
    if(i===1)roots=[2-level];
    if(i===2&&level>=0)roots=[-level,level];
    if(i===3&&level>=-1)roots=[-Math.sqrt(level+1),Math.sqrt(level+1)];
    if(i===4)roots=[Math.cbrt(level)];
    segment=i===5&&level===1;
    ok=i===0||i===1||i===4;
    explain=ok?"The function is strictly "+(i===1?"decreasing":"increasing")+" throughout this interval. No height is reached twice.":
      i===5?"Every input has output 1. The horizontal line at 1 contains the entire graph.":
      "The inputs −1 and 1 have the same output. One repeated height rules out an inverse, even if your chosen line meets the graph only once.";
  }else if(trig){
    level=k/2;
    expression=i?"cos x":"sin x";
    f=x=>(i?Math.cos:Math.sin)(x*Math.PI/180);
    const hits=intersections(i,level,1);
    roots=hits.flatMap(t=>[t,t-360]);
    // A turning point at an endpoint is allowed. An interior extremum repeats nearby heights.
    const turns=i?[0,180]:[90,270];
    const turn=turns.find(t=>lo<t&&t<hi);
    ok=turn===undefined;
    explain=turn===undefined?"On this interval the wave is strictly "+(f(hi)>f(lo)?"increasing":"decreasing")+". Each value in the range has exactly one input.":
      "The curve turns at "+angle(turn)+". Inputs "+angle(turn-30)+" and "+angle(turn+30)+" give equal heights, so the reverse would have two answers.";
  }else{
    const absolute=pair&&i===1,offset=pair?k:0;
    f=x=>(absolute?Math.abs(x-h):(x-h)**2)+offset;
    const inner="x"+sign(-h);
    expression=(absolute?"|"+inner+"|":h?"("+inner+")²":"x²")+sign(offset);
    if(pair)level=f(h+dist);
    const gap=pair?dist:Math.sqrt(level);
    roots=[h-gap,h+gap];
    ok=hi<=h||h<=lo;
    explain=pair?"Compare inputs the same distance from "+number(h)+". A positive distance gives two distinct inputs with the same image. At distance zero they coincide.":
      ok?lo===hi?"There is just one allowed input and one output. The single arrow can be reversed.":
        "All allowed inputs lie on one side of the vertex, including the vertex. The function is strictly "+(lo===h?"increasing":"decreasing")+" there.":
        "Inputs "+number(h-1)+" and "+number(h+1)+" are both allowed. Each gives 1. Restrict the domain to one side of the vertex.";
  }
  const matches=unique(roots.filter(t=>inBounds(t,lo,hi)));
  const label=(x:number)=>trig?angle(x):number(x);
  const domain=label(lo)+" ≤ x ≤ "+label(hi);
  const header="f(x) = "+expression;
  const note="y = "+number(level)+" · "+(segment?"all inputs":matches.length?"x values "+matches.map(label).join(", "):"outside the range");
  const result=claim(ok),report=header+". "+domain+". "+note+". "+result+". "+explain;
  return {kind:"plot" as const,view,trig,scan,trim,pair,f,h,xmin,xmax,bottom,top,lo,hi,level,matches,segment,ok,label,header,domain,note,result,explain,report};
}

export function existenceDrag(d:ReturnType<typeof inverseExistence>,x:number,y:number){
  if(d.kind==="arrows")return pickBubble(y,4)+1;
  if(d.pair)return Math.min(2,Math.round(Math.abs(x-226)/84));
  const z=d.top-(y-82)*(d.top-d.bottom)/212;
  return d.trig?Math.max(-2,Math.min(2,Math.round(z*2))):
    d.trim?Math.max(0,Math.min(4,Math.round(z))):Math.max(-3,Math.min(3,Math.round(z)));
}
const field=(title:string,lo:number,hi:number):Limit=>[title,lo,hi,1];
const view=field("View",0,2),centre=field("Centre",-1,1),width=(side:string)=>field(side+" width",0,2);
export const amInverseExistenceLabs:Record<AmInverseExistenceModel,Activity>={
  amUndoBubbles:{
    title:"Give each output a return address",fields:[field("Map card",0,3),field("Omit input or 0 for none",0,4),field("Output",1,4),field("Reverse",0,1),view],
    guide:["Drag up or down to select an output. Faint circles outside the range have no arrows.",
      "Reverse the arrows. Look for a reached output that points back to several inputs.",
      "Remove one input from the original domain. Is one removal enough for every map?"],
    result:v=>inverseExistence("amUndoBubbles",v).report
  },
  amHorizontalTest:{
    title:"Sweep a horizontal line",fields:[field("Graph card",0,5),field("Height",-3,3),view],
    guide:["Drag the horizontal line across each curve and count its intersections.",
      "Find a curve for which some lines meet once but another line meets twice.",
      "Test the constant graph at its own height. What happens when you try to undo it?"],
    result:v=>inverseExistence("amHorizontalTest",v).report
  },
  amFindPair:{
    title:"Build a counterexample",fields:[field("Square or modulus",0,1),centre,field("Vertical shift",-1,1),field("Distance",0,2),view],
    guide:["Drag left or right to choose inputs equally far from the centre.",
      "Read both inputs and their shared output. Change the centre and vertical shift.",
      "Set the distance to zero. Why does this choice fail to demonstrate two different inputs?"],
    result:v=>inverseExistence("amFindPair",v).report
  },
  amTrimDomain:{
    title:"Remove one side of a turning point",fields:[centre,width("Left"),width("Right"),field("Height",0,4),view],
    guide:["Only the solid part of the graph is allowed. The faint dashed curve shows excluded inputs.",
      "Move the horizontal line. Narrow the left or right interval to remove all repeated heights.",
      "Leave just the vertex. Does a function with a single possible input have an inverse on its range?"],
    result:v=>inverseExistence("amTrimDomain",v).report
  },
  amRestrictWave:{
    title:"Find a reversible wave interval",fields:[field("Sine or cosine",0,1),field("Interval card",0,6),field("Height in halves",-2,2),field("Radians",0,1),view],
    guide:["The solid curve is the function on the chosen interval. Drag up and down to compare inputs at one height.",
      "Change the interval. Look for a peak or a trough strictly inside the solid part.",
      "Switch to cosine or to radian labels. Explain why a turning point at an endpoint can be allowed."],
    result:v=>inverseExistence("amRestrictWave",v).report
  }
};
export const isAmInverseExistenceModel=(key:string):key is AmInverseExistenceModel=>Object.hasOwn(amInverseExistenceLabs,key);
