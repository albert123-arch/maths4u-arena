import assert from "node:assert/strict";
import test from "node:test";
import {p1GeneralTermDeck as deck} from "../src/lib/public-p1-general-term-deck";
import {powerTrial,p1GeneralTermLabs,type P1GeneralTermModel} from "../src/lib/public-p1-general-term-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 6.7 · distinguish a position, an index, a coefficient and a value",()=>{
  checkAdvancedHour(deck,"p1","orig_binomial_expansion_general_term",21,[
    3,[-160,3],90,7,"~0~|~3~|~4~",80,[2,240],0,0,[4,-32],-160,[4,60],"~3~|~6~|~9~",40,[54,54],
    80,[4,160],[-12,-108],"~-6~|~-2~|~6~",2,1,-1,"The constant term is 15.|The original expression excludes zero.",
    [10,-5],[-2,2],113,"15/64",70,[5,-6],"-8/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(25,"2","-2")&&ok(27,"0.234375")&&ok(30,"-16/18"));
  assert(!ok(1,"4")&&!ok(2,"160","3")&&!ok(4,"6")&&!ok(6,"10")&&!ok(7,"3","240"));
  assert(!ok(8,"3/2")&&!ok(9,"-1")&&!ok(12,"4","15")&&!ok(14,"-40")&&!ok(16,"-80"));
  assert(!ok(18,"-108","-12")&&!ok(20,"1/2")&&!ok(21,"4")&&!ok(22,"1")&&!ok(25,"2"));
  assert(!ok(26,"125")&&!ok(27,"-15/64")&&!ok(29,"6","-6")&&!ok(30,"8/9"));
});

test("Multiply the signed powers directly, including gaps and excluded inputs",()=>{
  for(const m of Object.keys(p1GeneralTermLabs) as P1GeneralTermModel[]){
    const {fields,result}=p1GeneralTermLabs[m],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=powerTrial(m,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      let powers=new Map([[0,1]]);
      for(let i=0;i<t.n;i++){
        const next=new Map<number,number>();
        for(const [e,u] of powers)for(const [p,w] of [[t.p,t.a],[t.q,t.b]]){
          next.set(e+p,(next.get(e+p)??0)+u*w);
        }
        powers=next;
      }
      assert.equal(powers.size,t.list.length);
      const row=[...powers.keys()].sort((a,b)=>t.p<t.q?a-b:b-a);
      assert.deepEqual(row,t.list.map(u=>u.exponent));
      assert.deepEqual(row.map(e=>powers.get(e)),t.row);
      assert.equal(t.valid,powers.has(t.target));
      assert.equal(t.coefficient,powers.get(t.target)??0);
      if(t.valid){
        assert.equal(t.r,row.indexOf(t.target));
        assert.equal(t.up+t.down,t.target);
        assert.equal(t.indexText,String(t.r));
      }else assert.match(t.report,/No term/);
      if(t.ordinal)assert.equal(t.r,n-1);
      if(t.constant)assert.equal(t.target,0);
      if(t.grid||t.signed)assert.equal(t.target,n);
      if(t.domain){
        assert.equal(t.r,c);
        assert.equal(t.allowed,n!==0);
        if(!t.valid||n===0)assert.equal(t.result,"");
        else{
          const [a,b=1]=t.result.split("/").map(Number);
          assert.equal(a*(t.target<0?n**(-t.target):1),b*t.coefficient*(t.target>0?n**t.target:1));
        }
      }
    }
  }
  assert.match(powerTrial("p1PowerLattice",[9,3,0,2]).report,/Fractional index. r = 3\/2/);
  assert.match(powerTrial("p1PowerLattice",[12,4,0,2]).report,/outside row. r = -1/);
  assert.match(powerTrial("p1ReciprocalDomain",[0,3,2,2]).report,/Excluded input/);
});
