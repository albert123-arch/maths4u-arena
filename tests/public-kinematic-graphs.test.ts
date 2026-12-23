import test from "node:test";
import assert from "node:assert/strict";
import {kinematicDeck as deck} from "../src/lib/public-kinematic-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {ramp,stages,travel} from "../src/lib/public-kinematic-graphs-tools";

test("21.4 distinguishes position, distance, average speed and area under a speed graph",()=>{
  checkLesson(deck,[
    [2,4],[5,10],[6,8],[5,15],"Distance from base is zero|The launch has travelled 20 km",
    [8,3],[4,7],[30,8],[2,10],[4.5,1.5],"A graph of distance travelled ends at 16 km|A graph of distance from home ends at 0 km",
    [12,18],[36,38],[8,18],[3,8],
    "Use elapsed minutes horizontally|Use equal spaces for equal time intervals",[15,4],[14,5],"Plot (40, 6) instead|Draw a descending segment",
    [0.4,24],"A rise of 30 km|A run of 20 minutes",[-1,60],[0.25,0.5],[0,8],[-0.2,-0.3],
    "The two gradients match|The later stage covers more distance","The line is horizontal|The launch waits for ten minutes","Minute 10|Minute 46","(20, 18)|(40, 48)","The second moving stage is faster|Its gradient is 1.5 km/min","Its finish is (60, 60) with minutes first|The distance travelled is 60 km","It waits for 15 minutes altogether|It moves for 45 minutes",
    "It takes six minutes from 2 km to 5 km|It waits for eight minutes at 5 km","(28, 2)|(40, 0)","The visits are 20 minutes apart|The shuttle covers 6 km between visits","The gradient is −0.5 km/min|The speed is 30 km/h","There is a horizontal section|The graph ends at 10 km","A fall from 8 km to 6 km|A vertical jump of 2 km at one instant",
    [72,90],[72,60],[45,80],[20,24],"The two moving distances are equal|The whole-trip average is below 42 km/h",
    [15,30],[7,21],[16,52],[30,10],[18,16.7],[15,18.75],
    "The hover lasts ten seconds|The first vertical speed is 6 m/s","The height gradient is −3 m/s|The total vertical travel by 45 s is 150 m","The descent speed is 6 m/s|The height at 55 s is 30 m",
    [3,54],[-2.5,80],[0,360],[2,112],[1.5,165],
    [24,36],[120,180],[288,12],
    [10,25],"It rises with decreasing gradient|It is horizontal at the instant of stopping",[48,16],[6,10],
    [180,2160],"The speed graph is horizontal|The distance graph is a rising straight line",[0.05,960],[-0.1,3.78],
    [200,20],[20,2],[9,2],[36,108],[1.6,-2],[390,7.8],
    [6,10],[50,48],[0.1,720]
  ],[1,6,12,16,20,26,33,39,44,50,53,58,61,65,69,75],[1,5,9,13,18,19,20,25,28,32,36,38,39,42,45,49,52,53,54,56,58,60,61,62,67,68,69,74,75,76,77],7);
});

test("journey readings agree at all vertices and on every return leg",()=>{
  for(const [i,expected] of [20,16,60,10,240].entries()){
    const r=travel(i+1);
    assert.equal(r.distance,expected);
    assert.equal(r.read(60).distance,expected);
    r.times.forEach((t,k)=>assert.equal(r.read(t).position,r.positions[k]));
    for(let t=1;t<=r.total;t++){
      const p=r.read(t),prev=r.read(t-1);
      assert.ok(Math.abs(p.distance-prev.distance-Math.abs(p.position-prev.position))<1e-8);
    }
  }
  assert.deepEqual(travel(1).read(45),{t:45,position:5,distance:15});
  assert.equal(travel(4).legs[3].gradient,-0.5);
});
test("integrating a linear speed produces the distance curve in seconds or minutes",()=>{
  for(const u of [0,4,32,40])for(const v of [0,12,40])for(const min of [0,1]){
    const r=ramp([u,v,17,min]);
    assert.equal(r.duration,min?1020:17);
    assert.ok(Math.abs(r.at(r.duration).distance-r.distance)<1e-8);
    assert.equal(r.distance,ramp([v,u,17,min]).distance);
    for(let i=0;i<=100;i++){
      const time=r.duration*i/100,point=r.at(time);
      assert.ok(Math.abs(point.distance-time*(u+point.speed)/2)<1e-8);
      assert.ok(point.speed>=-1e-10);
    }
  }
  assert.deepEqual(stages([16,8,12,4]).areas,[64,192,32]);
  assert.equal(stages([12,10,25,5]).distance,390);
});
