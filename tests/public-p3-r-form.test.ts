import assert from "node:assert/strict";
import test from "node:test";
import {p3RFormDeck as deck} from "../src/lib/public-p3-r-form-deck";
import {rFormTrial,p3RFormLabs,type P3RFormModel} from "../src/lib/public-p3-r-form-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 3.4 · phase conventions, full and restricted ranges, admissible crossings",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_trig_r_form",21,[
    5,"12/5","36.87","II",[8,45],"3/4","4/5,3/5",[2,30],90,"126.87",
    [-3,7],4,[3,6],"36.87",[5,180],"4.964",[3,5],[-4,3],-5,2,
    0,[135,315],[0,90],[75,195],"73.74",0,"1/3","13,5/12",4,315
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2.4")&&ok(7,".8",".6")&&ok(11,"-3","7")&&ok(24,"195","75")&&ok(28,"13","10/24"));
  assert(!ok(1,"7")&&!ok(2,"5/12")&&!ok(3,"36.9")&&!ok(5,"45","8")&&!ok(6,"4/3"));
  assert(!ok(7,"4/5","-3/5")&&!ok(8,"2","60")&&!ok(9,"180")&&!ok(10,"-53.13")&&!ok(11,"7","-3"));
  assert(!ok(12,"13")&&!ok(13,"3","-6")&&!ok(14,"53.13")&&!ok(15,"5","360")&&!ok(16,"5.000"));
  assert(!ok(17,"-5","5")&&!ok(18,"-5","3")&&!ok(19,"-4")&&!ok(20,"4")&&!ok(21,"2"));
  assert(!ok(22,"45","225")&&!ok(23,"360","90")&&!ok(24,"30","150")&&!ok(25,"73.7")&&!ok(26,"1"));
  assert(!ok(27,"1/6")&&!ok(28,"13","-5/12")&&!ok(29,"5")&&!ok(30,"270"));
});

test("9709 P3 3.4 · both phases, all height windows and level solutions agree with original sums",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(p3RFormLabs) as P3RFormModel[]){
    const {fields,result}=p3RFormLabs[key];
    function check(values:number[]){
      if(values.length<fields.length-1){
        const [,lo,hi,inc]=fields[values.length];
        for(let n=lo;n<=hi;n+=inc)check([...values,n]);
        return;
      }
      const seed=[...values,2],t=rFormTrial(key,seed);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      close(t.direct,t.y);
      const rad=Math.PI/180;
      close(t.a,t.R*Math.cos(t.alpha*rad));close(t.b,t.R*Math.sin(t.alpha*rad));
      close(t.a,t.R*Math.sin(t.beta*rad));close(t.b,t.R*Math.cos(t.beta*rad));
      close(t.at(t.peak),t.offset+t.R);close(t.at(t.trough),t.offset-t.R);
      if(t.level){
        assert.equal(t.hits.length,Math.abs(t.j)<2?2:Math.abs(t.j)===2?1:0);
        for(const x of t.hits){
          assert(x>=0&&x<360);close(t.at(x),t.target);
        }
      }
      if(t.range&&t.probe===0){
        const samples=Array.from({length:1001},(_,i)=>t.at(t.lo+i*(t.hi-t.lo)/1000));
        assert(Math.abs(t.max-Math.max(...samples))<.0001);
        assert(Math.abs(t.min-Math.min(...samples))<.0001);
      }
    }
    check([]);
  }
});
