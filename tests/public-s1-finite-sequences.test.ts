import assert from "node:assert/strict";
import test from "node:test";
import {s1FiniteSequencesDeck as deck} from "../src/lib/public-s1-finite-sequences-deck";
import {finiteSequencesTrial,s1FiniteSequencesLabs,type S1FiniteSequencesModel} from "../src/lib/public-s1-finite-sequences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.2 · independent trials, stopped experiments and changing branches",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_prob_finite_sequences",21,[
    "12/125","3,36/125","98/125","32/125","13/125","2/125,12/125,32/125","46/125","117/125,71/125","2/125",
    "Exactly one success|At least one success","AA|ABB|BAA","20/27","5/9,4/9","4/9","2/9","3/5,1/3","1/5,3/5",
    "16/125","14/125",6,"12/25,2/25","14/25","1/5","4/5,12/25","2/5,0","1/5","2/5","37/125","7/27,5/9","1/2,1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0.096")&&ok(2,"3","72/250")&&ok(6,".016","0.096","0.256")&&ok(15,"6/27"));
  assert(!ok(1,"36/125")&&!ok(2,"1","12/125")&&!ok(3,"27/125")&&!ok(4,"40/125")&&!ok(5,"12/125"));
  assert(!ok(6,"32/125","12/125","2/125")&&!ok(7,"6/125")&&!ok(8,"117/125","59/125")&&!ok(9,"8/125"));
  assert(!ok(12,"4/9")&&!ok(13,"4/9","5/9")&&!ok(14,"4/27")&&!ok(15,"4/27"));
  assert(!ok(16,"1/5","1/5")&&!ok(17,"3/5","1/5")&&!ok(18,"1/5")&&!ok(19,"61/125")&&!ok(20,"3"));
  assert(!ok(21,"12/25","3/25")&&!ok(22,"4/5")&&!ok(23,"3/25")&&!ok(24,"3/5","9/25"));
  assert(!ok(25,"2/5","3/5")&&!ok(26,"3/25")&&!ok(27,"13/25"));
  assert(!ok(28,"72/125")&&!ok(29,"7/27","7/27")&&!ok(30,"1/6","1/6"));
});

test("Count full trials by equally likely draws and audit the terminal paths and reached branches",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-10);
  for(const name of Object.keys(s1FiniteSequencesLabs) as S1FiniteSequencesModel[]){
    const {fields,result}=s1FiniteSequencesLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=finiteSequencesTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.fixed||t.rates){
        let count=0;
        const freq=new Map<string,number>();
        for(let i=0;i<125;i++){
          const yes=[i%5,Math.floor(i/5)%5,Math.floor(i/25)].map((n,r)=>n<t.chances[r]);
          const n=yes.filter(Boolean).length,word=yes.map(b=>b?"S":"F").join("");
          if(t.rates?n===1:[word===t.paths[k].word,n===1,n>0,n===2,n>=2,n===0,n===3,yes[1]&&(yes[0]||yes[2])][c])count++;
          freq.set(word,(freq.get(word)??0)+1);
        }
        assert.equal(t.weight,count);
        t.paths.forEach(x=>assert.equal(x.weight,freq.get(x.word)));
        assert.equal(t.miss,freq.get("FFF"));
      }
      if(t.contest){
        let possible=0,good=0;
        for(let i=0;i<216;i++){
          const x=i%6<z,y=Math.floor(i/6)%6<z,r=Math.floor(i/36)<z;
          if(c===1&&!x||c===2&&x)continue;
          const win=Number(x)+Number(y)+Number(r)>=2;
          possible++;
          if([win,!win,x===y,x!==y,x!==win][k])good++;
        }
        assert.equal(t.numerator,good);
        assert.equal(t.denominator,possible);
        assert.equal(sum(t.endings.map(e=>e.value)),216);
        assert(t.endings.every(e=>e.word.length===2||e.word[0]!==e.word[1]));
      }
      if(t.keys){
        let left=1;
        t.tries.forEach(({first,bottom,by,branch},i)=>{
          const hit=left/(c?k:Math.max(k-i,1));
          if(i>=k&&!c)assert(branch<=0);
          else close(1/branch,hit/left);
          close(first/bottom,hit);
          left-=hit;
          close(by/bottom,1-left);
        });
      }
      if(t.adaptive){
        assert.equal(sum(t.leaves),25);
        const ss=z*k,sf=5*z-ss;
        assert.equal(t.second,ss+5*c-z*c);
        assert.equal(t.different,sf+5*c-z*c);
        assert.equal(t.leaves[0]*5===z*t.second,k===c);
      }
    }
  }
});
