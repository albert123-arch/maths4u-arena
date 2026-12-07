import test from "node:test";import assert from "node:assert/strict";
import {checkMechanicsAnswer as check,sameMechanicsExpression as same} from "../src/lib/mechanics-answer";
import {mechanicsAnswerSchema,mechanicsInput} from "../src/lib/mechanics-answer-spec";
import {checkExact} from "../src/lib/exact-answer";
import type {MechanicsAnswer} from "../src/lib/mechanics-answer-spec";
const scalar=(expected:string,unit="",precision:"exact"|"3sf"|"1dp"="3sf"):Extract<MechanicsAnswer,{kind:"scalar"}>=>({kind:"scalar",expected,unit,precision});
test("mechanics: correct 3sf and more precise values, exact radicals, signed components and units",()=>{
 const speed=scalar("4*sqrt(10)","m/s");for(const a of ["4sqrt(10)","12.6","12.64911064","12.6 m/s"])assert(check(speed,a),a);
 for(const a of ["12.5","12.61","-12.6","12.6 s"])assert(!check(speed,a),a);
 assert(check(scalar("(sqrt(61)-1)/5","s"),"1.36"));assert(!check(scalar("(sqrt(61)-1)/5","s"),"1.3"));
 assert(check(scalar("1/3"),"0.333"));assert(!check(scalar("1/3","","exact"),"0.333"));
 assert(check(scalar("-4","N"),"-4 N"));assert(!check(scalar("-4","N"),"4 N"));
});
test("mechanics: degree precision, explicit below, wrong unit and angle reference",()=>{
 const a=scalar("18.43494882292201","degree","1dp");for(const v of ["18.4","18.4°","18.435 degrees","18.43495"])assert(check(a,v),v);
 for(const v of ["18.3","18.44","18.4 rad","71.6"])assert(!check(a,v),v);
 assert(check(scalar("-18.43494882292201","degree","1dp"),"18.4 below"));assert(!check(scalar("-18.43494882292201","degree","1dp"),"18.4 above"));
 assert(check(scalar("45","degree","1dp"),"45"));assert(check(scalar("45","degree","1dp"),"45.0°"));
});
test("mechanics: exact rational expressions with pi and parameters compare symbolically",()=>{
 assert(same("2*a/(pi+2)","2*a/(2+pi)",["a"]));assert(same("x*(1-x/16)","x-x^2/16",["x"]));assert(same("(-x^2+16*x)/16","x-x^2/16",["x"]));
 assert(!same("x-x^2/8","x-x^2/16",["x"]));assert(same("sqrt(12)*a/2","sqrt(3)*a",["a"]));
 for(const x of ["process.exit()","Infinity","a.constructor","1/0","sqrt(-1)","a^999"]){assert.throws(()=>same(x,"a",["a"]),x);}
});
test("mechanics: ordered coordinates, unordered complete angle sets and inclusive intervals",()=>{
 const pair:MechanicsAnswer={kind:"pair",items:[scalar("12"),scalar("-5")]};assert(check(pair,"(12,-5)"));assert(!check(pair,"(-5,12)"));assert(!check(pair,"(12,5)"));
 const angles:MechanicsAnswer={kind:"set",items:[scalar("45","degree","1dp"),scalar("71.5650511771","degree","1dp")]};assert(check(angles,"71.6°, 45°"));assert(!check(angles,"45"));assert(!check(angles,"45,45"));
 const interval:MechanicsAnswer={kind:"interval",lower:scalar("45","degree","1dp"),upper:scalar("71.5650511771","degree","1dp"),lowerInclusive:true,upperInclusive:true,variable:"x"};assert(check(interval,"[45,71.6]"));assert(check(interval,"45 <= x <= 71.6"));assert(!check(interval,"45 < x < 71.6"));
 const coords:MechanicsAnswer={kind:"pair",items:[{kind:"symbolic",expected:"3*a/2",variables:["a"],unit:""},{kind:"symbolic",expected:"5*a/4",variables:["a"],unit:""}]};assert(check(coords,"(1.5a,1.25a)"));assert(!check(coords,"(1.25a,1.5a)"));
});
test("mechanics descriptors are strict, opt-in, and public descriptors contain no answer",()=>{
 const m=mechanicsAnswerSchema.parse(scalar("1/3"));assert(!JSON.stringify(mechanicsInput(m)).includes("expected"));assert(checkExact({key:"value",label:"Value",type:"number",expected:"1/3",mechanics:m},"0.333"));assert(!checkExact({key:"value",label:"Value",type:"number",expected:"1/3"},"0.333"));
 assert(!mechanicsAnswerSchema.safeParse({...m,parameters:{x:1}}).success);
});

test("physical parameter intervals accept named uppercase variables, units and strict endpoint distinctions",()=>{const s={kind:"interval" as const,lower:{kind:"scalar" as const,expected:"5",precision:"exact" as const,unit:"N"},upper:{kind:"scalar" as const,expected:"35",precision:"exact" as const,unit:"N"},variable:"P",lowerInclusive:true,upperInclusive:true};assert(check(s,"5 ≤ P ≤ 35 N"));assert(check(s,"[5,35] N"));assert(!check(s,"5 < P ≤ 35"));assert(!check(s,"[5,35] m"));});

test("physical units: square/cubic measures and radian conversion",()=>{assert(check(scalar("20*pi","cm^3"),"20pi cm³"));assert(check(scalar("6*pi","cm^2"),"18.8 cm²"));assert(!check(scalar("20*pi","cm^3"),"20pi cm²"));assert(check(scalar("2*pi/3","radian","exact"),"2pi/3 radians"));assert(!check(scalar("2*pi/3","radian","exact"),"120°"));});

test("signed rounding: half values round symmetrically, without accepting the wrong adjacent decimal",()=>{assert(check(scalar("-18.45","degree","1dp"),"-18.5"));assert(!check(scalar("-18.45","degree","1dp"),"-18.4"));assert(check(scalar("18.45","degree","1dp"),"18.5"));assert(!check(scalar("18.45","degree","1dp"),"18.4"));assert(check(scalar("-123.5","N"),"-124"));assert(!check(scalar("-123.5","N"),"-123"));});
