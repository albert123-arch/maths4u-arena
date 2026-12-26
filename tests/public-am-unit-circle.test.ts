import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amUnitCircleDeck as deck} from "../src/lib/public-am-unit-circle-deck";
import {amUnitCircleLabs,unitTrial,exactMarks,angleFromDrag,nearestMark,nearbyTurn,exactUnitValues,positiveTurn,radianLabel,type AmUnitCircleModel} from "../src/lib/public-am-unit-circle-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const rad=(a:number)=>Math.PI*a/180;
const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,a+" vs "+b);
const clean=(x:number)=>Math.abs(x)<1e-10?0:x;
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return unitTrial(q.model as AmUnitCircleModel,q.seed);
};

test("0606 10.1a · signed turns, acute triangles, six exact values and axis cases",()=>{
  checkAdditionalHour(deck,"trig-exact-values",21,[
    235,[1,335],[-315,45],"8/3,120","~300^\\circ~|~11\\pi/3~ radians|~-420^\\circ~",
    [1,3],"~1/2,\\;\\sqrt3/2~",[1,.5],3,[7,147],
    25,"Quadrant IV","The reference angle is 55°.|The tangent is positive.",[320,40],"It is undefined because the x-coordinate is zero.",
    "~(-\\sqrt3/2,1/2)~",[-.5,3],.5,"The tangent is 1.|The sum of the coordinates is ~-\\sqrt2~.",0,.5,
    [-.6,.8], "39,12/5","17/8,-17/15","24/7,-25/24","The cotangent is zero.|The secant is undefined.|The cosecant is 1.",
    "-24/25,-24/7",[105,75],[-1,1],"-8/17,-17/15,15/8"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"16/6","120")&&ok(21,"2/4")&&ok(27,"-0.96","-48/14")&&ok(30,"-16/34","-34/30","1.875"));
  for(const [n,...v] of [
    [1,125],[2,2,25],[3,315,45],[4,2,120],[6,1,1],[8,1,.7],[9,1],[10,7,49],[11,65],[14,320,50],
    [17,.5,3],[18,-.5],[20,-2],[21,-.5],[22,.6,.8],[23,39,.4],[24,17/8,17/15],[25,-24/7,-25/24],
    [27,.96,24/7],[28,105,15],[29,1,1],[30,-8/17,-15/17,8/15]
  ])assert(!ok(n,...v.map(String)));
  assert.equal(labAt(3).a,45);
  assert.equal(labAt(5).a,300);
  assert.equal(labAt(11).ref,25);
  assert.equal(labAt(15).entries[2],"not defined");
  assert.equal(labAt(17).degrees,-120);
  assert.equal(labAt(18).degrees,750);
  assert.equal(labAt(19).degrees,-135);
  assert.equal(labAt(21).entries[2],"−√3/3");
  assert.deepEqual(labAt(25).entries,["-7/25","-24/25","7/24","-25/7","-25/24","24/7"]);
  assert.deepEqual(labAt(26).entries,["1","0","not defined","1","not defined","0"]);
  assert.equal(labAt(28).ref,75);
  assert.equal(labAt(29).degrees,495);
  assert.deepEqual(labAt(30).entries,["-8/17","-15/17","8/15","-17/8","-17/15","15/8"]);
});

function numberOf(label:string){
  const [top,bottom="1"]=label.replace("−","-").split("/");
  const [k,s]=top.split("√");
  return (s?(k==="-"?-1:Number(k||1))*Math.sqrt(Number(s)):Number(k))/Number(bottom);
}

