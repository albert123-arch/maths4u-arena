import test from "node:test";
import assert from "node:assert/strict";
import {directedDeck as deck} from "../src/lib/public-directed-deck";
import {dayName,directedLabs as labs,transfer} from "../src/lib/public-directed-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("1.5 original problems, signs, time, keys, field ranges, reading links and timed plan",()=>{
  assert.equal(deck.codes,"C1.1 / E1.1 · C1.5 / E1.5 · C1.6 / E1.6 · C1.15 / E1.15");
  checkLesson(deck,[
    -7,3+4,-13+5,0,2-5,9,-2-6,
    "<",[4,0,-1.5,-3],"−3.5|−2",8.5,(-14-5)/2,[-6-3.5,3.5+6],"~a<b~|~-a>-b~|~a+b<0~",
    -9+14-8,-12-7,4+9,-17+6,[-3+11-15,11-15,11+15],3+8+6,-4-7+10,-8+18-6,
    [6,6-11],12-7,"0 and 3|9 and 12|2 and 5",6,[8-3,-3+8],[(14-6)/2,(14+6)/2],
    [-3*4,-2-3*4],-7*5,-6*-4,-30/5,-32/-8,20/-5,-8+4*3,(-3)*(-8)/(-6),
    [-2+9,6+2,1-6],11+7,-12+8,"10:00–14:00",[-3,6,-2],[10+6/2,14+2],[0,7+5],6+9+8-5,
    [12-19,12-19+5],-34+21,15+28,17-11,-7+18-32,[-15,2,2],7+20,
    3+4,[17,48],[21,25],"Wednesday 02:40","Sunday 17:40",[18,10],[6,31],"Saturday 08:25",[5,25],"Wednesday 16:45",
    [-16+7,16-7],5-12,"Sunday 07:25"
  ],[1,8,15,23,29,37,45,52,62],[1,5,8,13,15,19,23,27,29,35,37,42,45,50,52,56,61,62,63,64],8);
  assert.ok(assess(deck.fullLesson[12],["−19/2","+9.50"]).correct);
  assert.ok(assess(deck.fullLesson[52],["17","048"]).correct);
  assert.ok(!assess(deck.fullLesson[12],["9.5","9.5"]).correct);
});

test("1.5 local clocks against UTC dates, inverses and quarter hours across midnight",()=>{
  for(const from of [-12,-4.5,0,5.75,14])for(let to=-12;to<=14;to+=0.25){
    for(const h of [0,7,12,23])for(const m of [0,1,15,34,59]){
      const d=new Date(Date.UTC(2026,0,12,h,m+(to-from)*60));
      const a=transfer(h,m,from,to),b=transfer(a.h,a.m,to,from);
      assert.equal(a.clock,d.toISOString().slice(11,16));
      assert.equal(a.day,d.getUTCDate()-12);
      assert.deepEqual([b.h,b.m,b.day+a.day],[h,m,0]);
    }
  }
  assert.equal(dayName(-2),"two days earlier");
  assert.equal(dayName(2),"two days later");
  assert.match(labs.localTime.result([2,10,5.5,-3]),/17:40, previous day/);
});

test("1.5 reference, order, net change, zero pairs, falling rates and minimum balances",()=>{
  assert.match(labs.elevation.result([-13,-5]),/−8.*below/);
  assert.match(labs.signedOrder.result([-7,-3.5]),/−7 < −3.5.*\+3.5.*3.5/);
  assert.match(labs.journey.result([-3,11,-15]),/−7.*−4.*26/);
  for(let p=0;p<=16;p++)for(let n=0;n<=16;n++){
    const z=Math.min(p,n);
    assert.equal(labs.counters.result([p,n,z]).split(".")[0],labs.counters.result([p,n,0]).split(".")[0]);
    if(z<16)assert.match(labs.counters.result([p,n,z+1]),/Remove fewer/);
  }
  assert.match(labs.rate.result([-8,-4,-3]),/\+12.*09:00.*\+4/);
  assert.match(labs.forecast.result([-9,-2,6,1]),/\+10.*15.*\+7, \+8, −5/);
  assert.match(labs.balance.result([9,-24,17]),/\+2.*−7.*−15/);
  assert.match(labs.balance.result([9,17,-24]),/\+2.*−7.*\+2/);
});
