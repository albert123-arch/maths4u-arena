import assert from "node:assert/strict";
import test from "node:test";
import {p3DoubleAnglesDeck as deck} from "../src/lib/public-p3-double-angles-deck";
import {doubleAnglesTrial,p3DoubleAnglesLabs,type P3DoubleAnglesModel} from "../src/lib/public-p3-double-angles-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 3.3 · exact double angles, admissible roots and interval endpoints",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_trig_double_angles",21,[
    2,"-120/169","336/625","-7/20",2,"17/25","-49/81","1/6","11/16","1/2",
    "3/4","20/21",[45,135],0,"-4/5",[30,150,270],[0,120,240],1,[60,180],"1/2",
    [0,60,180,300],[30,90,150,270],2,[120,180],[90,270],[60,300],"1/2","-7/25,-24/25","-24/7",[30,90]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-.35")&&ok(6,".68")&&ok(21,"300","180","0","60")&&ok(28,"-.28","-.96"));
  assert(!ok(1,"1")&&!ok(2,"120/169")&&!ok(3,"-336/625")&&!ok(4,"-.7")&&!ok(5,"4"));
  assert(!ok(6,"8/25")&&!ok(7,"49/81")&&!ok(8,"1/12")&&!ok(9,"5/16")&&!ok(10,"1"));
  assert(!ok(11,"2/3")&&!ok(12,"-20/21")&&!ok(13,"0","90")&&!ok(14,"1")&&!ok(15,"4/5"));
  assert(!ok(16,"30","150","90")&&!ok(17,"360","120","240")&&!ok(18,"2")&&!ok(19,"60","120")&&!ok(20,"1"));
  assert(!ok(21,"60","300")&&!ok(22,"30","150")&&!ok(23,"3")&&!ok(24,"0","120")&&!ok(25,"210","330"));
  assert(!ok(26,"0","180")&&!ok(27,".25")&&!ok(28,"-24/25","-7/25")&&!ok(29,"24/7")&&!ok(30,"30","150"));
});

test("9709 P3 3.3 · verify every doubled direction, tangent exception and polynomial root",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
  for(const key of Object.keys(p3DoubleAnglesLabs) as P3DoubleAnglesModel[]){
    const {fields,result}=p3DoubleAnglesLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi,inc]=fields[v.length];
        for(let n=lo;n<=hi;n+=inc)check([...v,n]);
        return;
      }
      const seed=[...v,2],t=doubleAnglesTrial(key,seed);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      if(t.quadratic){
        for(const root of t.roots)close(t.polynomial(root),0);
        assert.equal(t.keep.length,Math.abs(t.k)>1?1:2);
        const angle=t.index?Math.acos:Math.asin;
        for(const u of [t.u,...t.keep])close(t.polynomial(u),Math.cos(2*angle(u))-t.k*u);
        return;
      }
      const {a,d}=t;
      close(d.sin,2*a.sin*a.cos);
      close(d.cos,2*a.cos**2-1);close(d.cos,1-2*a.sin**2);close(d.cos,a.cos**2-a.sin**2);
      if(t.factors)close(t.residual,t.part*t.u);
      if(a.tan===null){assert.equal(t.denom,null);close(d.tan!,0);}
      else if(Math.abs(t.denom!)<1e-10)assert.equal(d.tan,null);
      else close(d.tan!,2*a.tan/t.denom!);
    }
    check([]);
  }
});
