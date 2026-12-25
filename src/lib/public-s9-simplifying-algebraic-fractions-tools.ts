import type {Activity} from "./public-activities";
import {combine} from "./public-simplifying-tools";
import {value} from "./public-fractions-tools";

const bracket=(a:number)=>"("+combine([1,a],["x",""])+")";
export function shared9([a,b,c,x]:number[]){
  const top=(x+a)*(x+b),bottom=(x+a)*(x+c);
  const report=!bottom?"Original has no value at x = "+x:"Original and reduced both give "+value(top*Math.sign(bottom),Math.abs(bottom));
  const excluded=a===c?[-a]:[-a,-c];
  const after=b===c?"1":bracket(b)+" / "+bracket(c);
  return {common:bracket(a),left:bracket(b),right:bracket(c),top,bottom,excluded,after,report};
}
export function tiles9([x,a,m,b]:number[]){
  const height=x+a,width=m*x+b,area=height*width;
  return {height,width,area,report:"Area "+area+" · width "+width};
}
export function courtyard9([x,d]:number[]){
  const side=x+2*d,length=x+d,one=d*length,total=4*one;
  return {side,length,one,total,report:"Border "+total+" · one strip "+one+" · length "+length};
}
export type Cancel9Model="s9CommonFactor"|"s9Tiles"|"s9Courtyard";
export const cancel9Labs:Record<Cancel9Model,Activity>={
  s9CommonFactor:{
    title:"Test the missing values",
    fields:[["Shared constant",-12,12,1],["Other top constant",-12,12,1],["Other bottom constant",-12,12,1],["Test x",-14,14,1],["Show cancellation",0,1,1]],
    guide:["Read the two products across the fraction bar. Mark both values that would make the original denominator zero, allowing for repetition.",
      "Test a forbidden value. A cancelled factor can hide a restriction in the shorter formula.",
      "Set the other two constants equal. Does a simplified answer of 1 make every input valid?"],
    result:v=>shared9(v).report
  },
  s9Tiles:{
    title:"Reconstruct a tiled rectangle",
    fields:[["Length x",1,10,1],["Extra height",1,10,1],["Width in x strips",1,5,1],["Extra width",1,10,1],["Show divisions",0,1,1],["Show width",0,1,1]],
    guide:["Use the area and the known height to predict a width in terms of x.",
      "Trace each column from top to bottom. Every column has the same height.",
      "Multiply your proposed width by the height and compare both the expanded expression and the measured area."],
    result:v=>tiles9(v).report
  },
  s9Courtyard:{
    title:"Four identical border strips",
    fields:[["Courtyard side x",1,16,1],["Border thickness",1,6,1],["Split the border",0,1,1],["Reveal length",0,1,1]],
    guide:["Subtract the area of the centre square from that of the outside square.",
      "Split the border into four identical strips. Give each strip one corner, leaving no overlaps.",
      "Divide the border area by four and then by the thickness. Compare with the length read directly from the diagram."],
    result:v=>courtyard9(v).report
  }
};
export const isCancel9Model=(m:string):m is Cancel9Model=>Object.hasOwn(cancel9Labs,m);
