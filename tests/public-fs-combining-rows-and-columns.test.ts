import assert from "node:assert/strict";
import test from "node:test";
import {fsChiMergingDeck as deck} from "../src/lib/public-fs-combining-rows-and-columns-deck";
import {mergingTrial,fsChiMergingLabs,type FSChiMergingModel} from "../src/lib/public-fs-combining-rows-and-columns-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.8 · Combining rows and columns",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_merging",21,[
    2,"Join middle and high in every row",[16,24],20,0,[4.8,3.2],[29,11],32,"125/32",
    "Reject independence for the grouped ages at 5%",5,[4,4],34,[34,26,26,34],[2,1],
    "Join desk and phone in every client group",4,30,"25/6",
    "Whether the desk and phone choices differ by client status within staff bookings",
    4,[25,35,30],[20,30],"Only the two-by-two test","5/6",
    "The chosen analysis depends on which result looks significant",0,[24,36,30],6,
    "There is evidence of association between branch and first or repeat status"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"24/5","16/5")&&ok(9,"3.90625")&&ok(14,"34","26","26","34")&&ok(25,"10/12"));
  assert(!ok(1,"1")&&!ok(3,"24","16")&&!ok(11,"6")&&!ok(15,"1","2")&&!ok(27,"1")&&!ok(29,"5.991"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 3.8 · merge entire rows and columns and recompute all expected counts at each step",()=>{
  for(const key of Object.keys(fsChiMergingLabs) as FSChiMergingModel[]){
    const lab=fsChiMergingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=mergingTrial(key,[i,j,2]),{chart:g,report}=trial;
      const {X,Y,trace,fill}=graphScale(g),{curves:c,shades:s=[],marks:m=[]}=g;
      assert.equal(lab.result([i,j,2]),report);
      katex.renderToString(trial.formula,{strict:"error",throwOnError:true});
      for(const q of [...c,...s]){
        assert(q.lo<=q.hi&&X(q.lo)>=71.999&&X(q.hi)<=396.001);
        for(let k=0;k<=16;k++){
          const x=q.lo+(q.hi-q.lo)*k/16;
          const y=Y(q.value(x));
          assert(y>=62.999&&y<=274.001,key+" "+i+" "+j+" @"+x+" "+y);
        }
        assert.doesNotMatch(trace(q),/NaN|Infinity/);
      }
      for(const b of s)assert.doesNotMatch(fill(b),/NaN|Infinity/);
      for(const p of m)assert(X(p.x)>=71.999&&X(p.x)<=396.001&&Y(p.y)>=62.999&&Y(p.y)<=274.001);
      if(trial.table?.caption.startsWith("Observed /")){
        const table=trial.table,r=table.rows.length-1,w=table.head.length-2;
        const o=table.rows.slice(0,r).map(row=>row.slice(1,-1).map(v=>Number(v.split(" / ")[0])));
        const rows=o.map(row=>row.reduce((a,b)=>a+b)),cols=o[0].map((_,k)=>o.reduce((a,b)=>a+b[k],0)),N=rows.reduce((a,b)=>a+b);
        assert.equal(m.length,0);assert.equal(c.length,2*r*w);assert.equal(s.length,c.length);
        assert.deepEqual(table.rows.at(-1)!.slice(1).map(Number),[...cols,N]);
        let delta=-N,small=0;
        for(let u=0;u<r;u++){
          assert.equal(Number(table.rows[u].at(-1)),rows[u]);
          for(let v=0;v<w;v++){
            const k=u*w+v,E=rows[u]*cols[v]/N,x=o[u][v];
            if(E<5)small++;
            near(c[2*k].value(k+1),x);near(c[2*k+1].value(k+1),E);
            near(area(s[2*k]),.35*x);near(area(s[2*k+1]),.35*E);
            near(Number(table.rows[u][v+1].split(" / ")[1]),E,.000501);
            delta+=N*x*x/(rows[u]*cols[v]);
          }
        }
        if(small){
          assert(report.includes("Expected cells below 5 = "+small));
          assert(!report.includes("χ² = "));
        }else{
          assert(report.includes("df = "+(r-1)*(w-1)+"."));
          near(Number(report.match(/χ² = (\d+(?:\.\d+)?)/)?.[1]),delta,.000051);
        }
      }
      assert(trial.table);
      const rows=trial.table.rows,n=Number(rows.at(-1)!.at(-1));
      if(key==="fsJoinScores"){
        assert.equal(n,100);assert.equal(rows[0][2],j?"16 / 20":(16-i)+" / 16");
        if(j)assert(report.includes("χ² = 2.6667"));
      }
      if(key==="fsJoinAges"){
        assert.equal(n,120);assert.equal(rows[0][1],j?(24+i)+" / 24":"6 / 4.8");
        assert.equal(report.includes("Reject H₀"),!!j&&i>=5);
      }
      if(key==="fsTwoMerges"){
        assert.equal(n,120);assert.equal(rows.length,j?3:4);
        if(j===2)assert.equal(rows[0][1],(30+i)+" / 30");
        else assert(report.includes("below 5 = "+(j?2:5)));
        assert.equal(report.includes("Reject H₀"),j===2&&i>=6);
      }
      if(key==="fsMeaningfulMerge"){
        assert.equal(n,100);assert.equal(rows[0][2],j?(20-i)+" / 20":(18-i)+" / 16");
        assert.equal(report.includes("Reject H₀"),!!j&&i>=5);
      }
      if(key==="fsNewRows"){
        assert.equal(n,150);assert.equal(rows[1][2],j?(30+i)+" / 30":(24+i)+" / 26");
        assert.equal(report.includes("Reject H₀"),!!j&&i>=6);
      }
    }
  }
});
