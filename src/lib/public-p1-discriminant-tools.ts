import type {Activity} from "./public-activities";
import {discriminantData} from "./public-am-discriminant-tools";
import {polyText} from "./public-completing-tools";

export type P1DiscriminantModel="p1Radical"|"p1Evidence"|"p1Regions"|"p1Contact"|"p1LostDegree";
type Curve=[a:number,b:number,c:number,m?:number,q?:number];
type Family=[equation:string,at:(t:number)=>Curve];
// Each family varies just one parameter. Optional m and q give the comparison line mx + q.
const families:Record<P1DiscriminantModel,Family[]>={
  p1Radical:[
    ["2x^2-4x+t=0",t=>[2,-4,t]],["-3x^2+6x+t=0",t=>[-3,6,t]],
    ["3x^2+8x+t=0",t=>[3,8,t]],["4x^2-8x+t=0",t=>[4,-8,t]],["x^2-4x+t=0",t=>[1,-4,t]]
  ],
  p1Evidence:[
    ["x^2+tx-4=0",t=>[1,t,-4]],["-x^2+tx-1=0",t=>[-1,t,-1]],
    ["x^2+tx=0",t=>[1,t,0]],["2x^2+tx+2=0",t=>[2,t,2]],["-2x^2+tx+3=0",t=>[-2,t,3]]
  ],
  p1Regions:[
    ["x^2+2tx+9=0",t=>[1,2*t,9]],["2x^2-4x+t=0",t=>[2,-4,t]],
    ["x^2+2(t-1)x+2t+5=0",t=>[1,2*(t-1),2*t+5]],["x^2+2(t+1)x+4t=0",t=>[1,2*(t+1),4*t]],
    ["x^2+(t-2)x+4=0",t=>[1,t-2,4]],["-2x^2+4x+t=0",t=>[-2,4,t]],
    ["x^2+2(t-1)x+4=0",t=>[1,2*(t-1),4]]
  ],
  p1Contact:[
    ["y=x^2+2x+5,y=4x+t",t=>[1,2,5,4,t]],["y=-x^2+4x+1,y=2x+t",t=>[-1,4,1,2,t]],
    ["y=2x^2-6x+3,y=-2x+t",t=>[2,-6,3,-2,t]],["y=x^2+4,y=tx",t=>[1,0,4,t,0]],
    ["y=x^2-4x+8,y=tx+7",t=>[1,-4,8,t,7]],["y=x^2+x+7,y=tx+3",t=>[1,1,7,t,3]],
    ["y=2x^2+6x+3,y=2x+t",t=>[2,6,3,2,t]]
  ],
  p1LostDegree:[
    ["tx^2+6x+3=0",t=>[t,6,3]],["(t-2)x^2+4x+1=0",t=>[t-2,4,1]],
    ["(t+1)x^2+2(t+1)x+1=0",t=>[t+1,2*(t+1),1]],["(t-1)(x^2+4x+1)=0",t=>[t-1,4*(t-1),t-1]],
    ["(t+2)x^2-8x+4=0",t=>[t+2,-8,4]]
  ]
};

export function discriminantTrial(model:P1DiscriminantModel,[t,card,plot,view]:number[]){
  const [equation,at]=families[model][card-1];
  const [a,b,c,m=0,q=0]=at(t);
  const line=(x:number)=>m*x+q,curve=(x:number)=>(a*x+b)*x+c;
  const {current}=discriminantData("amDiscriminant",[a,b-m,c-q]);
  const {D,roots,vertex}=current;
  const contact=model==="p1Contact";
  const parameter=plot===1;
  const test=(v:number)=>{
    const [A,B,C,M=0,Q=0]=at(v);
    return (B-M)**2-4*A*(C-Q);
  };
  // A zero leading coefficient is a hole in the quadratic test, even when b² − 4ac is zero.
  const excluded=Array.from({length:17},(_,i)=>i-8).filter(v=>at(v)[0]===0);
  const kind=D===null?(b?"linear":c?"non-zero constant":"identity"):
    D===0?"repeated root":D>0?"two distinct real roots":"no real roots";
  const solution=D===0&&vertex?"D = 0. One repeated root at x = "+vertex.x+".":current.report;
  const report="t = "+t+". "+solution;
  const title=parameter?"Discriminant against t":contact?"Curve and line":"Equation against x";
  const hint={
    p1Radical:"Follow the square root in the formula. The two signs coincide when D reaches zero.",
    p1Evidence:"A single counterexample can disprove an always claim. Use algebra to prove that no exception exists.",
    p1Regions:"Look for boundaries on the D graph. Use strict inequalities for two distinct real roots.",
    p1Contact:"Subtract the line from the curve. A repeated root of the difference means contact.",
    p1LostDegree:"Test the coefficient of x² first. A ring on the D graph means that the equation needs a separate check."
  }[model];
  return {t,card,view,equation,a,b,c,curve,line,contact,parameter,current,D,roots,vertex,test,excluded,
    count:families[model].length,kind,report,title,hint,expression:polyText([a,b,c]),lineName:polyText([0,m,q])};
}

const lab=(model:P1DiscriminantModel,title:string,guide:Activity["guide"]):Activity=>({
  title,fields:[["Parameter t",-8,8,1],["Family",1,families[model].length,1],["Plot",0,1,1],["View",0,2,1]],
  guide,result:v=>discriminantTrial(model,v).report
});
export const p1DiscriminantLabs:Record<P1DiscriminantModel,Activity>={
  p1Radical:lab("p1Radical","Watch two solutions merge",[
    "Estimate the sign of the radical's contents.","Move the constant to send the graph through the axis.","Explain what happens to the two signs in the formula at contact."
  ]),
  p1Evidence:lab("p1Evidence","Test a claim with a counterexample",[
    "Decide if a claim must hold or could fail.","Change the middle coefficient and try to disprove it.","Switch to D against t and justify your decision for every real t."
  ]),
  p1Regions:lab("p1Regions","Follow a parameter interval",[
    "Locate the zeros of the D graph.","Check the equation on either side of a boundary.","Explain which endpoints give a repeated root."
  ]),
  p1Contact:lab("p1Contact","Make a tangent",[
    "Look for a line meeting a parabola just once.","Adjust its intercept or gradient. Compare with the D graph.","Use the repeated root of the difference to recover both coordinates."
  ]),
  p1LostDegree:lab("p1LostDegree","Find the missing degree",[
    "Find the value that removes the squared term.","Move to the ring on the D graph. Return to the equation.","Solve the surviving equation directly before counting solutions."
  ])
};
export const isP1DiscriminantModel=(key:string):key is P1DiscriminantModel=>Object.hasOwn(p1DiscriminantLabs,key);
