import type {Activity} from "./public-activities";
import {exactLength} from "./public-pythagoras-tools";

export type LinkedTriangles9Model="s9LinkedSpan";
export function linkedSpan9([a,b,d]:number[]){
  const shared=a*a+b*b,length=Math.sqrt(shared);
  return {shared,final:shared+d*d,x:a-b*d/length,y:b+a*d/length};
}
export const linkedTriangles9Labs:Record<LinkedTriangles9Model,Activity>={
  s9LinkedSpan:{
    title:"Use a hypotenuse as the next leg",
    fields:[["AB",1,35,1],["BC",1,35,1],["CD",1,35,1],["Build second triangle",0,1,1],["Show square equation",0,1,1]],
    guide:["Find AC squared in triangle ABC with its right angle at B. Keep the exact square even if AC is irrational.",
      "Build the second triangle. CD is perpendicular to AC. Identify the new hypotenuse before calculating its square.",
      "Increase CD and watch which lengths remain fixed. Can you choose three integer lengths to make AD an integer but AC irrational?"],
    result:v=>{const r=linkedSpan9(v);return "AC² = "+r.shared+" · AD² = "+r.final+" · AD = "+exactLength(r.final)}
  }
};
export const isLinkedTriangles9Model=(m:string):m is LinkedTriangles9Model=>Object.hasOwn(linkedTriangles9Labs,m);
