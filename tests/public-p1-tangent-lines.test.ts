import assert from "node:assert/strict";
import test from "node:test";
import {p1TangentLinesDeck as deck} from "../src/lib/public-p1-tangent-lines-deck";
import {lineTrial,p1TangentLinesLabs,gradientRoots,type P1TangentLinesModel} from "../src/lib/public-p1-tangent-lines-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 7.2 · verify both line conditions and all admissible contacts",()=>{
  checkAdvancedHour(deck,"p1","orig_differentiation_tangents_normals",21,[
    [2,2],-4,[9,-14],"5/2","The point is ~(-1,-2)~.|The tangent is ~y=-x-3~.","1/2","-1/7,29/7",2,"~x=2~",3,
    [-2,2],[18,-14],0,[3,2],[0,2],1,[-1,3],1,[-2,2],"~-4~|~-1~|~0~",[2,3],[-1,4],[2,1],
    "~(-2,-3)~|~(1,-3)~|~(4,-3)~",0,[1,-2],1,2,"-1/9,38/9",[-1,3]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(4,"2.5")&&ok(6,"0.5")&&ok(7,"-2/14","58/14")&&ok(30,"3","-1"));
  assert(!ok(2,"-3")&&!ok(3,"4","9")&&!ok(4,"5")&&!ok(6,"-1/2")&&!ok(7,"7","-3")&&!ok(8,"1/3"));
  assert(!ok(11,"2")&&!ok(12,"-14","18")&&!ok(13,"1")&&!ok(14,"2","3")&&!ok(15,"2"));
  assert(!ok(16,"2")&&!ok(17,"1")&&!ok(18,"2")&&!ok(19,"-2")&&!ok(21,"3","2")&&!ok(22,"1","4"));
  assert(!ok(25,"1")&&!ok(26,"-1","-2")&&!ok(27,"3")&&!ok(28,"1")&&!ok(29,"1/9","34/9"));
});

test("Every diagram checks slope, incidence, intersections and perpendicular directions",()=>{
  const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6,a+" vs "+b);
  for(const model of Object.keys(p1TangentLinesLabs) as P1TangentLinesModel[]){
    const {fields,result}=p1TangentLinesLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let x=l;x<=h;x++){
      const v=[x,k,c,2],t=lineTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const slope=(z:number)=>(t.f.value(z+1e-5)-t.f.value(z-1e-5))/2e-5;
      close(t.m,slope(t.x));
      close(t.m*t.x+t.intercept,t.y);
      if(t.kind==="contact"){
        if(t.normal){
          if(t.m===0)assert.equal(t.n,null);
          else close(t.n!*t.m,-1);
          assert.equal(t.valid,t.shown===null?t.m===0:t.shown*t.m===-1);
        }else assert.equal(t.valid,t.predicted===t.y);
      }else if(t.kind==="search"){
        const score=(z:number)=>t.outside?t.f.value(z)+(t.h-z)*slope(z):slope(z);
        close(t.score,score(t.x));
        if(t.roots){
          assert.equal(new Set(t.roots).size,t.roots.length);
          for(const z of t.roots)close(score(z),t.goal);
          assert.equal(t.match,t.roots.some(z=>Math.abs(z-t.x)<1e-8));
        }else for(const z of [-3,0,3])close(score(z),t.goal);
      }else{
        assert.equal(t.match,t.y===t.height&&t.m===t.target);
        if(t.x===0)assert.equal(t.cases,t.weight===t.target?"Many pairs":"No pair");
        else assert.equal(t.cases,"One pair");
      }
    }
  }
  assert.deepEqual(gradientRoots(-1,2,3),[-1,3]);
  assert.deepEqual(gradientRoots(1,-2,1),[1]);
  assert.deepEqual(gradientRoots(0,0,1),[]);
  assert.equal(gradientRoots(0,0,0),null);
});
