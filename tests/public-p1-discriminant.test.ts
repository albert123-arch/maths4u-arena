import assert from "node:assert/strict";
import test from "node:test";
import {p1DiscriminantDeck as deck} from "../src/lib/public-p1-discriminant-deck";
import {p1DiscriminantLabs,discriminantTrial,type P1DiscriminantModel} from "../src/lib/public-p1-discriminant-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 P1 1.3 · link the radical, real solution counts, tangents and lost degree",()=>{
  checkAdvancedHour(deck,"p1","orig_quadratics_roots",21,[
    [72,2],[0,1],[-8,0],"D = −16|The quadratic stays above zero after subtracting 8x.",-5,
    "It must happen.","It may happen but need not.","It cannot happen.",[-4,4],
    "There are two real zeros.|The zeros lie on opposite sides of zero.",
    "~t<-3~ or ~t>3~",2,"~2-2\\sqrt2<t<2+2\\sqrt2~",[1,-2],7,"~t<-2~",
    4,[2,1,4],"~t>1~",[-4,4],[-6,-2],[5,2,13],[1,-.5],[0,3],
    "~t<6~, except ~t=2~",[0,-1],"Every real x is a solution.",[-1,3],[1,-1,-1],[-2,.5,2,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(23,"1","-1/2")&&ok(24,"3","0")&&ok(30,"-2","1/2","2","1"));
  assert(!ok(5,"5")&&!ok(23,"1","-1/0")&&!ok(24,"3")&&!ok(26,"-1","0")&&!ok(30,"2","1","-2",".5"));
});

test("Every parameter plot represents its equation, including holes where the degree drops",()=>{
  let lines=0,impossible=0,identities=0,tangents=0;
  for(const model of Object.keys(p1DiscriminantLabs) as P1DiscriminantModel[]){
    const lab=p1DiscriminantLabs[model];
    for(let family=1;family<=lab.fields[1][2];family++){
      for(let t=-8;t<=8;t++){
        const d=discriminantTrial(model,[t,family,0,0]);
        const gap=(x:number)=>d.curve(x)-d.line(x);
        const a=(gap(1)+gap(-1))/2-gap(0),b=(gap(1)-gap(-1))/2,c=gap(0);
        assert.equal(d.test(t),b*b-4*a*c);
        assert.equal(d.excluded.includes(t),a===0);
        // Sample the exact quadratic Bézier used for the parameter graph, including between slider stops.
        const l=d.test(-8),r=d.test(8),u=2*d.test(0)-(l+r)/2;
        for(const z of [.125,.3125,.65625,.875])assert.equal(d.test(16*z-8),l*(1-z)**2+2*u*z*(1-z)+r*z*z);
        for(const x of d.roots)assert(Math.abs(gap(x))<1e-8);
        if(a){
          const v=-b/(2*a);
          assert(Math.abs(d.D!+4*a*gap(v))<1e-9);
          assert.equal(d.roots.length,Math.abs(gap(v))<1e-8?1:a*gap(v)<0?2:0);
          if(d.D===0){
            assert(d.roots[0]===v);
            if(d.contact){
              const m=d.line(1)-d.line(0);
              assert(2*a*v+d.b===m);
              tangents++;
            }
          }
        }else{
          assert.equal(d.D,null);
          assert.doesNotMatch(d.report,/repeated|D =/);
          if(b){lines++;assert.equal(d.roots.length,1);}
          else if(c){impossible++;assert.equal(d.kind,"non-zero constant");}
          else{identities++;assert.equal(d.kind,"identity");}
        }
        assert.equal(lab.result([t,family,1,2]),d.report);
      }
    }
  }
  assert.deepEqual([lines,impossible,identities,tangents],[3,1,1,10]);
});
