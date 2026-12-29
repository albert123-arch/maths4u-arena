import assert from "node:assert/strict";
import test from "node:test";
import {m1DrivingPowerDeck as deck} from "../src/lib/public-m1-power-and-driving-force-deck";
import {powerTrial,m1DrivingPowerLabs,type M1DrivingPowerModel} from "../src/lib/public-m1-power-and-driving-force-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 5.5 · compare interval power, instantaneous drive and signed acceleration",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_energy_power",21,[
    3,"6,24/5",432,3,"17/4",2000,[4800,2400],"108/5","A finite force at zero speed gives zero power",
    4500,[1000,10],"3/50",8,[400,8],"1/10",1,20,"-1/2",800,"It decreases",
    1,2,[12,24],24,"144/5",700,"-12,-1/3","12,27/2",20,"4/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6","4.8")&&ok(5,"4.25")&&ok(12,"0.06")&&ok(18,"-0.5")&&ok(25,"28.8")&&ok(30,"0.8"));
  assert(!ok(1,"3000")&&!ok(2,"4.8","6")&&!ok(3,"7.2")&&!ok(4,"3000")&&!ok(5,"5.5"));
  assert(!ok(6,"2")&&!ok(7,"2400","4800")&&!ok(8,"21600")&&!ok(10,"1250")&&!ok(11,"400","4"));
  assert(!ok(12,"-0.06")&&!ok(13,"16")&&!ok(14,"400","-8")&&!ok(15,"0.125")&&!ok(16,"1.5"));
  assert(!ok(17,"0.02")&&!ok(18,"0.5")&&!ok(19,"1200")&&!ok(21,"2")&&!ok(22,"1")&&!ok(23,"24","12"));
  assert(!ok(24,"48")&&!ok(25,"28800")&&!ok(26,"1300")&&!ok(27,"12","1/3")&&!ok(28,"13.5","12"));
  assert(!ok(29,"1000")&&!ok(30,"0"));
});

test("9709 M1 5.5 · reconstruct every interval, force curve and road power balance",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1DrivingPowerLabs) as M1DrivingPowerModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=powerTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1DrivingPowerLabs[key].result(values),d.report);
      if(d.interval){
        near(d.time,d.run+10*j);assert.equal(d.work,120*(1+i));
        assert.equal(d.work/d.time<d.work/d.run,!!j);
      }else if(d.curve){
        near(d.force*d.speed,1000*d.power);
        near(j?d.force:d.power,(j?1200:24)*(1+i));
      }else{
        near(1000*d.power,d.m*d.a*d.speed+d.R*d.speed+10*d.m*d.speed*d.grade);
        if(d.steady){
          near(d.a,0);
          assert.equal(d.state,j&&n>6?"Brake":j&&n===6?"Coast":"Drive");
        }else{
          near(d.available,d.force*d.speed);
          const margin=d.available-d.speed*(d.R+d.weightPart);
          assert.equal(d.state,margin>0?"Speeding up":margin<0?"Slowing":"Steady");
        }
      }
    }
  }
});
