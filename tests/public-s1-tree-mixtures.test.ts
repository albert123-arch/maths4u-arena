import assert from "node:assert/strict";
import test from "node:test";
import {s1TreeMixturesDeck as deck} from "../src/lib/public-s1-tree-mixtures-deck";
import {treeMixturesTrial,s1TreeMixturesLabs,type S1TreeMixturesModel} from "../src/lib/public-s1-tree-mixtures-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.4 · reverse updates, source mixtures, shared choices and a single retry",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_prob_tree_mixtures",21,[
    "8/25,3/25","11/25,14/25","8/25","3/25","12/25,1","7/11","1/13","9/50,1/2","3/10,3/10",
    "The probability of stripes is zero.|The source given stripes cannot be determined by the conditional ratio.|Given no stripes the A share is 40%.",
    "3/10","2/5","3/10","30%|47%|80%","Every share from zero to one works.",
    "7/25","121/625","54/625","7/11","9/25,9/25","27/125","14/25,103/125","33/103","46/103","22/125","2/5","9/11",
    "19/50,12/19","3/10","6/25,2/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,".32",".12")&&ok(6,"14/22")&&ok(17,"0.1936")&&ok(22,".56",".824"));
  assert(!ok(1,"4/5","1/5")&&!ok(2,"1/2","1/2")&&!ok(3,"4/5")&&!ok(4,"18/25")&&!ok(5,"8/25","1"));
  assert(!ok(6,"7/10")&&!ok(7,"3/10")&&!ok(8,"9/50","9/10")&&!ok(9,"3/5","2/5"));
  assert(!ok(11,"7/10")&&!ok(12,"3/5")&&!ok(13,"3/25"));
  assert(!ok(16,"121/625")&&!ok(17,"7/25")&&!ok(18,"0")&&!ok(19,"11/25")&&!ok(20,"9/25","3/5"));
  assert(!ok(21,"9/25")&&!ok(22,"14/25","33/125")&&!ok(23,"33/125")&&!ok(24,"2/5")&&!ok(25,"11/25"));
  assert(!ok(26,"22/125")&&!ok(27,"3/5")&&!ok(28,"19/50","4/5")&&!ok(29,"7/10")&&!ok(30,"6/25","3/5"));
});

test("Count source and signal pairs, compare two-stage sampling and account for every terminal path",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  const read=(v:string)=>{const [n,d=1]=v.split("/").map(Number);return n/d;};
  for(const name of Object.keys(s1TreeMixturesLabs) as S1TreeMixturesModel[]){
    const {fields,result}=s1TreeMixturesLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=treeMixturesTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const leaves=[0,0,0,0],passes=[0,0,0,0];
      let pair=0,finalFails=0;
      for(let s=0;s<t.den;s++)for(let j=0;j<t.den;j++){
        const first=s<z,rate=first?t.a:t.b,hit=j<rate;
        const i=(first?0:2)+(hit?0:1);
        leaves[i]++;
        if(t.shared||t.retry)for(let d=0;d<5;d++){
          if(hit&&d<rate)pair++;
          if(hit||d<t.repeat)passes[i]++;
          else finalFails++;
        }
      }
      assert.deepEqual(t.leaves,leaves);
      assert.equal(sum(t.leaves),t.base);
      assert.equal(t.hit+t.miss,t.base);
      if(t.update){
        if(t.hit)assert.equal(read(t.givenS),leaves[0]/t.hit);
        else assert.equal(t.givenS,"not defined");
        if(t.miss)assert.equal(read(t.givenF),leaves[1]/t.miss);
        else assert.equal(t.givenF,"not defined");
      }
      if(t.scale){
        if(!t.feasible)assert(t.hit!==t.target&&t.required==="Impossible");
        else if(t.a===t.b)assert(t.hit===t.target&&t.required==="Any share");
        else{
          const x=read(t.required);
          assert(x>=0&&x<=1);
          assert(Math.abs(x*t.a+(1-x)*t.b-t.target/10)<1e-10);
        }
      }
      if(t.shared){
        assert.equal(t.twice,pair);
        assert.equal(t.excess,z*(5-z)*(k-c)**2);
        assert.equal(t.product,5*pair-t.excess);
      }
      if(t.retry){
        assert.deepEqual(t.pass,passes);
        assert.equal(t.final+finalFails,125);
        assert.equal(t.rescue,passes[1]+passes[3]);
        assert.equal(t.final,sum(passes));
      }
    }
  }
});
