import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {display,type Point} from "./public-fp1-rational";

export type RectanglePlot={
  kind:"rectanglePlot";curve:Point[];nodes:Point[];right:boolean;
  leftSum:number;rightSum:number;area:number;width:number;
};
type Study={
  title:string;formula:string;guide:string;hint:string;bridge:string;
  a:number;b:number;area:number;f:(x:number)=>number;
};

// Use a single monotone interval. Reversing the endpoints reverses the bound.
export function rectangleStudy(n:number,right:boolean,d:Study):ProofTrial{
  const {a,b,area,f}=d;
  const points=(m:number)=>Array.from({length:m+1},(_,k):Point=>{
    const x=k===m?b:a+(b-a)*k/m;
    return [x,f(x)];
  });
  const rule=(m:number)=>{
    const nodes=points(m),width=(b-a)/m;
    const leftSum=nodes.slice(0,-1).reduce((v,[,y])=>v+y*width,0);
    const rightSum=nodes.slice(1).reduce((v,[,y])=>v+y*width,0);
    return {nodes,width,leftSum,rightSum};
  };
  const p=rule(n),{width,leftSum,rightSum}=p;
  const sum=right?rightSum:leftSum;
  const upper=(f(b)>f(a))===right;
  return {title:d.title,formula:d.formula,bridge:d.bridge,hint:d.hint,
    guide:"The dots mark the sampled heights. "+d.guide,
    caption:(right?"Right":"Left")+"    n = "+n+"    Width "+display(width),
    report:(upper?"Upper":"Lower")+" sum "+display(sum)+". Integral "+display(area)+". Gap "+display(Math.abs(rightSum-leftSum))+".",
    panel:{kind:"rectanglePlot",...p,right,curve:points(240),area},
    table:valuesTable("Same interval, finer steps (rounded)",["Strips","Lower","Upper"],[n,2*n,4*n].map(m=>{
      const r=rule(m);
      return [String(m),display(Math.min(r.leftSum,r.rightSum)),display(Math.max(r.leftSum,r.rightSum))];
    }))};
}
