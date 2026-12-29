import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {coefficientPlot,evaluateTerms,functionPlot,pgfTotal,probabilityText} from "./public-fs-pgf";
export type FSPgfIntroModel="fsPgfPowers"|"fsPgfScale"|"fsPgfCandidate"|"fsPgfArgument"|"fsPgfParity";
export function pgfIntroTrial(model:FSPgfIntroModel,values:number[]):GraphTrial{
  const [i,j]=values,a=[2,1,3,0,2].map(v=>v/8);
  const formula="G(t)=\\frac{2+t+3t^2+2t^4}{8}";
  if(model==="fsPgfPowers"){
    const data=[...a,0,0],focus=j?data.map((_,k)=>k).slice(0,i+1):[i];
    const p=pgfTotal(focus.map(k=>data[k]));
    return {title:"One outcome or a range",formula,caption:"Select X "+(j?"≤ ":"= ")+i,
      guide:"The exponent r gives the count. Its coefficient is the probability. Solid caps show the selected powers. A missing term has zero probability.",
      hint:"Read the height for a single outcome. For a cumulative probability add all selected heights, including the constant coefficient.",
      report:"Coefficient = "+data[i]+". Selected probability = "+p+".",...coefficientPlot(data,focus)};
  }
  if(model==="fsPgfScale"){
    const w=[1,i,2,0,j?6:3],total=pgfTotal(w),p=w.map(x=>x/total);
    return {title:"Turn weights into probabilities",formula:"G(t)=k(1+at+2t^2+bt^4)",
      caption:"a = "+i+" · b = "+w[4],
      guide:"A set of relative weights determines the shape of a distribution. The bars show the normalised coefficients. The selected power is four.",
      hint:"Substitute one for t and require a total of one. Multiplying every weight by the same positive constant preserves their ratios.",
      report:"Weight total = "+total+". k = 1 / "+total+". P(X = 4) = "+probabilityText(p[4])+".",...coefficientPlot(p,[4])};
  }
  if(model==="fsPgfCandidate"){
    const b=j ? .25 : .5,missing=Number((.8-i/10-b).toFixed(2)),p=[.2,i/10,b,missing];
    return {title:"Does the polynomial describe a law?",formula:"F(t)=0.2+at+bt^2+ct^3",
      caption:"a = "+i/10+" · b = "+b,
      guide:"Choose c so that F at one equals one. The bars show the candidate coefficients. Look below the axis as well as above it.",
      hint:"A zero coefficient is allowed and removes that outcome from the support. A negative coefficient cannot be a probability.",
      report:"c = "+missing+". F(1) = 1. "+(missing<0?"Invalid coefficient.":"Valid PGF."),...coefficientPlot(p,[3])};
  }
  if(model==="fsPgfArgument"){
    const t=(i-4)/4,p=j?[0,1/8,3/8,2/8,2/8]:a;
    return {title:"Replace the dummy variable",formula:j?"G(t)=\\frac{t+3t^2+2t^3+2t^4}{8}":formula,
      caption:"t = "+t,
      guide:"The horizontal axis is the input t. The curve shows the sum of the terms at that input. Check values shows the individual contributions.",
      hint:"At zero only the constant remains. At one every power contributes its full coefficient. Moving mass to another power affects the curve between these inputs.",
      report:"G("+t+") = "+probabilityText(evaluateTerms(p,t))+". G(1) = 1.",...functionPlot(p,t)};
  }
  const q=i/8,p=[0,j?0:1-q,q,j?1-q:0];
  return {title:"Signs at minus one",formula:"G(-1)=P(\\text{even})-P(\\text{odd})",
    caption:"Even mass "+i+"/8 · odd power "+(j?3:1),
    guide:"A count is either two or an odd value. The selected bar is the even coefficient. At minus one, even powers contribute positively and odd powers negatively.",
    hint:"All the mass sums to one. Combining this with the difference gives the even probability as half of one plus G at minus one.",
    report:"Even = "+q+". Odd = "+(1-q)+". G(-1) = "+evaluateTerms(p,-1)+".",...coefficientPlot(p,[2])};
}
function lab(key:FSPgfIntroModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pgfIntroTrial(key,v).report};
}
export const fsPgfIntroLabs:Record<FSPgfIntroModel,Activity>={
  fsPgfPowers:lab("fsPgfPowers","Match a power to an outcome",[["power",0,6,1],["Include all lower powers",0,1,1],["View",0,2,1]],[
    "Select a power.","Check for a gap in the support.","Compare a single coefficient with a cumulative probability."
  ]),
  fsPgfScale:lab("fsPgfScale","Normalise a list of weights",[["relative weight",0,8,1],["Double the last weight",0,1,1],["View",0,2,1]],[
    "Add the relative weights.","Divide every weight by the total.","Check the largest outcome's probability."
  ]),
  fsPgfCandidate:lab("fsPgfCandidate","Test a missing coefficient",[["tenths at one",0,8,1],["Reduce the weight at two to 0.25",0,1,1],["View",0,2,1]],[
    "Find the missing coefficient from the total.","Check its sign.","Locate the last allowable value."
  ]),
  fsPgfArgument:lab("fsPgfArgument","Trace a generating function",[["argument index",0,8,1],["Move the mass at zero to three",0,1,1],["View",0,2,1]],[
    "Evaluate at zero and one.","Check the separate terms.","Move the constant term to another power."
  ]),
  fsPgfParity:lab("fsPgfParity","Separate even and odd outcomes",[["even eighths",0,8,1],["Move the odd outcome from one to three",0,1,1],["View",0,2,1]],[
    "Set the even probability.","Evaluate the PGF at minus one.","Change an exponent while preserving its parity."
  ])
};
export const isFSPgfIntroModel=(key:string):key is FSPgfIntroModel=>Object.hasOwn(fsPgfIntroLabs,key);
