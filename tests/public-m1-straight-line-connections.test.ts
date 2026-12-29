import assert from "node:assert/strict";
import test from "node:test";
import {m1StraightConnectionsDeck as deck} from "../src/lib/public-m1-straight-line-connections-deck";
import {connectionTrial,m1StraightConnectionsLabs,type M1StraightConnectionsModel} from "../src/lib/public-m1-straight-line-connections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 4.4 · distinguish a pulling rope from a compressed rigid bar",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_dyn_connections",21,[
    4,[15,3],14,"The two tow-bar forces on the vehicles","-1/2",[2,6],8,350,300,[10,27],
    4,[-2,2],7,"Compression with thrust 3 N",3,9,[5,0],"It pushes the front cart forwards",450,4,
    [-3,-1],"-4/3,0","4/3",8,2,1,10,"3/2,600","-11/2","-2/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"-0.5")&&ok(22,"-8/6","0")&&ok(23,"8/6")&&ok(28,"1.5","600")&&ok(29,"-5.5")&&ok(30,"-4/6"));
  assert(!ok(1,"20/3")&&!ok(2,"3","15")&&!ok(3,"6")&&!ok(5,"0.5")&&!ok(6,"6","2")&&!ok(7,"6"));
  assert(!ok(8,"0")&&!ok(9,"600")&&!ok(10,"10","17")&&!ok(11,"-4")&&!ok(12,"-2","-2")&&!ok(13,"-7"));
  assert(!ok(15,"2.5")&&!ok(16,"6")&&!ok(17,"6","0")&&!ok(19,"1200")&&!ok(20,"7")&&!ok(21,"-1","-3"));
  assert(!ok(22,"0","-4/3")&&!ok(23,"-4/3")&&!ok(24,"4")&&!ok(25,"-2")&&!ok(26,"4")&&!ok(27,"6"));
  assert(!ok(28,"1.5","450")&&!ok(29,"5.5")&&!ok(30,"-2.5"));
});

test("9709 M1 4.4 · compare free accelerations and reconstruct each force equation",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  const states=new Set<string>();
  for(const key of Object.keys(m1StraightConnectionsLabs) as M1StraightConnectionsModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=connectionTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1StraightConnectionsLabs[key].result(values),d.report);
      states.add(d.state);
      near(d.front*d.a,d.F-d.T);near(d.rear*d.b,d.G+d.T);
      near(d.front*d.a+d.rear*d.b,d.F+d.G);
      const diff=d.F/d.front-d.G/d.rear;
      assert.equal(d.loose,!d.rigid&&diff< -1e-9);
      if(d.loose){
        assert.equal(d.T,0);assert(d.a<d.b);
      }else{
        near(d.a,d.b);
        near(d.T,diff/(1/d.front+1/d.rear));
        if(!d.rigid)assert(d.T>=0);
      }
    }
  }
  assert.deepEqual(states,new Set(["Slack rope","Tension","Compression","Zero force"]));
});
