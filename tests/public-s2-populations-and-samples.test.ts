import assert from "node:assert/strict";
import test from "node:test";
import {s2PopulationsDeck as deck} from "../src/lib/public-s2-populations-and-samples-deck";
import {populationTrial,s2PopulationsLabs,type S2PopulationsModel} from "../src/lib/public-s2-populations-and-samples-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.1 · Populations, samples and randomness",()=>{
  checkAdvancedHour(deck,"s2","populations-and-samples",21,[
    "Every science book on the shelves today","1/6",9,300,"A census",3,"7,19",7,2,"6/25",
    "1/6",0,"4/9","2/25","Update the list to include each current resident once",
    17,"The mean of all 900 orders",0,4,"Different units can be drawn by chance",
    28,"1/4",0,"1/28","1/4","1/7","All distinct unordered pairs must be equally likely","3/4",16,"1/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"7","19")&&ok(11,"4/24")&&ok(18,"0"));
  assert(!ok(7,"19","7")&&!ok(3,"27")&&!ok(26,"1/8"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.1 · check draws, rejected labels, missing units and possible pairs",()=>{
  for(const key of Object.keys(s2PopulationsLabs) as S2PopulationsModel[]){
    const lab=s2PopulationsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=populationTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const pairs=new Set<string>();
      for(let h=0;h<=16;h++){
        const t=populationTrial(key,[h,i,j,2]),u=new Set(t.picks);
        assert(t.picks.every(v=>v>=1&&v<=t.N&&!t.excluded.includes(v)));
        if(t.kind!=="stream"||!j)assert.equal(u.size,t.picks.length);
        if(t.kind==="stream"){
          const inRange=t.digits.slice(0,h+1).filter(v=>v>=1&&v<=t.N);
          assert.deepEqual(t.picks,j?inRange:Array.from(new Set(inRange)));
        }else if(t.kind==="size"){
          const final=populationTrial(key,[16,i,j,2]);
          assert.deepEqual(t.picks,final.picks.slice(0,h+1));
          close(Number(t.rows[3][1]),Number(((h+1)/t.N).toFixed(3)));
        }else if(t.kind==="frame"){
          assert.equal(t.M,i?18:24);assert.equal(t.picks.length,j?8:4);
          assert.equal(t.rows[4][1],i?"0":t.rows[3][1]);
        }else if(t.kind==="mean"){
          close(t.pop,j?22:22.5);
          close(t.estimate,t.picks.map(v=>Number(t.labels[v-1])).reduce((a,b)=>a+b)/t.picks.length);
          assert.equal(t.picks.length,i?12:4);
        }else{
          pairs.add(t.picks.join(","));
          assert.equal(t.pairable,!i||!!j);
          if(i)assert.equal(t.picks[1]-t.picks[0],j?1:4);
        }
      }
      if(d.kind==="pairs"&&i){
        assert.equal(pairs.size,4);assert.equal(pairs.has("1,2"),!!j);
      }
    }
  }

});
