import test from "node:test";
import assert from "node:assert/strict";
import {checkExact,type ExactField}from"../src/lib/exact-answer";
import {approximateConstantValue}from"../src/lib/exact-expression-ast";
const f=(value:number,tolerance=0.0005):ExactField=>({key:"probability",label:"Probability",type:"approximate",expected:String(value),absolute_tolerance:tolerance,minimum:0,maximum:1});
test("approximate statistics fields accept equivalent exact constants and the requested rounded value",()=>{
 for(const[value,inputs]of [[1-Math.exp(-2),["1-exp(-2)","1-e^(-2)","0.865"]],[Math.log(2)/3,["ln(2)/3","log(2)/3","0.231"]],[Math.pow(.5,1/3),["(1/2)^(1/3)","0.794"]],[Math.PI/4,["pi/4","0.785"]]] as [number,string[]][]){for(const input of inputs)assert(checkExact(f(value),input),input);assert(!checkExact(f(value),String(value+.01)));}
 assert(checkExact(f(.5),"1/2"));assert(checkExact(f(.5),"5e-1"));
});
test("invalid, nonreal, over-complex and unbounded constant expressions are rejected",()=>{
 for(const input of["process.exit()","x+1","ln(0)","sqrt(-1)","1/0","(-2)^(1/2)","exp(exp(10))","2^10000000","ln(".repeat(22)+"1"+")".repeat(22)])assert.throws(()=>approximateConstantValue(input),input);
 assert(!checkExact(f(.5),"1.5"));
});
test("exact fields retain symbolic semantics and approximate tolerances remain explicit",()=>{
 const exact:ExactField={key:"probability",label:"Exact probability",type:"number",expected:"1/3"};assert(checkExact(exact,"2/6"));assert(!checkExact(exact,"0.333"));
 const strict=f(1-Math.exp(-2),.000005);assert(!checkExact(strict,"0.865"));assert(checkExact(strict,"1-e^(-2)"));
});

test("nonlinear exact log keys use symbolic products and ratios without relaxing older linear keys",()=>{
 const field=(expected:string):ExactField=>({key:"value",label:"Exact value",type:"number",expected,constant:{kind:"log"}});
 for(const[expected,actual]of [
  ["1/3-ln(3)^2/4","1/3-(ln(9)/4)^2"],
  ["2*ln(2)/ln(3)","ln(4)/ln(3)"],
  ["1/12-ln(3)^2/16","(4-3*ln(3)^2)/48"],
 ])assert(checkExact(field(expected),actual),actual);
 assert(!checkExact(field("2*ln(2)/ln(3)"),"1.26"));
 assert(!checkExact(field("1/3-ln(3)^2/4"),"1/3-ln(3)/4"));
 for(const input of ["ln(3)/(ln(4)-2ln(2))","ln(-3)^2","ln(3)^100"])assert.throws(()=>checkExact(field("ln(3)^2"),input));
 assert.throws(()=>checkExact(field("ln(3)"),"ln(2)*ln(3)"));
});
