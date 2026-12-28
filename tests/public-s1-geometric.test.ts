import assert from "node:assert/strict";
import test from "node:test";
import {s1GeometricDeck as deck} from "../src/lib/public-s1-geometric-deck";
import {geometricTrial,s1GeometricLabs,type S1GeometricModel} from "../src/lib/public-s1-geometric-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 7.4 · first success, complementary tails, restart and final mass",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_bg_geometric",21,[
    "3,8/81","2/5","5,81/1024","1/16,1/4","Rolls through the first six on independent fair rolls|Independent calls through the first answer at fixed chance 0.3",
    "16/81","8/27","544/625","7/32","38/81",[4,7],"7/16","8/27","3/2","8/81",
    "2/5,5/2","4/5,1/25","3/5",[4,5],"1/5","4/9,4/27","1/3,2/9,4/9","19/9","15/8,15","27/125,98/125",
    "4/19","1,3/4","9/64,9/16","13/2","9/25,49/25"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"3","16/162")&&ok(8,"0.8704")&&ok(16,".4","2.5")&&ok(22,"9/27","6/27","12/27")&&ok(30,".36","1.96"));
  assert(!ok(1,"4","8/81")&&!ok(2,"3/5")&&!ok(3,"4","27/256")&&!ok(4,"1/4","1/4"));
  assert(!ok(6,"8/27")&&!ok(7,"16/81")&&!ok(8,"2882/3125")&&!ok(9,"3/32")&&!ok(10,"46/81"));
  assert(!ok(11,"4","4")&&!ok(12,"9/16")&&!ok(13,"256/6561")&&!ok(14,"5/2")&&!ok(15,"32/729"));
  assert(!ok(16,"3/5","5/3")&&!ok(17,"4/5","4/5")&&!ok(18,"2/5")&&!ok(19,"4","4")&&!ok(20,"4/5"));
  assert(!ok(21,"4/27","4/27")&&!ok(22,"1/3","2/9","4/27")&&!ok(23,"3")&&!ok(24,"2","16")&&!ok(25,"9/25","16/25"));
  assert(!ok(26,"4/27")&&!ok(27,"4","3/4")&&!ok(28,"9/16","9/16")&&!ok(29,"5/2")&&!ok(30,"18/125","5/2"));
});

test("Rebuild the waiting table from remaining mass and check all five controls",()=>{
  const value=(s:string)=>{const [a,b=1]=s.split("/").map(Number);return a/b;};
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const key of Object.keys(s1GeometricLabs) as S1GeometricModel[]){
    const {fields,result}=s1GeometricLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=geometricTrial(key,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const a=t.a/t.b,weights:number[]=[],visits:number[]=[];
      let left=1;
      for(let r=1;r<=t.horizon;r++){
        visits.push(left);
        const mass=left*a;
        weights.push(mass);left-=mass;
        near(value(t.at(r)),mass);
        near(value(t.beyond(r)),left);
        near(value(t.by(r)),1-left);
        near(t.row[r-1]/t.den,mass);
      }
      near(left,t.last/t.den);
      near(value(t.mean),1+(1-a)*value(t.mean));
      if(t.reset)near(value(t.totalMean)-i,1/a);
      if(t.ratio){
        near(weights[k]/weights[k-1],1-a);
        assert.equal(t.report.includes("Matches."),i===j);
      }
      if(t.cap){
        const used=[...weights];used[i-1]+=left;
        near(used[i-1],visits[i-1]);
        used.forEach((w,r)=>near(w,t.capped[r]/t.den));
        near(value(t.cappedMean),visits.reduce((a,b)=>a+b));
      }
      if(t.tail){
        const masses=[...weights,left];
        let selected=0;
        masses.forEach((w,n)=>{
          const r=n+1,accept=[r>i,r>=i,r<=i,r<i][k];
          assert.equal(t.selected(r),accept);
          if(accept)selected+=w;
        });
        near(selected,value(k<2?t.beyond(t.x):t.by(t.x)));
      }
    }
  }
});
