import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmMappingFunctionsModel="amArrowEditor"|"amImageSet"|"amLineTest"|"amReverseArrows"|"amOrderMachines";
type Point=[number,number];
export const finiteInputs=[[-2,-1,0,2],[-2,-1,1,2],[0,1,2,3],[-3,-1,0,1]];
export const mappingRules=["x²","|x|","2x + 1","3","(x − 1)²"];
const mapValue=(x:number,rule:number)=>[x*x,Math.abs(x),2*x+1,3,(x-1)**2][rule];
const unique=(list:number[])=>[...new Set(list)].sort((a,b)=>a-b);
const setLabel=(items:number[])=>"{"+items.join(", ")+"}";
const numbers=[1,2,3,4];
export const bubbleY=(i:number,n:number)=>188+(i-(n-1)/2)*66;
export const pickBubble=(y:number,n:number)=>Math.max(0,Math.min(n-1,Math.round((y-188)/66+(n-1)/2)));

export function arrowTrial(model:"amArrowEditor"|"amImageSet"|"amReverseArrows",v:number[]){
  const edit=model==="amArrowEditor",inverse=model==="amReverseArrows",back=inverse&&v[3]===1;
  const inputs=edit?numbers:finiteInputs[v[1]];
  const selected=edit?v[4]-1:v[2]-1;
  const arrows:Point[]=[];
  inputs.forEach((x,i)=>{
    if(!edit)arrows.push([x,mapValue(x,v[0])]);
    else if(v[i]){
      arrows.push([x,v[i]]);
      if(v[5]&&i===selected)arrows.push([x,v[i]%4+1]);
    }
  });
  const image=unique(arrows.map(t=>t[1]));
  const source=back?image:inputs,target=edit?numbers:back?inputs:image;
  const pairs:Point[]=back?arrows.map(([x,y])=>[y,x]):arrows;
  const range=unique(pairs.map(t=>t[1]));
  const marked=back?mapValue(inputs[selected],v[0]):inputs[selected];
  const hits=(x:number)=>pairs.filter(p=>p[0]===x).map(p=>p[1]);
  const missing=source.filter(x=>!hits(x).length),split=source.filter(x=>hits(x).length>1);
  const shared=range.filter(y=>pairs.filter(t=>t[1]===y).length>1);
  const valid=!missing.length&&!split.length;
  const type=!valid?"Not a function":shared.length?"Many-one function":"One-one function";
  const header=edit?"Edit the arrows":(back?"Reverse of ":"")+"f(x) = "+mappingRules[v[0]];
  const note="Input "+marked+" → "+(hits(marked).join(" and ")||"no arrow");
  const detail=(missing.length?"Missing at "+missing.join(", ")+". ":"")+(split.length?"Split at "+split.join(", ")+". ":"");
  const report=header+". "+type+". "+detail+"Inputs "+setLabel(source)+". "+(valid?"Range ":"Reached ")+setLabel(range)+". "+note+".";
  const explain=!valid?"Each input needs exactly one output. Check the inputs with a missing or split arrow.":
    back?"Every reached value points back to a single original input. The reversed arrows define the inverse on the original range.":
    shared.length?"Different inputs reach "+shared.join(", ")+". Each input still has one output, but reversing these arrows would give a choice.":
    "Each input has a different output. Reading the arrows backwards from the range gives a function.";
  return {edit,inverse,back,selected,source,target,pairs,range,marked,missing,split,shared,valid,type,header,note,report,explain};
}

