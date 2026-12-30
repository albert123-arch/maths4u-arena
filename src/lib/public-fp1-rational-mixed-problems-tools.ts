import type {Activity} from "./public-activities";
import {sketch,display,quotient,bandText,signBands,levelTest,sliceGraph,levelTable,valuePairs,type Point,type Triple} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalMixedModel="fp1RatMixRebuild"|"fp1RatMixContact"|"fp1RatMixRange"|"fp1RatMixReflect"|"fp1RatMixSigns";
export function rationalMixedTrial(model:FP1RationalMixedModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatMixRebuild"){
    const h=j?-1:1,line=(x:number)=>x-h,f=(x:number)=>quotient(x*x-2*h*x+1+i,x-h);
    const points:Point[]=i<=0?[]:[-Math.sqrt(i),Math.sqrt(i)].map((u):Point=>[h+u,2*u]);
    return {title:"One family, three shapes",formula:"f(x)=\\frac{"+tex([1,-2*h,1+i])+"}{"+tex([1,-h])+"}",
      caption:"Remainder "+i+" · turns "+points.length,
      guide:"The selected remainder changes the constant in the numerator. Dots mark stationary points. The sloping line is the quotient after division.",
      hint:"Put u equal to x minus the excluded input. The gradient is one minus the remainder divided by the square of u. A positive remainder gives two turns.",
      bridge:"u="+tex([1,-h])+",\\quad f(x)=u"+(i?(i>0?"+":"-")+"\\frac{"+Math.abs(i)+"}u":"")+",\\quad u\\ne0",
      report:"Excluded input = "+h+". "+(i?"Pole.":"Hole.")+" Turns = "+points.length+". Intercept on y-axis = "+display(f(0))+".",
      panel:sketch(f,{points,poles:i?[h]:[],holes:i?[]:[[h,0]],asymptote:line}),
      table:valuePairs("Heights to four decimal places",[-3,-1,0,1,3],f,line,"Curve","Line")};
  }
  if(model==="fp1RatMixContact"||model==="fp1RatMixRange"){
    const mid=model==="fp1RatMixRange",a=j?4:1,b=j?4:2;
    const p:Triple=mid?[1,b,1]:[1,0,a],q:Triple=mid?[1,0,1]:[0,1,0];
    const {d,inputs}=levelTest(p,q,i),n=inputs!.length;
    return {title:mid?"A horizontal line through the centre":"Find the first contact",
      formula:"f(x)=\\frac{"+tex(p)+"}{"+(mid?tex(q):"x")+"}",
      caption:"Level "+i+" · points "+n,
      guide:"The fine dashed line moves through the family. Count distinct intersections, including contacts, and justify the levels with exactly one input.",
      hint:mid?"At height one the square term disappears, leaving a linear equation. At either extreme the discriminant is zero.":"The product of the two candidate roots is positive, so neither can be zero. The discriminant alone determines the number of solutions.",
      bridge:mid?"(k-1)x^2-"+b+"x+k-1=0":"x^2-kx+"+a+"=0",
      report:"Level = "+i+". "+(d===null?"Linear equation.":"Discriminant = "+d+".")+" Points = "+n+".",
      panel:sliceGraph(p,q,i,mid?{asymptote:()=>1}:{asymptote:x=>x}),
      table:levelTable(p,q,mid?[-1,0,1,2,3]:[-5,-4,-2,0,2,4,5])};
  }
  if(model==="fp1RatMixReflect"){
    const k=i/2;
    const g=(x:number)=>{
      const u=j?Math.abs(x):x,v=quotient(u-1,u+1);
      return v===null||j?v:Math.abs(v);
    };
    const a=k===1?null:(1+k)/(1-k);
    const xs=j?(a!==null&&a>=0?[-a,a]:[]):[...new Set([a,(1-k)/(1+k)].filter((x):x is number=>x!==null))];
    return {title:"The exceptional height",formula:"y="+(j?"\\frac{\\lvert x\\rvert-1}{\\lvert x\\rvert+1}":"\\left\\lvert\\frac{x-1}{x+1}\\right\\rvert"),
      guide:"Each step moves the fine dashed line by one half. At height one, check the algebra before inferring a count from the ends of the sketch.",
      hint:"The output rule permits two signs but the zero level counts only once. The input rule permits only non-negative source inputs and never reaches one.",
      bridge:j?"(1-k)\\lvert x\\rvert=1+k":"x-1=\\pm k(x+1)",
      caption:"Level "+k+" · points "+xs.length,report:"Level = "+k+". Points = "+xs.length+". "+(j?"Input rule.":"Output rule."),
      panel:sketch(g,{points:xs.map((x):Point=>[x,k]),poles:j?[]:[-1],compare:()=>k,asymptote:()=>1}),
      table:valuePairs("Compare to four decimal places",[-3,-1,0,1,3],g,()=>k,"Curve","Level")};
  }
  const p:Triple=[1,-4,3],q:Triple=[0,1,-2],{inputs}=levelTest(p,q,i),panel=sliceGraph(p,q,i,{asymptote:x=>x-2});
  const gap=(x:number)=>{const v=panel.at(x);return v===null?null:j?i-v:v-i};
  const bands=signBands(gap,inputs!,[2],true);
  return {title:"Keep the gap between branches",formula:"f(x)=\\frac{x^2-4x+3}{x-2}",
    caption:"f(x) "+(j?"≤":"≥")+" "+i,
    guide:"The number line shows the solution. The dots on the curve give equality and the open end marks an excluded input. Boundaries are rounded to four decimal places.",
    hint:"Let u be x minus two. Each branch of u minus its reciprocal is increasing, so there is one crossing on each side. Keep equality at each crossing.",
    bridge:"u^2-ku-1=0,\\qquad x=u+2",
    report:"Level = "+i+". "+bandText(bands)+".",
    panel:{...panel,bands},table:valuePairs("Non-negative gap means included, to four decimal places",[0,1,2,3,4],panel.at,gap,"Curve","Gap")};
}
function lab(key:FP1RationalMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>rationalMixedTrial(key,v).report};
}
export const fp1RationalMixedLabs:Record<FP1RationalMixedModel,Activity>={
  fp1RatMixRebuild:lab("fp1RatMixRebuild","Recover the remainder",[["remainder",-3,4,1],["Move the exclusion to negative one",0,1,1],["View",0,2,1]],[
    "Read the sloping line.","Set the remainder to zero.","Change its sign and compare the turns."
  ]),
  fp1RatMixContact:lab("fp1RatMixContact","Find the threshold",[["level",-5,5,1],["Change the numerator constant to four",0,1,1],["View",0,2,1]],[
    "Move the line between the branches.","Find each limiting contact.","Increase the constant and compare the thresholds."
  ]),
  fp1RatMixRange:lab("fp1RatMixRange","Test a proposed range",[["level",-1,3,1],["Double the linear coefficient",0,1,1],["View",0,2,1]],[
    "Locate the two turns.","Count intersections at height one.","Find the new boundary values."
  ]),
  fp1RatMixReflect:lab("fp1RatMixReflect","Compare two level equations",[["half steps",0,4,1],["Apply the modulus to the input",0,1,1],["View",0,2,1]],[
    "Start below one.","Test the level one separately.","Change the position of the modulus signs."
  ]),
  fp1RatMixSigns:lab("fp1RatMixSigns","Move an inequality boundary",[["level",-2,2,1],["Select heights below or equal",0,1,1],["View",0,2,1]],[
    "Use the centre of the graph as a new origin.","Solve for both crossings.","Compare the allowed intervals with their complements."
  ])
};
export const isFP1RationalMixedModel=(key:string):key is FP1RationalMixedModel=>Object.hasOwn(fp1RationalMixedLabs,key);
