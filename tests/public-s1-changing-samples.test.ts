import assert from "node:assert/strict";
import test from "node:test";
import {s1ChangingSamplesDeck as deck} from "../src/lib/public-s1-changing-samples-deck";
import {changingSamplesTrial,s1ChangingSamplesLabs,type S1ChangingSamplesModel} from "../src/lib/public-s1-changing-samples-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.5 · draws, sets, transfer identity and stopping at the second red",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_prob_changing_samples",21,[
    "1/2,2/7","2/7,4/7","6/7","3/50","Two reds are impossible.|The probability of different colours is 1/3.|A first red guarantees a second blue.",
    [84,30],"10/21","17/42",[180,504],6,"2/5,1/5","8/25","14/25,1/5","3/8","4/25","3/5,3/4","33/50","27/50","5/11","27/50",
    [2,6],"8/35","9/35","22/35","8/13","RR|RBBR|BBBRR","2/7","45/56","17/25,14/25","3/10,1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0.5","4/14")&&ok(8,"34/84")&&ok(14,".375")&&ok(30,"6/20",".5"));
  assert(!ok(1,"4/7","16/49")&&!ok(2,"2/7","2/7")&&!ok(3,"1/7")&&!ok(4,"0"));
  assert(!ok(6,"504","30")&&!ok(7,"40/504")&&!ok(8,"30/84")&&!ok(9,"30","504")&&!ok(10,"5"));
  assert(!ok(11,"1/4","1/4")&&!ok(12,"1/4")&&!ok(13,"14/25","14/25")&&!ok(14,"1/5")&&!ok(15,"8/25"));
  assert(!ok(16,"3/4","3/5")&&!ok(17,"3/5")&&!ok(18,"12/25")&&!ok(19,"3/10")&&!ok(20,"33/50"));
  assert(!ok(21,"2","7")&&!ok(22,"4/35")&&!ok(23,"22/35")&&!ok(24,"9/35")&&!ok(25,"8/35")&&!ok(27,"1/7"));
  assert(!ok(28,"11/56")&&!ok(29,"17/25","1/5")&&!ok(30,"1/2","3/10"));
});

test("Enumerate individual tokens, all return policies, triples and shuffled red positions",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  for(const name of Object.keys(s1ChangingSamplesLabs) as S1ChangingSamplesModel[]){
    const {fields,result}=s1ChangingSamplesLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=changingSamplesTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const red=(i:number)=>i<z;
      if(t.pair||t.selective){
        const weights=[0,0,0,0];
        for(let i=0;i<t.n;i++){
          const back=t.selective&&(c===3||c===(red(i)?1:2));
          const left=t.n-Number(!back);
          for(let j=0;j<t.n;j++)if(j!==i||back)weights[2*Number(!red(i))+Number(!red(j))]+=t.pair?1:t.den/(t.n*left);
        }
        if(t.pair){
          assert.deepEqual(weights,t.pairCounts);
          assert.equal(sum(weights),t.pairTotal);
          const [rr,rb,br,bb]=weights;
          assert.equal(t.fav,[rr,rb,br,bb,rb+br,rr+bb,t.pairTotal-bb][c]);
        }else{
          assert.deepEqual(weights,t.weighted);
          assert.equal(sum(weights),t.den);
          assert.equal(t.second,weights[0]+weights[2]);
          assert.equal(t.different,weights[1]+weights[2]);
        }
      }
      if(t.subset){
        const sets=[0,0,0,0];
        for(let i=0;i<t.n;i++)for(let j=i+1;j<t.n;j++)for(let m=j+1;m<t.n;m++)sets[[i,j,m].filter(red).length]++;
        assert.deepEqual(sets,t.ways);
        assert.equal(sum(sets),t.sets);
      }
      if(t.transfer){
        let reds=0,same=0,exact=0;
        for(let i=0;i<5;i++)for(let j=0;j<5;j++){
          const returned=j===4?red(i):j<k;
          reds+=Number(returned);
          same+=Number(red(i)===returned);
          exact+=Number(j===4);
        }
        assert.equal(t.onward,k+1-c);
        assert.equal(reds,t.back);
        assert.equal(same,t.restored);
        assert.equal(exact,5);
      }
      if(t.stop){
        const stops=[0,0,0,0,0,0];
        for(let bits=0;bits<2**t.n;bits++){
          const word=bits.toString(2).padStart(t.n,"0");
          if(word.split("1").length===z+1)stops[word.indexOf("1",word.indexOf("1")+1)-1]++;
        }
        assert.deepEqual(t.endings,stops);
        assert.equal(t.positions,sum(stops));
        assert.equal(t.exact,stops[c-2]);
        assert.equal(t.by,t.positions-sum(stops.slice(c-1)));
      }
    }
  }
});
