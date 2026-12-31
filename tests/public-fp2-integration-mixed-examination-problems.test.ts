import assert from "node:assert/strict";
import test from "node:test";
import {fp2MixedIntegrationDeck as deck} from "../src/lib/public-fp2-integration-mixed-examination-problems-deck";
import {mixedTrial,fp2MixedIntegrationLabs,type FP2MixedIntegrationModel} from "../src/lib/public-fp2-integration-mixed-examination-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.12 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_mixed",21,[
    6,2,"1/4,-1/2","13/12","4/3,-2/3","~1/n-I_{n-1}~","-1/2,1","-1/12","4/5","5/32",
    "15/4",2,"32/3","13/5","8,-4","~6\\pi\\cosh^2(x/3)~","8,15/2","~2\\pi\\int_0^b x\\cosh(x/2)\\,dx~","6,-2",3,
    "1/2","1/2",376,"1/2","2/9,1/4",7,"Both sums tend to four","-2,6",9,"~(1+\\sqrt{10})/3~"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2/8","-2/4")&&ok(13,"64/6")&&ok(25,"4/18","2/8"));
  assert(!ok(5,"4/3","-5/3")&&!ok(7,"1","-1/2")&&!ok(8,"1/12")&&!ok(10,"5/16"));
  assert(!ok(15,"8","4")&&!ok(17,"4","15/4")&&!ok(23,"375")&&!ok(28,"6","-2"));
});

test("9231 FP2 4.12 · verify all five investigations by independent quadrature and geometry",()=>{
  const labs=fp2MixedIntegrationLabs;
  const integral=(f:(x:number)=>number,a:number,b:number)=>{
    const h=(b-a)/8000;
    let sum=0;
    for(let i=0;i<8000;i++)sum+=h*f(a+(i+.5)*h);
    return sum;
  };
  const near=(a:number,b:number,tol=1e-6)=>assert(Math.abs(a-b)<tol,[a,b].join(" vs "));
  const {exp,log,sqrt,PI,hypot}=Math;
  const end=log(9),chain=(x:number)=>exp(x/2)+exp(-x/2);
  for(const key of Object.keys(labs) as FP2MixedIntegrationModel[]){
    const lab=labs[key],[[,lo,hi]]=lab.fields;
    for(let i:number=lo;i<=hi;i++)for(const j of [0,1]){
      const shell=key.endsWith("Shell");
      for(const band of shell?[1,2,3,4,5,6,7]:[0]){
        const v=shell?[i,band,j,2]:[i,j,2],t=mixedTrial(key,v);
        assert.equal(lab.result(v),t.report);
        for(const tex of [t.formula,"axis" in t?t.measure:t.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
        if("axis" in t){
          assert(shell&&t.axis==="x");
          const a=j?-end:0;
          near(t.h,a+(end-a)*band/8);near(t.r,chain(t.h));near(t.rate,2*PI*t.r);
          near(t.area,integral(x=>PI*chain(x)**2,a,end));
          continue;
        }
        const p=t.panel;
        assert(t.table.rows.length>0);
        if(p.kind==="integralPlot"){
          const transform=key.endsWith("Root");
          const f=transform?(x:number)=>1/sqrt(9+x*x):(x:number)=>x**(i-j)/(1+x);
          near(p.value,integral(f,0,transform?i:1));
          for(const [x,y] of p.curve)near(y,transform&&j?1:f(x));
          if(transform&&j)near(p.b,log((i+hypot(i,3))/3));
          if(!transform)for(const [n,,result] of t.table.rows)near(+result,integral(x=>x**Number(n)/(1+x),0,1),.000051);
        }else if(p.kind==="arcPlot"){
          const a=j?-end:0;
          near(p.length,integral(x=>chain(x)/2,a,end));
          let total=0;
          for(const [k,[x,y]] of p.vertices.entries()){
            near(x,a+(end-a)*k/i);near(y,chain(x));
            if(k)total+=hypot(x-p.vertices[k-1][0],y-p.vertices[k-1][1]);
          }
          near(p.sum,total);assert(total<p.length);
        }else{
          assert(p.kind==="rectanglePlot"&&p.right===!!j);
          near(p.area,integral(x=>1/(2+x)**2,0,2));
          near(p.leftSum-p.rightSum,3/(8*i));assert(p.leftSum>p.area&&p.area>p.rightSum);
          for(const [x,y] of p.nodes)near(y*(2+x)**2,1);
        }
      }
    }
  }
});
