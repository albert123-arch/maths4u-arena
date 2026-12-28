import assert from "node:assert/strict";
import test from "node:test";
import {p3CobwebsDeck as deck} from "../src/lib/public-p3-iteration-diagrams-deck";
import {cobwebTrial,p3CobwebsLabs,type P3CobwebsModel} from "../src/lib/public-p3-iteration-diagrams-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 6.5 · moves, gap factors, exact returns and verified accuracy",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_num_convergence",21,[
    "1,5/2","5/2","13/4,29/8",4,"3/8","11/2,13/4","-1/2","3/16",5,"The distance halves at every update",
    4,"29/8,55/16","27/32","-3/2",4,[6,2],5,"16/3,3",4,"The exact values could differ",
    "1/2,4",2,"3/2,17/12","1/144","1.414216",2,"1.4142","3,7/3","-4/5","9/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"1","2.5")&&ok(5,".375")&&ok(12,"3.625","3.4375")&&ok(24,"2/288")&&ok(29,"-.8"));
  assert(!ok(1,"2.5","2.5")&&!ok(2,"1")&&!ok(3,"2.5","3.25")&&!ok(4,"8")&&!ok(5,"-.375"));
  assert(!ok(6,"3.25","5.5")&&!ok(7,".5")&&!ok(8,"-.1875")&&!ok(9,"4")&&!ok(11,"-4"));
  assert(!ok(12,"3.75","3.625")&&!ok(13,"-27/32")&&!ok(14,"1.5")&&!ok(15,"0"));
  assert(!ok(16,"2","6")&&!ok(17,"3")&&!ok(18,"5.33","3")&&!ok(19,"-4")&&!ok(21,"4",".5"));
  assert(!ok(22,"4")&&!ok(23,"3/2","17/6")&&!ok(24,"0")&&!ok(25,"1.414215")&&!ok(26,"1"));
  assert(!ok(27,"1.41420")&&!ok(28,"5","3")&&!ok(29,".8")&&!ok(30,"2"));
});

test("9709 P3 6.5 · each plotted pair stays on the axes and obeys its gap or cycle law",()=>{
  for(const key of Object.keys(p3CobwebsLabs) as P3CobwebsModel[]){
    for(const i of [0,1])for(const j of [0,1])for(let n=0;n<=6;n++){
      const seed=[n,i,j,2],t=cobwebTrial(key,seed);
      katex.renderToString(t.rule,{strict:"error",throwOnError:true});
      assert.equal(p3CobwebsLabs[key].result(seed),t.report);
      assert(Math.abs(t.g(t.target)-t.target)<1e-12);
      assert(t.sequence.every(y=>y>0&&y<t.top));
      assert.equal(t.current,t.sequence[n]);
      if(t.loop){
        assert.equal(t.current,t.sequence[n%2]);
        assert.notEqual(t.sequence[0],t.sequence[1]);
      }else if(key==="p3MeanStep"){
        if(n>0){
          const x=t.sequence[n-1];
          assert(Math.abs(t.gap-(x-t.target)**2/(2*x))<1e-12);
        }
        assert(Math.abs(t.sequence[6]**2-2)<1e-12);
      }else{
        const ratio=key==="p3RisingSteps"?1/(2+i):key==="p3InwardWeb"?-1/(2+2*i):i?-1.5:1.5;
        assert(Math.abs(t.gap-(t.start-4)*ratio**n)<1e-12);
      }
    }
  }
});
