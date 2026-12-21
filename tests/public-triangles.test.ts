import test from "node:test";
import assert from "node:assert/strict";
import {trianglesDeck as deck} from "../src/lib/public-triangles-deck";
import {checkLesson} from "./public-lesson-checks";
import {angleClass,fitTriangle,fromSides,shape,sideClass,vertexAngles} from "../src/lib/public-triangles-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";

test("3.2 verified solutions, timed plan and shared readers",()=>{
  checkLesson(deck,[
    "Isosceles","Equilateral","Scalene","AC",
    "A straight segment","8|16",18,9,
    "Acute-angled","Right-angled|Isosceles","BAC","Obtuse-angled","Obtuse and isosceles|Right-angled and scalene",
    "Parallel to AB",57,"They fill a straight angle","Use a parallel and alternate angles",
    66,1,80,47,66.5,
    "A + C|180° − B",67,85,"BAC",
    76,54,23,
    "Scalene",130,"Equal alternate angles"
  ],[1,5,9,14,18,23,27,30],[1,3,5,7,9,11,13,14,16,18,20,22,23,25,28,30,31,32],6);
  for(const key of new Set(deck.groups.map(g=>g.reading))){
    const links=publicLessonsFor("igcse-0580-"+key).map(x=>x.section);
    assert.deepEqual(links.slice(0,2),["3.1","3.2"]);
  }
  assert.deepEqual(publicLessonsFor("toString"),[]);
  assert.equal(2*Number(deck.fullLesson[21].answer)+47,180);
  const x=Number(deck.fullLesson[28].answer);
  assert.equal(2*x+7+3*x-4,118);
});

test("3.2 every rod combination gives a correctly scaled shape or rejects the three collinear or unreachable points",()=>{
  const distance=([x,y]:number[],[u,v]:number[])=>Math.hypot(x-u,y-v);
  for(let i=1;i<=20;i++)for(let j=1;j<=20;j++)for(let k=1;k<=20;k++){
    const lengths=[i,j,k],t=fromSides(lengths);
    const [p,q,r]=[...lengths].sort((x,y)=>x-y);
    if(p+q<=r){assert.equal(t,null);continue;}
    assert.ok(t);
    assert.equal(sideClass(lengths),p===r?"equilateral":p===q||q===r?"isosceles":"scalene");
    const d=p*p+q*q-r*r;
    assert.equal(angleClass(t),d===0?"right-angled":d>0?"acute-angled":"obtuse-angled");
    const [a,b,c]=fitTriangle(t,false);
    assert.ok(Math.abs(distance(a,b)/i-distance(b,c)/j)<1e-7);
    assert.ok(Math.abs(distance(a,b)/i-distance(c,a)/k)<1e-7);
  }
});

test("3.2 exterior and straight-line proofs, fitted rays, drag and reflection",()=>{
  for(let a=15;a<=145;a++)for(let b=15;b<=145;b++){
    const triangle=shape("triOutside",[a,b,1]);
    if(a+b>=180){assert.equal(triangle,null);continue;}
    assert.ok(triangle);
    assert.equal(a+triangle.c,180-b);
    for(const outside of [false,true]){
      const pts=fitTriangle(triangle,outside);
      assert.ok(pts.every(([x,y])=>x>=59&&x<=(outside?344.5:436)+1e-7&&y>=72&&y<=254));
      const [[x,y],[u],[m,n]]=pts;
      assert.ok(Math.abs(Math.atan2(y-n,m-x)*180/Math.PI-a)<1e-7);
      assert.ok(Math.abs(Math.atan2(y-n,u-m)*180/Math.PI-b)<1e-7);
    }
  }
  assert.equal(vertexAngles([90,140]).a,90);
  assert.equal(vertexAngles([430,200]).b,90);
  assert.equal(vertexAngles([260,96]).c,90);
  assert.equal(angleClass(vertexAngles([260,215])),"obtuse-angled");
  for(let c=18;c<=150;c++)assert.deepEqual(shape("triEqual",[c]),{a:90-c/2,b:90-c/2,c});
});
