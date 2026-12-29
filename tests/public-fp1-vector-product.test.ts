import assert from "node:assert/strict";
import test from "node:test";
import {fp1VectorProductDeck as deck} from "../src/lib/public-fp1-vector-product-deck";
import {productTrial,fp1VectorProductLabs,type FP1VectorProductModel} from "../src/lib/public-fp1-vector-product-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,length3,from,times} from "../src/lib/public-p3-space";
import {cross} from "../src/lib/public-fp1-space";

test("9231 FP1 6.2 · separate an oriented vector, a unit normal and an unsigned area",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_products",21,[
    [0,0,1],[-2,5,-1],-12,"Their vector product",[0,2,1],
    [3,-3,-3],-1,12,-2,"It is a non-zero multiple of a × b",
    [2,-2,-1],"-2/3,2/3,1/3",[-2,3,4],[-1,1],[5,-5,-1],
    15,"15/2",13,10,7,0,[-3,3],32,"A, B and C lie on one line",21,[-2,2],"13",
    [1,2,-2],"-12/13",10
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"-4/6","4/6","2/6")&&ok(14,"1","-1")&&ok(17,"30/4")&&ok(26,"2","-2")&&ok(29,"-24/26"));
  assert(!ok(1,"0","0","-1")&&!ok(2,"2","-5","1")&&!ok(3,"12")&&!ok(5,"0","-2","1"));
  assert(!ok(6,"3","3","-3")&&!ok(7,"1")&&!ok(8,"0")&&!ok(9,"2")&&!ok(11,"-2","2","1"));
  assert(!ok(12,"2/3","-2/3","-1/3")&&!ok(13,"-6","9","12")&&!ok(14,"1","1")&&!ok(15,"4","-4","-2"));
  assert(!ok(16,"7.5")&&!ok(17,"15")&&!ok(18,"65")&&!ok(19,"20")&&!ok(20,"3.5"));
  assert(!ok(21,"1")&&!ok(22,"3")&&!ok(23,"8")&&!ok(25,"0")&&!ok(26,"-1","1"));
  assert(!ok(28,"-1","-2","2")&&!ok(29,"12/13")&&!ok(30,"20"));
});

test("9231 FP1 6.2 · positive basis, Lagrange identity, reversal, shear and collapsed sides",()=>{
  assert.deepEqual(cross([1,0,0],[0,1,0]),[0,0,1]);
  assert.deepEqual(cross([0,1,0],[0,0,1]),[1,0,0]);
  const near=(a:number,b=0)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(fp1VectorProductLabs) as FP1VectorProductModel[]){
    for(let n=0;n<=6;n++)for(const i of [0,1]){
      const t=productTrial(key,[0,n,i,2]),u=productTrial(key,[0,n,1-i,2]);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++)assert.equal(fp1VectorProductLabs[key].result([turn,n,i,2]),t.report);
      near(dot(t.normal,t.a));near(dot(t.normal,t.b));
      near(t.size**2,dot(t.a,t.a)*dot(t.b,t.b)-dot(t.a,t.b)**2);
      near(length3(t.arrow),t.size?1:0);
      near(length3(from(t.normal,times(t.size,t.arrow))));
      if(key==="fp1CrossOrder"||key==="fp1UnitNormal")near(length3(from(t.normal,times(-1,u.normal))));
      if(key==="fp1CrossComponents")assert.deepEqual(t.normal,[2*(i?-1:1)+n-3,i?-1:-3,n-7]);
      if(key==="fp1ShearArea"){
        near(t.measure,i?7.5:15);assert.equal(t.scene.faces?.[0].length,i?3:4);
      }else{
        assert.equal(t.scene.points.some(([name])=>name==="N"),t.size>0);
      }
      if(key==="fp1VanishingArea"){
        near(t.measure,2*Math.abs(n-3)*(i?Math.SQRT2:1));assert.equal(t.scene.faces?.length,n===3?0:1);
      }
    }
  }
});
