import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";

export type AmDerivativeNotationModel="amDeltaTriangle"|"amLimitReadings"|"amPrimeDial"|"amSlopeOfSlope"|"amSquareTrap";
const curves:Coefficients[]=[[0,1,1,0],[0,1,-2,3],[0,0,3,-4],[0,-1,0,4],[1,0,0,0],
  [1,0,-3,0],[0,2,3,-2],[0,-2,4,1],[0,0,0,5]];
const gaps=[1,.5,.25,.1,.05,.01];
const signedSteps=[-2,-1,-.5,-.25,-.1,-.01,.01,.1,.25,.5,1,2];
const labels=["f","f′","f″"];
const differential=["y","dy/dx","d²y/dx²"];
export function derivativeTerms([c,u,v]:Coefficients):Coefficients{return [0,3*c,2*u,v];}

export function notationTrial(model:AmDerivativeNotationModel,v:number[]){
  const [x,i,k]=v,view=v[v.length-1];
  const source=curves[i-1],first=derivativeTerms(source),second=derivativeTerms(first);
  const rules=[source,first,second].map(expression);
  const functions=[source,first,second].map(polynomial);
  const f=functions[0].value,g=functions[1].value,j=functions[2].value;
  const title="f(x) = "+rules[0],at=" at x = "+decimal(x);
  const base={title,x,view,rules,f,g,j};
  if(model==="amPrimeDial"){
    const names=v[3]?differential:labels,name=names[k],fn=functions[k];
    const info="Change the order, then switch the notation at the same input.";
    const report=name+" = "+rules[k]+" · value "+decimal(fn.value(x))+at;
    return {...base,kind:"dial",control:0,name,fn,info,report,
      why:"Start with the function. Differentiate once for its gradient and twice for the rate of change of that gradient."} as const;
  }
  if(model==="amSquareTrap"){
    const square=(t:number)=>g(t)**2;
    const report="Second derivative "+decimal(j(x))+" · squared first derivative "+decimal(square(x))+at;
    return {...base,kind:"square",control:0,square,report,
      info:"Compare the second derivative above and the square of the first derivative below. Read each vertical scale separately.",
      why:"One operation finds a new slope. The other multiplies two equal numbers, so its result cannot be negative."} as const;
  }
  if(model==="amLimitReadings"){
    const h=gaps[k],rows=[h,h/2,h/4].map(t=>({gap:t,left:functions[0].chord(x,-t),right:functions[0].chord(x,t)}));
    const report="Gap "+decimal(h)+" · left "+decimal(rows[0].left)+" · right "+decimal(rows[0].right)+" · derivative "+decimal(g(x));
    return {...base,kind:"limit",control:2,h,rows,report,info:"Shrink the gap on both sides. The table halves this gap twice more.",
      why:"Read down each column. The two sets of chord gradients approach the same value while every step stays non-zero."} as const;
  }
  const onGradient=model==="amSlopeOfSlope",fn=functions[Number(onGradient)];
  const h=signedSteps[k-1],rise=fn.value(x+h)-fn.value(x),ratio=fn.chord(x,h),instant=fn.slope(x);
  const info=(onGradient?"On the graph of the first derivative":"On the original curve")+
    ", move from ("+decimal(x)+", "+decimal(fn.value(x))+") to ("+decimal(x+h)+", "+decimal(fn.value(x+h))+").";
  const report="Step "+decimal(h)+" · "+(onGradient?"change in gradient ":"change in y ")+decimal(rise)+
    " · ratio "+decimal(ratio)+(onGradient?" · second derivative ":" · derivative ")+decimal(instant);
  const why=onGradient?"A chord on the gradient graph measures the average change in gradient per unit of x. Its limiting slope is the second derivative.":
    "Subtract in the same order for both axes. A move to the left gives a negative step even when the change in height is positive.";
  return {...base,kind:"changes",control:2,fn,h,ratio,rise,onGradient,instant,info,why,report} as const;
}

const x:Limit=["Input",-3,3,1],curve:Limit=["Curve",1,curves.length,1],step:Limit=["Step number",1,12,1],view:Limit=["View",0,2,1];
export const amDerivativeNotationLabs:Record<AmDerivativeNotationModel,Activity>={
  amDeltaTriangle:{
    title:"Two signed changes",fields:[x,curve,step,view],
    guide:["Move the second dot and predict both signed changes.",
      "The right-angled path follows the horizontal step, then the vertical change.",
      "Flip the step. Which curves keep the same chord gradient?"],
    result:v=>notationTrial("amDeltaTriangle",v).report
  },
  amLimitReadings:{
    title:"Read a limit table",fields:[x,curve,["Closeness",0,5,1],view],
    guide:["Try a gap on both sides of the same input.","Explain reveals three pairs of readings.",
      "Predict the limit before checking. Repeat on a straight line and a cubic."],
    result:v=>notationTrial("amLimitReadings",v).report
  },
  amPrimeDial:{
    title:"Read the order",fields:[x,curve,["Order",0,2,1],["Use d notation",0,1,1],view],
    guide:["Mark a common input. Change the graph from height to gradient and then to the second derivative.",
      "Switch between primes and d notation without changing the order.",
      "Check the rule first, then read the value at the marked input."],
    result:v=>notationTrial("amPrimeDial",v).report
  },
  amSlopeOfSlope:{
    title:"Measure the slope of the gradient graph",fields:[x,curve,step,view],
    guide:["The plotted height now gives the first derivative. Measure its change.",
      "Divide by the signed step to find a chord gradient on this graph.",
      "Take a shorter step. Compare your estimate with the second derivative."],
    result:v=>notationTrial("amSlopeOfSlope",v).report
  },
  amSquareTrap:{
    title:"Differentiate or square?",fields:[x,curve,view],
    guide:["Predict which of the two graphs can be negative.","Move the input and compare both marked heights.",
      "Find a point where they agree by chance. Move one step to test the supposed identity."],
    result:v=>notationTrial("amSquareTrap",v).report
  }
};
export const isAmDerivativeNotationModel=(key:string):key is AmDerivativeNotationModel=>Object.hasOwn(amDerivativeNotationLabs,key);
