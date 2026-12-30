import {trace,type Point} from "./public-fp2-tangents";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";

export type ArcPlot={kind:"arcPlot";curve:Point[];vertices:Point[];length:number;sum:number};
type Arc={
  title:string;formula:string;guide:string;hint:string;bridge:string;
  a:number;b:number;fn:(v:number)=>Point;length:number;
};
export function chordSum(points:Point[]){
  return points.reduce((s,[x,y],i)=>i?s+Math.hypot(x-points[i-1][0],y-points[i-1][1]):0,0);
}
export function arcTrial(n:number,d:Arc):ProofTrial{
  const {a,b,fn,length}=d;
  const sample=(k:number)=>trace(fn,a,b,k);
  const vertices=sample(n),sum=chordSum(vertices);
  return {title:d.title,formula:d.formula,bridge:d.bridge,hint:d.hint,
    guide:"Set the number of straight segments. Dots show their endpoints. "+d.guide,
    caption:"Segments "+n+"   Sum "+display(sum),
    report:"Length "+display(length)+". Shortfall "+display(Math.max(0,length-sum))+".",
    panel:{kind:"arcPlot",curve:sample(320),vertices,length,sum},
    table:valuesTable("Refine the polygonal approximation",["Segments","Sum","Shortfall"],
      [n,2*n,4*n].map(k=>{
        const v=chordSum(sample(k));return [String(k),display(v),display(Math.max(0,length-v))];
      }))};
}
