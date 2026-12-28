import assert from "node:assert/strict";
import test from "node:test";
import {p3ProductQuotientDeck as deck} from "../src/lib/public-p3-product-quotient-deck";
import {productQuotientTrial,p3ProductQuotientLabs,type P3ProductQuotientModel} from "../src/lib/public-p3-product-quotient-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 4.2 · product rates, quotient order, missing points and composite factors",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_diff_product_quotient",21,[
    13,"1/8","1/4",-2,3,1,-1,1,"0.693",-1,
    "5/4","-5/9","-4/3","14/25",6,[1,2],"1 for x ≠ −1",1,[-1,2],"-1/4",
    -1,"1/2",1,[-1,1],"Maximum","2.718",-2,2,"5/9",[2,4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,".125")&&ok(11,"1.25")&&ok(14,".56")&&ok(19,"2","-1")&&ok(24,"1","-1"));
  assert(!ok(1,"2")&&!ok(2,"1/4")&&!ok(3,"1/32")&&!ok(4,"14")&&!ok(5,"18"));
  assert(!ok(6,"0")&&!ok(7,"1")&&!ok(8,"0")&&!ok(9,".69")&&!ok(10,"1"));
  assert(!ok(11,"-5/4")&&!ok(12,"5/9")&&!ok(13,"4/3")&&!ok(14,"14/5")&&!ok(15,"3"));
  assert(!ok(16,"2","1")&&!ok(18,"0")&&!ok(19,"-2","1")&&!ok(20,".25")&&!ok(21,"1")&&!ok(22,"2"));
  assert(!ok(23,"0")&&!ok(24,"1","1")&&!ok(26,"2.72")&&!ok(27,"0")&&!ok(28,"-3")&&!ok(29,"1/3")&&!ok(30,"4","2"));
});

test("9709 P3 4.2 · rectangle area differences and local numerical slopes across all settings",()=>{
  const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6);
  for(const key of Object.keys(p3ProductQuotientLabs) as P3ProductQuotientModel[]){
    const {fields,result}=p3ProductQuotientLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi,inc]=fields[v.length];
        for(let n=lo;n<=hi;n+=inc)check([...v,n]);
        return;
      }
      const seed=[...v,2],t=productQuotientTrial(key,seed);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const h=1e-6;
      if(t.area){
        const A=(z:number)=>(t.width+z)*(t.height+2*z);
        close(t.chord,(A(t.step)-A(0))/t.step);
        close(t.chord-t.corner/t.step,(A(h)-A(-h))/(2*h));
      }else if(t.quotient){
        const f=(z:number)=>(t.u+t.du*z)*(t.divide?1/(t.v+t.dv*z):t.v+t.dv*z);
        if(t.divide&&t.v===0)assert.equal(t.rate,null);
        else close(t.rate!,(f(h)-f(-h))/(2*h));
      }else{
        const missing=t.hole?t.x===t.edge:t.product&&t.i===2&&t.x<=0;
        assert.equal(t.y===null,missing);
        assert.equal(t.m===null,missing);
        if(!missing)close(t.m!,(t.value(t.x+h)!-t.value(t.x-h)!)/(2*h));
      }
    }
    check([]);
  }
});
