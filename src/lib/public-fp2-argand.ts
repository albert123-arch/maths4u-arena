import type {Complex} from "./public-p3-complex";
import {cartesian,complexText} from "./public-p3-complex";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";

export type ArgandPlot={
  kind:"argandPlot";start:Complex;result:Complex;trail:Complex[];
  rings:number[];extent:number;
};
export const polarPoint=(r:number,turns:number):Complex=>[r*Math.cos(Math.PI*turns),r*Math.sin(Math.PI*turns)];
// Arguments in multiples of pi, including the positive endpoint of (-1, 1].
export function principal(z:Complex){
  const [x,y]=z;
  if(Math.hypot(x,y)<1e-12)return null;
  const a=Math.atan2(y,x)/Math.PI;
  return Math.abs(a+1)<1e-12?1:a;
}
type Demo={
  title:string;formula:string;guide:string;hint:string;bridge:string;
  start:Complex;result:Complex;trail?:Complex[];rings?:number[];
  extent?:number;label?:string;
};

export function argandTrial(d:Demo):ProofTrial{
  const {start,result,trail=[],rings=[],label="Result"}=d;
  const radius=(z:Complex)=>Math.hypot(...z);
  const arg=(z:Complex)=>{
    const a=principal(z);
    return a===null?"No angle":complexText(a);
  };
  const extent=d.extent??Math.max(1,Math.ceil(Math.max(...rings,...[start,result,...trail].map(radius))-1e-9));
  const final=cartesian(result);
  return {title:d.title,formula:d.formula,bridge:d.bridge,hint:d.hint,
    guide:"The open circle marks the input. The solid dot marks the result. "+d.guide,
    caption:label+" = "+final,
    report:label+" "+final+". Modulus "+complexText(radius(result))+". "+(principal(result)===null?"No argument.":"Arg / π = "+arg(result)+"."),
    panel:{kind:"argandPlot",start,result,trail,rings,extent},
    table:valuesTable("Principal angles in multiples of π (rounded)",["Point","Modulus","Arg / π"],[
      ["Input",complexText(radius(start)),arg(start)],
      [label,complexText(radius(result)),arg(result)]
    ])};
}
