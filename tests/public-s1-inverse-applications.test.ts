import assert from "node:assert/strict";
import test from "node:test";
import {s1InverseApplicationsDeck as deck} from "../src/lib/public-s1-inverse-applications-deck";
import {inverseApplicationsTrial,s1InverseApplicationsLabs,type S1InverseApplicationsModel} from "../src/lib/public-s1-inverse-applications-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 6.5 · missing scores, reordered weights, fair fees and decision criteria",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_dist_inverse_applications",21,[
    4,"6,96/5","156/25","26/5","2.6|4.1",[-4,0,4],"3/10,1/2,1/5","-2/5,196/25",[1,4,0],"38/5,441/25",
    [-3,0,6],"27/10,-3/10","1/5,1/2","0,3/10",12,[0,0],[1,12],"3/4,1/4",
    "Both have mean zero.|A has smaller variance.|B has a lower chance of loss.",[1,0],
    "9/5,4/5","3/10,4/5","11/5,3/5","3/10","1/2,3","1/2","3/10,0","8,3/10","7/10,1/2",[1,9,8]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6","19.2")&&ok(4,"5.2")&&ok(8,"-0.4","7.84")&&ok(12,"2.7","-0.3")&&ok(22,".3",".8"));
  assert(!ok(1,"2")&&!ok(2,"6","6.24")&&!ok(3,"19.2")&&!ok(4,"5"));
  assert(!ok(6,"4","0","-4")&&!ok(7,".2",".5",".3")&&!ok(8,".4","8")&&!ok(9,"3","4","0")&&!ok(10,"7.6","75.4"));
  assert(!ok(11,"0","0","6")&&!ok(12,"3","2.7")&&!ok(13,"1/2","1/2")&&!ok(14,"0","1/2")&&!ok(15,"4"));
  assert(!ok(16,"6","6")&&!ok(17,"1","36")&&!ok(18,"1/4","3/4")&&!ok(20,"1","1/2"));
  assert(!ok(21,"2","1/5")&&!ok(22,"4/5","3/10")&&!ok(23,"2.2","2/5")&&!ok(24,"1/2")&&!ok(25,"0","3"));
  assert(!ok(26,"1/10")&&!ok(27,"3/10","1/2")&&!ok(28,"8","7/10")&&!ok(29,"2.7","1/2")&&!ok(30,"1","10","9"));
});

test("Rebuild payouts and transformed scores from individual tickets and check exact threshold events",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  const expand=(xs:number[],ws:number[])=>xs.flatMap((x,i)=>Array<number>(ws[i]).fill(x));
  for(const name of Object.keys(s1InverseApplicationsLabs) as S1InverseApplicationsModel[]){
    const {fields,result}=s1InverseApplicationsLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=inverseApplicationsTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const raw=expand(t.base,t.weights),mean=sum(raw)/raw.length;
      assert.deepEqual(expand(t.values,t.counts),raw.toSorted((a,b)=>a-b));
      assert.equal(t.m.first,sum(raw));
      assert(Math.abs(t.m.spread/raw.length**2-sum(raw.map(x=>(x-mean)**2))/raw.length)<1e-9);
      if(t.solve){
        const can=Array.from({length:25},(_,i)=>i+3).some(x=>2*t.table[1]+x*t.table[2]===t.target);
        assert.equal(t.possible,can);
      }
      if(t.transform){
        const xs=expand(t.source,[2,5,3]);
        assert.equal(sum(xs)*z+10*k,t.m.first);
        assert.equal(t.values.length,z===0?1:3);
        assert.equal(t.m.spread,(10*sum(xs.map(x=>x*x))-sum(xs)**2)*z*z);
      }
      if(t.entry){
        assert.equal(t.gross.first-10*t.fee,t.m.first);
        assert.equal(t.gross.spread,t.m.spread);
        assert.equal(t.loss,raw.filter(x=>x<0).length);
        assert.equal(t.gain,raw.filter(x=>x>0).length);
      }
      if(t.compare)for(const g of [t.left,t.right]){
        const outcomes=expand(g.net,g.weights);
        assert.equal(g.losses,outcomes.filter(x=>x<0).length);
        const mean=sum(outcomes)/4;
        assert.equal(g.m.spread,4*sum(outcomes.map(x=>(x-mean)**2)));
      }
      if(t.threshold)assert.equal(t.kept,raw.filter(x=>[x>mean,x>=mean,x<mean,x===mean][c]).length);
    }
  }
});
