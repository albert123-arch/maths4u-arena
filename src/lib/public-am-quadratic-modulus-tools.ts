import type {Activity} from "./public-activities";
import {exactPair} from "./public-am-solving-tools";
import {polyText} from "./public-completing-tools";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";

export type AmQuadraticModulusModel="amFoldQuadratic"|"amQuadLevels"|"amQuadCounts"|"amQuadWindow";
const strength:Limit[]=[["Stretch",1,4,1],["Open downwards",0,1,1]];
const coefficients:Limit[]=[...strength,["Coefficient b",-10,10,1],["Constant c",-16,16,1]];
const height:Limit=["Height d",-4,16,1],step:Limit=["View",0,2,1];

function signedLevel(a:number,b:number,c:number,y:number){
  const pair=exactPair(a,b,c-y);
  const roots=pair.roots.sort((l,r)=>l-r);
  const den=2*Math.abs(a),num=-b*Math.sign(a),s=Math.sqrt(pair.D);
  const points=roots.map((x,i)=>{
    const sign=i===0?-1:1;
    const tex=Number.isInteger(s)?frac(num+sign*s,den):pair.tex.slice(2).replace("\\pm",sign===1?(num?"+":""):"-");
    return {x,y,tex};
  });
  return {y,D:pair.D,points,equation:polyText([a,b,c-y])};
}

export function quadraticFold(model:AmQuadraticModulusModel,values:number[]){
  const fold=model==="amFoldQuadratic",counts=model==="amQuadCounts",windowed=model==="amQuadWindow";
  const [mag,down,u,v,input]=values,stage=values.at(-1)!;
  const a=down?-mag:mag,b=counts?-2*a*u:u,c=counts?a*u*u+v:v;
  const p=-b/(2*a),k=c-b*b/(4*a),expression=polyText([a,b,c]);
  const zeros=exactPair(a,b,c).roots.sort((l,r)=>l-r);
  const q=(x:number)=>zeros.includes(x)?0:(a*x+b)*x+c;
  const rows=fold?[input-1,input,input+1].map(x=>({x,y:q(x)})):[];
  const d=fold?0:input;
  const bounds=windowed?{lo:values[5],hi:values[6]}:null;
  // At zero both signed levels coincide. For a negative height neither level is admissible.
  const levels=(fold||d<0?[]:d===0?[0]:[d,-d]).map(y=>signedLevel(a,b,c,y));
  const points=levels.flatMap(l=>l.points).sort((l,r)=>l.x-r.x)
    .map(point=>({...point,keep:!bounds||(bounds.lo<=point.x&&point.x<=bounds.hi)}));
  const count=points.filter(pt=>pt.keep).length;
  const turn="Turning point of q at ("+frac(-b,2*a)+", "+frac(4*a*c-b*b,4*a)+").";
  const outcome=d<0?"A modulus cannot be negative.":levels.map(({y,points})=>"q = "+y+" gives "+points.length).join(". ")+".";
  const summary=(bounds?"In the interval":"In total")+" · "+count+" distinct solution"+(count===1?"":"s")+".";
  const report=fold?"At x = "+input+", q = "+rows[1].y+" and |q| = "+Math.abs(rows[1].y)+". "+turn:outcome+" "+summary;
  return {fold,counts,a,b,c,d,p,k,stage,q,zeros,expression,rows,bounds,levels,points,count,turn,report,summary};
}

// Each interval is a single signed parabola. Break at its zeros so the reflected corners stay sharp.
export function quadraticTrace(data:ReturnType<typeof quadraticFold>,lo:number,hi:number,folded:boolean,
  x:(n:number)=>number,y:(n:number)=>number){
  const f=folded?(t:number)=>Math.abs(data.q(t)):data.q;
  const cuts=[lo,...(folded?data.zeros.filter(z=>lo<z&&z<hi):[]),hi];
  let path="M"+x(lo)+" "+y(f(lo));
  for(let i=1;i<cuts.length;i++){
    const l=cuts[i-1],r=cuts[i],m=(l+r)/2;
    const control=2*f(m)-(f(l)+f(r))/2;
    path+="Q"+x(m)+" "+y(control)+" "+x(r)+" "+y(f(r));
  }
  return path;
}

export const amQuadraticModulusLabs:Record<AmQuadraticModulusModel,Activity>={
  amFoldQuadratic:{
    title:"Fold a parabola point by point",
    fields:[...coefficients,["Test x",-4,4,0.5],step],
    guide:["Use the signed heights in the table to predict which points will move.",
      "Choose Reflect and slide Test x through a zero. Switch to Modulus only. Try a parabola that opens downwards.",
      "Which x-intercepts survive? Explain how a minimum below the axis can become a local maximum."],
    result:v=>quadraticFold("amFoldQuadratic",v).report
  },
  amQuadLevels:{
    title:"Two levels on one parabola",
    fields:[...coefficients,height,step],
    guide:["Draw a horizontal line at d and another at its opposite for a positive d. Predict the total number of meetings.",
      "Fold the graph to bring the meetings to the same height. Check the exact roots against each original level.",
      "What happens if the levels coincide? Why does a negative d need a different decision?"],
    result:v=>quadraticFold("amQuadLevels",v).report
  },
  amQuadCounts:{
    title:"Move the cut through a turning height",
    fields:[...strength,["Axis p",-4,4,1],["Turning height k",-12,12,1],height,step],
    guide:["Predict the number of distinct intersections before revealing the points.",
      "Try zero, the reflected turning height and a line one unit above it. Move k across zero and repeat.",
      "How can a single tangent and a pair of crossings produce three solutions? When can there be just one?"],
    result:v=>quadraticFold("amQuadCounts",v).report
  },
  amQuadWindow:{
    title:"Keep only the allowed inputs",
    fields:[...coefficients,height,["Lower bound",-10,10,0.5],["Upper bound",-10,10,0.5],step],
    guide:["The shaded interval includes both ends. Predict which points survive the restriction.",
      "Mark the roots. Match the dots to the exact values and the crosses to the excluded values. Slide a boundary onto a root.",
      "Why should a rounded reading from a graph never decide whether a root is inside the interval?"],
    result:v=>quadraticFold("amQuadWindow",v).report
  }
};
export const isAmQuadraticModulusModel=(key:string):key is AmQuadraticModulusModel=>Object.hasOwn(amQuadraticModulusLabs,key);
