import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amTwoCirclesDeck as deck} from "../src/lib/public-am-two-circles-deck";
import {amTwoCirclesLabs,compareCircles,pairTrial,type AmTwoCirclesModel} from "../src/lib/public-am-two-circles-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8,x+" vs "+y);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return pairTrial(q.model as AmTwoCirclesModel,q.seed);
};

test("0606 8.4 · both contact limits, subtraction and exact shared points",()=>{
  checkAdditionalHour(deck,"circles-two-circles",21,[
    2,"They touch internally.",0,"Every point on either circle belongs to both.",[3,7,5],
    [1.2,1.6],[10,2],"~(13/5,-11/5)~",[1,7],0,
    3,1,"~y=0~",4,"There are no real common points.",[-.5,3],
    [-3,5],6,[-4,6],"~2\\sqrt5~",[4,8],
    "~(1,3)~|~(3,1)~",[3,4],[1,2],[.8,2.6],75,[.2,.4],
    1,[2,24],[4,0,-4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"12/10","8/5")&&ok(9,"7","1")&&ok(17,"5","-3")&&ok(25,"4/5","26/10")&&ok(27,"1/5","2/5"));
  for(const [n,...v] of [
    [1,1],[3,2],[5,2,8,7],[6,1.6,1.2],[7,100,2],[9,1,1],[10,2],
    [11,6],[12,-1],[14,2],[16,.5,3],[17,-4,4],[18,3],[19,4,6],[21,4,4],
    [23,5,0],[24,-1,0],[25,4,1],[26,25],[27,.4,.2],[28,2],[29,2,6],[30,4,2,0]
  ])assert(!ok(n,...v.map(String)));
  assert.deepEqual([11,12,13,14,15,16].map(n=>labAt(n).line),["x = 3","x = 1","y = 0","x+y = 4","2x = 5","x+2y = 6"]);
  assert.equal(labAt(14).second,"2x²+2y²-16x-16y+44=0");
  assert.equal(labAt(15).points.length,0);
  assert.deepEqual(labAt(19).mid,[-4,0]);
  assert.equal(labAt(26).chord2,75);
  assert.equal(labAt(30).line,"2x-y = 4");
});

test("0606 8.4 · all seven cases and every editable construction",()=>{
  const seen=new Set<string>(),kinds=new Set<string>();
  for(const model of Object.keys(amTwoCirclesLabs) as AmTwoCirclesModel[]){
    const lab=amTwoCirclesLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const t=pairTrial(model,v);
      assert.doesNotMatch(t.report+t.first+t.second+t.answer,/NaN|Infinity|undefined/);
      if(t.mode!==2)return;
      t.reason.forEach(x=>seen.add(x));
      const {a,b,c,d,r,s,r2,s2,points,mid,U,V,W}=t;
      const l=Math.hypot(c-a,d-b),lo=Math.abs(r-s),hi=r+s;
      const expected=!l?r===s?"Coincident":"Concentric":Math.abs(l-lo)<1e-9?"Internal contact":
        Math.abs(l-hi)<1e-9?"External contact":l<lo?"Nested":l>hi?"Separate":"Two crossings";
      assert.equal(t.kind,expected);
      kinds.add(t.kind);
      assert.equal(points.length,expected==="Two crossings"?2:expected.endsWith("contact")?1:0);
      const reverse=compareCircles(c,d,s2,a,b,r2);
      assert.equal(reverse.kind,t.kind);
      assert.equal(reverse.line,t.line);
      if(l){
        close(mid[0]*U+mid[1]*V,W);
        close((mid[0]-a)*(d-b),(mid[1]-b)*(c-a));
      }else assert.equal(t.line,"");
      for(const [x,y] of points){
        close((x-a)**2+(y-b)**2,r2);
        close((x-c)**2+(y-d)**2,s2);
        close(x*U+y*V,W);
      }
      if(points.length===2){
        const [[x,y],[u,w]]=points;
        close(t.chord2,(x-u)**2+(y-w)**2);
        close(mid[0],(x+u)/2);
        close(mid[1],(y+w)/2);
        close(t.chord2,4*(r2-(mid[0]-a)**2-(mid[1]-b)**2));
        close((x-u)*(c-a)+(y-w)*(d-b),0);
      }else assert.equal(t.chord2,0);
    }
    scan([]);
  }
  assert.equal(kinds.size,7);
  for(const tex of seen)katex.renderToString(tex,{strict:"error",throwOnError:true});
});

test("0606 8.4 · strict boundaries, internal contact and a fractional endpoint",()=>{
  const range=Array.from({length:14},(_,d)=>d);
  assert.deepEqual(range.filter(d=>compareCircles(0,0,25,d,0,9).points.length===2),[3,4,5,6,7]);
  assert.deepEqual(range.slice(1).filter(s=>compareCircles(0,0,16,3,0,s*s).points.length===1),[1,7]);
  for(const [n,x,y] of [[6,1.2,1.6],[8,2.6,-2.2],[23,3,4],[24,1,2],[25,.8,2.6],[27,.2,.4],[30,0,-4]]){
    assert(labAt(n).points.some(([u,v])=>Math.hypot(x-u,y-v)<1e-9));
  }
  assert.deepEqual([18,19,20,21,29].map(n=>labAt(n).chord2),[36,36,20,64,24]);
});

test("0606 8.4 · six examples and independent study",()=>{
  const kind=(r:number,s:number,d:number)=>compareCircles(0,0,r*r,d,0,s*s).kind;
  assert.deepEqual([8,3,2].map(d=>kind(7,4,d)),["Two crossings","Internal contact","Nested"]);
  const contact=compareCircles(1,2,16,7,10,36).points[0];
  close(contact[0],17/5);close(contact[1],26/5);
  assert.equal(compareCircles(0,0,16,4,0,24).chord2,60);
  assert.deepEqual(compareCircles(-1,1,20,3,1,20).points,[[1,5],[1,-3]]);
  assert.deepEqual(compareCircles(0,0,13,1,-1,13).points,[[3,2],[-2,-3]]);
  assert.equal(compareCircles(0,0,5,2,0,5).chord2,16);
  assert.deepEqual([4,5,9,11].map(d=>kind(8,3,d)),["Nested","Internal contact","Two crossings","External contact"]);
  const vertical=compareCircles(0,0,20,4,0,20);
  assert.equal(vertical.line,"x = 2");
  assert.equal(vertical.chord2,64);
  assert.deepEqual(compareCircles(0,0,10,3,3,16).points,[[-1,3],[3,-1]]);
});
