import assert from "node:assert/strict";
import test from "node:test";
import {fmSuccessiveDeck as deck} from "../src/lib/public-fm-successive-impacts-deck";
import {sequenceTrial,fmSuccessiveLabs,type FMSuccessiveModel} from "../src/lib/public-fm-successive-impacts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 6.6 · Successive Impacts in One Dimension",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_successive",21,[
    3,"2,7","~(-4,-6)~",8,"25/2","3/2,2","B hits the wall","19,6","4/5,78/5",14,
    "2,8",18,"-2,9/2","-6/5,6/5",-30,6,"6/5","35/4",2,"1/2",
    3,"3/8","~4/5<k\\le1~","Their gap stays at 4 m","2/3","B hits the wall",0,2,"7/2","2/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2","7")&&ok(9,"0.8","15.6")&&ok(17,"12/10")&&ok(27,"0"));
  assert(!ok(2,"7","2")&&!ok(6,"2","1.5")&&!ok(13,"2","4.5")&&!ok(15,"30"));
  assert(!ok(23,"~4/5\\le k\\le1~")&&!ok(30,"5/2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.6 · advance both centres through pair and wall events",()=>{
  for(const key of Object.keys(fmSuccessiveLabs) as FMSuccessiveModel[]){
    const lab=fmSuccessiveLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=sequenceTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.stages.length>=2&&d.stages.length<=4);
      for(let n=1;n<d.stages.length;n++){
        const a=d.stages[n-1],b=d.stages[n],dt=b.t-a.t;
        assert(dt>0);
        close(b.x,a.x+dt*a.v);
        close(b.y,a.y+dt*a.V);
        close(d.at(4*n).t,b.t);
        if(b.name==="Wall"){
          assert(d.wall!==undefined&&a.V>0);
          close(b.y+d.r,d.wall);
          close(b.v,a.v);
          close(b.V,-d.w*a.V);
        }else{
          assert(a.v>a.V);
          close(b.y-b.x,2*d.r);
          close(d.m*b.v+d.M*b.V,d.m*a.v+d.M*a.V);
          close(b.V-b.v,d.e*(a.v-a.V));
        }
        assert(d.m*b.v**2+d.M*b.V**2<=d.m*a.v**2+d.M*a.V**2+1e-8);
      }
      for(let n=0;n<=160;n++){
        const p=d.at(n/10);
        assert(p.y>=p.x+2*d.r-1e-8);
        if(d.wall!==undefined)assert(p.y+d.r<=d.wall+1e-8);
        assert(d.X(p.x-d.r)>=47.99&&d.X(p.y+d.r)<=392.01);
        assert(d.Y(p.t)>=124.99&&d.Y(p.t)<=265.01);
      }
    }
  }
  const limit=sequenceTrial("fmSuccessiveLimit",[0,0,0,0]);
  assert.equal(limit.stages.length,3);
  close(limit.at(16).V,limit.at(16).v);
  assert.match(limit.report,/No further impact/);
  assert.equal(sequenceTrial("fmSuccessiveLimit",[0,1,0,0]).stages.length,4);
});
