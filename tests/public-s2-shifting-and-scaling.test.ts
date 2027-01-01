import assert from "node:assert/strict";
import test from "node:test";
import {s2ShiftScaleDeck as deck} from "../src/lib/public-s2-shifting-and-scaling-deck";
import {shiftTrial,s2ShiftScaleLabs,type S2ShiftScaleModel} from "../src/lib/public-s2-shifting-and-scaling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 2.1 · Shifting and scaling a random variable",()=>{
  checkAdvancedHour(deck,"s2","shifting-and-scaling",21,[
    17,11,"-17/2","~Y-E(Y)~","0,16",20,-3,11,3,"4,0",80,6,"7/4",5,"~Y=8-X~",
    5,"-5,4",25,21,"It cannot be recovered from Y","3,11","-3,29",2,"1/4,-3",
    "No, the output remains constant","-3,81","3/2,18","5/2",75,"2,36"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"-8.5")&&ok(13,"1.75")&&ok(24,"0.25","-3")&&ok(28,"2.5"));
  assert(!ok(2,"5")&&!ok(5,"16","0")&&!ok(11,"20")&&!ok(12,"-6")&&!ok(21,"-3","29"));
  assert(!ok(22,"3","11")&&!ok(27,"1.5","-18"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 2.1 · move two equally likely outcomes and calibrate both directions",()=>{
  for(const key of Object.keys(s2ShiftScaleLabs) as S2ShiftScaleModel[]){
    const lab=s2ShiftScaleLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=shiftTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=shiftTrial(key,[h,i,j,2]);
        const mean=(t.y[0]+t.y[1])/2;
        const variance=(t.y[0]**2+t.y[1]**2)/2-mean**2;
        close(mean,t.mean);close(variance,t.variance);close(Math.sqrt(variance),t.sd);
        close((t.x[0]+t.x[1])/2,t.centre);
        close((t.x[1]-t.x[0])/2,t.width);
        for(const [index,v] of t.y.entries())close(v,t.x[index]*t.a+t.b);
        if(t.kind==="shift")close(t.sd,t.width);
        if(t.kind==="scale")assert.equal(Math.sign(t.y[1]-t.y[0]),Math.sign(t.a));
        if(t.kind==="spread")close(t.series[h],j?t.sd:t.variance);
        if(t.kind==="reverse"){close(t.mean,14);close(t.sd,j?4:6)}
        if(t.kind==="design"){
          close(t.mean,i?20:10);close(t.series[h],t.sd);
          assert.equal(t.sd===t.target,Math.abs(h-8)===(j?6:4));
        }
      }
    }
  }

});
