import type {Activity} from "./public-activities";
import {elementaryDerivativesTrial,p3ElementaryDerivativesLabs as shared} from "./public-p3-elementary-derivatives-tools";

export type P2ElementaryDerivativesModel="p2TanGradient"|"p2ChainGradient";

// Keep the same numerical model as Paper 3, with the Paper 2 choices only.
export function p2GradientTrial(model:P2ElementaryDerivativesModel,values:number[]){
  const [probe,i,j,view]=values;
  if(model==="p2TanGradient"){
    return {...elementaryDerivativesTrial("p3TanGradient",[probe,i,0,view]),overlay:j===1};
  }
  return {...elementaryDerivativesTrial("p3ChainGradient",[probe,i,j,view]),overlay:i===1};
}

export const p2ElementaryDerivativesLabs:Record<P2ElementaryDerivativesModel,Activity>={
  p2TanGradient:{
    title:"Explore the tangent function and its gradient",
    fields:[shared.p3TanGradient.fields[0],shared.p3TanGradient.fields[1],["Show derivative",0,1,1],["View",0,2,1]],
    guide:["Move the point to a break in the curve.","Double the inner rate and find the new breaks.","Show the derivative. Reverse the rate and compare the signs."],
    result:v=>p2GradientTrial("p2TanGradient",v).report
  },
  p2ChainGradient:{
    ...shared.p3ChainGradient,
    fields:[shared.p3ChainGradient.fields[0],shared.p3ChainGradient.fields[1],["Sine instead of log",0,1,1],["View",0,2,1]],
    result:v=>p2GradientTrial("p2ChainGradient",v).report
  }
};
export const isP2ElementaryDerivativesModel=(key:string):key is P2ElementaryDerivativesModel=>Object.hasOwn(p2ElementaryDerivativesLabs,key);
