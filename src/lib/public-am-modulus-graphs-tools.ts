import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {foldedLine} from "./public-am-linear-modulus-tools";
import {quadraticFold} from "./public-am-quadratic-modulus-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmModulusGraphsModel="amReflectOutput"|"amVBuilder"|"amRecoverLine"|"amFoldRoots"|"amRecoverParabola";
const sampleRules=[[0,1,-1],[0,-1,2],[1,0,-4],[-1,0,1],[1,-2,1]];
const slopes=[-3,-2,-1,1,2,3];
const heights=[-4,-1,0,2];
const clean=(x:number)=>String(x).replace("-","−");
const factor=(x:number)=>!x?"x":"(x "+(x>0?"− ":"+ ")+Math.abs(x)+")";
const scaleText=(a:number)=>a===1?"":a===-1?"−":clean(a);
const ordered=(l:number[])=>[...l].sort((a,b)=>a-b);
export const foldProbe=(x:number)=>Math.min(3,Math.max(-3,Math.round((x-220)/41)));
export const guessFromDrag=(y:number)=>Math.max(1,Math.min(3,Math.round((252-y)/53)));

export function modulusTrial(model:AmModulusGraphsModel,v:number[]){
  const sample=model==="amReflectOutput",line=model==="amVBuilder",quad=model==="amFoldRoots";
  const fitLine=model==="amRecoverLine",fit=!sample&&!line&&!quad;
  const [i,j,k,m]=v;
  if(fit){
    // x = h is the vertex of a V or the midpoint between a pair of zeros.
    const h=i,r=j,target=k,guess=m*(v[4]?-1:1);
    const left=fitLine?h:h-r,right=fitLine?h:h+r;
    const factors=factor(left)+(fitLine?"":factor(right));
    const x=fitLine?h+r:h,unit=fitLine?r:r*r,y=target*unit;
    const graph=(t:number,a:number)=>Math.abs(a*(t-left)*(fitLine?1:t-right));
    const trial=graph(x,guess),match=trial===y;
    const header="Try y = |"+scaleText(guess)+factors+"|";
    const note="Known point ("+clean(x)+", "+y+")";
    const clue=fitLine?"Corner at x = "+clean(h):"Zeros at "+clean(left)+" and "+clean(right);
    const explain=fitLine?"The height divided by the horizontal distance gives the magnitude of the gradient. Both inner signs work.":
      "The zeros give the two factors. Divide the known height by the absolute value of their product at the marked input.";
    const report=clue+". "+note+". Trial height "+trial+". "+(match?"Match.":"Try again.")+" Magnitude "+target+". Either inner sign gives the same graph.";
    return {fitLine,h,r,target,guess,left,right,x,y,trial,unit,match,graph,header,note,clue,explain,report};
  }
  const h=quad?i:0,direction=quad&&k?-1:1;
  const [a,b,c]=sample?sampleRules[i]:line?[0,slopes[i],j]:[direction,-2*h*direction,direction*(h*h+heights[j])];
  const x=v.at(-3)!,mode=v.at(-2)!;
  const parabola=a?quadraticFold("amFoldQuadratic",[Math.abs(a),Number(a<0),b,c,x,0]):null;
  const straight=!a?foldedLine([b,c,x,0]):null;
  const f=(t:number)=>a*t*t+b*t+c;
  const zeros=ordered(parabola?parabola.zeros:[-c/b]);
  const vertex=parabola?parabola.p:zeros[0],peak=f(vertex);
  const y=f(x),image=Math.abs(y),formula=parabola?parabola.expression:straight!.u.replaceAll("-","−");
  const label=parabola?zeros.map(clean).join(", "):ratioLabel(-c,b).replace("-","−");
  const header="f(x) = "+formula,note="x = "+clean(x)+" · f(x) = "+clean(y)+" · |f(x)| = "+image;
  const clue=zeros.length?(zeros.length===1?"Zero at ":"Zeros at ")+label:"No real zeros";
  const corners=a&&zeros.length===1?0:zeros.length;
  const action=y<0?"Reflect this point":y===0?"On the axis":"Keep this point";
  const explain=sample?"Keep the input fixed. A negative output moves up by twice its distance from the horizontal axis.":
    line?"The inner line changes sign at its zero. The two arms of the V have opposite gradients.":
    "A crossing becomes a corner. A repeated root has no sign change. At the vertex of the original curve, compare the signed height with its modulus.";
  const report=header+". "+clue+". "+note+". "+action+". "+corners+" corner"+(corners===1?"":"s")+"."+
    (parabola?" Original vertex ("+clean(vertex)+", "+clean(peak)+"). New height "+Math.abs(peak)+".":"");
  return {sample,a,b,c,x,y,vertex,peak,mode,f,parabola,zeros,header,note,clue,action,corners,explain,report};
}
const field=(title:string,lo:number,hi:number):Limit=>[title,lo,hi,1];
const view=field("View",0,2),probe=field("Input",-3,3),mode=field("Graph card",0,2);
const guesses=[field("Target card",1,3),field("Trial magnitude",1,3),field("Negative sign",0,1),view];
export const amModulusGraphsLabs:Record<AmModulusGraphsModel,Activity>={
  amReflectOutput:{
    title:"Move only the output",fields:[field("Rule card",0,4),probe,mode,view],
    guide:["Drag across the graph to test an input. Read the signed value and decide whether the point moves.",
      "Switch between the original curve, both curves and the modulus. The dashed curve shows the original.",
      "Try a point below the axis, a zero and a point above the axis. Which coordinates stay fixed?"],
    result:v=>modulusTrial("amReflectOutput",v).report
  },
  amVBuilder:{
    title:"Build the two arms",fields:[field("Slope card",0,5),field("Intercept",-3,3),probe,mode,view],
    guide:["Find the zero of the dashed line. Use the graph buttons to reveal its modulus.",
      "Change the gradient and the intercept separately. Compare the position of the corner with the slope of each arm.",
      "Drag across the graph to see which part of the line lies below the axis."],
    result:v=>modulusTrial("amVBuilder",v).report
  },
  amRecoverLine:{
    title:"Recover a V from a point",fields:[field("Corner input",-2,2),field("Distance from corner",1,2),...guesses],
    guide:["Use the labelled corner and the point on the dashed V. Predict the magnitude of its gradient.",
      "Drag the trial point vertically or adjust the trial magnitude until the solid arms coincide with the dashed ones.",
      "Reverse the sign inside the modulus. Does the graph determine a unique signed line?"],
    result:v=>modulusTrial("amRecoverLine",v).report
  },
  amFoldRoots:{
    title:"A crossing or a touch?",fields:[field("Centre",-1,1),field("Vertex card",0,3),field("Reverse inner sign",0,1),probe,mode,view],
    guide:["Follow the dashed quadratic through each zero. Test where it changes sign and predict the reflected shape.",
      "Try two crossings, a repeated root and no roots. Count sharp corners on the modulus graph.",
      "Reverse the entire inner sign. Compare the two signed curves and their absolute values."],
    result:v=>modulusTrial("amFoldRoots",v).report
  },
  amRecoverParabola:{
    title:"Recover a quadratic from its zeros",fields:[field("Midpoint",-1,1),field("Half-gap",1,2),...guesses],
    guide:["Use the two zeros of the dashed graph to choose factors. The middle point fixes the magnitude of the multiplier.",
      "Drag the trial height up or down. Compare the solid model with the dashed graph.",
      "Test a negative multiplier of the same magnitude. Explain why these give identical outputs."],
    result:v=>modulusTrial("amRecoverParabola",v).report
  }
};
export const isAmModulusGraphsModel=(key:string):key is AmModulusGraphsModel=>Object.hasOwn(amModulusGraphsLabs,key);
