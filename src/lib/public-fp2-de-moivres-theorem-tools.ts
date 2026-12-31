import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2DeMoivreModel="fp2DeMoivreArgument"|"fp2DeMoivreProduct"|"fp2DeMoivreStep"|"fp2DeMoivreRadius"|"fp2DeMoivreCycle";
export function moivreTrial(model:FP2DeMoivreModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2DeMoivreArgument"){
    return argandTrial({title:"Which angle is principal?",start:polarPoint(3,i/4),result:polarPoint(3,j?-i/4:i/4+2),
      formula:j?"z=3e^{ik\\pi/4},\\quad \\overline z":"z=3e^{ik\\pi/4},\\quad ze^{2\\pi i}",rings:[3],
      bridge:"-\\pi<\\arg z\\le\\pi",
      guide:"Set the angle index k. A whole turn brings the dot back to its starting point. Try conjugation instead.",
      hint:"Conjugation reflects the point in the real axis. The negative real axis has principal argument π in both cases."});
  }
  if(model==="fp2DeMoivreProduct"){
    const k=i/6;
    return argandTrial({title:j?"Divide by w":"Multiply by w",start:polarPoint(2,k),result:polarPoint(j?4/3:3,k+(j?-1:1)/3),
      formula:"z=2e^{ik\\pi/6},\\quad w=\\tfrac32e^{i\\pi/3}",rings:[2,j?4/3:3],extent:3,
      bridge:j?"z/w=\\tfrac43e^{i(k-2)\\pi/6}":"zw=3e^{i(k+2)\\pi/6}",
      guide:"Move k, then compare the two operations at the same input angle.",
      hint:"Multiplication adds a third of π and scales by three halves. Division reverses both actions."});
  }
  if(model==="fp2DeMoivreStep"){
    const u=j?4:6;
    return argandTrial({title:"From n to n + 1",start:polarPoint(1,i/u),result:polarPoint(1,(i+1)/u),
      formula:j?"z=e^{i\\pi/4},\\quad z^n\\mapsto z^{n+1}":"z=e^{i\\pi/6},\\quad z^n\\mapsto z^{n+1}",
      trail:Array.from({length:i+2},(_,k)=>polarPoint(1,k/u)),rings:[1],
      bridge:"e^{in\\theta}e^{i\\theta}=e^{i(n+1)\\theta}",
      guide:"Track consecutive powers from one. The open mark is the current power and the dot is one multiplication ahead.",
      hint:"Every step adds the same angle. The points illustrate the induction step. The addition formulae establish it for all angles."});
  }
  if(model==="fp2DeMoivreRadius"){
    const r=j?1:1.5;
    return argandTrial({title:"Positive and negative powers",start:polarPoint(r,1/3),result:polarPoint(r**i,i/3),
      formula:j?"z=e^{i\\pi/3},\\quad z^n":"z=\\tfrac32e^{i\\pi/3},\\quad z^n",
      rings:[1],extent:j?1:6,bridge:"z^{-m}=r^{-m}e^{-im\\pi/3}",
      guide:"Compare opposite exponents. The dashed circle has radius one. Change to unit modulus and check what stays fixed.",
      hint:"Opposite powers have reciprocal moduli and opposite angles up to a whole turn. Power zero always gives one here."});
  }
  const q=j ? -0.5 : 0.5;
  return argandTrial({title:"A cycle of four",start:polarPoint(1,q),result:polarPoint(1,i*q),
    formula:j?"w=(1-i)/(1+i),\\quad w^n":"w=(1+i)/(1-i),\\quad w^n",
    trail:Array.from({length:Math.min(4,i)+1},(_,k)=>polarPoint(1,k*q)),rings:[1],
    bridge:j?"w=-i,\\quad w^4=1":"w=i,\\quad w^4=1",
    guide:"Compare exponents four steps apart. Then invert the ratio to reverse the sense of rotation.",
    hint:"The moduli cancel before taking powers. The quotient takes quarter turns, so only the remainder modulo four matters."});
}
function lab(key:FP2DeMoivreModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>moivreTrial(key,v).report};
}
export const fp2DeMoivreLabs:Record<FP2DeMoivreModel,Activity>={
  fp2DeMoivreArgument:lab("fp2DeMoivreArgument","Argument and reflection",[["angle index",-4,4,1],["Take the conjugate",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2DeMoivreProduct:lab("fp2DeMoivreProduct","Multiply or divide",[["angle index",-6,6,1],["Divide instead",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2DeMoivreStep:lab("fp2DeMoivreStep","An induction step",[["power",1,8,1],["Change to quarter pi",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2DeMoivreRadius:lab("fp2DeMoivreRadius","A signed exponent",[["power",-4,4,1],["Use unit modulus",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2DeMoivreCycle:lab("fp2DeMoivreCycle","Simplify the ratio",[["exponent",0,12,1],["Invert the ratio",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ])
};
export const isFP2DeMoivreModel=(key:string):key is FP2DeMoivreModel=>Object.hasOwn(fp2DeMoivreLabs,key);
