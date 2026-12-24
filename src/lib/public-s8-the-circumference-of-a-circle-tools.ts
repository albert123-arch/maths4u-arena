import type {Activity} from "./public-activities";

export type UnrollCircle8Model="s8RollRim"|"s8PiTable"|"s8UndoRim"|"s8OuterEdge";
export const approximations=[Math.PI,3,3.14,22/7];
export const piNames=["Calculator π","3","3.14","22/7"];
export const showLength=(n:number,places=3)=>Number(n.toFixed(places));
export function rolling([d,t,error]:number[]){
  const circumference=Math.PI*d,measured=circumference+error/10;
  return {circumference,travel:circumference*t/360,measured,ratio:measured/d};
}
export function piEstimate(d:number,i:number){
  const length=d*approximations[i],error=length-d*Math.PI;
  return {length,error};
}
export function undoRim([c,i]:number[]){
  const d=c/approximations[i];
  return {d,r:d/2};
}
export const outlines=["Semicircle","Quarter circle","Arched rectangle","Track","Two small semicircles"];
export function outlineLength([d,side,kind]:number[]){
  const straight=[d,d,d+2*side,2*side,d][kind-1],coefficient=d*[.5,.25,.5,1,.5][kind-1];
  return {straight,coefficient,total:straight+Math.PI*coefficient};
}
export const unrollCircle8Labs:Record<UnrollCircle8Model,Activity>={
  s8RollRim:{
    title:"Roll the rim along a ruler",
    fields:[["Diameter",1,160,.1],["Turn (°)",0,360,1],["String reading error (tenths)",-5,5,1]],
    guide:["Predict how many diameters fit along the circumference. Mark where the marked point will meet the ground again.",
      "Roll through one revolution. Each tick is a diameter. Change the diameter and record the ratio. Introduce a fixed error to imitate measuring with string.",
      "Is the measured ratio or the true ratio affected by that error? Which size is most affected?"],
    result:v=>{
      const {travel,measured,ratio}=rolling(v);
      return "Travel "+showLength(travel)+" · string "+showLength(measured)+" · string ÷ diameter "+showLength(ratio,5);
    }
  },
  s8PiTable:{
    title:"Compare approximations to π",
    fields:[["Diameter",1,300,.1],["π choice",0,3,1],["Decimal places",0,5,1],["Show errors",0,1,1]],
    guide:["Predict which choice will overestimate the circumference.",
      "Compare the four methods using the same diameter. Show the signed errors before rounding, then change the displayed precision.",
      "Do two matching displays guarantee two identical circumferences? Explain why the error grows on a larger wheel."],
    result:([d,i,p])=>{
      const {length,error}=piEstimate(d,i);
      return piNames[i]+" · circumference "+length.toFixed(p)+" · error "+showLength(error,5);
    }
  },
  s8UndoRim:{
    title:"Measure across from a known rim",
    fields:[["Circumference",.1,1000,.01],["π choice",0,3,1],["Highlight radius",0,1,1]],
    guide:["If the rim length is known, is the diameter greater or smaller? Estimate using a divisor of three.",
      "Divide by the chosen value of π. Compare the full width with half of it. Test your result using the circumference formula.",
      "If your choice for π is too small, what happens to your diameter estimate?"],
    result:v=>{
      const {d,r}=undoRim(v);
      return "Diameter "+showLength(d,4)+" · radius "+showLength(r,4);
    }
  },
  s8OuterEdge:{
    title:"Walk the outside edge",
    fields:[["Circle diameter or total width",2,80,1],["Straight side for arch or track",1,60,1],["Outline",1,5,1],["Trace stage",0,3,1]],
    guide:["Identify the outside straight lengths and curved lengths. The two small semicircles share the total width equally.",
      "Trace the straight pieces and then the arcs. Compare a single semicircle with two small ones on the same width. In the quarter circle the input is the full diameter.",
      "Which dashed joins lie inside the shape? Explain why these lengths must stay out of the perimeter."],
    result:v=>{
      const {straight,coefficient,total}=outlineLength(v);
      return "Perimeter "+straight+" + "+coefficient+"π ≈ "+showLength(total);
    }
  }
};
export const isUnrollCircle8Model=(m:string):m is UnrollCircle8Model=>Object.hasOwn(unrollCircle8Labs,m);
