import assert from "node:assert/strict";
import test from "node:test";
import {p1GeometricDeck as deck} from "../src/lib/public-p1-geometric-deck";
import {geometricLab,p1GeometricLabs,type P1GeometricModel} from "../src/lib/public-p1-geometric-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 6.2 · ratio signs, finite sums and signed remainders",()=>{
  checkAdvancedHour(deck,"p1","orig_series_geometric",21,[
    320,"3/4","~11,0,0,0~|~7,7,7,7~|~8,-4,2,-1~",6,"-243/16",[-2,2],-3,"80,-1/2",1,16,
    765,21,161,[13,0],10,6,"~-3/4~|~0~|~3/4~","3/4",[12,36],"The implied ratio is outside the convergence interval.",
    -1,"9/8",6,"3/4","-3/2,3/2","-1/2,24",60,5,"11/2","-1/2,12"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(2,"0.75")&&ok(6,"2","-2")&&ok(19,"36","12")&&ok(25,"-1.5","1.5"));
  assert(!ok(1,"-320")&&!ok(6,"2")&&!ok(8,"-1/2","80")&&!ok(14,"0","13")&&!ok(15,"9"));
  assert(!ok(16,"18")&&!ok(19,"12","12")&&!ok(21,"1")&&!ok(22,"9/16")&&!ok(23,"5"));
  assert(!ok(26,"24","-1/2")&&!ok(27,"20")&&!ok(30,"1/2","4"));
});

test("Rebuild each GP by multiplication, sum it by addition and verify both signs and tails",()=>{
  const asNumber=(s:string)=>{const [p,q=1]=s.split("/").map(Number);return p/q};
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const model of Object.keys(p1GeometricLabs) as P1GeometricModel[]){
    const {fields,result}=p1GeometricLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const input=[n,k,c,2],t=geometricLab(model,input);
      assert.equal(t.report,result(input));
      assert.doesNotThrow(()=>katex.renderToString(t.formula,{strict:"error",throwOnError:true}));
      let u=t.a,total=0;
      for(const p of t.points){
        total+=u;
        near(p.u,u);near(p.s,total);
        near(p.y,t.mode?total:u);
        if(p.index===n){
          near(t.value,u);near(t.total,total);near(t.next,u*t.r);
          near((1-t.r)*total,t.a-u*t.r);
          if(t.r===1)near(total,n*t.a);
          if(t.r===0)near(total,t.a);
        }
        u*=t.r;
      }
      if(t.sign){
        assert.equal(t.term(t.i),t.left);
        assert.equal(t.match,t.left*t.r**(t.j-t.i)===t.right);
        assert.equal(t.match,k===1||k===4||c===1);
      }
      if(Math.abs(t.r)<1){
        let tail=0,p=t.next;
        for(let i=0;i<160;i++){tail+=p;p*=t.r}
        near(asNumber(t.remainder),tail);
        near(asNumber(t.dist),Math.abs(tail));
        near(t.goal!,t.total+tail);
        near(asNumber(t.exact),t.goal!);
      }else{
        assert.equal(t.goal,null);assert.equal(t.exact,"none");assert.equal(t.remainder,"none");
      }
    }
  }
});
