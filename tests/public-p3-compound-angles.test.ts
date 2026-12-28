import assert from "node:assert/strict";
import test from "node:test";
import {p3CompoundAnglesDeck as deck} from "../src/lib/public-p3-compound-angles-deck";
import {compoundAnglesTrial,p3CompoundAnglesLabs,type P3CompoundAnglesModel} from "../src/lib/public-p3-compound-angles-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 3.2 · compound signs, exact surds and admissible solutions",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_trig_compound_angles",21,[
    "(−sin B, cos B)","-1/2",-1,"sin A cos B − cos A sin B","-15/17,8/17",[1,-1],"56/65","-16/65","36/85","1/2",
    [-1,1],"63/65","63/65","1/2","4/7","7/11","11/13","The sum has no tangent",1,[2,1],
    1,-1,[0,120],[135,315],"2/3",1,[90,270],"1/2","4/7",[0,240]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-.5")&&ok(9,"72/170")&&ok(13,"126/130")&&ok(27,"270","90")&&ok(30,"240","0"));
  assert(!ok(2,".5")&&!ok(3,"1")&&!ok(5,"8/17","-15/17")&&!ok(6,"-1","1"));
  assert(!ok(7,"16/65")&&!ok(8,"16/65")&&!ok(9,"84/85")&&!ok(10,"1")&&!ok(11,"1","-1"));
  assert(!ok(12,"33/65")&&!ok(13,"33/65")&&!ok(14,"0")&&!ok(15,"2/7")&&!ok(16,"7/13"));
  assert(!ok(17,"11/17")&&!ok(19,"0")&&!ok(20,"2","-1")&&!ok(21,"2")&&!ok(22,"1"));
  assert(!ok(23,"0","360")&&!ok(24,"45","225")&&!ok(25,"1/3")&&!ok(26,"0")&&!ok(27,"135","315"));
  assert(!ok(28,"-1/2")&&!ok(29,"4")&&!ok(30,"0","0"));
});

test("9709 P3 3.2 · verify each rotation, signed product, slope and translated wave",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
  for(const key of Object.keys(p3CompoundAnglesLabs) as P3CompoundAnglesModel[]){
    const {fields,result}=p3CompoundAnglesLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi,inc]=fields[v.length];
        for(let n=lo;n<=hi;n+=inc)check([...v,n]);
        return;
      }
      const seed=[...v,2],t=compoundAnglesTrial(key,seed);
      const C=(v[0]+(v[2]?-1:1)*v[1])*Math.PI/12;
      close(t.c.cos,Math.cos(C));close(t.c.sin,Math.sin(C));
      close(t.c.cos,t.a.cos*t.b.cos-t.sign*t.a.sin*t.b.sin);
      close(t.c.sin,t.a.sin*t.b.cos+t.sign*t.a.cos*t.b.sin);
      close(t.first+t.second,t.value);
      assert.equal(t.available,t.A%180!==90&&t.B!==90);
      if(t.available){
        assert.equal(t.vertical,Math.abs(t.u!)<1e-10);
        if(!t.vertical)close(t.v!/t.u!,Math.tan(C));
      }else assert.equal(t.u,null);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
    }
    check([]);
  }
});
