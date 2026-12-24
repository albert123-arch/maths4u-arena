import test from "node:test";
import assert from "node:assert/strict";
import {exclusiveDeck as deck} from "../src/lib/public-s7-mutually-exclusive-outcomes-deck";
import {checkLesson} from "./public-lesson-checks";
import {groupOdds,pairGrid,rankGame} from "../src/lib/public-s7-mutually-exclusive-outcomes-tools";

test("Distinguish disjoint, exhaustive and equally likely outcomes",()=>{
  checkLesson(deck,[
    "Odd and even|A 2 and a 5|Below 3 and above 4","12,1/4,1/3,5/12","3,3/10,7/10",[6,4,2],"5,1/4,3/4","2,1/3,2/3","12,1/3,2/3","1/3,1/6,1/2","1/2,1/2,0",[0,0.5,0.5],"2/3,1/3,1/2",
    "Raining and not raining|Wind above 20 and wind at most 20|Wind exactly 20 and wind above 20","Rain and wind overlap|Four cards show rain|Seven cards show wind","1/2,1/2,0","2/5,2/5,1/5","2/7,2/7,3/7","1/2,1/3,1/6","4,4/7,2/7,1/7","1/2,1/2,0","1/10,1/2,2/5","6,2/5,3/5",
    "4,5/12,1/4,1/3","0,1/4,1","1/3,2/3,0","1/2,1/3,1/6","120,5/12,1/3",[7,8,5],"1/2,3/8,1/8",[12,8,4],
    "3/8,1/3,9,8","2/5,2/5,0","1/3,1/3,2/3","1/3,1/2,1/6","5/7,2/7,1/7","5,5,1/3","1/2,1/2,3/4","1/5,1/10,1/10","1/4,4/13,13",[55,60,5],"Winning and drawing are mutually exclusive|The three probabilities add to one|Equal probabilities would need further evidence",
    "1/2,2/5,3/4",[6,3,5],"1/3,5/6,1/6","0,8/9,1/9",[0.7,0.3,0.85],"3/8,5/8",[110,20,10],[0.74,0.37,0.37],[10,8],"3/8,1/2,1/8","10,8,3/5","1/6,2/3,5/6","4,11/24,3/8",
    [0.4,0.68],"13/24,11/24",[0.5,0.25,0.5],[18,12,10],"10,1/10,9/10","45,45,9/20","19,18,81/100",[6,3,2,1],[20,7,10,3],[32,12,20],[12,18,15,12],[24,6,4,14],
    "12,2/3,1/3","6,6,1/2","11,2/11,9/11","8,2,4/5","Nine ranks are hidden|Only 12 can give a higher result|A lower result has probability 8/9",
    "1,1/6,2/3","4,1/4,3/4",[12,0,1]
  ],[1,12,22,30,41,54,66,71],[1,2,8,10,12,14,16,19,22,27,28,30,33,35,40,41,43,47,53,54,58,60,62,65,66,68,70,71,72,73],11);
});

test("All codes including leading zero, all packs and exact sector counts",()=>{
  for(let k=0;k<10;k++){
    const counts=[10,45,k+1,19,18];
    counts.forEach((n,i)=>assert.equal(pairGrid([i+1,k]).count,n));
  }
  for(let first=1;first<=13;first++)for(let run=1;run<=100;run++){
    const deal=rankGame([first,run,13]).seen;
    assert.equal(new Set(deal).size,13);
    assert.equal(deal[0],first);
    for(let step=1;step<=13;step++){
      const {face,hidden,lower,higher}=rankGame([first,run,step]);
      assert.deepEqual(hidden,deal.slice(step));
      assert.equal(lower,face-1-deal.slice(0,step).filter(n=>n<face).length);
      assert.equal(higher+lower,13-step);
    }
  }
  for(let a=1;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=20;c++){
    const g=groupOdds([a,b,c]);
    assert.equal(g.items.length,a+b+c);
    assert.equal(g.items.filter(t=>t==="B").length,b);
    const sum=g.odds.reduce((s,x)=>{const [n,d=1]=x.split("/").map(Number);return s+n/d;},0);
    assert.ok(Math.abs(sum-1)<1e-12);
  }
});
