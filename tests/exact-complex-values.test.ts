import test from "node:test";
import assert from "node:assert/strict";
import {checkExact,type ExactField}from"../src/lib/exact-answer";
import {answerFormat}from"../src/lib/square-presentation";
import {contentPackageSchema}from"../src/lib/content-package-schema";
import {contentPackage}from"../src/lib/content-package-content";
const f=(expected:string):ExactField=>({key:"z",label:"Complex value",type:"pairs",dimension:2,complex:true,expected});
test("opt-in Cartesian complex numbers accept exact ordinary and labelled notation",()=>{
 for(const s of["(sqrt(3)+i)/4","sqrt(3)/4+i/4","(sqrt(3)/4,1/4)","z = (sqrt(3)+i)/4",String.raw`\frac{\sqrt{3}+i}{4}`])assert(checkExact(f("(sqrt(3)+i)/4"),s),s);
 for(const [target,answers]of [["-i/4",["-0.25i","-i/4","(0,-1/4)","z=-i/4"]],["-1",["i^2","-1+0i","(-1,0)"]],["1/2+sqrt(3)*i/2",["(1+sqrt(3)i)/2","1/2+i sqrt(3)/2"]]]as const)for(const s of answers)assert(checkExact(f(target),s),s);
 assert(!checkExact(f("1+2i"),"1-2i"));assert(!checkExact(f("1+2i"),"1+3i"));
});
test("complex root sets are unordered but complete and preserve component pairing",()=>{
 for(const s of["2+i;2-i","2-i, 2+i","{z=2+i, z=2-i}","2 ± i","(2,1);(2,-1)","2+i or 2-i"])assert(checkExact(f("2+i;2-i"),s),s);
 for(const s of["2+i","2-i","2+i;2-i;3","(1,2);(-1,2)","2+i;3-i"])assert(!checkExact(f("2+i;2-i"),s),s);
});
test("complex parsing is bounded, exact and isolated from existing coordinate rules",()=>{
 for(const s of["window.alert(1)","exp(i*pi)","1/(1+i)","sqrt(-1)","z=", "i^99", "a+i", "i".repeat(401)])assert.throws(()=>checkExact(f("i"),s));
 assert.throws(()=>checkExact({...f("i"),dimension:3},"i"));
 const coordinate={key:"point",label:"Point coordinates",type:"pairs",dimension:2,expected:"(1,2)"};
 assert(checkExact(coordinate,"(1,2)"));assert.throws(()=>checkExact(coordinate,"1+2i"));
 assert(answerFormat(f("i")).en.includes("Cartesian"));
});
test("package schema only permits complex values on exact two-component fields",()=>{
 const p=structuredClone(contentPackage("9231-fp2-complex"));assert(contentPackageSchema.safeParse(p).success);
 for(const changes of[{type:"number"},{dimension:3},{variables:["x"]},{form:"expanded"}]){
  const q=structuredClone(p),field=q.questions.find(q=>q.fields.some(f=>f.complex))!.fields.find(f=>f.complex)!;
  Object.assign(field,changes);assert(!contentPackageSchema.safeParse(q).success);
 }
});
