import assert from "node:assert/strict";
import test from "node:test";
import {s1HistogramsDeck as deck} from "../src/lib/public-s1-histograms-deck";
import {histogramTrial,s1HistogramsLabs,type S1HistogramsModel} from "../src/lib/public-s1-histograms-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 1.3 · boundaries, printed scales, partial frequencies and grouped estimates",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_rep_histograms",21,[
    [9.5,15.5],[9.95,10.75,.8],"9.75 kg|11.74 kg",7,19,[4,3],"A is taller.|B contains seven more observations.",
    20,[2,.4],[26,2.6],[8,9,72],4,77,3,[4,1],36,24,36,"31/66",[24,42],5.5,"508,127/14",[.1,0],[6,8],3,
    "Number of observations|Midpoint estimate of the mean|Midpoint estimate of the standard deviation",3,[23.5,33.5,3.5],24,[30,18,6.2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"19/2","31/2")&&ok(19,"62/132")&&ok(22,"508","508/56")&&ok(30,"30","18","31/5"));
  assert(!ok(1,"10","15")&&!ok(2,"9.5","11.2","1.7")&&!ok(4,"8")&&!ok(5,"20"));
  assert(!ok(6,"16","18")&&!ok(8,"8")&&!ok(9,"2","2.5")&&!ok(10,"26","26"));
  assert(!ok(11,"4","3","12")&&!ok(12,"8")&&!ok(13,"42")&&!ok(14,"12")&&!ok(15,"4","4"));
  assert(!ok(16,"48")&&!ok(17,"12")&&!ok(18,"48")&&!ok(19,"31")&&!ok(20,"30","30"));
  assert(!ok(21,"4.5")&&!ok(22,"508","9")&&!ok(23,"0","0.1")&&!ok(24,"6","44")&&!ok(25,"9"));
  assert(!ok(27,"6")&&!ok(28,"24","33","3.5")&&!ok(29,"60")&&!ok(30,"6","18","6.2"));
});

test("Every half-step, class area, complement and grouped moment matches the data",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7);
  for(const model of Object.keys(s1HistogramsLabs) as S1HistogramsModel[]){
    const {fields,result}=s1HistogramsLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=histogramTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.round){
        near(t.hi-t.lo,c*t.unit);
        const rounded=Math.floor(t.actual/t.unit+.5000001)*t.unit;
        near(t.stored,rounded);
        assert.equal(t.inside,rounded>=10-1e-8&&rounded<=t.last+1e-8);
      }else if(t.scale){
        assert.equal(t.count,(c*n)*(2*k));
      }else{
        near(t.bars.reduce((s,g)=>s+g.w*g.d,0),t.total);
        for(const [i,g] of t.bars.entries()){
          assert(g.w>0&&g.d<=t.cap);
          if(i)assert.equal(t.bars[i-1].b,g.a);
        }
        if(t.stretch)near(t.bars[1].d*n,4*k+c);
        if(t.cut){
          const units=t.bars.flatMap(g=>Array(g.w).fill(g.d));
          near(t.area,(c?units.slice(n):units.slice(0,n)).reduce((s,d)=>s+d,0));
          near(t.area+histogramTrial(model,[n,k,1-c,0]).area,t.total);
        }
        if(t.mean){
          for(const raw of [false,true]){
            const vals=t.bars.flatMap(g=>Array<number>(g.n).fill(g.a+g.w*(raw?n/10:.5)));
            const avg=vals.reduce((s,x)=>s+x)/vals.length;
            const sd=Math.sqrt(vals.reduce((s,x)=>s+(x-avg)**2,0)/vals.length);
            near(t.measure(raw?t.raw:t.midpoint),c?sd:avg);
          }
        }
      }
    }
  }
});
