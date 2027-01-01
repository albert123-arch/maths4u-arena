import {storyLabs} from "./public-fm-story";
const fmt=(v:number)=>String(Number(v.toFixed(6)));
function percentile(kind:"middle"|"lower"|"upper"|"interval"|"search",n:number,i:number,j:number){
  const middle=kind==="middle",lower=kind==="lower",upper=kind==="upper",interval=kind==="interval",search=kind==="search";
  const from=lower&&j?2:0,width=interval&&j?2:1,to=from+width;
  const shape=middle?(i?"arch":"line"):lower?(i?"square":"line"):upper?(i?"squareDown":"lineDown"):
    interval?(i?"flat":"line"):i?"mixed":"arch";
  const value=(x:number)=>{
    const u=(x-from)/width;
    return {arch:6*u*(1-u),line:2*u,square:3*u*u,lineDown:2*(1-u),squareDown:3*(1-u)**2,
      flat:1,mixed:(1+3*u*u)/2}[shape]/width;
  };
  const areaTo=(x:number)=>{
    const u=(x-from)/width;
    return {arch:3*u*u-2*u**3,line:u*u,square:u**3,lineDown:1-(1-u)**2,squareDown:1-(1-u)**3,
      flat:u,mixed:(u+u**3)/2}[shape];
  };
  const target=middle?.5:search?(j?.75:.25):(n+2)/20;
  const side=(1-target)/2;
  const edge=(p:number)=>width*(i?p:Math.sqrt(p));
  let l=from,r=to;
  if(search)for(let k=0;k<n;k++){
    const mid=(l+r)/2;
    if(areaTo(mid)<target)l=mid;
    else r=mid;
  }
  const cut=middle?n/16:lower?from+target**(i?1/3:1/2):
    upper?1-target**(i?1/3:1/2):interval?edge(side):(l+r)/2;
  const end=interval?edge(1-side):cut;
  const left=areaTo(cut),right=1-areaTo(end);
  const selected=interval?1-left-right:upper?right:left;
  const marker=cut,second=middle&&j?(i?.5:Math.SQRT1_2):interval?end:undefined;
  const windows:[number,number][]=middle?[[from,cut],[cut,to]]:interval?[[cut,end]]:
    upper?[[cut,to]]:[[from,cut]];
  const formula=middle?(i?"f(x)=6x(1-x)":"f(x)=2x"):lower?(i?"f(x)=3":"f(x)=2")+(j?"(x-2)":"x")+(i?"^2":""):
    upper?(i?"f(x)=3(1-x)^2":"f(x)=2(1-x)"):interval?(i?(j?"f(x)=1/2":"f(x)=1"):(j?"f(x)=x/2":"f(x)=2x")):
    i?"f(x)=(1+3x^2)/2":"f(x)=6x(1-x)";
  const title=middle?"Balance the two areas":lower?"From area to a cut":upper?"Read a right tail":
    interval?"Keep equal tails":"Narrow the bracket";
  const parameter=middle?"Trial cut "+fmt(cut):search?"Halvings = "+n:
    (upper?"Tail ":interval?"Central ":"Lower ")+fmt(target);
  const heading=interval?"Cuts "+fmt(cut)+" and "+fmt(end):search?"Trial "+fmt(cut):"Cut = "+fmt(cut);
  const detail=middle?"Left "+fmt(left)+" · right "+fmt(right):interval?"Width "+fmt(end-cut):
    search?"Area "+fmt(left)+" · target "+target:upper&&j?"Lower area "+fmt(left):upper?"Percentile "+Math.round(100*(1-target)):"Shaded area "+fmt(selected);
  const status=middle?(j?"Median "+fmt(second!):left<.5?"Move right":left>.5?"Move left":"Areas match"):
    interval?"Each tail "+fmt(side):search?"Bracket width "+fmt(r-l):
    upper?"Upper area "+fmt(right):"Percentile "+Math.round(100*target);
  const guide=middle?"Slide a cut on [0, 1]. Compare the two areas. Use the median marker to check your estimate when a slider step cannot hit the exact value.":
    lower?"Choose the probability to the left of a cut. Compare a line and a quadratic on a unit interval. Translate the whole interval and follow the cut.":
    upper?"Choose a required area to the right on [0, 1]. Watch which way the boundary moves as the tail gets larger. Compare it with the lower area.":
    interval?"The shaded area is central in probability. Adjust it until each tail is 0.25. Compare the gaps on the two sides with a uniform model.":
    "Start with [0, 1]. At each step test the midpoint by integrating from zero. Keep the half containing the target area cut. Inspect the table for the bracket.";
  const tip=middle?"Equal probability on the two sides need not mean equal length. A symmetric density on this interval balances at 0.5.":
    lower?"Solve the area equation within the support. Translation adds the same offset to the answer.":
    upper?"An upper area p leaves a proportion 1 − p below the cut. Multiply the lower proportion by 100 for the percentile rank.":
    interval?"The distance between the 25th and 75th percentile cuts is the interquartile range.":
    "An area below target calls for a larger cut. The midpoint error is at most half the current bracket width. Values are shown to six decimal places where needed.";
  const rows=search?[["Lower bound",fmt(l)],["Upper bound",fmt(r)],["Midpoint",fmt(cut)],["Area",fmt(left)],["Target",fmt(target)]]:
    [["First cut",fmt(cut)],...(interval?[["Second cut",fmt(end)]]:[]),["Left area",fmt(left)],["Right area",fmt(right)],
    ...(interval?[["Between",fmt(selected)],["Width",fmt(end-cut)]]:[])];
  const report=title+" · "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,rows,report,columns:["Quantity","Value"],caption:"Areas and locations",value,from,to,windows,
    heading,detail,status,parameter,marker,second,cut,end,left,right,selected,target,l,r};
}

export type S2AreaQuantilesModel="s2AreaQuantilesMedian"|"s2AreaQuantilesLower"|"s2AreaQuantilesUpper"|"s2AreaQuantilesCentral"|"s2AreaQuantilesBracket";
export function percentileTrial(model:S2AreaQuantilesModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2AreaQuantilesMedian")return percentile("middle",n,i,j);
  if(model==="s2AreaQuantilesLower")return percentile("lower",n,i,j);
  if(model==="s2AreaQuantilesUpper")return percentile("upper",n,i,j);
  if(model==="s2AreaQuantilesCentral")return percentile("interval",n,i,j);
  return percentile("search",n,i,j);
}

const lab=storyLabs(percentileTrial,"Area setting");
export const s2AreaQuantilesLabs={
  s2AreaQuantilesMedian:lab("s2AreaQuantilesMedian","Balance area","Use a symmetric arch","Mark the median"),
  s2AreaQuantilesLower:lab("s2AreaQuantilesLower","Find a percentile","Use a quadratic","Start at 2"),
  s2AreaQuantilesUpper:lab("s2AreaQuantilesUpper","Invert an upper area","Use a falling quadratic","Show lower area"),
  s2AreaQuantilesCentral:lab("s2AreaQuantilesCentral","Set equal tails","Use a uniform density","Double the width"),
  s2AreaQuantilesBracket:lab("s2AreaQuantilesBracket","Bracket a percentile","Use a rising curve","Target the upper quartile")
};
export const isS2AreaQuantilesModel=(key:string):key is S2AreaQuantilesModel=>Object.hasOwn(s2AreaQuantilesLabs,key);
