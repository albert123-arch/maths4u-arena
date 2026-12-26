import type {Activity} from "./public-activities";
import {frac,linear} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";

export type AmLinearModulusModel="amFoldLine"|"amLevelCuts"|"amLineCuts"|"amTwinCuts";
const first:Limit[]=[["Coefficient a",-4,4,1],["Constant b",-8,8,1]];
const second:Limit[]=[["Coefficient c",-5,5,1],["Constant d",-8,8,1]];
const stage:Limit=["Working stage",0,2,1];
const form=(a:number,b:number)=>linear(String(a),String(b));

export function foldedLine([a,b,t,mode]:number[]){
  const rows=[t-1,t,t+1].map(x=>({x,signed:a*x+b,folded:Math.abs(a*x+b)}));
  const {signed,folded}=rows[1];
  const vertex=a?"Vertex at ("+frac(-b,a)+", 0).":"Horizontal graph. No vertex.";
  const report="At x = "+t+", the line gives "+signed+" and the modulus gives "+folded+". "+vertex;
  return {a,b,t,mode,rows,vertex,report,u:form(a,b)};
}

// A coincident branch can give an entire closed ray. Keep the sign test even for an identity.
export function modulusCuts(model:Exclude<AmLinearModulusModel,"amFoldLine">,values:number[]){
  const [a,b]=values,level=model==="amLevelCuts",twin=model==="amTwinCuts";
  const c=level?0:values[2],d=values[level?2:3],step=values.at(-1)!;
  const u=form(a,b),v=form(c,d);
  const branches=[1,-1].map(sign=>{
    const den=a-sign*c,num=sign*d-b,rule=sign===1?"U=V":"U=-V";
    const equation=form(den,0)+"="+num;
    if(den===0)return {rule,equation,identity:num===0,point:null};
    const right=c*num+d*den;
    const accepted=twin||right/den>=0;
    return {rule,equation,identity:false,point:{
      x:num/den,y:twin?Math.abs(right/den):right/den,exact:frac(num,den),target:frac(right,den),accepted
    }};
  });
  const points=branches.flatMap(branch=>branch.point?[branch.point]:[])
    .filter((p,i,all)=>all.findIndex(q=>q.exact===p.exact)===i).sort((p,q)=>p.x-q.x);
  const roots=points.filter(p=>p.accepted);
  const identity=branches.some(branch=>branch.identity);
  const all=identity&&(twin||(c===0&&d>=0));
  const ray=identity&&!twin&&c!==0?{edge:-d/c,right:c>0}:null;
  const solution=all?"Every real x.":ray?"x "+(ray.right?"≥ ":"≤ ")+frac(-d,c)+"."
    :roots.length?"x = "+roots.map(p=>p.exact).join(" or x = ")+".":"No real solution.";
  const report="|"+u+"| = "+(twin?"|"+v+"|":v)+". "+solution+
    (points.some(p=>!p.accepted)?" Reject any candidate with a negative right side.":"");
  return {a,b,c,d,step,u,v,twin,level,branches,points,roots,all,ray,solution,report};
}

export const amLinearModulusLabs:Record<AmLinearModulusModel,Activity>={
  amFoldLine:{
    title:"Reflect the part below the axis",
    fields:[...first,["Test x",-5,5,0.5],["View",0,2,1]],
    guide:["Read the signed height on the original line. Which coordinate will change under reflection in the x-axis?",
      "Choose Reflect and move Test x across the zero. Compare the three rows. Reverse the slope, then try a = 0.",
      "What stays fixed? How can the zero of the original line locate the corner of the modulus graph?"],
    result:v=>foldedLine(v).report
  },
  amLevelCuts:{
    title:"Slide a horizontal line through a V",
    fields:[...first,["Height h",-4,12,1],stage],
    guide:["Keep a non-zero. Predict the number of intersections with a horizontal line above the vertex.",
      "Move the height through zero, then below it. Mark the intersections and inspect the two equations.",
      "Why do both cases sometimes give the same answer? What changes if a is zero?"],
    result:v=>modulusCuts("amLevelCuts",v).report
  },
  amLineCuts:{
    title:"Test the sign at each intersection",
    fields:[...first,...second,stage],
    guide:["The dashed graph is a line. Which part can meet a modulus graph?",
      "Mark the intersections. Use Sign cases to compare the candidates with their right-hand values. Vary c and d.",
      "Can the dashed line lie along a whole arm of the V? Explain why the endpoint belongs to the answer."],
    result:v=>modulusCuts("amLineCuts",v).report
  },
  amTwinCuts:{
    title:"Compare two distances from zero",
    fields:[...first,...second,stage],
    guide:["Both graphs now show magnitudes. Predict which heights they can share.",
      "Mark their common points. Inspect Sign cases, then negate both c and d in turn. Compare the final graph with the first.",
      "Why can V be negative at a solution here? When do the graphs agree for every input?"],
    result:v=>modulusCuts("amTwinCuts",v).report
  }
};
export const isAmLinearModulusModel=(key:string):key is AmLinearModulusModel=>Object.hasOwn(amLinearModulusLabs,key);
