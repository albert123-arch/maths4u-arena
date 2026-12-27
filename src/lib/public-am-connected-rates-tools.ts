import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmConnectedRatesModel="amTimeChain"|"amReverseRate"|"amPlaneFlow"|"amSolidFlow"|"amLadderFlow";
type Rule={label:string;formula:string;derivative:string;value:(x:number)=>number;factor:(x:number)=>number;pi?:boolean};
const functions:Rule[]=[
  {label:"Quadratic",formula:"x^2+3x",derivative:"2x+3",value:x=>x*x+3*x,factor:x=>2*x+3},
  {label:"Falling or rising",formula:"3x-x^2",derivative:"3-2x",value:x=>x*(3-x),factor:x=>3-2*x},
  {label:"Reciprocal",formula:"\\frac{12}x",derivative:"-\\frac{12}{x^2}",value:x=>12/x,factor:x=>-12/x**2},
  {label:"Cubic",formula:"x^3-2x",derivative:"3x^2-2",value:x=>x**3-2*x,factor:x=>3*x*x-2},
  {label:"Natural logarithm",formula:"\\ln x",derivative:"\\frac1x",value:Math.log,factor:x=>1/x},
  {label:"Exponential",formula:"e^{x-1}",derivative:"e^{x-1}",value:x=>Math.exp(x-1),factor:x=>Math.exp(x-1)}
];
// A common pi factor is kept separate so a requested coefficient stays exact.
const areas:Rule[]=[
  {label:"Square area",formula:"x^2",derivative:"2x",value:x=>x*x,factor:x=>2*x},
  {label:"Rectangle area",formula:"x(2x+1)",derivative:"4x+1",value:x=>x*(2*x+1),factor:x=>4*x+1},
  {label:"Disc area",formula:"\\pi r^2",derivative:"2\\pi r",value:x=>x*x,factor:x=>2*x,pi:true},
  {label:"Circumference",formula:"2\\pi r",derivative:"2\\pi",value:x=>2*x,factor:()=>2,pi:true}
];
const volumes:Rule[]=[
  {label:"Cube",formula:"x^3",derivative:"3x^2",value:x=>x**3,factor:x=>3*x*x},
  {label:"Sphere",formula:"\\frac43\\pi r^3",derivative:"4\\pi r^2",value:x=>4*x**3/3,factor:x=>4*x*x,pi:true},
  {label:"Cylinder · radius 3 cm",formula:"9\\pi h",derivative:"9\\pi",value:x=>9*x,factor:()=>9,pi:true},
  {label:"Cone · radius h / 2",formula:"\\frac{\\pi h^3}{12}",derivative:"\\frac{\\pi h^2}{4}",value:x=>x**3/12,factor:x=>x*x/4,pi:true}
];
const ladderRule:Rule={label:"Sliding ladder · 5 m",formula:"\\sqrt{25-x^2}",derivative:"-\\frac{x}{\\sqrt{25-x^2}}",
  value:x=>Math.sqrt(25-x*x),factor:x=>-x/Math.sqrt(25-x*x)};
