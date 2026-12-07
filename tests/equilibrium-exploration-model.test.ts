import test from "node:test";import assert from "node:assert/strict";import {forceMoment}from"../src/lib/equilibrium-exploration-model";
const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test("moments: sign, zero line of action, perpendicular arm and finite physical parameters",()=>{close(forceMoment(20,3,90).moment,60);close(forceMoment(20,3,-90).moment,-60);close(forceMoment(20,3,180).moment,0);close(forceMoment(12,5,30).arm,2.5);assert.throws(()=>forceMoment(-2,3,0));assert.throws(()=>forceMoment(NaN,3,20));});
