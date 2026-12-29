import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {binomialCells} from "./public-fs-discrete";
import {coefficientPlot,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfMomentsModel="fsPgfDerivative"|"fsPgfBinMoments"|"fsPgfTangent"|"fsPgfSolveMass"|"fsPgfSameMean";
function moments(m:number,d:number){
  return "Mean = "+fmt(m)+". G″(1) = "+fmt(d)+". Variance = "+fmt(d+m-m*m)+".";
}
export function pgfMomentTrial(model:FSPgfMomentsModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPgfDerivative"){
    const z=i/8,y=j?[0,1,2,3,4]:[0,.5,1,1.5,2],power=[0,1,3,4],weights=[2,3,1,2];
    const f=(t:number)=>j?(6*t+24*t**2)/8:(3+3*t*t+8*t**3)/8;
    return {title:"Substitute after differentiating",formula:"G(t)=\\frac{2+3t+t^3+2t^4}{8}",
      caption:(j?"Second":"First")+" derivative · t = "+z,
      guide:"The curve shows a derivative of G. Inspect the terms at your chosen input. Only the endpoint at one gives the corresponding factorial moment.",
      hint:"A first derivative weights each probability by its count. A second derivative introduces a second factor one less than that count. Substitute one after differentiation.",
      report:"Value = "+fmt(f(z))+". At one = "+f(1)+".",
      chart:{x:[0,.25,.5,.75,1],y,vertical:j?"G″(t)":"G′(t)",horizontal:"t",curves:[{lo:0,hi:1,value:f}],marks:[{x:z,y:f(z),project:true}]},
      table:{caption:"Contributions after differentiation",head:["Power in G","At input","At one"],rows:power.map((k,l)=>{
        const b=weights[l]*k*(j?k-1:1)/8;
        return [String(k),fmt(b*z**Math.max(0,k-1-j)),fmt(b)];
      })}};
  }
  if(model==="fsPgfBinMoments"){
    const p=j ? .75 : .25,a=binomialCells(i,p);
    return {title:"Binomial derivatives",formula:"G(t)=(1-p+pt)^n",
      caption:"n = "+i+" · p = "+p,
      guide:"The bars show the probabilities that enter both derivatives. The selected powers have a non-zero multiplier in the second derivative.",
      hint:"The first derivative at one is np. The second is n(n − 1) times p squared. Compare two success probabilities adding to one.",
      report:moments(i*p,i*(i-1)*p*p),...coefficientPlot(a,a.map((_,k)=>k).slice(2))};
  }
  if(model==="fsPgfTangent"){
    const p=i/10,q=1-p,m=q/p+j,d=2*q*(j?1:q)/(p*p);
    const G=(x:number)=>p*(j?x:1)/(1-q*x),line=(x:number)=>1+m*(x-1),ticks=[0,.25,.5,.75,1];
    return {title:"Slope and waiting time",formula:j?"G(t)=\\frac{pt}{1-qt}":"G(t)=\\frac{p}{1-qt}",
      caption:(j?"Trials":"Failures")+" · p = "+p,
      guide:"The solid curve is the PGF. The dashed tangent at one has slope equal to the mean. Only its non-negative part is shown. Here q is one minus p.",
      hint:"One trial is added to every possible failure count. The mean rises by one while each deviation from the mean stays the same.",
      report:moments(m,d),chart:{x:ticks,y:ticks,vertical:"G(t)",horizontal:"t",
        curves:[{lo:0,hi:1,value:G},{lo:Math.max(0,1-1/m),hi:1,value:line,second:true}]},
      table:{caption:"PGF and tangent values",head:["Input","PGF","Tangent"],rows:ticks.map(x=>[String(x),fmt(G(x)),fmt(line(x))])}};
  }
  if(model==="fsPgfSolveMass"){
    const mean=j?12:8,counts=[10-mean+i,mean-2*i,i],p=counts.map(v=>v/10);
    return {title:"A fixed mean constraint",formula:"G(t)=c+at+bt^2",
      caption:"Mean = "+mean/10+" · b = "+i/10,
      guide:"Fix the mean, then choose b. The other bars satisfy the mean and total constraints. Check their signs before treating them as probabilities.",
      hint:"The mean fixes a + 2b. Then c is the remainder after a and b. The second derivative is twice b.",
      report:"c = "+p[0]+". a = "+p[1]+". "+(p.some(v=>v<0)?"Invalid law.":moments(mean/10,2*p[2])),...coefficientPlot(p,[2])};
  }
  const d=j+1,w=i/16,p=j?[w,0,1-2*w,0,w]:[0,w,1-2*w,w,0];
  return {title:"Same centre, different spread",formula:"G(t)=wt^{2-d}+(1-2w)t^2+wt^{2+d}",
    caption:"d = "+d+" · w = "+w,
    guide:"The two outer counts are equally far from two and share the same probability w. The control sets their combined mass in eighths.",
    hint:"Each endpoint contributes w times the square of its distance to the variance. A change of distance need not change the mean.",
    report:moments(2,2+2*w*d*d),...coefficientPlot(p,[2-d,2+d])};
}
function lab(key:FSPgfMomentsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pgfMomentTrial(key,v).report};
}
export const fsPgfMomentsLabs:Record<FSPgfMomentsModel,Activity>={
  fsPgfDerivative:lab("fsPgfDerivative","Evaluate the two derivatives",[["input eighths",0,8,1],["Use the second derivative",0,1,1],["View",0,2,1]],[
    "Move the input to one.","Collect each differentiated contribution.","Switch derivatives before relating them to moments."
  ]),
  fsPgfBinMoments:lab("fsPgfBinMoments","Vary the number of trials",[["trials",1,8,1],["Change p to 0.75",0,1,1],["View",0,2,1]],[
    "Change the degree.","Compare the first two derivatives at one.","Decide which term converts the second derivative to a variance."
  ]),
  fsPgfTangent:lab("fsPgfTangent","Follow the tangent at one",[["success tenths",2,8,1],["Count trials including success",0,1,1],["View",0,2,1]],[
    "Change the success probability.","Compare each PGF with its tangent at one.","Decide whether adding the final trial changes the variance."
  ]),
  fsPgfSolveMass:lab("fsPgfSolveMass","Recover a three-point law",[["tenths at two",0,6,1],["Raise the mean to 1.2",0,1,1],["View",0,2,1]],[
    "Impose the mean and the total.","Test the signs of all three coefficients.","Use variance to choose a unique distribution."
  ]),
  fsPgfSameMean:lab("fsPgfSameMean","Move probability outwards",[["outer eighths",0,8,1],["Use endpoints zero and four",0,1,1],["View",0,2,1]],[
    "Fix the mean at two.","Adjust the mass away from two.","Double the distance and measure the effect on variance."
  ])
};
export const isFSPgfMomentsModel=(key:string):key is FSPgfMomentsModel=>Object.hasOwn(fsPgfMomentsLabs,key);
