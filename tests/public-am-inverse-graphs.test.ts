import assert from "node:assert/strict";
import test from "node:test";
import {amInverseGraphsDeck as deck} from "../src/lib/public-am-inverse-graphs-deck";
import {mirrorTrial,mirrorGrid,mirrorDrag} from "../src/lib/public-am-inverse-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.8 · reflect landmarks, intervals and fixed points",()=>{
  checkAdditionalHour(deck,"functions-inverse-graphs",21,[
    [-2,3],-4,"-1/2","~(-3,0)~","~(-2,-2)~|~(0,0)~|~(3,3)~",
    "1/2","~[0,4)~",[1,0],"-1/2","~y=-(x+1)/2~",
    [-1,1],"~(2,-2)~",[-3,1],"~y=-\\sqrt{x}~",[0,1],"1/4,3/2",
    "~(1/2,\\pi/6)~","~5\\pi/6~","~-\\pi/2~",[-1,1],"It is increasing.|It contains the origin.","~(-1/2,2\\pi/3)~",
    2,"1/3",0,"Every point stays fixed.","Its inverse is the same line.|The point ~(0,2)~ belongs to both graphs.|Only ~(1,1)~ is fixed.",
    [-3,1],"~[-1,3)~","-2/3"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(6,"0.5")&&ok(15,"1","0")&&ok(16,"0.25","1.5")&&ok(30,"-4/6"));
  for(const [n,...a] of [[1,3,-2],[2,4],[3,.5],[6,-2],[8,0,1],[9,2],[11,1,-1],[13,1,-3],
    [15,0],[16,1.5,.25],[20,1,-1],[23,-2],[24,.33],[25,1],[28,1,-3],[30,2/3]])assert(!ok(n,...a.map(String)));
});

test("Grid reflection is unique and the joining segment has its midpoint on y = x",()=>{
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let trial=0;trial<81;trial++){
    const d=mirrorTrial("amMirrorPair",[i,j,trial,2]);
    assert(d.kind==="point");
    assert.equal(d.hit,d.u===j&&d.w===i);
    assert.equal(mirrorGrid(d.u,d.w),trial);
    assert.equal(mirrorDrag(d,220+26.4*d.u,184-26.4*d.w),trial);
    if(d.hit){
      assert.equal(d.mid,(i+d.u)/2);
      assert.equal(d.mid,(j+d.w)/2);
    }
  }
});
function verify(d:ReturnType<typeof mirrorTrial>){
  assert(d.kind==="graph");
  const unit=264/(d.hi-d.lo);
  const probe=mirrorDrag(d,88+(d.x-d.lo)*unit,316-(d.x-d.lo)*unit);
  assert.equal(probe,d.probe);
  for(let i=0;i<=12;i++){
    const [x,y]=d.point(d.from+(d.to-d.from)*i/12);
    for(const v of [x,y])assert(v>=d.lo-1e-9&&v<=d.hi+1e-9);
  }
  return d;
}

test("Open endpoints belong to the matching high or low end after reversal",()=>{
  for(let card=0;card<4;card++)for(let mask=0;mask<4;mask++)for(let t=0;t<=4;t+=.5)for(const p of [0,1,2]){
    const d=verify(mirrorTrial("amMirrorSegment",[card,mask,t,p,2]));
    assert.equal(d.excluded,t===0&&!!(mask&1)||t===4&&!!(mask&2));
    const a=d.point(0)[1],b=d.point(4)[1];
    const left=mask&(a<b?1:2),right=mask&(a<b?2:1);
    assert.equal(d.detail,"Inverse inputs "+(left?"(":"[")+[Math.min(a,b),Math.max(a,b)].join(", ").replaceAll("-","−")+(right?")":"]"));
  }
});

test("Arcs and restricted waves cover only the intended interval and reverse to one angle",()=>{
  for(const p of [0,1,2]){
    for(const h of [-1,0,1])for(const k of [-1,0,1])for(const l of [0,1])for(const r of [0,1])for(let i=0;i<=4;i++){
      const d=verify(mirrorTrial("amMirrorArc",[h,k,l,r,i,p,2]));
      assert.equal(d.y+0,k+(r?-1:1)*(d.x-h)**2+0);
      assert.equal(h+(l?-1:1)*Math.sqrt(Math.abs(d.y-k)),d.x);
    }
    for(let w=0;w<4;w++){
      const heights=new Set<number>();
      for(let i=0;i<=6;i++){
        const d=verify(mirrorTrial("amMirrorWave",[w,i,p,2]));
        const angle=([-90,0,90,-180][w]+30*i)*Math.PI/180;
        assert(Math.abs(d.x-angle)<1e-9);
        assert(Math.abs(d.y-Math.sin(angle+(w%2)*Math.PI/2))<1e-9);
        heights.add(Math.round(d.y*1e9));
      }
      assert.equal(heights.size,7);
    }
  }
});

test("Identity, translation and a self-inverse line have different fixed point sets",()=>{
  for(let i=0;i<=3;i++)for(let j=-2;j<=2;j++)for(let x=-2;x<=2;x++){
    const d=verify(mirrorTrial("amFixedLine",[i,j,x,1,2]));
    if(i===2)assert.equal(d.detail,j?"No fixed point":"All points fixed");
    else{
      assert(d.fixed!==null);
      assert(Math.abs(d.point(d.fixed)[1]-d.fixed)<1e-9);
    }
    if(i===3)assert.equal(d.point(d.y)[1]+0,x);
  }
});
