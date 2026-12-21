import {checkExact} from "./exact-answer";
import type {Card} from "./public-lesson";
import type {Result} from "./public-number-tools";

// This client-only check uses the existing exact polynomial grader. No attempts are submitted.
export function assessExpression(q:Card,values:string[]):Result{
  const raw=values[0]?.trim();
  if(values.length!==1||!raw)return {correct:false,message:"Complete each answer box."};
  const variables=[...new Set(q.answer.match(/[a-z]/g))];
  const syntax={correct:false,message:"Use "+variables.join(", ")+" with numbers, brackets and operations. Enter only the expression, without an equals sign."};
  if(q.format!=="expression"||raw.length>140||!/^[a-z0-9\s.+*/×÷·^²³⁴⁵⁶()−-]+$/i.test(raw))return syntax;
  try{
    const ok=checkExact({type:"polynomial",key:"rule",label:"Expression",variables,expected:q.answer},raw);
    return ok?{correct:true,message:"Correct. Explain why your expression works for any allowed input."}:{correct:false,message:q.hint};
  }catch{return syntax;}
}
