import test from "node:test";
import assert from "node:assert/strict";
import {polygonsDeck as deck} from "../src/lib/public-polygons-deck";
import {checkLesson} from "./public-lesson-checks";
import {deg,exterior,fan,interior,interiorTotal,outline,tiling,type Vertex} from "../src/lib/public-polygons-tools";

test("3.4 original prompts, exact angles, ordered results and timed selection",()=>{
  checkLesson(deck,[
    "Irregular and convex","Concave octagon","All five interior angles are equal","An interior angle exceeds 180°",
    6,6,1440,"The fan has n − 2 triangles",13,
    107,125,212,"The mean interior angle is 135°",143,
    360,80,43,40,150,
    144,[24,156,2340],"900/7",30,
    24,13,16,"No, 26 does not divide 360 exactly",
    3,36,"Equilateral triangle|Square|Regular hexagon",
    4,12,"These corners fit at one point",
    1620,20,45
  ],[1,5,10,15,20,24,28,31,34],[1,4,5,8,10,13,15,18,20,23,24,27,28,30,32,34,35,36],6);
  const checked:Record<number,number|string>={
    5:8-2,6:9-3,7:180*8,9:11+2,10:540-116-94-102-121,11:(720-104-117-126-123)/2,
    12:540-82-76-91-79,14:(900-633+19)/2,15:360,16:360-61-74-86-59,17:180-137,
    18:360/9,19:360/12*5,20:180-360/10,21:[360/15,180-360/15,180*13].join(","),22:deg(180*5,7).slice(0,-1),
    23:360/6-360/12,24:360/(180-165),25:1980/180+2,26:360/(180/8),
    28:360/120,29:360-3*108,31:360/(180-(360-270)),32:360/(180-(360-90-120)),
    34:9*180,35:360/18,36:3*135-360
  };
  assert.equal(Object.keys(checked).length,deck.fullLesson.filter(q=>!q.choices).length);
  for(const [key,value] of Object.entries(checked))assert.equal(deck.fullLesson[+key-1].answer,String(value));
});

const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-7);
function area(pts:Vertex[]){
  return pts.reduce((v,[x,y],i)=>{
    const [u,w]=pts[(i+1)%pts.length];
    return v+(x*w-y*u)/2;
  },0);
}
test("3.4 fans fill the actual polygon and only the dent has a reflex corner",()=>{
  for(let n=3;n<=16;n++)for(const kind of [1,2]){
    const whole=outline(n,kind),tris=fan(n,kind);
    assert.equal(tris.length,n-2);
    assert.ok(tris.every(t=>area(t)>0));
    close(tris.reduce((a,t)=>a+area(t),0),area(whole));
  }
  for(let n=4;n<=12;n++)for(const kind of [1,2,3]){
    const pts=outline(n,kind);
    for(let i=0;i<n;i++){
      const corner=area([pts[(i+n-1)%n],pts[i],pts[(i+1)%n]]);
      assert.equal(corner<0,i===0&&kind===3);
      assert.ok(Math.abs(corner)>1e-7);
    }
  }
  for(let n=3;n<=120;n++){
    close(interiorTotal(n),180*n-360);
    close(interior(n)+exterior(n),180);
    close(n*exterior(n),360);
  }
  assert.equal(deg(360,16),"22.5°");
  assert.equal(deg(360,14),"180/7°");
});
test("3.4 all tile edges, shared vertices and exact gap or overlap",()=>{
  const fits:number[]=[];
  for(let n=3;n<=12;n++)for(let count=1;count<=6;count++){
    const t=tiling(Array(count).fill(n));
    if(t.rest===0)fits.push(n);
    close(t.rest/t.den,360-count*(180-360/n));
  }
  assert.deepEqual(fits,[3,4,6]);
  for(let a=3;a<=12;a++)for(let b=3;b<=12;b++)for(let c=3;c<=12;c++){
    const t=tiling([a,b,c]);
    close(t.rest/t.den,360/a+360/b+360/c-180);
    for(const [i,pts] of t.tiles.entries()){
      const next=t.tiles[(i+1)%3];
      for(const [j,[x,y]] of pts.entries()){
        const [u,v]=pts[(j+1)%pts.length];
        close(Math.hypot(x-u,y-v),1);
      }
      if(i===2&&t.rest!==0)continue;
      close(pts.at(-1)![0],next[1][0]);
      close(pts.at(-1)![1],next[1][1]);
    }
  }
  assert.equal(tiling([4,6,12]).rest,0);
  assert.equal(tiling([5,5,10]).rest,0);
});
