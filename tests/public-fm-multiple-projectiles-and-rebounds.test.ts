import assert from "node:assert/strict";
import test from "node:test";
import {fmFlightStagesDeck as deck} from "../src/lib/public-fm-multiple-projectiles-and-rebounds-deck";
import {stageTrial,fmFlightStagesLabs,type FMFlightStagesModel} from "../src/lib/public-fm-multiple-projectiles-and-rebounds-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.7 · Multiple projectiles and rebounds",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_stages",21,[
    "Both particles must be there at the same global time","3/2","15,75/4",6,2,"7/5","5/2",25,6,"B has not yet been launched",
    "8,5",1,36,"9/25",75,"The vertical velocity", "-5,-5",15,-10,"3/4",
    "~(-1,2)~",15,10,"1,8","2,11",3,"24,12","5/2,3/2",2,"10,-10"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"1.5")&&ok(3,"15","18.75")&&ok(14,"0.36")&&ok(28,"2.5","1.5"));
  assert(!ok(7,"1.5")&&!ok(11,"4","5")&&!ok(17,"-5","5")&&!ok(19,"10")&&!ok(25,"11","2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.7 · align the two clocks and conserve only the required velocity components",()=>{
  for(const key of Object.keys(fmFlightStagesLabs) as FMFlightStagesModel[]){
    const lab=fmFlightStagesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=stageTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      if(d.two){
        close(d.a(d.stop).x,d.b(d.elapsed).x);
        close(d.gap,j===0?0:(d.delay?4:3)*d.elapsed);
        assert(d.stop>d.delay);
        for(let n=0;n<128;n++){
          const {p,other,t}=d.at(n/8);
          assert(p.y>=0);
          if(t<d.delay)assert(!other);
          else assert(other&&other.x>p.x&&other.y>=0);
        }
      }else{
        close(d.after(0).x,d.contact.x);close(d.after(0).y,d.contact.y);
        close(d.nx*d.vx+d.ny*d.vy,-d.e*(d.nx*d.ux+d.ny*d.contact.vy));
        close(d.ny*d.vx-d.nx*d.vy,d.ny*d.ux-d.nx*d.contact.vy);
        assert(d.second>0&&d.vx**2+d.vy**2<=d.ux**2+d.contact.vy**2+1e-8);
        for(let n=1;n<128;n++){
          for(const p of [d.before(d.first*n/128),d.after(d.second*n/128)]){
            assert(p.y>(d.ramp?p.x/2:0));
            if(d.wall)assert(p.x<d.contact.x);
          }
        }
        const end=d.at(16).p;
        close(end.y,d.ramp?end.x/2:0);
      }
    }
  }

});
