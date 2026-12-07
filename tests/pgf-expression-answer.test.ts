import test from "node:test";
import assert from "node:assert/strict";
import {checkExact,type ExactField} from "../src/lib/exact-answer";
import {samePgfExpression} from "../src/lib/pgf-expression-answer";
import {contentPackage} from "../src/lib/content-package-content";
import {contentPackageSchema} from "../src/lib/content-package-schema";
import {packageTask} from "../src/lib/content-packages";
import {automaticPoints} from "../src/lib/works";
import {answerFormat} from "../src/lib/square-presentation";
const f:ExactField={key:"pgf",label:"PGF in t",type:"expression",pgf:true,variables:["t"],expected:"exp(2*(t-1))"};
test("PGF expressions recognise exact rational, exponential, Laurent and cancelled uniform forms",()=>{
 const cases=[
 ["3*t/(5-2*t)","0.6*t/(1-0.4*t)"],
 ["3*t/(5-2*t)","(3*t/5)*(1-2*t/5)^(-1)"],
 ["exp(2*(t-1))","e^(2*t-2)"],
 ["exp(2*(t-1))","e^(-2)*exp(2t)"],
 ["exp(2*(t-1))","exp(t-1)^2"],
 ["(1+2*t+t^2)/4","(1+t)^2/4"],
 ["t^(-1)*(1+t^2)/2","(t+1/t)/2"],
 ["t*(1-t^6)/(6*(1-t))","(t+t^2+t^3+t^4+t^5+t^6)/6"],
 ["t^2/((2-t)*(4-3*t))","t^2/(8-10*t+3*t^2)"],
 ["(exp(2*(t-1))-exp(-2))/(1-exp(-2))","(exp(2t)-1)/(e^2-1)"],
 ["exp(2*(t-1)+3*(1/t-1))","exp(2t)*exp(3/t)/e^5"],
 ["(t+1)^7/128","(t^7+7t^6+21t^5+35t^4+35t^3+21t^2+7t+1)/128"],
 ["exp(t)+exp(2t)","exp(t)*(1+exp(t))"],
 ["exp(t^2-1)","exp(t^2)/e"],
 ];
 for(const[a,b]of cases){assert(samePgfExpression(a,b,"t"),a+" == "+b);assert(checkExact({...f,expected:a},b));}
 assert(checkExact(f,"G_X(t) = exp(2t-2)"));assert(checkExact(f,String.raw`G(t)=e^{2t-2}`));
});
test("PGF equality is symbolic, respects the named variable and never samples a few values",()=>{
 for(const[a,b]of[["t^(-1)*(1+t^2)/2","(1+t)^2/2"],["(1+t)/2","(1+t)/2+(t-1)*(t-0.5)"],["exp(2*(t-1))","exp(2t)-2"],["exp(2t)","exp(t^2+t)"],["t/(2-t)","1/(2-t)"]])assert(!samePgfExpression(a,b,"t"));
 for(const value of["(1+x)/2","G(x)=(1+t)/2","globalThis.secret","process.exit()","exp(exp(t))","1/(e^0-1)","t^1000","t^0.5","1e300", "(".repeat(30)+"t"+")".repeat(30)])assert.throws(()=>checkExact(f,value),value);
});
test("PGF grammar is opt-in in the saved assigned version; ordinary expression bounds stay intact",()=>{
 assert.throws(()=>checkExact({...f,pgf:undefined},"exp(2t-2)"));
 assert.throws(()=>checkExact({...f,type:"number"},"exp(2t-2)"));
 const p=structuredClone(contentPackage("9231-stats-pgf")),q=p.questions.find(q=>q.collection!=="exam")!;
 q.fields=[{key:"pgf",label:"PGF in t",type:"expression",pgf:true,variables:["t"],expected:f.expected}];
 assert(contentPackageSchema.safeParse(p).success);
 const native=packageTask(p,q).parts[0],assigned={...native,acceptedAnswers:native.acceptedAnswers!.map(value=>({value}))} as unknown as Parameters<typeof automaticPoints>[0];
 assert.equal(automaticPoints(assigned,{value:"exp(2t)/exp(2)"}),1);assert.equal(automaticPoints(assigned,{value:"exp(2t)-2"}),0);
 assert.equal(JSON.parse(assigned.acceptedAnswers[0].value).field.pgf,true);
 q.fields[0].type="number";assert(!contentPackageSchema.safeParse(p).success);
 assert(answerFormat({key:"g",label:"PGF",type:"expression",pgf:true,variables:["t"]}).en.includes("exp(...)"));
});
