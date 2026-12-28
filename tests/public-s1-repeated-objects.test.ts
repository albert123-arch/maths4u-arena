import assert from "node:assert/strict";
import test from "node:test";
import {s1RepeatedObjectsDeck as deck} from "../src/lib/public-s1-repeated-objects-deck";
import {repeatedObjectsTrial,s1RepeatedObjectsLabs,type S1RepeatedObjectsModel} from "../src/lib/public-s1-repeated-objects-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.2 · count visible strings, runs, pair events and overlaps",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_count_repeated_objects",21,[
    420,180,60,120,144,60,72,84,72,1920,240,72,[240,1440],1200,[6,0],
    480,[120,480,240],720,[5400,1800],1440,48,432,384,288,216,240,[480,240],180,144,2400
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"5040/12")&&ok(7,"144/2")&&ok(13,"480/2","2880/2"));
  const mistakes=[5040,60,120,60,2520,120,96,60,36,2400,480,240,0,2400,0,
    600,0,1440,0,720,96,480,432,240,240,216,0,30,72,2640];
  mistakes.forEach((x,i)=>{if(x)assert(!ok(i+1,String(x)));});
  assert(!ok(13,"240","240")&&!ok(15,"6","6")&&!ok(17,"120","600","240"));
  assert(!ok(19,"3600","1800")&&!ok(27,"480","480"));
});

function eachRow(tiles:string,visit:(s:string)=>void,row=""){
  if(!tiles.length){visit(row);return;}
  for(const x of new Set(tiles))eachRow(tiles.replace(x,""),visit,row+x);
}
function occupancies(g:number,m:number,visit:(row:number[])=>void,row:number[]=[]){
  if(g===0){if(m===0)visit(row);return;}
  for(let i=0;i<=m;i++)occupancies(g-1,m-i,visit,[...row,i]);
}
const fac=(n:number):number=>n<2?1:n*fac(n-1);

test("Enumerate strings, gap occupancies and pair conditions independently of the displayed formulas",()=>{
  const cache=new Map<string,number[]>();
  for(const model of Object.keys(s1RepeatedObjectsLabs) as S1RepeatedObjectsModel[]){
    const {fields,result}=s1RepeatedObjectsLabs[model],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=repeatedObjectsTrial(model,v);
      assert.equal(result(v),t.report);
      if(t.shared&&z===2)assert.equal(t.report,"Each event "+t.hits+". Both "+t.overlap+".");
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.visible){
        let n=0;
        eachRow("A".repeat(z)+"B".repeat(k)+"CD",s=>{
          if(c!==0&&s[0]!=="A"||c>=2&&s.at(-1)!==(c===2?"A":"B"))return;
          n++;
        });
        assert.equal(t.patterns,n);
        assert.equal(t.feasible,n>0);
        if(n)assert.equal(t.example.length,z+k+2);
      }
      if(t.pairs||t.shared){
        const key=model+k+c;
        if(!cache.has(key)){
          const freq=[0,0,0,0];
          const tiles=t.pairs?["AABB","ACBB","ACBD"][c]+"WXYZ".slice(0,k):"ABCDEFGH".slice(0,k);
          eachRow(tiles,r=>{
            const x=t.pairs?(c?/AC|CA/:/AA/).test(r):(c?/AB/:/AB|BA/).test(r);
            const y=t.pairs?(c===2?/BD|DB/:/BB/).test(r):[/BC|CB/,/BC/,/CB/][c].test(r);
            freq[Number(x)+2*Number(y)]++;
          });
          cache.set(key,freq);
        }
        const [none,x,y,xy]=cache.get(key)!;
        if(t.pairs){
          assert.deepEqual(t.parts,[none,x,y,xy]);
          assert.equal(t.pairCount,[none,x,y,xy,x+y+xy,x+y,x+xy][z]);
        }else assert.equal(t.joined,[none,x+y,xy,x+y+xy][z]);
      }
      if(t.gaps||t.runs){
        let count=0;
        occupancies(k+1,t.m,row=>{
          if(t.gaps&&(c===1||c===4)&&row[k]||t.runs&&c%2&&row[k])return;
          if(t.gaps&&[1,2,4].includes(c)&&row[0]||t.runs&&c%2&&row[0])return;
          if(t.gaps?row.every(n=>n<=1):row.filter(Boolean).length===z)count++;
        });
        assert.equal(t.gapCount,count*fac(k)*(t.gaps&&c>=3?fac(z):1));
        if(count){
          assert.equal(t.layout.reduce((s,x)=>s+x,0),t.m);
          assert.equal(t.layout.filter(Boolean).length,z);
        }
      }
    }
  }
});
