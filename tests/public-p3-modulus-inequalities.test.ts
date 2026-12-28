import assert from "node:assert/strict";
import test from "node:test";
import {p3ModulusInequalitiesDeck as deck} from "../src/lib/public-p3-modulus-inequalities-deck";
import {modulusInequalitiesTrial,p3ModulusInequalitiesLabs,type P3ModulusInequalitiesModel} from "../src/lib/public-p3-modulus-inequalities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.3 · exact intervals, integer counts and signed targets",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_modulus_inequalities",21,[
    "−2 < x < 4",5,[-2,5],"x = −1 only",0,"x < −4 or x > 2","−1|0|4",5,1,"All real x",
    [-1,2],"−1 ≤ x ≤ 4","-2,2/3","4/3","−5/2 < x < −1/2","-3,1/3","x ≤ 0 or x ≥ 2",0,"x ≠ 1","-4,2/3",
    "2/3,4","x < 0",0,"-3/5","x < −2",1,"All real x",5,"x < −3 or x > 1/3","2/3,4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"-4/2","5")&&ok(13,"-2","4/6")&&ok(16,"-3","2/6")&&ok(24,"-.6")&&ok(30,"6/9","4"));
  assert(!ok(2,"4")&&!ok(3,"-2","10")&&!ok(5,"1")&&!ok(8,"7")&&!ok(9,"-1"));
  assert(!ok(11,"2","-1")&&!ok(13,"-2","2")&&!ok(14,"2/3")&&!ok(16,"-3","1")&&!ok(18,"1"));
  assert(!ok(20,"2/3","-4")&&!ok(21,"-1","4")&&!ok(23,"1")&&!ok(24,"-1")&&!ok(26,"0")&&!ok(28,"4")&&!ok(30,"4","2/3"));
});

test("9709 P3 1.3 · check every region, endpoint and operator with integer arithmetic",()=>{
  for(const key of Object.keys(p3ModulusInequalitiesLabs) as P3ModulusInequalitiesModel[]){
    const {fields,result}=p3ModulusInequalitiesLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=modulusInequalitiesTrial(key,v);
      assert.equal(result(v),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const eq=new Set<number>();
      for(const {x,label} of t.boundaries){
        const [n,d=1]=label.split("/").map(Number);
        assert.equal(n/d,x);
        assert(Math.abs(x)<6&&Math.abs(t.left(x)-t.right(x))<1e-9);
        assert(!eq.has(x));eq.add(x);
      }
      // Coefficients of the possible boundary equations have absolute value at most five.
      for(let z=-540;z<=540;z++){
        const x=z/60,u=Math.abs(t.a*z+60*t.b),raw=t.m*z+60*t.d,w=key==="p3CompareBands"?Math.abs(raw):raw;
        const expected=[u<w,u<=w,u>w,u>=w][key==="p3OuterRays"?k+2:k];
        const region=t.intervals.find(r=>(r.start===-6||x>r.start)&&(r.end===6||x<r.end));
        assert.equal(t.passes(x),expected);
        assert.equal(eq.has(x)||t.identical,u===w);
        assert.equal(eq.has(x)?!t.strict:region?.accept,expected);
      }
    }
  }
  const answer=(m:P3ModulusInequalitiesModel,j:number,k:number)=>modulusInequalitiesTrial(m,[0,j,k,0]).answer;
  assert.equal(answer("p3InsideBand",4,1),"x = -1");
  assert.equal(answer("p3OuterRays",3,0),"x ≠ 1");
  assert.equal(answer("p3CompareBands",3,2),"x ≠ 1");
  assert.equal(answer("p3CompareBands",5,0),"none");
  assert.equal(answer("p3CompareBands",5,1),"all real x");
  assert.equal(answer("p3SignedRegion",0,3),"x ≤ 2/3 or x ≥ 4");
  assert.equal(answer("p3SignedRegion",5,1),"x = 1");
});
