import type {Point} from "./public-fp1-rational";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofRow,type ProofTrial} from "./public-fp1-proof";

type Family={
  title:string;formula:(n:number)=>string;guide:string;hint:string;bridge:string;
  a:number;b:number;f:(x:number,n:number)=>number;
  base:number[];term:(n:number)=>number;factor:(n:number)=>number;
};
export function reduction(n:number,previous:number,d:Family):ProofTrial{
  const {base,term,factor,a,b}=d,step=base.length,r=n%step;
  const index=previous?n-step:n;
  if(!Number.isInteger(n)||n<step||step<1)throw new RangeError("Start above the base cases");
  let value=base[r],shown=value;
  const rows:ProofRow[]=[[String(r),"Base",display(value)]];
  for(let k=r+step;k<=n;k+=step){
    value=term(k)+factor(k)*value;
    if(k===index)shown=value;
    rows.push([String(k),display(term(k)),display(value)]);
  }
  const f=(x:number)=>d.f(x,index);
  const curve=Array.from({length:241},(_,i):Point=>{const x=a+(b-a)*i/240;return [x,f(x)]});
  return {title:d.title,formula:d.formula(index),bridge:d.bridge,
    guide:"Set n and switch between the two linked areas. "+d.guide,
    hint:d.hint,caption:"Showing I("+index+") = "+display(shown),
    report:"Target I("+n+") = "+display(value)+". Plotted index "+index+".",
    panel:{kind:"integralPlot",variable:"x",lo:a,hi:b,a,b,value:shown,
      curve,slice:curve},

    table:valuesTable("Build from the base using the displayed rule",["Index","Added term","Integral"],rows)};
}
