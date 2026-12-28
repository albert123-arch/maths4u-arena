import assert from "node:assert/strict";
import test from "node:test";
import {s1DistinctArrangementsDeck as deck} from "../src/lib/public-s1-distinct-arrangements-deck";
import {distinctArrangementsTrial,s1DistinctArrangementsLabs,type S1DistinctArrangementsModel} from "../src/lib/public-s1-distinct-arrangements-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.1 · distinguish cases, orders, exact gaps and blocks",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_count_distinct_arrangements",21,[
    [12,4,16],6,6,"3 × 5 + 4 × 2",48,60,720,[210,35],[1296,360],
    "Both counts are 120.|Every four-card row has one full extension.|There is one empty arrangement.",
    48,[60,96],420,144,96,240,480,960,2400,96,360,240,120,48,720,120,10080,312,1200,120
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"24/2","4","16")&&ok(13,"840/2")&&ok(29,"2400/2"));
  assert(!ok(1,"12","4","48")&&!ok(2,"18")&&!ok(3,"40")&&!ok(5,"16"));
  assert(!ok(6,"10")&&!ok(7,"36")&&!ok(8,"35","210")&&!ok(9,"360","1296"));
  assert(!ok(11,"60")&&!ok(12,"60","120")&&!ok(13,"480")&&!ok(14,"156")&&!ok(15,"108"));
  assert(!ok(16,"120")&&!ok(17,"240")&&!ok(18,"1200")&&!ok(19,"960")&&!ok(20,"192"));
  assert(!ok(21,"120")&&!ok(22,"180")&&!ok(23,"24")&&!ok(24,"240"));
  assert(!ok(25,"840")&&!ok(26,"240")&&!ok(27,"20160")&&!ok(28,"156")&&!ok(29,"2400")&&!ok(30,"48"));
});

function rows(n:number,r:number){
  const result:number[][]=[];
  function extend(row:number[]){
    if(row.length===r){result.push(row);return;}
    for(let i=0;i<n;i++)if(!row.includes(i))extend([...row,i]);
  }
  extend([]);
  return result;
}

test("Enumerate permitted digit strings, ordered stages, seat distances and all orders of a named trio",()=>{
  const saved=new Map<string,number[][]>();
  const list=(n:number,r=n)=>{
    const key=n+":"+r;
    if(!saved.has(key))saved.set(key,rows(n,r));
    return saved.get(key)!;
  };
  for(const name of Object.keys(s1DistinctArrangementsLabs) as S1DistinctArrangementsModel[]){
    const {fields,result}=s1DistinctArrangementsLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=distinctArrangementsTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.branches){
        const counts=Array.from({length:k+c},(_,i)=>i<k?z:2);
        assert.equal(counts.reduce((s,x)=>s+x,0),t.west+t.east);
      }
      if(t.slots){
        const all=list(k,z);
        assert.equal(t.slotCount,c===1?Array(z).fill(k).reduce((n,x)=>n*x,1):c===2?
          all.filter(r=>r.every((x,i)=>i===0||x>r[i-1])).length:all.length);
      }
      if(t.digits){
        const actual=list(k,z).filter(r=>r[0]!==0&&(c===0||r[z-1]%2===Number(c===2))&&(c!==3||r[0]>=3));
        assert.equal(actual.length,t.digitCount);
        assert.equal(actual.filter(r=>r[z-1]===0).length,t.zero*t.middle);
      }
      if(t.distance){
        const actual=list(k).filter(r=>{
          const d=r.indexOf(1)-r.indexOf(0),between=Math.abs(d)-1;
          return (c%2===0||d>0)&&(c<2?between===z:between>=z);
        });
        assert.equal(actual.length,t.pairCount);
      }
      if(t.relative){
        const actual=list(k).filter(r=>{
          const x=r.indexOf(0),y=r.indexOf(1),z=r.indexOf(2);
          if(c===6)return Math.abs(y-z)===1&&x<Math.min(y,z);
          if(c>=3&&Math.max(x,y,z)-Math.min(x,y,z)!==2)return false;
          return x<y&&(c%3===0||x<z)&&(c%3!==2||y<z);
        });
        assert.equal(actual.length,t.relativeCount);
        assert.equal(t.matches(t.word),actual.some(r=>r.filter(x=>x<3).map(x=>"ABC"[x]).join("")===t.word));
      }
    }
  }
});
