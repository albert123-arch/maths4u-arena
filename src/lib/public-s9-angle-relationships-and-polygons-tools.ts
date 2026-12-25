import type {Activity} from "./public-activities";
import type {Vertex} from "./public-polygons-tools";
const cot=(a:number)=>1/Math.tan(a*Math.PI/180);

export function roof9([a,b,r]:number[]){
  const e=70+98*cot(a),c=340-98*cot(b);
  const points:Vertex[]=[[70,348],[340,348],[c,250],[(e+c)/2,250-(c-e)/(2*cot(r))],[e,250]];
  const angles=[a,b,180-b+r,180-2*r,180-a+r];
  const values=[180-b,180-a,r,r,...angles.slice(2)];
  return {points,angles,values,names:["BCE","AEC","ECD","CED","BCD","CDE","DEA"],
    report:"C "+angles[2]+"° · D "+angles[3]+"° · E "+angles[4]+"°"};
}
export function legs9([a,z]:number[]){
  const h=330/(cot(a)+cot(z)),off=h*cot(a);
  const points:Vertex[]=[[40,288],[370,288],[370-off,288-h],[40+off,288-h]];
  const values=[a,180-a,z,a-z,180-a-z,180-a];
  return {points,values,names:["ABC","BCD","DCA","CAD","ACB","CDA"],
    report:"DCA "+z+"° · CAD "+(a-z)+"° · ACB "+(180-a-z)+"°"};
}
export type AngleChain9Model="s9Roof"|"s9Legs";
const cover:Activity["fields"]=[["Covered angle",1,6,1],["Open flap",0,1,1],["Show all angles",0,1,1]];
export const angleChain9Labs:Record<AngleChain9Model,Activity>={
  s9Roof:{
    title:"A pentagon with a parallel beam",
    fields:[["EAB (°)",60,100,1],["ABC (°)",60,100,1],["Roof base angle ECD (°)",20,50,1],["Covered angle",1,7,1],["Open flap",0,1,1],["Show all angles",0,1,1]],
    guide:["Read the arrows on AB and EC. The ticks on ED and DC mark equal lengths. The beam EC splits two pentagon angles.",
      "Choose an angle to cover. Use parallel lines and the roof triangle before lifting the flap.",
      "Write a reason for each step. Can you check the three upper angles with the pentagon sum?"],
    result:v=>roof9(v).report
  },
  s9Legs:{
    title:"Equal legs and a diagonal",
    fields:[["DAB (°)",55,80,1],["BAC (°)",15,40,1],...cover],
    guide:["AB is parallel to CD. AD and BC have matching length marks. State which angles must agree.",
      "Use the diagonal AC as a transversal. Compute the covered angle before lifting the flap.",
      "Change one given angle and swap the problem with a partner. Check a second way using a different triangle."],
    result:v=>legs9(v).report
  }
};
export const isAngleChain9Model=(m:string):m is AngleChain9Model=>Object.hasOwn(angleChain9Labs,m);
