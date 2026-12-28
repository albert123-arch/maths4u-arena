import assert from "node:assert/strict";
import test from "node:test";
import {p3ScalarProductsDeck as deck} from "../src/lib/public-p3-scalar-products-deck";
import {scalarTrial,p3ScalarProductsLabs,type P3ScalarProductsModel} from "../src/lib/public-p3-scalar-products-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3} from "../src/lib/public-p3-space";

test("9709 P3 7.3 · signed and unsigned choices, angle precision and perpendicularity",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_vec_scalar_product",21,[
    4,-15,-8,[49,7],7,"1/2",120,60,135,"76.5",60,[120,60],"b and d","53.1",[180,0],
    90,4,"Perpendicular directions, no intersection",-1,[2,-1],2,-2,2,"6/5,8/5,0",0,3,-15,"11/2","36.9",-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,".5")&&ok(24,"1.2","1.6","0")&&ok(28,"5.5"));
  assert(!ok(1,"12")&&!ok(2,"15")&&!ok(3,"8")&&!ok(4,"7","49")&&!ok(5,"-7"));
  assert(!ok(6,"1")&&!ok(7,"60")&&!ok(8,"120")&&!ok(9,"45")&&!ok(10,"76.51")&&!ok(11,"120"));
  assert(!ok(12,"60","120")&&!ok(14,"126.9")&&!ok(15,"0","180")&&!ok(16,"0")&&!ok(17,"-4"));
  assert(!ok(19,"1")&&!ok(20,"-1","2")&&!ok(21,"10")&&!ok(22,"2")&&!ok(23,"4"));
  assert(!ok(24,".6",".8","0")&&!ok(25,"2.4")&&!ok(26,"9")&&!ok(27,"15"));
  assert(!ok(28,"-5.5")&&!ok(29,"143.1")&&!ok(30,"2"));
});

test("9709 P3 7.3 · angle by cosine rule, true projection and invariant distances in every camera view",()=>{
  for(const key of Object.keys(p3ScalarProductsLabs) as P3ScalarProductsModel[]){
    for(let k=0;k<=12;k++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[k,i,j,2],t=scalarTrial(key,seed),x=length3(t.a),y=length3(t.b),z=length3(from(t.a,t.b));
      assert.equal(p3ScalarProductsLabs[key].result(seed),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const cosine=(x*x+y*y-z*z)/(2*x*y);
      assert(Math.abs(Math.acos(cosine)*180/Math.PI-t.angle)<1e-10);
      assert(Math.abs(t.acute-Math.min(t.angle,180-t.angle))<1e-10);
      assert(Math.abs(dot(from(t.h,t.a),t.b))<1e-10);
      assert(Math.abs(length3(t.h)-Math.abs(t.signed))<1e-10);
      if(key==="p3NormalCheck"){
        assert.equal(t.product,i);
        assert.equal(t.start[2],2*j);
        assert.equal(t.tip[2],2*j);
      }
      for(const p of t.scene.faces?.[0].slice(1)??[])assert(Math.abs(length3(p)-.55*Math.min(x,y))<1e-10);
      if(key==="p3SignedComponent")assert.deepEqual(t.h.map(x=>Number(x.toFixed(5))||0),[1.2,1.6,0]);
    }
  }
});