export const withPi=(k:number,pi=false)=>!pi||!k?decimal(k):(k===1?"":k===-1?"−":decimal(k))+"π";
export function connectedTrial(model:AmConnectedRatesModel,v:number[]){
  const [k,i,j]=v,view=v.at(-1)!;
  const reverse=model==="amReverseRate",plane=model==="amPlaneFlow",solid=model==="amSolidFlow",ladder=model==="amLadderFlow";
  const abstract=!plane&&!solid&&!ladder;
  const list=plane?areas:solid?volumes:functions;
  const rule=ladder?ladderRule:list[i-1];
  const x=solid||plane?k:k/2,pi=!!rule.pi;
  const f=rule.factor(x),value=rule.value(x);
  const input=reverse?(f===0?null:j/f):(ladder?i:j)/4,output=reverse?j:input!*f;
  const hi=solid||plane?8:ladder?9:10;
  const symbol=plane&&i>=3||solid&&i===2?"r":solid&&i>=3?"h":"x";
  const destination=plane?(i===4?"C":"A"):solid?"V":"y";
  const unit=abstract?"":ladder?" m":" cm",rateUnit=abstract?"":ladder?" m/s":solid?" cm³/s":i===4?" cm/s":" cm²/s";
  const turn=solid?v[3]*30:0;
  const title=reverse?"Work back to the input rate":rule.label;
  const expression=destination+"="+rule.formula;
  const derivative="\\frac{\\mathrm d"+destination+"}{\\mathrm d"+symbol+"}="+rule.derivative;
  const chain="\\frac{\\mathrm d"+destination+"}{\\mathrm dt}=\\frac{\\mathrm d"+destination+
    "}{\\mathrm d"+symbol+"}\\times\\frac{\\mathrm d"+symbol+"}{\\mathrm dt}";
  const given=reverse?"Given dy/dt = "+decimal(output):(abstract?"Given d":"Model d")+symbol+"/dt = "+decimal(input!)+(unit?unit+"/s":"");
  const report=input===null?(output===0?"Input rate cannot be determined":"No finite input rate works"):
    "Factor "+withPi(f,pi)+" · "+(reverse?"input rate "+decimal(input):"output rate "+withPi(output,pi)+rateUnit);
  const caption=symbol+" = "+decimal(x)+unit+(ladder?" · y = "+decimal(Number(value.toFixed(3)))+" m":"");
  const guide=ladder?"Move the foot along the floor. A positive horizontal rate is away from the wall. Upwards is positive for the top.":
    solid?"Drag the rail to change the size and turn the 3D view. Compare volume rates at the same length rate.":
    plane?"The dashed outline shows the size a quarter of a second later at a constant input rate. Predict the sign of the instantaneous rate.":
    reverse?"Fix the output rate. Work backwards through the local factor. What happens when that factor is zero?":
    "Follow the time rate through the factor. Change its sign or move the input across a flat tangent.";
  return {view,k,i,reverse,plane,solid,ladder,abstract,x,pi,f,value,input,output,hi,count:list.length,
    symbol,destination,turn,title,expression,derivative,chain,given,report,caption,guide};
}
const position:Limit=["Half steps",1,10,1],choice:Limit=["Function",1,functions.length,1];
const rate:Limit=["Input rate in quarters",-8,8,1],size:Limit=["Length in cm",1,8,1],view:Limit=["View",0,2,1];
export const amConnectedRatesLabs:Record<AmConnectedRatesModel,Activity>={
  amTimeChain:{
    title:"Follow the two rates",fields:[position,choice,rate,view],
    guide:["Find the rate of y with respect to x.","Read the given rate of x with respect to time.",
      "Multiply the rates. Reverse the input motion and compare the signs."],
    result:v=>connectedTrial("amTimeChain",v).report
  },
  amReverseRate:{
    title:"Recover an input rate",fields:[position,choice,["Output rate",-12,12,1],view],
    guide:["Set a desired output rate.","Identify the factor before dividing.",
      "On the second curve try an input of 1.5, then test zero and non-zero output rates."],
    result:v=>connectedTrial("amReverseRate",v).report
  },
  amPlaneFlow:{
    title:"Compare moving boundaries",fields:[size,["Measurement",1,areas.length,1],rate,view],
    guide:["Select a square, rectangle or circle.","Change the size while keeping the input rate fixed.",
      "Switch between area and circumference at the same radius. Check the units."],
    result:v=>connectedTrial("amPlaneFlow",v).report
  },
  amSolidFlow:{
    title:"Change a volume in 3D",fields:[size,["Solid",1,volumes.length,1],rate,["Turn steps",0,11,1],view],
    guide:["Turn the model to see which dimension changes.","Compare two levels in the cylinder and then in the cone.",
      "Reverse the motion. Explain the sign of the volume rate."],
    result:v=>connectedTrial("amSolidFlow",v).report
  },
  amLadderFlow:{
    title:"Link horizontal and vertical motion",fields:[["Half metres",1,9,1],rate,view],
    guide:["Drag the rail to change the position of the foot.","Compare the speeds when the foot is 3 m and 4 m from the wall.",
      "Reverse the motion. Read the signed rate of the top."],
    result:v=>connectedTrial("amLadderFlow",v).report
  }
};
export const isAmConnectedRatesModel=(key:string):key is AmConnectedRatesModel=>Object.hasOwn(amConnectedRatesLabs,key);
