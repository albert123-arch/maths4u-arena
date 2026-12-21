import { Fragment } from "react";
import { LessonFormula } from "../lesson-formula";

export function Text({value}:{value:string}){
  return <>{value.split("~").map((piece,i)=>i%2?<LessonFormula key={i} tex={piece}/>:<Fragment key={i}>{piece}</Fragment>)}</>;
}
