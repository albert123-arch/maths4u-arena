import {checkExact} from "./exact-answer";
import type {Card} from "./public-lesson";
import {usesExpressionCheck,type Result} from "./public-number-tools";

// This client-only check uses the existing exact polynomial grader. No attempts are submitted.
export function assessExpression(q:Card,values:string[]):Result{
  const raw=values[0]?.trim();
  if(values.length!==1||!raw)return {correct:false,message:"Complete each answer box."};
  const variables=[...new Set(q.answer.match(/[a-z]/g))];
  if(q.format==="reduced"&&!variables.length)variables.push("x");
  const syntax={correct:false,message:"Use "+variables.join(", ")+" with numbers, brackets and operations. Enter only the expression, without an equals sign."};
  const collected=q.format==="collected";
  if(!usesExpressionCheck(q)||raw.length>140||!/^[a-z0-9\s.+*/×÷·^²³⁴⁵⁶()−-]+$/i.test(raw))return syntax;
  try{
    const field={type:"polynomial",key:"rule",label:"Expression",variables,expected:q.answer} as const;
    const input=raw.replace(/[²³⁴⁵⁶]/g,v=>"^"+("²³⁴⁵⁶".indexOf(v)+2));
    const ok=q.format==="reduced"?checkExact({...field,form:"reduced-fraction"},input):checkExact(field,input);
    if(ok&&q.format==="factorised"&&!checkExact({...field,form:"factorised"},input))
      return {correct:false,message:"The expansion agrees. Take out every common factor and write the result as a product."};
    if(ok&&collected){
      // These public self-checks ask for integer coefficients with repeated letters combined.
      const terms=input.replace(/\s/g,"").split(/[+−-]/).filter(Boolean);
      const compact=terms.every(term=>{
        const letters=term.match(/[a-z]/g)??[];
        return new Set(letters).size===letters.length&&/^(?:\d+)?(?:[*×·]?[a-z](?:\^[2-6])?)*$/.test(term);
      });
      if(!compact||!checkExact({...field,form:"collected"},input))
        return {correct:false,message:"The value agrees. Collect like terms, multiply the numbers and write repeated letters as powers."};
    }
    return ok?{correct:true,message:"Correct. Explain why your expression works for any allowed input."}:{correct:false,message:q.hint};
  }catch{return syntax;}
}
