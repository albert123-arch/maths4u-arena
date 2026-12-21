import test from "node:test";
import assert from "node:assert/strict";
import {circlesDeck as deck} from "../src/lib/public-circles-deck";
import {checkLesson} from "./public-lesson-checks";
import {arcPath,circlesLabs,contact,onCircle,regionName,tangentTriangle} from "../src/lib/public-circles-tools";

test("3.5 circle definitions, construction choices, exact values and timed selection",()=>{
  checkLesson(deck,[
    "Radius","Diameter|Chord","Circumference",6.8,
    "Join A straight to B","Minor arc","OA and OB","Minor segment",
    "Major sector","Major segment",264,"AB is a diameter",
    "Tangent",2,3,1,
    "OTP",32,"The radius must end at T",25,
    90,53,"ACB is an angle in a semicircle",
    "Minor segment",1,49
  ],[1,5,9,13,17,21,24],[1,2,4,5,6,8,9,10,12,13,15,17,18,20,21,23,24,25,26],7);
  const actual=deck.fullLesson.filter(x=>!x.choices).map(x=>Number(x.answer));
  assert.deepEqual(actual,[13.6/2,360-96,2,13-10,1,90-58,(90-6-9)/3,90,90-37,1,90-41]);
  assert.equal(deck.fullLesson[19].seed[0],2*Number(deck.fullLesson[19].answer)+6);
  assert.equal(deck.fullLesson[25].seed[0]+Number(deck.fullLesson[25].answer),90);
});

const close=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-7);
test("3.5 exact radii, complementary arcs and correct half-turn boundaries",()=>{
  for(let a=36;a<=324;a++){
    const [x,y]=onCircle(a);
    close(Math.hypot(x,y),112);
    const chord=Math.hypot(112-x,y);
    close(chord,224*Math.sin(a*Math.PI/360));
    assert.equal(regionName(a,2),a===180?"Diameter":"Chord");
    assert.equal(regionName(a,3)===regionName(a,4),a===180);
    assert.equal(arcPath(a).includes(" 0 1 0 "),a>180);
    if(a!==180)assert.equal(regionName(a,1).startsWith("Major"),a>180);
  }
});

test("3.5 line contacts, tangent and moving angle in a semicircle",()=>{
  for(let d=0;d<=13;d++){
    const hit=contact(d);
    assert.equal(hit.count,d===10?1:d<10?2:0);
    if(hit.count)close(Math.hypot(hit.half,d),10);
  }
  for(let angle=18;angle<=72;angle++){
    const {r,h}=tangentTriangle(angle);
    close(Math.atan2(h,r)*180/Math.PI,angle);
    close(Math.atan2(r,h)*180/Math.PI,90-angle);
    assert.ok(r+h<=222.000001);
    assert.match(circlesLabs.circleAtP.result([angle,1]),new RegExp("TOP "+(90-angle)+"°"));
  }
  for(let a=28;a<=152;a++){
    const [x,y]=onCircle(a);
    close((-112-x)*(112-x)+y*y,0);
    close(Math.atan2(-y,x+112)*180/Math.PI,a/2);
    close(Math.atan2(-y,112-x)*180/Math.PI,90-a/2);
  }
});
