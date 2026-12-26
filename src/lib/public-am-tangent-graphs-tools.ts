import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {tangentCuts,waveAngle,waveName,waveNumber,rateText} from "./public-am-amplitude-period-tools";
import {piMultiple} from "./public-am-radians-tools";

export type AmTangentGraphsModel="amTanGaps"|"amTanBranch"|"amTanTransform"|"amTanWindow"|"amTanSlice";
export const tangentRates=[1,2,3,4,1/2,1/3,1/4,1/6,1/8,3/2,2/3,3/4,3/8,5/6];
type Curve=[a:number,b:number,c:number];
export const tanGraphCards:Curve[]=[
  [2,1,1],[3,2,-1],[1,.5,2],[2,1.5,-2],[4,3,0],[3,.75,1],
  [4,4,-3],[2,2/3,-1],[2,1/3,0],[1,1,0],[3,.125,2],[1,5/6,1]
];
const field=(s:string,lo:number,hi:number):Limit=>[s,lo,hi,1];
const view=field("View",0,2),rad=field("Radian display",0,1);
const speed=field("Multiplier card",1,tangentRates.length),card=field("Curve card",1,tanGraphCards.length);
const clamp=(n:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,Math.round(n)));
export const gapStep=(x:number)=>clamp((x-46)/45,0,8);
export const branchHeight=(y:number)=>clamp((180-y)/11,-7,7);
export const windowEnd=(x:number)=>clamp((x-226)/30,-6,6);

// Consecutive quarter steps put the tangent input at multiples of 45 degrees.
export function tangentMark(n:number,[a,b,c]:Curve){
  const index=((n%4)+4)%4;
  const y=index===2?null:c+(index===1?a:index===3?-a:0);
  return {n,x:n*45/b,y};
}

export function tangentGraphTrial(model:AmTangentGraphsModel,v:number[]){
  const gaps=model==="amTanGaps",branch=model==="amTanBranch",scale=model==="amTanTransform";
  const crop=model==="amTanWindow",slice=model==="amTanSlice";
  const [i,j,k]=v,rad=v.at(-2)===1,mode=v.at(-1)!;
  const wave:Curve=gaps?[1,tangentRates[i-1],0]:scale?[i,tangentRates[j-1],k]:tanGraphCards[i-1];
  const [a,b,c]=wave,t=180/b;
  const frame=branch?2:crop||scale?0:j;
  const l=crop?j:[-4,0,-2][frame],h=crop?k:[4,8,2][frame];
  const lo=l*t/4,hi=h*t/4,left=crop?-1.5*t:lo,right=crop?1.5*t:hi;
  const marks=Array.from({length:h-l+1},(_,idx)=>tangentMark(l+idx,wave));
  const poles=tangentCuts(b,lo,hi);
  const inner=poles.filter(x=>x>lo&&x<hi);
  const pieces=1+inner.length;
  const axis=(x:number)=>waveAngle(x,rad);
  const labels=poles.map(axis),at=tangentMark(gaps?l+k:branch?j:0,wave);
  const level=slice?c+a*k:c,hits=marks.filter(p=>p.y===level);
  const header="y = "+waveName(2,a,b,c);
  const note=gaps?"Probe x = "+axis(at.x):branch?"At "+axis(at.x)+" · trial y = "+waveNumber(k):
    scale?"Dashed curve · "+waveName(2,1,b,0):crop?"From "+axis(lo)+" to "+axis(hi):
    "Horizontal line y = "+waveNumber(level);
  const prompt=gaps?"Is there a point at this input?":branch?"Drag to predict the height":
    scale?"What stays fixed?":crop?"Drag a boundary · count the pieces":"Count intersections, including ends";
  const landmark=c+a*j;
  const summary=gaps?at.y===null?"Asymptote · no height":"Height "+waveNumber(at.y):
    branch?landmark===k?"Point fits":"Try y = "+waveNumber(landmark):scale?"Centre height "+c+" · period "+axis(t):
    crop?poles.length+" asymptote"+(poles.length===1?"":"s")+" · "+pieces+" piece"+(pieces===1?"":"s"):
    hits.length+" intersection"+(hits.length===1?"":"s");
  const report=header+". "+note+". "+summary+". "+(slice?"At x = "+hits.map(p=>axis(p.x)).join(", ")+". ":
    branch?"Point ("+axis(at.x)+", "+waveNumber(landmark)+"). ":"")+(poles.length?"Asymptotes at x = "+labels.join(", ")+".":"No asymptote in this interval.");
  const reason:string[]=[];
  if(gaps||crop||scale){
    reason.push(rad?"bx=\\frac{\\pi}{2}+n\\pi":"bx=90^\\circ+n\\times180^\\circ");
    reason.push(rad?"T="+piMultiple(t*24,4320).tex:"T="+t+"^\\circ");
  }
  if(branch)reason.push("y="+c+"+("+a+")\\times("+j+")");
  if(slice)reason.push("\\tan(bx)=\\frac{"+level+"-("+c+")}{"+a+"}="+k);
  return {gaps,branch,scale,crop,slice,mode,rad,wave,a,b,c,t,l,h,lo,hi,left,right,marks,poles,labels,inner,pieces,
    axis,at,level,hits,header,note,prompt,summary,report,reason,rate:rateText(b)};
}