test("0606 10.1a · all laboratory settings agree with independent circular projections",()=>{
  const tex=new Set<string>();
  let count=0;
  for(const model of Object.keys(amUnitCircleLabs) as AmUnitCircleModel[]){
    const lab=amUnitCircleLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=unitTrial(model,v);
      count++;
      assert.doesNotMatch(d.report+d.header+d.note+d.summary,/NaN|Infinity|undefined/);
      d.reason.forEach(t=>tex.add(t));
      assert(d.a>=0&&d.a<360&&d.ref>=0&&d.ref<=90);
      const x=clean(Math.cos(rad(d.degrees))),y=clean(Math.sin(rad(d.degrees)));
      close(d.x,x);
      close(d.y,y);
      close(x*x+y*y,1);
      close(Math.cos(rad(d.ref)),Math.abs(x));
      if(d.ray){
        close(Math.hypot(d.X,d.Y),d.r);
        close(d.r*x,d.X);
        close(d.r*y,d.Y);
      }
      if(!d.ray)assert.equal(angleFromDrag(x,y),d.a);
      if(d.marked)assert.equal(nearestMark(d.degrees),v[0]);
      const expected=[y,x,y/x,1/y,1/x,x/y];
      assert.equal(d.entries.length,6);
      expected.forEach((value,i)=>{
        const entry=d.entries[i];
        if(!Number.isFinite(value))assert.equal(entry,"not defined");
        else if(d.signs||d.rotation)assert.equal(entry,value>0?"+":value<0?"−":"0");
        else close(numberOf(entry),value);
      });
    }
    scan([]);
  }
  for(const t of tex)katex.renderToString(t,{strict:"error",throwOnError:true});
  assert.equal(count,3*(289*2+3*2+72+16*5*2+5*4*2));
});

test("0606 10.1a · reflection, wraparound and negative radian labels",()=>{
  assert.equal(nearbyTurn(5,355),365);
  assert.equal(nearbyTurn(355,0),-5);
  assert.equal(nearbyTurn(0,-715),-720);
  assert.equal(nearbyTurn(0,715),720);
  assert.equal(nearestMark(355),0);
  assert.equal(nearestMark(-60),13);
  assert.equal(radianLabel(-510),"−17π/6");
  assert.equal(radianLabel(0),"0");
  assert.equal(radianLabel(180),"π");
  assert.throws(()=>exactUnitValues(35),RangeError);
  for(const deg of exactMarks){
    assert.deepEqual(exactUnitValues(deg),exactUnitValues(deg-720));
    assert.equal(exactUnitValues(-deg)[1],exactUnitValues(deg)[1]);
    assert.equal(exactUnitValues(180-deg)[0],exactUnitValues(deg)[0]);
  }
  for(let i=-720;i<=720;i+=5){
    const d=positiveTurn(i);
    assert.equal(nearbyTurn(d,i),i);
    assert.equal(positiveTurn(-d),positiveTurn(-i));
  }
});

test("0606 10.1a · six worked examples and the three independent tasks",()=>{
  close(rad(-510),-17*Math.PI/6);
  close(rad(positiveTurn(-510)),7*Math.PI/6);
  close(Math.sin(rad(45)),Math.SQRT1_2);
  close(Math.sin(rad(145)),Math.sin(rad(35)));
  close(Math.tan(rad(145)),-Math.tan(rad(35)));
  close(Math.cos(rad(145)),-Math.cos(rad(35)));
  close(Math.cos(17*Math.PI/4),Math.SQRT1_2);
  close(Math.tan(17*Math.PI/4),1);
  assert.deepEqual(unitTrial("amSixRatios",[2,4,1,2]).entries,["-5/13","12/13","-5/12","-13/5","13/12","-12/5"]);
  close(Math.cos(rad(300)),.5);
  close(Math.sin(-Math.PI/3),-Math.sqrt(3)/2);
  close(-19*Math.PI/6+4*Math.PI,rad(150));
  assert.deepEqual(exactUnitValues(150).slice(0,2),["1/2","−√3/2"]);
  close(Math.sin(rad(225))*Math.cos(rad(315)),-.5);
  assert.deepEqual(unitTrial("amSixRatios",[2,2,1,2]).entries,["5/13","-12/13","-5/12","13/5","-13/12","-12/5"]);
});
