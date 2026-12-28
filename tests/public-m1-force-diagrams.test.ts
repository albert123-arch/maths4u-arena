import assert from "node:assert/strict";
import test from "node:test";
import {m1ForceDiagramsDeck as deck} from "../src/lib/public-m1-force-diagrams-deck";
import {forceTrial,m1ForceDiagramsLabs,type M1ForceDiagramsModel} from "../src/lib/public-m1-force-diagrams-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 1.1 · identify each receiver, support, link and reaction partner",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_forces_force_models",21,[
    60,"37/5","7/2","Earth pulls the lamp down|The cable pulls the lamp up",[9,45],
    110,"Up the slope to the left",0,"The frictional component is zero|Any contact force is perpendicular to the plane",3,
    "Up and right towards the anchor",340,0,36,42,30,25,47,57,54,50,-30,
    "The gravitational pull of the ball on Earth","Both act on the tile",-16,24,-38,2,240,[32,-32]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"7.40")&&ok(3,"3.5")&&ok(30,"64/2","-32"));
  assert(!ok(1,"6")&&!ok(2,"7400")&&!ok(3,"343")&&!ok(5,"4.5","45")&&!ok(6,"70"));
  assert(!ok(8,"10")&&!ok(10,"4")&&!ok(12,"160")&&!ok(13,"1")&&!ok(14,"18")&&!ok(15,"4.2"));
  assert(!ok(16,"-30")&&!ok(17,"-25")&&!ok(18,"25")&&!ok(19,"48")&&!ok(20,"0"));
  assert(!ok(21,"-50")&&!ok(22,"30")&&!ok(25,"16")&&!ok(26,"96")&&!ok(27,"38"));
  assert(!ok(28,"3")&&!ok(29,"60")&&!ok(30,"32","32"));
});

test("9709 M1 1.1 · resolve the diagram forces on every setting",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const key of Object.keys(m1ForceDiagramsLabs) as M1ForceDiagramsModel[]){
    const lab=m1ForceDiagramsLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=forceTrial(key,seed);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      if(t.weight)assert.equal(t.W,(n+2)*(i?5:10));
      if(t.contact){
        const a=t.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),f=(j?-1:1)*t.friction;
        const horizontal=f*c-t.R*s,vertical=f*s+t.R*c-t.W;
        near(horizontal*s,vertical*c);
        near(Math.hypot(horizontal,vertical),t.down);
        if(i)near(t.down,0);
        else near(t.friction,0);
        assert(t.R>0&&t.friction>=0&&t.down>=0);
      }
      if(t.connection){
        const angle=t.direction*Math.PI/180;
        near(Math.cos(angle),(i?-1:1)*(j?-1:1)*Math.cos(n*Math.PI/18));
        near(Math.sin(angle),(j?-1:1)*Math.sin(n*Math.PI/18));
      }
      if(t.balance)near(t.net,(j?-1:1)*((n+1)*10-(i?60:40)));
      if(t.pair){
        assert.equal(t.onA,-t.onB);
        assert.equal(t.onB,(i?-1:1)*(n+1)*10);
      }
    }
  }
});
