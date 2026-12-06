import test from "node:test";
import assert from "node:assert/strict";
import {checkExact,canRoundScalar,isRoundedNumberAnswer,type ExactField} from "../src/lib/exact-answer";
import {constantAst} from "../src/lib/exact-expression-ast";
const field=(expected:string,constant:ExactField["constant"]):ExactField=>({key:"area",label:"Exact area",type:"number",expected,constant});
const agrees=(expected:string,input:string,constant:ExactField["constant"])=>assert(checkExact(field(expected,constant),input),input+" != "+expected);
test("exact pi denominators and surd coefficients accept natural equivalent expressions",()=>{
 for(const[a,b]of[["6/pi","12/(2π)"],["2/(1+3*pi/2)","4/(2+3pi)"],["pi/4+3sqrt(3)/16","(4pi+3sqrt(3))/16"],["1/(1+pi)","(pi-1)/(pi^2-1)"]])agrees(a,b,{kind:"pi"});
 assert(!checkExact(field("6/pi",{kind:"pi"}),"1.91"));
});
test("exponential constants compare symbolically, including inverses and alternative integral forms",()=>{
 for(const[a,b]of[["1/exp(1)","e^(-1)"],["(1-13exp(-4))/8","(e^4-13)/(8e^4)"],["4exp(-2)","4/e^2"],["exp(-1)/sqrt(2)","sqrt(2)/(2e)"]])agrees(a,b,{kind:"exp",argument:"1"});
 agrees("4exp(-pi)","4/e^pi",{kind:"exp",argument:"pi"});
 agrees("exp(-pi/4)/sqrt(2)","1/(sqrt(2)*e^(pi/4))",{kind:"exp",argument:"pi/4"});
 agrees("exp(-pi/2)","sqrt(exp(-pi))",{kind:"exp",argument:"pi/4"});
 assert(!checkExact(field("1/exp(1)",{kind:"exp",argument:"1"}),"0.367879441171442"));
});
test("log answers accept expanded partial fraction evaluations and simple log laws exactly",()=>{
 for(const[a,b]of[["ln(4/3)/2","(2ln(2)-ln(3))/2"],["ln(6/5)/4","(ln(3)-ln(5)-ln(2)+ln(4))/4"],["1-ln(3)/2","1-(ln(6)-ln(2))/2"],["ln(1+pi)","ln(pi+1)"]])agrees(a,b,{kind:"log"});
 assert(!checkExact(field("ln(4/3)/2",{kind:"log"}),"0.144"));
 for(const invalid of["ln(0)","ln(-1)","ln(2)*ln(3)","ln(2)/ln(3)"])assert.throws(()=>checkExact(field("ln(4/3)/2",{kind:"log"}),invalid));
});
test("new constant descriptors preserve exact and historical semantics and do not opt into rounding",()=>{
 const f=field("1/exp(1)",{kind:"exp",argument:"1"});assert(!canRoundScalar(f));assert(!isRoundedNumberAnswer(f,"0.368"));
 assert.throws(()=>checkExact({...f,constant:undefined},"e^-1"));assert.throws(()=>checkExact({...f,type:"set"},"e^-1"));
 agrees("pi/2",String.raw`\frac{\pi}{2}`,{kind:"pi"});agrees("exp(-2)",String.raw`e^{-2}`,{kind:"exp",argument:"1"});
 assert(checkExact({key:"theta",label:"Allowed theta angles in radians",type:"set",expected:"[0,pi/2]"},"0 <= θ <= pi/2"));
});
test("named polar radii and angles accept natural labels without changing expected values",()=>{
 assert(checkExact({key:"point_r",label:"Furthest point radius r",type:"number",expected:"exp(-1)",constant:{kind:"exp",argument:"1"}},"r = 1/e"));
 assert(checkExact({key:"point_theta",label:"Furthest point angle in radians",type:"number",expected:"pi/4"},"θ = pi/4"));
});
test("bounded constant parser rejects code, unknown names and pathological inputs",()=>{
 for(const raw of["process.exit()","globalThis","1e-3","ln(2);alert(1)","x", "(".repeat(30)+"1"+")".repeat(30),"1".repeat(401)])assert.throws(()=>constantAst(raw));
 assert.throws(()=>checkExact(field("pi",{kind:"pi"}),"pi^30"));
 assert.throws(()=>checkExact(field("exp(1)",{kind:"exp",argument:"1"}),"exp(1000)"));
});

test("positive conjugate logs and logarithms of radicals agree exactly",()=>{
 for(const [a,b]of [["-ln(2+sqrt(3))","ln(2-sqrt(3))"],["ln(3)/2","ln(sqrt(3))"],["ln(2)/2-ln(3)","ln(sqrt(2)/3)"],["ln((5-sqrt(17))/4)","-ln((5+sqrt(17))/2)"]])agrees(a,b,{kind:"log"});
 assert(!checkExact(field("ln(2+sqrt(3))",{kind:"log"}),"ln(2-sqrt(3))"));
 for(const invalid of ["ln(sqrt(3)-2)","ln(-sqrt(3))","ln(0)"])assert.throws(()=>checkExact(field("ln(3)",{kind:"log"}),invalid));
});
