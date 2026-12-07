import test from "node:test";
import assert from "node:assert/strict";
import {fraction,weightsDistribution,distributionMoments,transformDistribution,convolutionModel,repeatedGeometric,pgfTex}from"../src/lib/pgf-exploration-model";

test("PGF exploration normalises weights and preserves exact moments under integer transformations",()=>{
 for(const weights of [["2","3","5"],["0","0","9"],["7","0","1"]]){
  const d=weightsDistribution(weights),m=distributionMoments(d);
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
   const moved=transformDistribution(d,String(a),String(b)),mm=distributionMoments(moved.points);
   assert.deepEqual(mm.mean,fraction(BigInt(a)*m.mean.n+BigInt(b)*m.mean.d,m.mean.d));
   assert.deepEqual(mm.variance,fraction(BigInt(a*a)*m.variance.n,m.variance.d));
   if(a===0){assert.equal(moved.points.length,1);assert.deepEqual(moved.points[0],{x:b,p:fraction(1)});}
  }
 }
 assert.equal(pgfTex(weightsDistribution(["0","4","0"])),"t");
 for(const input of [["0","0","0"],["-1","1","2"],["1.2","2","3"],["101","1","1"]])assert.throws(()=>weightsDistribution(input));
 assert.throws(()=>transformDistribution(weightsDistribution(["1","1","1"]),".5","0"));
});

test("convolution includes precisely all pairs with each total, not one chosen pair",()=>{
 const expected=[fraction(3,25),fraction(13,50),fraction(21,50),fraction(1,5)];
 for(let total=0;total<=3;total++){
  const m=convolutionModel(String(total));assert.deepEqual(m.answer,expected[total]);
  assert.equal(m.pairs.filter(p=>p.included).length,total===0||total===3?1:2);
  assert(m.pairs.every(p=>p.included===(p.x+p.y===total)));
 }
 assert.throws(()=>convolutionModel("4"));
});

test("repeated geometric exploration handles exact coefficients, impossible totals and p=1",()=>{
 assert.deepEqual(repeatedGeometric("0.4","3","5").answer,fraction(432,3125));
 assert.deepEqual(repeatedGeometric(".5","4","5").answer,fraction(1,8));
 assert.deepEqual(repeatedGeometric(".4","3","2").answer,fraction(0));
 assert.deepEqual(repeatedGeometric("1","3","3").answer,fraction(1));
 assert.deepEqual(repeatedGeometric("1","3","4").answer,fraction(0));
 for(const p of["0",".04","1.1","NaN",".333","1e-1",""])assert.throws(()=>repeatedGeometric(p,"3","5"));
 for(const[n,r]of[["0","1"],["7","8"],["2","19"],["2.5","4"],["2","-1"]])assert.throws(()=>repeatedGeometric(".4",n,r));
});
