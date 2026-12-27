import type {Activity} from "./public-activities";
import {signedSurd} from "./public-am-line-systems-tools";
import {polyText} from "./public-am-polynomial-roots-tools";

export type P1SimultaneousModel="p1HeightPairs"|"p1SidePairs"|"p1RoundPairs"|"p1ProductPairs"|"p1CountPairs";
// z is the variable retained after using the line w = mz + k.
type Shape="height"|"side"|"circle"|"vertical"|"product"|"ellipse";
type Case=[kind:Shape,m:number,a:number,b:number,c:number];
const systems:Record<P1SimultaneousModel,Case[]>={
  p1HeightPairs:[
    ["height",1,1,0,-4],["height",1,1,-3,1],["height",-1,2,1,-5],
    ["height",-1,1,1,-2],["height",2,1,-2,2]
  ],
  p1SidePairs:[
    ["side",1,1,0,-3],["side",-1,1,2,-2],["side",1,2,-3,-2],
    ["side",0,1,-4,1],["side",1,2,0,-1],["side",-1,1,-3,1]
  ],
  p1RoundPairs:[
    ["circle",1,0,0,20],["circle",-1,0,0,13],["vertical",0,1,-2,25],
    ["circle",2,0,0,10],["circle",-1,0,0,18],["circle",1,0,0,5]
  ],
  p1ProductPairs:[
    ["product",-1,0,1,6],["product",1,0,1,-4],["product",1,1,1,12],
    ["product",1,3,-2,8],["product",-1,1,-1,6],["ellipse",0,1,1,7],
    ["product",-1,2,1,12]
  ],
  p1CountPairs:[
    ["height",2,1,-2,3],["circle",1,0,0,8],["product",-1,0,1,4],
    ["circle",2,0,0,5],["height",-2,1,-2,0],["circle",1,0,0,10]
  ]
};

const shifted=(v:string,h:number)=>h?"("+v+(h<0?"+":"-")+Math.abs(h)+")^2":v+"^2";
const mixedTerm=(a:number,b:number)=>(a?polyText([a,0,0]):"")+(b<0?"-":a?"+":"")+(Math.abs(b)===1?"":Math.abs(b))+"xy";
export function pairTrial(model:P1SimultaneousModel,[k,card,plot,view]:number[]){
  const [kind,m,a,b,c]=systems[model][card-1];
  const side=kind==="side"||kind==="vertical";
  const circle=kind==="circle"||kind==="vertical";
  const par=kind==="height"||kind==="side";
  const independent=side?"y":"x",dependent=side?"x":"y";
  const line=(z:number)=>m*z+k;
  const quad=(z:number)=>(a*z+b)*z+c;
  const conic=(x:number,y:number)=>circle?(x-a)**2+(y-b)**2-c:
    par?(side?quad(y)-x:quad(x)-y):a*x*x+b*x*y+(kind==="ellipse"?y*y:0)-c;
  const gap=(z:number)=>side?conic(line(z),z):conic(z,line(z));
  // Sampling at 0 and ±1 recovers exact integer coefficients for this quadratic.
  const C=gap(0),B=(gap(1)-gap(-1))/2,A=gap(1)-B-C,D=B*B-4*A*C;
  const signs=D<0?[]:D===0?[0]:[-1,1];
  const points=signs.map(sign=>{
    const r=Math.sign(A),den=2*Math.abs(A);
    const z=(-r*B+sign*Math.sqrt(D))/den,w=line(z);
    const Z=signedSurd(-r*B,sign,D,den),W=signedSurd(k*den-r*m*B,m*sign,D,den);
    const [x,y,X,Y]=side?[w,z,W,Z] as const:[z,w,Z,W] as const;
    return {x,y,z,w,tex:"("+X+",\\ "+Y+")"};
  });
  const lineText=dependent+"="+polyText([m,k]).replaceAll("x",independent);
  const curveText=par?dependent+"="+polyText([a,b,c]).replaceAll("x",independent):
    circle?shifted("x",a)+"+"+shifted("y",b)+"="+c:mixedTerm(a,b)+(kind==="ellipse"?"+y^2":"")+"="+c;
  const reduced=polyText([A,B,C]).replaceAll("x",independent)+"=0";
  const report="k = "+k+". D = "+D+". "+(D<0?"No real pairs.":D===0?"One pair. Tangent.":"Two real pairs.");
  const hint={
    p1HeightPairs:"At a meeting point both rules give the same y. Use each x once in the line to recover its partner.",
    p1SidePairs:"The horizontal axis after substitution is y. Recover x from the line, then write x first in each pair.",
    p1RoundPairs:"A circle may give two points, a tangent point or no points. Square the whole substituted expression.",
    p1ProductPairs:"Keep the product intact. Replace every y, including the one multiplied by x, before collecting powers.",
    p1CountPairs:"Move k until the two points merge. The equation after substitution then has a repeated root."
  }[model];
  return {kind,k,card,view,plot,side,circle,par,m,a,b,c,A,B,C,D,quad,line,conic,gap,points,
    independent,lineText,curveText,reduced,report,hint,count:systems[model].length};
}

const lab=(model:P1SimultaneousModel,title:string,guide:Activity["guide"]):Activity=>({
  title,fields:[["Line constant k",-6,6,1],["System",1,systems[model].length,1],["Plot",0,1,1],["View",0,2,1]],
  guide,result:v=>pairTrial(model,v).report
});
export const p1SimultaneousLabs:Record<P1SimultaneousModel,Activity>={
  p1HeightPairs:lab("p1HeightPairs","Recover the matching height",[
    "Estimate each meeting point.","Switch to After substitution and locate the zeros.","Explain how each zero leads back to one pair on the line."
  ]),
  p1SidePairs:lab("p1SidePairs","Use y as the unknown",[
    "Choose the variable to keep.","Compare the original axes with the horizontal axis after substitution.","Explain why the answer still puts x first."
  ]),
  p1RoundPairs:lab("p1RoundPairs","Cut a circle with a line",[
    "Slide the line through the circle.","Compare the intersections with the zeros after substitution.","Test each pair in the circle and the line."
  ]),
  p1ProductPairs:lab("p1ProductPairs","Keep the mixed term",[
    "Locate the line on both branches or across the oval.","Expand the full product after replacing y.","Compare your equation with After substitution and recover both coordinates."
  ]),
  p1CountPairs:lab("p1CountPairs","Merge two solutions",[
    "Predict when both points will coalesce.","Move k and compare the two plots.","Use a repeated root to find the exact contact point."
  ])
};
export const isP1SimultaneousModel=(key:string):key is P1SimultaneousModel=>Object.hasOwn(p1SimultaneousLabs,key);
