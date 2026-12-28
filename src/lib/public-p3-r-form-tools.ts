import type {Activity} from "./public-activities";
import {deg,trigRead,trigValues} from "./public-p3-reciprocal-functions-tools";

export type P3RFormModel="p3SineCoefficients"|"p3CosineCoefficients"|"p3PhaseWave"|"p3RangeWindow"|"p3RLevelCrossings";
const pairs=[[3,4],[4,-3],[-3,4],[5,12],[12,-5],[1,1],[2,-2],[-4,-3]];
const windows=[[0,360],[0,90],[90,180],[0,30],[120,240],[270,360]];
const wrap=(x:number)=>(x%360+360)%360;
const signed=(q:number)=>(q>0?"+":"")+q;

export function rFormTrial(model:P3RFormModel,values:number[]){
  const sine=model==="p3SineCoefficients",cosine=model==="p3CosineCoefficients",
    phase=model==="p3PhaseWave",range=model==="p3RangeWindow",level=model==="p3RLevelCrossings";
  const [probe,index,j]=values,view=values.at(-1)!,x=15*probe;
  const [a,b]=pairs[index],R=Math.hypot(a,b),alpha=Math.atan2(b,a)*180/Math.PI,beta=Math.atan2(a,b)*180/Math.PI;
  const useCos=cosine||phase&&j===1;
  const offset=phase?values[3]:0,at=(v:number)=>a*trigValues(v).sin+b*trigValues(v).cos+offset;
  const y=at(x),unshifted=R*(useCos?trigValues(x).cos:trigValues(x).sin)+offset;
  const [lo,hi]=windows[range?j:0];
  const peak=wrap(beta),trough=wrap(beta+180);
  const candidates=[lo,hi,...[peak,trough].filter(v=>v>lo&&v<hi)];
  const heights=candidates.map(at),min=Math.min(...heights),max=Math.max(...heights);
  const target=level?R*j/2:0;
  const angle=Math.acos(Math.min(1,Math.max(-1,target/R)))*180/Math.PI;
  const hits=!level||Math.abs(j)>2?[]:Math.abs(j)===2?[wrap(beta+angle)]:
    [wrap(beta+angle),wrap(beta-angle)].sort((l,r)=>l-r);
  const title=sine?"Match the sine coefficients":cosine?"Project onto a direction":
    phase?"Translate a single wave":range?"Restrict the domain":"Count solutions in one turn";
  const expression=a+"\\sin x"+signed(b)+"\\cos x"+(offset?signed(offset):"");
  const formula=useCos?"R\\cos(x-\\beta)"+(offset?signed(offset):""):"R\\sin(x+\\alpha)"+(offset?signed(offset):"");
  const caption="x = "+x+"° · value = "+trigRead(y);
  const label=range?"Min "+trigRead(min)+" · max "+trigRead(max):
    level?"Target "+trigRead(target)+" · solutions "+hits.length:
    "R = "+trigRead(R)+" · "+(useCos?"β = "+trigRead(beta):"α = "+trigRead(alpha))+"°";
  const report=label+". "+(range?"Interval ["+lo+"°, "+hi+"°].":level?hits.length?"Angles "+hits.map(v=>trigRead(v)+"°").join(", ")+".":"No intersections.":
    useCos?"Cosine coefficient "+b+". Sine coefficient "+a+".":"Sine coefficient "+a+". Cosine coefficient "+b+".");
  const hint=range?"Compare both endpoints and any peak or trough inside the shaded interval.":
    level?"Compare the target with the amplitude. Count angles from zero up to but excluding 360 degrees.":
    phase?"Compare the solid sum with the dashed wave before the phase shift. Their midlines and amplitudes agree.":
    sine?"Horizontal a equals R cos α. Vertical b equals R sin α. The marked projection gives the output at x.":
    "Horizontal b equals R cos β. Vertical a equals R sin β. Project the coefficient vector onto the moving unit direction.";
  const direct=offset+R*(useCos?Math.cos(deg(x-beta)):Math.sin(deg(x+alpha)));
  return {sine,cosine,phase,range,level,probe,index,j,view,x,a,b,R,alpha,beta,useCos,offset,at,y,unshifted,
    lo,hi,peak,trough,min,max,target,hits,title,expression,formula,caption,label,report,hint,direct};
}
function lab(model:P3RFormModel,title:string,extra:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[["15° steps",0,24,1],["Coefficient pair",0,pairs.length-1,1],...extra,["View",0,2,1]],guide,
    result:v=>rFormTrial(model,v).report};
}
export const p3RFormLabs:Record<P3RFormModel,Activity>={
  p3SineCoefficients:lab("p3SineCoefficients","Match a sine form",[],[
    "Read the two signed components.","Find the quadrant of the phase.","Move x and read the signed projection."
  ]),
  p3CosineCoefficients:lab("p3CosineCoefficients","Match a cosine form",[],[
    "Use the cosine coefficient horizontally.","Find the direction of the radius.","Test which direction gives the greatest projection."
  ]),
  p3PhaseWave:lab("p3PhaseWave","Separate shift and amplitude",[["Use cosine",0,1,1],["Vertical shift",-2,2,1]],[
    "Find the midline.","Compare the sine and cosine starting waves.","Check that both forms give the same solid curve."
  ]),
  p3RangeWindow:lab("p3RangeWindow","Restrict a range",[["Interval",0,5,1]],[
    "Read the shaded interval.","Check both ends.","Decide whether the full peak and trough are reached."
  ]),
  p3RLevelCrossings:lab("p3RLevelCrossings","Solve for a level",[["Half amplitudes",-3,3,1]],[
    "Drag to a crossing.","Raise the target to the amplitude.","Move beyond it and count the remaining solutions."
  ])
};
export const isP3RFormModel=(key:string):key is P3RFormModel=>Object.hasOwn(p3RFormLabs,key);
