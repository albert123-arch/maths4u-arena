import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";
import {powerTerm} from "./public-am-power-derivatives-tools";

export type AmChainPowersModel="amCascadeRates"|"amInnerBend"|"amInsideRoot"|"amInverseChain"|"amOmittedFactor";
const inside:Coefficients[]=[[0,0,2,1],[0,0,-2,5],[0,1,0,3],[0,1,0,-4],[0,-1,0,4],
  [0,1,0,0],[0,1,0,8],[0,-1,0,9],[0,3,0,1],[0,1,-2,2],[0,0,3,-2],[0,0,-1,4]];
const powerLabel=(p:number,q:number)=>q===1?String(p):"\\frac{"+p+"}{"+q+"}";
export function chainTrial(model:AmChainPowersModel,v:number[]){
  const [x,i,j,n]=v,view=v[v.length-1];
  const linear=model==="amCascadeRates"||model==="amOmittedFactor";
  const root=model==="amInsideRoot",reciprocal=model==="amInverseChain";
  const terms:Coefficients=linear?[0,0,i,j]:inside[i-1];
  const p=linear?n:root?[1,3,-1][j-1]:reciprocal?-j:j,q=root?2:1;
  const {value,slope}=polynomial(terms),u=value(x),inner=slope(x);
  const outerRule=powerTerm(1,p,q),reading=outerRule.read(u);
  const outer=reading.m,answer=outer===null?null:inner*outer;
  const power=powerLabel(p,q);
  const title="u = "+expression(terms);
  const rule="y=u^{"+power+"}";
  const factors="\\frac{\\mathrm dy}{\\mathrm dx}="+power+"u^{"+powerLabel(p-q,q)+"}\\,("+expression([0,0,2*terms[1],terms[2]]).replace("−","-")+")";
  const special=root&&u===0&&p===3&&i===6;
  // (x²)^(3/2) equals |x|³. It has a two-sided derivative at the origin.
  const m=special?0:answer;
  const note=u<0?"Negative input to an even root":p<0?"Zero denominator":
    i===6?"Corner of the absolute value graph":"Endpoint · no two-sided derivative";
  const verdict=m===null?note:special?"Gradient 0 from the two sides":
    "Inner rate "+decimal(inner)+" · outer rate "+decimal(outer!)+" · gradient "+decimal(m);
  const wrong=model==="amOmittedFactor";
  const same=m!==null&&outer===m;
  const report="u = "+decimal(u)+" · "+verdict+(wrong?(same?" · Same value here":" · Different values"):"");
  const guide=wrong?"The upper reading ignores the inner rate. Move x to test whether a match at one point proves the rule.":
    root?"The plot shows the inner function. Check its sign before applying the outer power.":
    reciprocal?"The plot shows the denominator base. A zero value leaves no point on the composite curve.":
    linear?"Follow the inputs downwards. Each rate measures a change per unit of the previous quantity.":
      "Watch the slope of the inner graph. The final rate also depends on the height at which the outer power acts.";
  return {x,view,root,reciprocal,wrong,linear,u,inner,outer,m,p,q,y:reading.y,value,slope,
    title,rule,factors,guide,report,same,special};
}
const field=(name:string,max:number):Limit=>[name,-max,max,1];
const x=field("Input",3),view:Limit=["View",0,2,1],choice:Limit=["Inner rule",1,inside.length,1];
const linearFields:Limit[]=[x,field("Inner slope",4),field("Constant",6),["Power",2,4,1],view];
export const amChainPowersLabs:Record<AmChainPowersModel,Activity>={
  amCascadeRates:{
    title:"Follow two rates",fields:linearFields,
    guide:["Move x and calculate the intermediate value u.","Keep the outer exponent fixed and reverse the inner slope.",
      "Multiply the two rates at the chosen input. Test a constant inner function."],result:v=>chainTrial("amCascadeRates",v).report
  },
  amInnerBend:{
    title:"Measure the inner tangent",fields:[x,choice,["Power",2,3,1],view],
    guide:["Move the input on the inner curve. Read its height and predict its tangent slope.",
      "Compare opposite inputs on a symmetric inner graph.","Check where either factor in the derivative vanishes."],
    result:v=>chainTrial("amInnerBend",v).report
  },
  amInsideRoot:{
    title:"Check a root before differentiating",fields:[x,choice,["Outer rule",1,3,1],view],
    guide:["Choose a square root, a three-halves power or a reciprocal root.",
      "Check the height of the inner graph. Test a positive value, an endpoint and an excluded input.",
      "Compare the square root of x squared with the three-halves power of x squared."],
    result:v=>chainTrial("amInsideRoot",v).report
  },
  amInverseChain:{
    title:"Move the denominator",fields:[x,choice,["Denominator power",1,3,1],view],
    guide:["Find the zeros of the inner function and test them.","Predict the sign of the outer rate.",
      "Combine it with the slope of the inner graph. Read decimals to at most eight places."],
    result:v=>chainTrial("amInverseChain",v).report
  },
  amOmittedFactor:{
    title:"Find the missing factor",fields:linearFields,
    guide:["Compare the outer rate with the complete gradient.","Find a point where they agree even when the inner slope differs from one.",
      "Move away from the point. Test a constant inner function too."],result:v=>chainTrial("amOmittedFactor",v).report
  }
};
export const isAmChainPowersModel=(key:string):key is AmChainPowersModel=>Object.hasOwn(amChainPowersLabs,key);
