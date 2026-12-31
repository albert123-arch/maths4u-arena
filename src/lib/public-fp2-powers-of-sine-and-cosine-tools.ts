import type {Activity} from "./public-activities";
import {sketch,display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HarmonicPowersModel="fp2HarmonicPowersCosCube"|"fp2HarmonicPowersSinCube"|"fp2HarmonicPowersCosFour"|"fp2HarmonicPowersSinSix"|"fp2HarmonicPowersCosFive";
const waves:Record<FP2HarmonicPowersModel,[boolean,number,number[]]>={
  fp2HarmonicPowersCosCube:[false,3,[3,1]],
  fp2HarmonicPowersSinCube:[true,3,[3,-1]],
  fp2HarmonicPowersCosFour:[false,4,[3,4,1]],
  fp2HarmonicPowersSinSix:[true,6,[10,-15,6,-1]],
  fp2HarmonicPowersCosFive:[false,5,[10,5,1]]
};

export function harmonicTrial(model:FP2HarmonicPowersModel,values:number[]):ProofTrial{
  const [i,full]=values,[sine,n,weights]=waves[model],x=i-6;
  const angle=(u:number)=>u*Math.PI/6,divisor=2**(n-1);
  const at=(u:number)=>(sine?Math.sin:Math.cos)(angle(u))**n;
  const oddSine=sine&&n%2===1;
  const pieces=weights.map((c,h)=>{
    const k=n%2+2*h;
    const name=k?(oddSine?"sin ":"cos ")+(k===1?"":k)+"θ":"Mean";
    const tex=(c<0?"-":h?"+":"")+(Math.abs(c)===1&&k?"":Math.abs(c))+
      (k?(oddSine?"\\sin ":"\\cos ")+(k===1?"":k)+"\\theta":"");
    return {k,c,name,tex,term:(u:number)=>c*(oddSine?Math.sin:Math.cos)(k*angle(u))/divisor};
  });
  const shown=pieces.slice(0,full?pieces.length:-1);
  const sum=(u:number)=>shown.reduce((a,p)=>a+p.term(u),0);
  const target=(sine?"\\sin":"\\cos")+"^"+n+"\\theta";
  return {title:"Power and harmonic sum",formula:"S=\\frac{"+shown.map(p=>p.tex).join("")+"}{"+divisor+"}",
    guide:"The solid curve is the power. The dashed curve is S. Each x unit represents π/6. Drag the vertical line to compare values.",
    bridge:"\\theta=x\\pi/6,\\quad y="+target,
    hint:"The table gives signed weights before division. A match at a single angle can hide a missing term. Try moving the line.",
    caption:"x = "+x+"   gap ≈ "+display(at(x)-sum(x)),
    report:"Power "+display(at(x))+". Sum "+display(sum(x))+". Gap "+display(at(x)-sum(x))+".",
    panel:sketch(at,{probe:x,compare:sum,yStep:.25}),
    table:valuesTable("Terms in S at the selected angle",["Wave","Weight","Value in S"],
      shown.map(p=>[p.name,String(p.c),display(p.term(x))]))};
}
function lab(key:FP2HarmonicPowersModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>harmonicTrial(key,v).report};
}
export const fp2HarmonicPowersLabs:Record<FP2HarmonicPowersModel,Activity>={
  fp2HarmonicPowersCosCube:lab("fp2HarmonicPowersCosCube","Build a cosine cube",[["angle index",0,12,1],["Add highest frequency",0,1,1],["View",0,2,1]],[
    "Choose x on the graph.","Predict the missing wave from the gap.","Add the last term and compare the two curves."
  ]),
  fp2HarmonicPowersSinCube:lab("fp2HarmonicPowersSinCube","Reverse the sine sign",[["angle index",0,12,1],["Add highest frequency",0,1,1],["View",0,2,1]],[
    "Choose x on the graph.","Predict the missing wave from the gap.","Add the last term and compare the two curves."
  ]),
  fp2HarmonicPowersCosFour:lab("fp2HarmonicPowersCosFour","Find the constant term",[["angle index",0,12,1],["Add highest frequency",0,1,1],["View",0,2,1]],[
    "Choose x on the graph.","Predict the missing wave from the gap.","Add the last term and compare the two curves."
  ]),
  fp2HarmonicPowersSinSix:lab("fp2HarmonicPowersSinSix","The sixth power of i",[["angle index",0,12,1],["Add highest frequency",0,1,1],["View",0,2,1]],[
    "Choose x on the graph.","Predict the missing wave from the gap.","Add the last term and compare the two curves."
  ]),
  fp2HarmonicPowersCosFive:lab("fp2HarmonicPowersCosFive","Recover the fifth harmonic",[["angle index",0,12,1],["Add highest frequency",0,1,1],["View",0,2,1]],[
    "Choose x on the graph.","Predict the missing wave from the gap.","Add the last term and compare the two curves."
  ])
};
export const isFP2HarmonicPowersModel=(key:string):key is FP2HarmonicPowersModel=>Object.hasOwn(fp2HarmonicPowersLabs,key);
