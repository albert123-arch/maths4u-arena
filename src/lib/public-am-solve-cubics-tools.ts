import type {Activity} from "./public-activities";
import {divideCubic} from "./public-am-long-division-tools";
import {polyText,polyValue} from "./public-am-polynomial-roots-tools";
import {exactPair} from "./public-am-solving-tools";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";

export type AmSolveCubicsModel="amSolveGiven"|"amSolveProbe"|"amSolveRepeat"|"amSolveExact"|"amSolveMeeting";
const field=(name:string,size=4):Limit=>[name,-size,size,1];
const root=field("First root"),view:Limit=["View",0,2,1];
const quadratic:Limit[]=[["Quadratic a",1,3,1],field("Quadratic b",9),field("Quadratic c",18)];

export function solveCubic(model:AmSolveCubicsModel,values:number[]){
  const given=model==="amSolveGiven",probe=model==="amSolveProbe",repeat=model==="amSolveRepeat";
  const exact=model==="amSolveExact",meeting=model==="amSolveMeeting",view=values.at(-1)!;
  const m=given?values[0]:1,n=given?values[1]:-values[0];
  const [a,b,c]=repeat?[1,-2*values[1],values[1]**2]:values.slice(given?2:1,given?5:4);
  const coeff=[m*a,m*b+n*a,m*c+n*b,n*c];
  const u=meeting?values[4]:0,v=meeting?values[5]:0;
  const left=[coeff[0],coeff[1],coeff[2]+u,coeff[3]+v];
  const trial=probe?values[4]:0,height=polyValue(coeff,trial),valid=!probe||height===0;
  // A successful alternative trial changes the quotient, never the complete root set.
  const select=probe&&valid;
  const factor=select?[1,-trial]:[m,n],linear=select?trial:-n/m;
  const quad=select?divideCubic(coeff,1,-trial).terms:[a,b,c];
  const pair=exactPair(quad[0],quad[1],quad[2]);
  const roots=[linear,...pair.roots].sort((x,y)=>x-y);
  const distinct=[...new Set(roots)];
  const multiplicity=distinct.map(x=>roots.filter(t=>t===x).length+(pair.D===0&&pair.roots[0]===x?1:0));
  const first=frac(-factor[1],factor[0]);
  const count=distinct.length,summary=count+" distinct real solution"+(count===1?"":"s")+".";
  const report=valid?"Linear root "+first+". The quadratic "+(pair.D<0?"has no real roots":"gives "+pair.text)+". "+summary:
    "P("+trial+") = "+height+". Try another input.";
  const compare=meeting&&view===0,quadraticOnly=exact&&view===1;
  const curve=quadraticOnly?[0,...quad]:compare?left:coeff;
  const f=(x:number)=>polyValue(curve,x),g=(x:number)=>compare?u*x+v:0;
  const markers=quadraticOnly?pair.roots:distinct;
  const points=[...distinct,...(probe?[trial]:[])];
  if(quadraticOnly)points.push(-quad[1]/(2*quad[0]));
  const low=Math.min(...points),high=Math.max(...points),margin=Math.max(0.85,(high-low)*0.12);
  const l=low-margin,h=high+margin;
  const [A,B,C]=curve,turn=B*B-3*A*C;
  const extrema=A===0?[-C/(2*B)]:turn<0?[]:[(-B-Math.sqrt(turn))/(3*A),(-B+Math.sqrt(turn))/(3*A)];
  const ys=[0,...points.map(f),...extrema.filter(t=>t>=l&&t<=h).map(f),g(l),g(h)];
  if(!quadraticOnly&&distinct.length===1)ys.push(f(linear-0.6),f(linear+0.6));
  const pad=Math.max(1,(Math.max(...ys)-Math.min(...ys))*0.15);
  return {given,probe,repeat,exact,meeting,view,coeff,left,u,v,trial,height,valid,linear,quad,pair,distinct,multiplicity,first,summary,report,
    input:polyText(coeff),divisor:polyText(factor),quadratic:polyText(quad),lhs:polyText(left),rhs:polyText([u,v]),
    compare,quadraticOnly,curve,f,g,markers,l,h,bottom:Math.min(...ys)-pad,top:Math.max(...ys)+pad};
}

export const amSolveCubicsLabs:Record<AmSolveCubicsModel,Activity>={
  amSolveGiven:{
    title:"Keep the first root when solving the quadratic",fields:[["Linear multiplier",1,3,1],field("Linear offset",5),...quadratic,view],
    guide:["Find the zero of the known linear factor. Predict where the curve meets the horizontal axis.",
      "Reveal the quadratic and solve it. Change the linear offset while leaving the quadratic fixed.",
      "Which solutions moved? When can two factors supply the same solution?"],
    result:v=>solveCubic("amSolveGiven",v).report
  },
  amSolveProbe:{
    title:"Find a starting root",fields:[root,...quadratic,field("Trial input",5),view],
    guide:["Try a small integer divisor of the constant term. If the constant is zero, test zero first.",
      "Change the trial input until its height is zero. Divide at that input, then solve the remaining quadratic.",
      "Find a second successful input if possible. Why can the quotient change while the solution set stays fixed?"],
    result:v=>solveCubic("amSolveProbe",v).report
  },
  amSolveRepeat:{
    title:"Merge roots and count distinct solutions",fields:[root,field("Double root"),view],
    guide:["Predict a crossing and a point of contact. Locate them on the cubic.",
      "Merge the two inputs, then separate them again. Compare the number of solutions with the number of linear factors.",
      "How can one root have multiplicity three? What happens to the sign of the polynomial there?"],
    result:v=>solveCubic("amSolveRepeat",v).report
  },
  amSolveExact:{
    title:"Investigate the remaining quadratic",fields:[root,...quadratic,view],
    guide:["A first root is known. Predict how many more real solutions the quadratic can supply.",
      "Switch to the quadratic and change c. Use its discriminant to explain when the pair disappears or coincides.",
      "Return to the cubic. Why can a positive discriminant still give fewer than three distinct solutions?"],
    result:v=>solveCubic("amSolveExact",v).report
  },
  amSolveMeeting:{
    title:"Solve a cubic by moving a line",fields:[root,...quadratic,field("Line gradient",6),field("Line intercept",12),view],
    guide:["The dashed line is the right side. Estimate the x-coordinates where the two graphs meet.",
      "Subtract the line from both graphs. Check the zeros of the difference. Now vary the common gradient or intercept.",
      "The heights of the intersections can move. Why do their x-coordinates remain fixed when both sides change equally?"],
    result:v=>solveCubic("amSolveMeeting",v).report
  }
};
export const isAmSolveCubicsModel=(key:string):key is AmSolveCubicsModel=>Object.hasOwn(amSolveCubicsLabs,key);
