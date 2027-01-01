import {storyLabs} from "./public-fm-story";
import {normalCdf} from "./s1-normal-model";
import {poisson,poissonRange,probabilityLabel as show} from "./public-s2-poisson";

function correct(kind:"shape"|"upper"|"lower"|"band"|"trigger",n:number,i:number,j:number){
  const shape=kind==="shape",upper=kind==="upper",lower=kind==="lower",band=kind==="band",trigger=kind==="trigger";
  const mean=shape?4+2*n+16*i:i?64:25,sd=Math.sqrt(mean);
  const k=shape?mean:trigger?mean+n+1:mean+n-8;
  const first=shape?(j?Math.ceil(mean-sd):0):lower?0:upper?k+j:k;
  const last=shape?(j?Math.floor(mean+sd):mean):lower?k-j:band?k+(j?0:4):null;
  const low=first===0?null:first-.5,high=last===null?null:last+.5;
  const a=low===null?0:normalCdf((low-mean)/sd),b=high===null?1:normalCdf((high-mean)/sd);
  const approx=b-a,exact=last===null?1-poissonRange(mean,0,first-1):poissonRange(mean,first,last);
  const event=upper?"X "+(j?"> ":"≥ ")+k:lower?"X "+(j?"< ":"≤ ")+k:trigger?"X ≥ "+k:
    first===last?"X = "+first:first===0?"X ≤ "+last:first+" ≤ X ≤ "+last;
  const region=low===null?"Y < "+high:high===null?"Y > "+low:low+" < Y < "+high;
  const limit=j?.1:.05;
  const title=shape?"When is the shape close?":upper?"Where does the right tail start?":lower?"Where does the left tail end?":band?"Give each count a cell":"Find a trigger";
  const summary=shape?(mean>15?"Large mean guideline met":"Small mean · inspect the skew"):
    trigger?"Normal tail "+(approx<=limit?"≤ ":"> ")+limit:"Mean = "+mean+" · SD = "+sd;
  const guide=shape?"Increase the mean. Compare the Poisson bars with the normal curve. Each bar is one unit wide. Inspect the left edge for a small mean.":
    trigger?"Slide the first included count to find the smallest trigger with normal tail at most "+limit+". Compare the previous count and the exact tail.":
    band?"Move the first count. The two dashed edges include the full widths of all selected bars. Switch to a single count and measure the width.":
    "Slide the boundary. Predict which bars belong to the tail, then change whether the stated count is included. Follow the dashed cut as it moves by one whole unit.";
  const tip=shape?"Match both moments. The mean and variance each equal the Poisson mean. The normal model gives some area to impossible negative counts.":
    trigger?"The corrected normal tail is an estimate. If a decision is close to a limit, verify it against the Poisson tail.":
    band?"Use the left edge of the first included bar and the right edge of the last. A single normal point has zero probability.":
    upper?"Start half a unit below the first included integer. Subtract the lower area from one.":
    "Finish half a unit above the last included integer. Read the lower area directly.";
  const report=(shape?"Shape comparison":upper?"Upper boundary":lower?"Lower boundary":band?"Complete cells":"Trigger search")+
    " · "+event+" becomes "+region+". Poisson "+show(exact)+", normal "+show(approx)+". "+summary+".";
  const formula="Y\\sim\\mathrm N("+mean+","+mean+"),\\quad \\sigma=\\sqrt{"+mean+"}";
  const rows=[["Poisson event",event],["Normal region",region],["Exact",show(exact)],["Corrected",show(approx)],
    ["Difference",String(Number((approx-exact).toFixed(5)))]];
  const radius=Math.ceil(3.7*sd),start=Math.max(0,mean-radius),end=mean+radius;
  const bars=Array.from({length:end-start+1},(_,h)=>poisson(mean,start+h));
  return {title,guide,formula,tip,report,rows,columns:["Quantity","Value"],caption:"Normal minus exact in the last row",
    kind,k,mean,sd,first,last,low,high,exact,approx,event,region,start,end,bars,limit,summary};
}

export type S2CountCorrectionModel="s2CountCorrectionShape"|"s2CountCorrectionUpper"|"s2CountCorrectionLower"|"s2CountCorrectionBand"|"s2CountCorrectionTrigger";
export function normalCountTrial(model:S2CountCorrectionModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2CountCorrectionShape")return correct("shape",n,i,j);
  if(model==="s2CountCorrectionUpper")return correct("upper",n,i,j);
  if(model==="s2CountCorrectionLower")return correct("lower",n,i,j);
  if(model==="s2CountCorrectionBand")return correct("band",n,i,j);
  return correct("trigger",n,i,j);
}

const lab=storyLabs(normalCountTrial,"Boundary step");
export const s2CountCorrectionLabs={
  s2CountCorrectionShape:lab("s2CountCorrectionShape","Match the normal curve","Add 16 to the mean","Within one standard deviation"),
  s2CountCorrectionUpper:lab("s2CountCorrectionUpper","Move a right tail","Use a mean of 64","Use strictly more"),
  s2CountCorrectionLower:lab("s2CountCorrectionLower","Move a left tail","Use a mean of 64","Use strictly fewer"),
  s2CountCorrectionBand:lab("s2CountCorrectionBand","Bound an interval","Use a mean of 64","Use one count"),
  s2CountCorrectionTrigger:lab("s2CountCorrectionTrigger","Set an alert","Use a mean of 64","Use a 10% limit")
};
export const isS2CountCorrectionModel=(key:string):key is S2CountCorrectionModel=>Object.hasOwn(s2CountCorrectionLabs,key);
