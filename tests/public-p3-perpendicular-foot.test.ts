import assert from "node:assert/strict";
import test from "node:test";
import {p3FootDeck as deck} from "../src/lib/public-p3-perpendicular-foot-deck";
import {footTrial,p3FootLabs,type P3FootModel} from "../src/lib/public-p3-perpendicular-foot-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3,walk,type V} from "../src/lib/public-p3-space";

test("9709 P3 7.5 · exact projection, squared and ordinary distances and finite segments",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_vec_perpendicular_foot",21,[
    -5,"From F to P",1,[3,0,1],2,[9,9],"-1/2","4/3,2/3,4/3",[2,-2,4],1,[9,18],[2,3],24,0,14,
    "A","1/2",[4,5],"0,1/2","-1/4","8/17","144/17","It stays the same","96/61","7/2,1,13/2",
    "976/25",5,[3,3,2],4,3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"-.5")&&ok(8,"8/6","4/6","8/6")&&ok(20,"-.25")&&ok(25,"3.5","1","6.5"));
  assert(!ok(1,"5")&&!ok(3,"-1")&&!ok(4,"3","0","5")&&!ok(5,"-2"));
  assert(!ok(6,"9","3")&&!ok(7,"-2")&&!ok(8,"1.33",".67","1.33")&&!ok(9,"-1","-1","4")&&!ok(10,"-1"));
  assert(!ok(11,"3","18")&&!ok(12,"2","9")&&!ok(13,"12")&&!ok(14,"2")&&!ok(15,"12"));
  assert(!ok(17,"2")&&!ok(18,"4","4")&&!ok(19,"0","1")&&!ok(20,"1/4")&&!ok(21,"16/25"));
  assert(!ok(22,"8.47")&&!ok(24,"16/61")&&!ok(25,"1.5","2","2.5")&&!ok(26,"6.25")&&!ok(27,"-5"));
  assert(!ok(28,"2","2","0")&&!ok(29,"16")&&!ok(30,"9"));
});

test("9709 P3 7.5 · normality, Pythagoras, endpoint minima and solid changes through every rotation",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const key of Object.keys(p3FootLabs) as P3FootModel[]){
    const lab=p3FootLabs[key];
    for(let k=0;k<=12;k++)for(let i=0;i<=lab.fields[1][2];i++)for(const j of [0,1]){
      const seed=[k,i,j,2],m=footTrial(key,seed),{a,p,d,t,f,q,dist}=m;
      katex.renderToString(m.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),m.report);
      const sq=(v:V,w:V)=>length3(from(v,w))**2;
      near(dot(d,from(f,p)),0);
      near(sq(a,f),t*t*dot(d,d));
      near(sq(p,q),dist*dist+sq(f,q));
      near(sq(p,a),dist*dist+sq(a,f));
      for(let n=0;n<=20;n++)assert(sq(p,walk(a,d,n/20))+1e-8>=m.endDist**2);
      if(key==="p3DropTest")near(m.product,i?0:-5);
      if(key==="p3FootScale"){
        assert.deepEqual(f,[2,-1,1]);near(t,(i?-1:1)/(j?2:1));
      }
      if(key==="p3MinimumSquare"){
        near(dist,j?0:3);near(sq(p,q),dist**2+2.25*(i-2)**2);
      }
      if(key==="p3FootLimits"){
        assert.equal(m.nearest,["A","F","B"][i]);
        near(m.endDist**2,(j?4.5:3)**2+(i===1?0:2.25));
      }
      if(key==="p3FootSolid"){
        near(t,16/(j?61:34));near(dist**2,j?720/61:144/17);
        assert.equal(m.scene.segments.filter(v=>v[2]==="edge").length,i?7:14);
      }
      if(dist>0){
        const [[x,y],[z,w]]=m.scene.segments.filter(v=>v[2]==="edge").slice(-2);
        near(sq(y,z),0);near(sq(x,y),sq(z,w));near(dot(from(x,y),from(z,w)),0);
      }
    }
  }
});
