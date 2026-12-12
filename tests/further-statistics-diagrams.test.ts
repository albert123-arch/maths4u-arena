import test from "node:test";
import assert from "node:assert/strict";
import { furtherLab,inferenceP } from "../src/lib/further-lab-model";
import { twoTrials, fraction, matchesProbability } from "../src/lib/pgf-exploration-model";

test("independent sensors, exact coefficients, endpoints and moments",()=>{
  const m=twoTrials(2);
  assert.deepEqual(m.points.map(p=>p.p),[fraction(1,3),fraction(1,2),fraction(1,6)]);
  assert.deepEqual(m.mean,fraction(5,6));
  assert.deepEqual(m.variance,fraction(17,36));
  assert(matchesProbability(" 2 / 12 ",m.points[2].p));
  for(const v of ["","1/0","0.1667","-1","1/3","1.0/6"]) assert(!matchesProbability(v,m.points[2].p));
  for(let k=0;k<=6;k++){
    const {points,variance}=twoTrials(k);
    assert.deepEqual(points.map(x=>x.p),[fraction(6-k,12),fraction(1,2),fraction(k,12)]);
    assert.deepEqual(variance,fraction(9+k*(6-k),36));
  }
  assert.throws(()=>twoTrials(7));
});

test("t and z tail decisions agree with probabilities and critical tables",()=>{
  for(const known of [0,1])for(const sides of [1,2])for(const level of [1,5])for(let mean=45;mean<=55;mean+=.25){
    const rows=furtherLab("inference").evaluate({known,sides,level,mean}).table.rows;
    assert(Math.abs(inferenceP(Number(rows[3][1]),known,sides)-level/100)<1e-6);
    assert.equal(Number(rows[4][1])<level/100, String(rows[5][1]).startsWith("Reject"));
  }
});
test("densities clamp and reverse, contingency totals and rank sums are conserved",()=>{
  for(let a=1;a<=5;a++)for(let l=-1;l<=6;l+=.25)for(let u=-1;u<=6;u+=.25){
    const rows=furtherLab("density").evaluate({a,l,u}).table.rows;
    const f=(v:number)=>Math.max(0,Math.min(a,v))**2/a**2;
    assert(Math.abs(Number(rows[2][1])-Math.abs(f(l)-f(u)))<1e-12);
  }
  for(let a=0;a<=30;a++)for(let b=0;b<=30;b++){
    const rows=furtherLab("chiSquare").evaluate({a,b}).table.rows;
    assert(Math.abs(rows.slice(0,4).reduce((acc,r)=>acc+Number(r[2]),0)-a-b-32)<1e-10);
  }
  for(const sign of [-1,1])for(let last=8;last<=13;last++){
    assert.equal(furtherLab("ranking").evaluate({sign,last}).table.rows.reduce((acc,r)=>acc+Number(r[2]),0),15);
  }
});
