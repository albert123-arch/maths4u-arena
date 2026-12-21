import test from "node:test";
import assert from "node:assert/strict";
import {perimeterDeck as deck} from "../src/lib/public-perimeter-deck";
import {checkLesson} from "./public-lesson-checks";
import {footprint,panel,perimeterLabs,sector} from "../src/lib/public-perimeter-tools";
import {boxMesh,projectSolid} from "../src/lib/public-solid-view";

test("7.1 eight parts, exact answers, 60 minutes and three independent exits",()=>{
  checkLesson(deck,[
    "cm","Cover a lid|Paint the four walls","1000 cm³|1 dm³|1000 mL",2050,40.5,3600,0.86,12000,[49,343],[560,560],375,28.5,[30000,3000000],56,202,
    43,2.7,560,36,30,36,74,1.4,56,"17 m|11 m|5 m twice",64,62,63,[8,40],7.2,"Meets the base line at 90°",176,"Base|Area|Height",14.4,[40,60],102,153,6500,"Half base × height",[48,96],[28,36],
    102,[46,56],108,84,19,[279,72],60,49.5,296,74,126,162,145,112,20,"17 × 8|14 × 8 + 6 × 4|20 × 8 − 6 × 4",40,25,
    13,6,9,9.5,12,4,6,[11,15],"3 by 18 and 8 by 8",2,36,132,[7,8],
    17,4,"88.0","50.27","113.10","176.71","452.39","38.48",13.7,21.5,99.5,30.9,"Four discs of radius 4.5 cm|Nine discs of radius 3 cm",3.14,85,10,1018,[75,452],[3,9],25,28,56.5,"Square by 1.5",6.28,
    [16,64],[27,182.25],[11,30.25],[32,256],225,22,[65,26],[144,36],[13,26],[256,64],8,3,"121/2",9,[16,8],24,20,"r(π + 2)",42,[10,11],[196,-49],
    "1/8",7,27,[20,5],[6,45],60,12,108,14,90,"7/2",5.65,[24,19],120,63,
    "Perimeter only",[54,5],[228,18],[120,-8],[46,7],[60,16],[300,36],240,[40,8],[280,-25],[26,8],[-50,25],[8,18],42,[22,14],2,
    [3600,216],[152,62],[46,6]
  ],[1,16,42,60,73,97,118,133,149],[1,6,13,16,25,30,40,43,48,58,62,68,71,74,82,90,99,105,111,118,121,130,133,138,147,149,150,151],7);
});

test("Sliding the top preserves area. Moving the cut adds two depths.",()=>{
  for(let x=-12;x<=12;x++){
    assert.equal(footprint([20,12,6,x]).area,96);
    assert.equal(footprint([20,0,6,x]).area,60);
  }
  assert.equal(footprint([20,12,6,0]).boundary,48);
  for(let d=1;d<30;d++){
    const edge=panel([8,3,4,d,0]),inside=panel([8,3,4,d,1]);
    assert.equal(edge.area,12*3+8*d);
    assert.equal(inside.area,edge.area);
    assert.equal(inside.perimeter-edge.perimeter,2*d);
  }
});
test("Opposite sweeps, decimal annuli and equal cut/added arcs",()=>{
  for(let angle=1;angle<360;angle++){
    const sum=sector([7,angle]).length+sector([7,360-angle]).length;
    assert.ok(Math.abs(sum-14*Math.PI)<1e-12);
  }
  assert.deepEqual(sector([12,285]),{area:"114π",arc:"19π",length:12*285*Math.PI/180});
  assert.match(perimeterLabs.paRing.result([.3,.4]),/2π\/5.*2π units/);
  const ends=[0,1].map(c=>perimeterLabs.paJoin.result([4,11,c]));
  assert.deepEqual(ends,["Perimeter = 38 + 4π units · area = 120 + 8π square units.","Perimeter = 38 + 4π units · area = 120 − 8π square units."]);
});
test("The top face stays visible throughout a rotation of the unit cube",()=>{
  for(let angle=0;angle<360;angle++){
    const {visible}=projectSolid(boxMesh(5,5,5),angle,24);
    assert.equal(visible.length,angle%90===0?2:3);
    assert.ok(visible.find(f=>f.index===0));
    for(const f of visible)assert.doesNotMatch(f.path,/NaN|Infinity/);
  }
});
