import assert from "node:assert/strict";
import test from "node:test";
import {s1BoxPlotsDeck as deck} from "../src/lib/public-s1-box-plots-deck";
import {boxStats,boxTrial,s1BoxPlotsLabs,type S1BoxPlotsModel} from "../src/lib/public-s1-box-plots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 1.5 · full and modified plots, strict fences and what remains unknown",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_rep_boxplots",21,[
    [10,14,18,22,30],[12.5,17.5,22],[8,13],[8,28],[2,5.5],[2,34],"9|27",29,[-6,18],20,
    [5,32],[5,19,32],[8,31],[34,0],12,2,[8,6],"A has the smaller range.|B has the smaller IQR.",[2,6],[48,15],
    "4/7","Median|IQR|Range",[10,16],"The range is 15.|The middle box has width 8.",20,"The displayed landmarks are symmetric.",
    "Check the context and record the unusual value.",[28,35,19],[3,4],[16,12]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"25/2","35/2","22")&&ok(5,"2","11/2")&&ok(9,"-6","18")&&ok(21,"8/14"));
  assert(!ok(1,"10","17","18","20","30")&&!ok(2,"13","17","21")&&!ok(3,"5","32")&&!ok(4,"28","8"));
  assert(!ok(5,"13","27")&&!ok(6,"6","30")&&!ok(8,"28")&&!ok(9,"0","18")&&!ok(10,"8"));
  assert(!ok(11,"5","19")&&!ok(12,"4","28","32")&&!ok(13,"10","26")&&!ok(14,"22","1")&&!ok(15,"2"));
  assert(!ok(16,"-2")&&!ok(17,"20","27")&&!ok(19,"2","8")&&!ok(20,".8",".25"));
  assert(!ok(21,"4")&&!ok(23,"11","15")&&!ok(25,"50")&&!ok(28,"28","35","28")&&!ok(29,"3","-4")&&!ok(30,"16","26"));
  const ties=boxStats([5,5,5,5,5,5,6]);
  assert.equal(ties.iqr,0);
  assert.deepEqual(ties.outliers,[6]);
});

test("The fences are strict, whiskers are observations and hidden changes keep all five landmarks",()=>{
  for(const model of Object.keys(s1BoxPlotsLabs) as S1BoxPlotsModel[]){
    const {fields,result}=s1BoxPlotsLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=boxTrial(model,v),{A,B}=t;
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(const g of [A,B]){
        const [min,u,m,w,max]=g.five;
        assert(min<=u&&u<=m&&m<=w&&w<=max);
        assert.equal(g.iqr,w-u);
        assert.equal(g.l,(5*u-3*w)/2);
        assert.equal(g.r,(5*w-3*u)/2);
        assert(!g.outside(g.l)&&!g.outside(g.r));
        assert.deepEqual(g.outliers,g.data.filter(x=>x<g.l||x>g.r));
      }
      if(t.probe)assert.equal(t.status==="Outlier",n<A.l||n>A.r);
      if(t.rule){
        const obs=A.data.filter(x=>!c||x>=A.l&&x<=A.r);
        assert.deepEqual(t.ends,[Math.min(...obs),Math.max(...obs)]);
      }
      if(t.hidden){
        assert.deepEqual(A.five,B.five);
        assert(Math.abs(7*(B.mean-A.mean)-(n-1))<1e-8);
      }
      if(t.compare){
        const ref=boxTrial(model,[0,k,c,0]);
        assert.equal(t.measure(B)-t.measure(ref.B),c===0?n:0);
      }
    }
  }
});