export const amTangentGraphsLabs:Record<AmTangentGraphsModel,Activity>={
  amTanGaps:{
    title:"Locate every gap",fields:[speed,field("Positive interval",0,1),field("Probe step",0,8),rad,view],
    guide:["Drag the probe horizontally. Each step changes the input of tangent by 45°. Read the x-value above each dashed vertical.",
      "Switch between an interval centred on zero and one starting at zero. Compare the spacing of the gaps.",
      "Change the multiplier. Which x-values make the denominator of tangent zero?"],
    result:v=>tangentGraphTrial("amTanGaps",v).report
  },
  amTanBranch:{
    title:"Build a central branch",fields:[card,field("Point step",-1,1),field("Trial height",-7,7),rad,view],
    guide:["Choose the left, central or right landmark. Their tangent inputs are −45°, 0° and 45°.",
      "Drag vertically to predict the height. Check the three marks, then sketch the rising curve between its asymptotes.",
      "Why must the graph stop short of each dashed line even if the interval includes its x-value?"],
    result:v=>tangentGraphTrial("amTanBranch",v).report
  },
  amTanTransform:{
    title:"Change one factor",fields:[field("Vertical factor",1,4),speed,field("Vertical shift",-3,3),rad,view],
    guide:["The dashed curve is the unscaled tangent with the same input. Compare the central heights.",
      "Change the vertical factor and the shift separately. The graph window always spans two periods. Check the labelled asymptotes.",
      "Which factor can move the asymptotes? How much does the graph rise from the central point to the next landmark?"],
    result:v=>tangentGraphTrial("amTanTransform",v).report
  },
  amTanWindow:{
    title:"Crop the branches",fields:[card,field("Left step",-6,0),field("Right step",1,6),rad,view],
    guide:["Move a boundary to trim the selected interval. Each step is one quarter of the period.",
      "Each interior asymptote separates two branches. An asymptote at a boundary excludes the endpoint without creating an extra piece.",
      "Compare the number of labelled gaps with the number of separate pieces of the graph."],
    result:v=>tangentGraphTrial("amTanWindow",v).report
  },
  amTanSlice:{
    title:"Read a horizontal cut",fields:[card,field("Interval card",0,2),field("Level step",-1,1),rad,view],
    guide:["Move the horizontal line between the centre height and the levels one vertical factor above and below it.",
      "Mark actual intersections. A dashed vertical marks an excluded x-value and cannot count as a solution.",
      "Change the interval. When does the same height occur at both endpoints?"],
    result:v=>tangentGraphTrial("amTanSlice",v).report
  }
};
export const isAmTangentGraphsModel=(key:string):key is AmTangentGraphsModel=>Object.hasOwn(amTangentGraphsLabs,key);
