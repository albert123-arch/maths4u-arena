import type {Activity} from "./public-activities";

export type UsingFormulaeModel="ufDisc"|"ufTerms";
export function disc([r,squared,convert]:number[]){
  const radius=convert?r/100:r,unit=convert?"m":"cm";
  const coefficient=Number((squared?radius**2:2*radius).toFixed(6));
  return {radius,unit,coefficient,measurement:coefficient+"π "+unit+(squared?"²":"")};
}
export function gather([a,b,c,d]:number[]){
  const k=a-c,s=d-b;
  return {k,s,answer:k?"x = "+Number((s/k).toFixed(5)):s?"No solution":"Every real x"};
}
export const usingFormulaeLabs:Record<UsingFormulaeModel,Activity>={
  ufDisc:{title:"Recover the radius",fields:[["Radius in cm",.5,250,.5],["Area",0,1,1],["In metres",0,1,1]],
    guide:["Which measurement contains the square of the radius?","Switch between area and circumference. Change to metres and compare the coefficients of π.","Why does a factor of 100 for lengths become 10 000 for areas?"],
    result:v=>{const d=disc(v);return d.measurement+" · radius "+d.radius+" "+d.unit;}},
  ufTerms:{title:"Collect the unknown",fields:[["a",-10,10,1],["b",-30,30,1],["c",-10,10,1],["d",-30,30,1],["Collect",0,1,1]],
    guide:["Read the two expressions ax + b and cx + d.","Collect the variable terms and the constants on opposite sides. Then set c equal to a.","Which values of b and d make the equation true for every x?"],
    result:v=>{const {k,s,answer}=gather(v);return k+"x = "+s+" · "+(k&&s%k?answer.replace("=","≈"):answer);}}
};
export const isUsingFormulaeModel=(m:string):m is UsingFormulaeModel=>Object.hasOwn(usingFormulaeLabs,m);
