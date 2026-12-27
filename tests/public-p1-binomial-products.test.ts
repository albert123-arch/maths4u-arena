import assert from "node:assert/strict";
import test from "node:test";
import {p1BinomialProductsDeck as deck} from "../src/lib/public-p1-binomial-products-deck";
import {productTrial,p1BinomialProductsLabs,type P1BinomialProductsModel} from "../src/lib/public-p1-binomial-products-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 6.8 · keep all contributions, signs and shifts",()=>{
  checkAdvancedHour(deck,"p1","orig_binomial_expansion_products",21,[
    [2,3],-10,[54,-27],0,16,4,17,[60,61],8,6,-15,"Power 3 has two cancelling products.|Power 8 has no matching pair.",
    39,"~(0,6)~|~(6,0)~",12,"~0~|~2~|~4~|~6~",160,[16,24],-810,[6,14],4,[40,55],170,96,4,[3,0],3,160,-6,35
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(1,"3","2")&&ok(30,"70/2")&&ok(26,"3","0"));
  assert(!ok(1,"2")&&!ok(2,"20")&&!ok(3,"54","27")&&!ok(4,"32")&&!ok(6,"3")&&!ok(7,"16"));
  assert(!ok(8,"61","60")&&!ok(10,"16")&&!ok(11,"-20")&&!ok(13,"36")&&!ok(17,"0")&&!ok(18,"32","48"));
  assert(!ok(19,"810")&&!ok(20,"7","2")&&!ok(21,"3")&&!ok(22,"40","40")&&!ok(23,"150")&&!ok(24,"32"));
  assert(!ok(25,"6")&&!ok(26,"2","-10")&&!ok(28,"-80")&&!ok(29,"6")&&!ok(30,"70"));
});

test("Build both rows by repeated multiplication and compare full and limited products",()=>{
  function multiply(count:number,a:number,p:number,b:number,q:number,initial=new Map([[0,1]])){
    for(let i=0;i<count;i++){
      const next=new Map<number,number>();
      for(const [e,x] of initial)for(const [j,y] of [[p,a],[q,b]])next.set(e+j,(next.get(e+j)??0)+x*y);
      initial=next;
    }
    return initial;
  }
  for(const m of Object.keys(p1BinomialProductsLabs) as P1BinomialProductsModel[]){
    const {fields,result}=p1BinomialProductsLabs[m],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=productTrial(m,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const left=multiply(t.m,t.a,t.u,t.b,t.v),right=multiply(t.n,t.c,0,t.d,t.s);
      assert.deepEqual(t.left,[...left].map(([e,w])=>({e,w})));
      assert.deepEqual(t.right,[...right].map(([e,w])=>({e,w})));
      if(t.mirror){
        const survives=n%2===c&&n<=t.n;
        assert.equal(t.total,survives?2*left.get(n)!:0);
        assert.equal(t.total,(left.get(n)??0)+(c?-1:1)*(right.get(n)??0));
      }else{
        const all=multiply(t.n,t.c,0,t.d,t.s,left);
        assert.equal(t.total,all.get(n)??0);
        assert.equal(t.routes.length,[...left.keys()].filter(i=>right.has(n-i)).length);
        assert.equal(t.status,!all.has(n)?"No matching pair":!all.get(n)?"Exact cancellation":"Non-zero coefficient");
        const keep=(row:Map<number,number>)=>new Map([...row].filter(([i])=>i<=c));
        const part=t.depth?multiply(t.m,t.a,t.u,t.b,t.v,keep(right)):
          t.pairs?multiply(t.n,t.c,0,t.d,t.s,keep(left)):all;
        assert.equal(t.partial,part.get(n)??0);
        if(t.depth||t.pairs){
          const keys=t.depth?[...right.keys()].filter(i=>left.has(n-i)):[...left.keys()].filter(i=>right.has(n-i));
          assert.equal(t.missing,keys.filter(i=>i>c).length);
          assert.equal(t.need,keys.length?Math.max(...keys):null);
        }
      }
    }
  }
});
