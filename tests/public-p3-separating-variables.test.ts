import assert from "node:assert/strict";
import test from "node:test";
import {p3SeparationDeck as deck} from "../src/lib/public-p3-separating-variables-deck";
import {separationTrial,p3SeparationLabs,type P3SeparationModel} from "../src/lib/public-p3-separating-variables-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 8.3 · signs, constant solutions, partial fractions and interval order",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_de_separation",21,[
    "A",-2,6,[-3,3],"1/2,3/2",2,"-2/9",-4,3,"All real values",1,1,-3,"B",-2,
    "1/2,1/2","-1/3",6,"1/4,-1/4","1/3",[-2,2],4,[1,5],2,[-3,3],1,"1/3",5,-6,12
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"3","-3")&&ok(5,".5","1.5")&&ok(7,"-4/18")&&ok(16,".5",".5"));
  assert(ok(19,".25","-.25")&&ok(21,"2","-2")&&ok(23,"5","1"));
  assert(!ok(2,"2")&&!ok(3,"2")&&!ok(4,"3")&&!ok(5,"1.5",".5")&&!ok(6,"3")&&!ok(7,"2/9")&&!ok(8,"4"));
  assert(!ok(9,"6")&&!ok(11,"0")&&!ok(12,"-1")&&!ok(13,"3")&&!ok(15,"2")&&!ok(16,".5","-.5"));
  assert(!ok(17,"1/3")&&!ok(18,"2")&&!ok(19,"-.25",".25")&&!ok(20,"3")&&!ok(21,"2","2"));
  assert(!ok(22,"-4")&&!ok(23,"-1","-5")&&!ok(24,"0")&&!ok(25,"3","-3")&&!ok(26,"2"));
  assert(!ok(27,"3")&&!ok(28,"5/2")&&!ok(29,"6")&&!ok(30,"3/4"));
});

test("9709 P3 8.3 · original differential equations, log signs, omitted levels and decompositions",()=>{
  const near=(v:number,w:number)=>assert(Math.abs(v-w)<1e-7);
  for(const key of Object.keys(p3SeparationLabs) as P3SeparationModel[]){
    const lab=p3SeparationLabs[key];
    for(let n=0;n<=8;n++)for(let i=0;i<=lab.fields[1][2];i++)for(const j of [0,1]){
      const seed=[n,i,j,2],t=separationTrial(key,seed),{x,y,m,f}=t,h=1e-5;
      for(const tex of [t.rate,t.separated])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      if(t.levels){
        assert.equal(t.equilibrium,n===2||n===6);
        near(m,(j?-1:1)*(n-2)*(6-n));
        continue;
      }
      for(let r=0;r<=160;r++)assert(Math.abs(f((r-80)/40))<t.limit);
      near((f(x+h)-f(x-h))/(2*h),m);
      if(t.root){near(y*y-x*x,t.c);near(y*m,x);assert.equal(y<0,!!j)}
      if(t.logs){near(Math.log(Math.abs(y/t.c)),t.power*Math.log((x+3)/3));near(m*(x+3),t.power*y)}
      if(t.shift){
        assert.equal(t.equilibrium,i===1);
        assert.equal(f(0),i);near(m,(j?Math.cos(x):.5)*(y-1));
      }
      if(t.partial){
        assert(y>0&&y<t.cap);near(1/m,(1/y+1/(t.cap-y))/t.cap);
        near(Math.log(y/(t.cap-y)),t.cap*x-Math.log(t.c));
      }
    }
  }
});