const curveNames=["y = x²","y = x², x ≥ 0","x = y²","y = x + 1","y = 1"];
export const scanPoint=(v:number)=>Math.max(-2,Math.min(4,Math.round(v)));
export function lineTrial(v:number[]){
  const [card,axis,level]=v,horizontal=axis===1;
  const lo=card===1?0:-2;
  const point=(t:number):Point=>card===2?[t*t,t]:[t,card<2?t*t:card===3?t+1:1];
  const trace=Array.from({length:101},(_,i)=>point(lo+(2-lo)*i/100));
  const segment=card===4&&horizontal&&level===1;
  let params:number[]=[];
  if(horizontal===(card===2))params=[level];
  else if(card<3&&level>=0)params=unique([-Math.sqrt(level),Math.sqrt(level)]);
  else if(card===3)params=[level-1];
  const matches=params.filter(t=>t>=lo&&t<=2).map(point);
  const header=curveNames[card],domain=card===2?"0 ≤ x ≤ 4":(lo===0?"0":"−2")+" ≤ x ≤ 2";
  const note=(horizontal?"y":"x")+" = "+level+" · "+(segment?"whole segment":matches.length+" intersection"+(matches.length===1?"":"s"));
  const type=card===2?"Not a function":card===0||card===4?"Many-one function":"One-one function";
  const report=header+". "+domain+". "+note+". "+type+".";
  const explain=horizontal?"A horizontal line meeting a function twice rules out one-one. First check that the graph is a function.":
    "Each vertical line through the specified domain must meet the graph exactly once. Test across the domain, including its ends.";
  return {card,horizontal,level,trace,segment,matches,header,domain,note,type,report,explain};
}
export function orderTrial(v:number[]){
  const [rule,x,swap,stage,restricted]=v;
  const f=(t:number)=>2*t+1,g=(t:number)=>[t*t,t-4,Math.abs(t)][rule];
  const invalidFirst=Boolean(restricted&&swap&&x<0);
  const middle=invalidFirst?null:swap?f(x):g(x);
  const out=middle===null||restricted&&!swap&&middle<0?null:swap?g(middle):f(middle);
  const first=swap?"f":"g",last=swap?"g":"f",word=last+first;
  const header="f(x) = 2x + 1 · g(x) = "+["x²","x − 4","|x|"][rule];
  const note=word+"("+x+") = "+last+"("+first+"("+x+"))";
  const report=header+". "+(restricted?"Only non-negative inputs to f. ":"")+
    (middle===null?"":first+"("+x+") = "+middle+". ")+
    (out===null?"Blocked at f.":last+"("+middle+") = "+out+". "+word+"("+x+") = "+out+".");
  return {rule,x,stage,restricted,middle,out,first,last,word,header,note,report};
}
const field=(s:string,a:number,b:number):Limit=>[s,a,b,1];
const view=field("View",0,2),rule=field("Rule card",0,4),domain=field("Domain card",0,3),input=field("Input position",1,4);
export const amMappingFunctionsLabs:Record<AmMappingFunctionsModel,Activity>={
  amArrowEditor:{
    title:"Make or break a function",fields:[...numbers.map(x=>field("Target of "+x,0,4)),input,field("Second arrow",0,1),field("Plot the pairs",0,1),view],
    guide:["Tap an input on the left and a target on the right. A target setting of zero removes the arrow.",
      "Add a second arrow to the selected input. It follows the selection. Try two inputs ending at the same target instead.",
      "Plot the same pairs. A split arrow makes two points above one input. An unused target is allowed."],
    result:v=>arrowTrial("amArrowEditor",v).report
  },
  amImageSet:{
    title:"Count distinct images",fields:[rule,domain,input,view],
    guide:["Tap an input to follow its arrow. Predict its output from the displayed rule.",
      "Change the domain while keeping the rule fixed. The right set shows only values actually reached.",
      "Count the outputs once each, even when arrows meet."],
    result:v=>arrowTrial("amImageSet",v).report
  },
  amLineTest:{
    title:"Scan the graph",fields:[field("Curve card",0,4),field("Horizontal scan",0,1),field("Scan value",-2,4),view],
    guide:["Drag the test line. The graph shows a complete relation on the stated x domain.",
      "Check vertical lines first. Next, try a horizontal line to see whether an output is shared.",
      "Compare the full parabola with its right half. On the sideways curve the y values run from −2 to 2."],
    result:v=>lineTrial(v).report
  },
  amReverseArrows:{
    title:"Run the arrows backwards",fields:[rule,domain,input,field("Reverse arrows",0,1),view],
    guide:["Follow a forward input, then reverse every arrow. The new inputs come from the original range.",
      "If two arrows leave a new input, there is no inverse function on the original domain.",
      "Change the domain and try again. Tap on the original input side to follow a different path."],
    result:v=>arrowTrial("amReverseArrows",v).report
  },
  amOrderMachines:{
    title:"Feed the second rule",fields:[field("Second rule card",0,2),field("Starting value",-4,6),field("Order",0,1),field("Visible steps",0,2),field("Restrict f",0,1),view],
    guide:["Choose an input on the scale. In fg, the rule g acts first.",
      "Reveal the middle value and use it as the next input. Predict the final output. Try restricting f to non-negative inputs.",
      "Swap the order, keeping the starting value unchanged. Look for an input where both orders agree."],
    result:v=>orderTrial(v).report
  }
};
export const isAmMappingFunctionsModel=(key:string):key is AmMappingFunctionsModel=>Object.hasOwn(amMappingFunctionsLabs,key);
