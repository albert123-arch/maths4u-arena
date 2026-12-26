import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amTangentGraphsDeck as deck} from "../src/lib/public-am-tangent-graphs-deck";
import {amTangentGraphsLabs,tangentGraphTrial,gapStep,branchHeight,windowEnd,type AmTangentGraphsModel} from "../src/lib/public-am-tangent-graphs-tools";
import {waveTrace,tangentCuts} from "../src/lib/public-am-amplitude-period-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
const rad=(x:number)=>Math.PI*x/180;
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return tangentGraphTrial(q.model as AmTangentGraphsModel,q.seed);
};

test("0606 10.3b · excluded endpoints, branches, levels and recovered controls",()=>{
  checkAdditionalHour(deck,"trig-tangent-modulus",21,[
    "A vertical asymptote with no plotted point on it.",[45,135],[-1,1],[60,180],"~x=-\\pi/6~|~x=\\pi/6~",[2,6],
    [-1,1,3],[-22.5,-4],[.5,3],[-60,-2],[30,-2],
    [-3,270],"Multiply all heights by 3.|Move the graph up 1 unit.",[5,22.5],[3,2,-2],[216,3],
    [2,1],[4,3],[180,1],"~x=-90^\\circ~|~x=-30^\\circ~|~x=30^\\circ~",[0,-1],[-1,5],
    [45,225],3,[.1875,.4375],[-90,30],[1,-.5],
    "4/3,8/3",[-120,2],"4,1/3,-2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-45/2","-4")&&ok(25,"3/16","7/16")&&ok(28,"8/6","16/6")&&ok(30,"4","2/6","-2"));
  for(const [n,...v] of [
    [2,90,270],[3,-.5,.5],[4,135,405],[6,1,3],[7,-2,0,2],[8,-45,-4],[9,.25,3],[10,-60,-3],
    [11,60,-2],[12,-3,90],[14,5,45],[15,1,2,-2],[16,150,3],[17,2,3],[18,4,5],[19,90,1],
    [21,2,-1],[22,-2,2],[23,45,135],[24,1],[25,.75,1.75],[26,-30,90],[27,1,.5],
    [28,1.5,3],[29,120,3],[30,4,3,-2]
  ])assert(!ok(n,...v.map(String)));
  assert.deepEqual(labAt(5).labels,["−π/6","π/6"]);
  assert.deepEqual(labAt(18).poles,[-135,-45,45,135]);
  assert.deepEqual(labAt(19).poles,[180]);
  assert.deepEqual(labAt(20).poles,[-90,-30,30]);
  assert.deepEqual(labAt(21).labels,["−3π/4","3π/4"]);
  assert.deepEqual(labAt(22).poles,[]);
  assert.deepEqual(labAt(23).hits.map(p=>p.x),[45,225]);
  assert.deepEqual(labAt(24).hits.map(p=>p.x),[-90,0,90]);
  const d=labAt(25);
  assert.deepEqual(d.hits.map(p=>d.axis(p.x)),["3π/16","7π/16"]);
  assert.deepEqual(labAt(26).hits.map(p=>p.x),[-90,30]);
  assert.deepEqual(labAt(29).inner,[-120]);
  assert.deepEqual(labAt(30).wave,[4,1/3,-2]);
});

test("0606 10.3b · every graph setting, all singularities and intersections",()=>{
  const tex=new Set<string>(),checked=new Set<string>();
  for(const model of Object.keys(amTangentGraphsLabs) as AmTangentGraphsModel[]){
    const lab=amTangentGraphsLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=tangentGraphTrial(model,v);
      assert.doesNotMatch(d.report+d.header+d.note+d.summary,/NaN|Infinity|undefined/);
      assert.equal(d.report,lab.result(v));
      if(d.mode!==2)return;
      d.reason.forEach(t=>tex.add(t));
      const {a,b,c,lo,hi}=d;
      close(d.t*b,180);
      const poles=d.marks.filter(p=>Math.abs(Math.cos(rad(p.x*b)))<1e-9);
      assert.equal(d.poles.length,poles.length);
      for(const [i,p] of poles.entries()){
        close(p.x,d.poles[i]);
        assert.equal(p.y,null);
      }
      for(const p of d.marks)if(p.y!==null)close(p.y,a*Math.tan(rad(p.x*b))+c);
      if(d.gaps)assert.equal(gapStep(46+45*v[2]),v[2]);
      if(d.branch){
        assert.equal(branchHeight(180-11*v[2]),v[2]);
        assert.equal(d.summary==="Point fits",d.at.y===v[2]);
      }
      if(d.crop){
        assert.equal(windowEnd(226+30*v[1]),v[1]);
        assert.equal(windowEnd(226+30*v[2]),v[2]);
      }
      if(d.slice){
        const solutions=Array.from({length:9},(_,i)=>(Math.atan((d.level-c)/a)*180/Math.PI+180*(i-4))/b)
          .filter(x=>x>=lo-1e-8&&x<=hi+1e-8);
        assert.equal(d.hits.length,solutions.length);
        solutions.forEach((x,i)=>close(x,d.hits[i].x));
      }
      const id=[a,b,c,lo,hi].join("/");
      if(checked.has(id))return;
      checked.add(id);
      const pieces=waveTrace(2,a,b,c,lo,hi,9);
      assert.equal(pieces.length,d.pieces);
      for(const pts of pieces){
        const first=pts[0][0],last=pts.at(-1)![0];
        assert(first>=lo-1e-9&&last<=hi+1e-9);
        for(const x of d.poles)assert(x<first||x>last);
        let prev=-Infinity;
        for(const [x,y] of pts){
          assert(y>prev&&Math.abs(y)<=9.000001);
          close(y,a*Math.tan(rad(b*x))+c);
          prev=y;
        }
      }
    }
    scan([]);
  }
  assert(checked.size>600);
  for(const t of tex)katex.renderToString(t,{strict:"error",throwOnError:true});
});

test("0606 10.3b · demonstrations and independent sketch checks",()=>{
  assert.deepEqual(tangentCuts(4,0,90),[22.5,67.5]);
  for(const [x,y] of [[-15,-3],[0,1],[15,5]])close(4*Math.tan(rad(x*3))+1,y);
  assert.deepEqual(tangentCuts(.5,0,360),[180]);
  close(3*Math.tan(rad(90/2))-4,-1);
  assert.deepEqual(tangentCuts(1,-90,135),[-90,90]);
  close(Math.tan(rad(135)),-1);
  for(const x of [45,225])close(3*Math.tan(rad(x))-1,2);
  close(2*Math.tan(rad(180))+3,3);
  assert.deepEqual(tangentCuts(3,-60,120),[-30,30,90]);
  assert.deepEqual(tangentCuts(.5,0,720),[180,540]);
  for(const x of [270,630])close(Math.tan(rad(x/2)),-1);
  assert.deepEqual(tangentCuts(1.5,-60,60),[-60,60]);
  close(3*Math.tan(rad(1.5*30))+2,5);
});
