import assert from "node:assert/strict";
import test from "node:test";
import {p3ComplexRootsDeck as deck} from "../src/lib/public-p3-complex-roots-deck";
import {complexRootsTrial,p3ComplexRootsLabs,type P3ComplexRootsModel} from "../src/lib/public-p3-complex-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 9.2 · conjugates, root counts, quadratic factors and both signs of square roots",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_cx_roots",21,[
    [2,1],[-6,6],[3,-4],[-1,2],1,[2,-1],[4,8],1,"All coefficients are real",[-5,2],
    2,-2,5,[-2,3],10,[3,4],10,[9,16],[3,-1,-3,1],[2,2,-2,-2],[-2,-1],-1,[-7,7],[2,2],1,
    [3,1,-1,-1],"The constant coefficient is non-real",[-6,13],3,[2,-3,-2,3]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6","-6")&&ok(14,"3","-2")&&ok(19,"6/2","-1","-3","1"));
  assert(!ok(1,"2","-1")&&!ok(2,"6")&&!ok(3,"3","4")&&!ok(4,"-2","4")&&!ok(5,"2"));
  assert(!ok(6,"-2","-1")&&!ok(7,"-4","8")&&!ok(8,"-1")&&!ok(10,"5","2"));
  assert(!ok(11,"-2")&&!ok(12,"2")&&!ok(13,"-5")&&!ok(14,"2","-3")&&!ok(15,"7"));
  assert(!ok(16,"5","4")&&!ok(17,"100")&&!ok(18,"3","4")&&!ok(19,"3","1","-3","-1"));
  assert(!ok(20,"2","2","2","-2")&&!ok(21,"2","-1")&&!ok(22,"1")&&!ok(23,"7","7"));
  assert(!ok(24,"4","4")&&!ok(25,"2")&&!ok(26,"3","1","-3","-1")&&!ok(28,"6","13"));
  assert(!ok(29,"-3")&&!ok(30,"2","-3","2","3"));
});

test("9709 P3 9.2 · evaluate the quadratic, cubic and both squares on the entire Argand grid",()=>{
  for(const key of Object.keys(p3ComplexRootsLabs) as P3ComplexRootsModel[]){
    for(let n=0;n<=6;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=complexRootsTrial(key,seed);
      assert.equal(p3ComplexRootsLabs[key].result(seed),t.report);
      katex.renderToString(t.rule,{strict:"error",throwOnError:true});
      assert(!t.rule.includes("+-"));
      const [g,h]=t.linear,[l,m]=t.constant;
      if(t.pair)assert.equal(t.real,!j);
      if(t.cubic){
        const [,B,C,D]=t.coeffs;
        assert.equal(t.u**3+B*t.u**2+C*t.u+D,0);
        assert.equal(D||0,-l*t.u||0);
      }
      for(const [x,y] of [t.p,t.q]){
        assert(Math.abs(x)<=3&&Math.abs(y)<=3);
        assert.equal(x*x-y*y+g*x-h*y+l,0);
        assert.equal(2*x*y+h*x+g*y+m,0);
        if(t.cubic){
          const [,B,C,D]=t.coeffs;
          assert.equal(x**3-3*x*y*y+B*(x*x-y*y)+C*x+D,0);
          assert.equal((3*x*x*y-y**3+2*B*x*y+C*y)||0,0);
        }
        if(t.quadratic){assert.equal(x,t.a);assert.equal(y*y,t.b*t.b)}
        if(t.opposite||t.trial)assert.equal(x*x-y*y===t.target[0]&&2*x*y===t.target[1],t.match);
      }
    }
  }
});
