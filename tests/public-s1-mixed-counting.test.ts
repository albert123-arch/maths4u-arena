import assert from "node:assert/strict";
import test from "node:test";
import {s1MixedCountingDeck as deck} from "../src/lib/public-s1-mixed-counting-deck";
import {mixedCountingTrial,s1MixedCountingLabs,type S1MixedCountingModel} from "../src/lib/public-s1-mixed-counting-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 5.5 · programmes, physical weights, conditional rows and paired members",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_count_mixed_counting",21,[
    [60,20],600,"2/5",100,[24,12],[3,6],"2/5,1/5","AA and AC are equally likely.","4,2/5","11/15",
    [240,2640],"10/11","1/6","8/15","3/7",120,20,[192,480,120],1,"8/63",
    "2/15","1/5","14/65","1/5","2/5","1/5",0,60,"5/6,3/4","3/17"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.4")&&ok(7,"6/15","0.2")&&ok(12,"2400/2640")&&ok(13,"240/1440")&&ok(30,"45/255"));
  assert(!ok(1,"60","60")&&!ok(2,"840")&&!ok(3,"4/7")&&!ok(4,"120")&&!ok(5,"24","24"));
  assert(!ok(6,"6","6")&&!ok(7,"1/5","2/5")&&!ok(9,"5","1/5")&&!ok(10,"3/5"));
  assert(!ok(11,"240","2880")&&!ok(12,"10/21")&&!ok(13,"1/11")&&!ok(14,"3/7")&&!ok(15,"2/5"));
  assert(!ok(16,"140")&&!ok(17,"10")&&!ok(18,"192","480","240")&&!ok(19,"0")&&!ok(20,"1/5"));
  assert(!ok(21,"1/5")&&!ok(22,"2/15")&&!ok(23,"1/5")&&!ok(24,"14/65")&&!ok(25,"1/5"));
  assert(!ok(26,"4/5")&&!ok(27,"1/4")&&!ok(28,"180")&&!ok(29,"3/4","5/6")&&!ok(30,"1/6"));
});

function selections(n:number,r:number,ordered=false){
  const rows:number[][]=[];
  function extend(group:number[],start:number){
    if(group.length===r){rows.push(group);return;}
    for(let i=start;i<n;i++)if(!group.includes(i))extend([...group,i],ordered?0:i+1);
  }
  extend([],0);
  return rows;
}
test("Enumerate physical pairs, conditional neighbour events and complete-pair tables",()=>{
  const cache=new Map<number,number[]>();
  for(const name of Object.keys(s1MixedCountingLabs) as S1MixedCountingModel[]){
    const {fields,result}=s1MixedCountingLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=mixedCountingTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.programme){
        const rows=selections(k,z,true).filter(r=>{
          const i=r.indexOf(0),end=i===0||i===z-1;
          return [i<=0,i<0||end,i!==0,end,true][c];
        });
        assert.equal(t.programmes,rows.length);
        assert.equal(t.withName,rows.filter(r=>r.includes(0)).length);
        continue;
      }
      assert(t.denominator>0&&t.numerator>=0&&t.numerator<=t.denominator);
      const [num,den=1]=t.fraction.split("/").map(Number);
      assert.equal(t.numerator*den,t.denominator*num);
      if(t.tiles){
        const bag="A".repeat(k)+"B".repeat(c)+"C";
        const words=selections(bag.length,2).map(([a,b])=>bag[a]+bag[b]);
        const hit=(s:string)=>z===5?s[0]!==s[1]:z===6?s.includes("A"):s===t.labels[z];
        assert.equal(t.physical,words.length);
        assert.equal(t.visible,new Set(words).size);
        assert.equal(t.weight,words.filter(hit).length);
        assert.equal(t.hits,new Set(words.filter(hit)).size);
      }else if(t.row){
        if(!cache.has(k)){
          const bins=[0,0,0,0];
          for(const r of selections(k,k,true)){
            const p=r.indexOf(1);
            bins[Number(Math.abs(r.indexOf(0)-p)===1)+2*Number(Math.abs(r.indexOf(2)-p)===1)]++;
          }
          cache.set(k,bins);
        }
        const expected=cache.get(k)!;
        assert.deepEqual(t.cases,expected);
        const counts=expected.map((n,i)=>[true,i>0,i%2===1,i<3][c]?n:0);
        assert.equal(t.denominator,counts.reduce((s,n)=>s+n,0));
        assert.equal(t.numerator,z<4?counts[z]:counts[1]+counts[2]+(z===5?counts[3]:0));
      }else{
        const all=selections(k*2,t.pairs?c:4);
        const groups=all.map(g=>({j:g.filter(x=>x%2===0&&g.includes(x+1)).length,q:g.filter(x=>x<2).length}));
        const keep=groups.filter(({j,q})=>t.pairs||[true,q>0,j>0,j===1,j===0][z]);
        assert.equal(t.denominator,keep.length);
        assert.equal(t.numerator,keep.filter(({j,q})=>t.pairs?j===z:q===c).length);
        if(t.marked)for(const cell of t.matrix.flat())assert.equal(cell.count,groups.filter(r=>r.q===cell.q&&r.j===cell.x).length);
        else assert.deepEqual(t.ways,[0,1,2].map(i=>groups.filter(r=>r.j===i).length));
      }
    }
  }
});
