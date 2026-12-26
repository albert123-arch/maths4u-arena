import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCompoundCircularDeck as deck} from "../src/lib/public-am-compound-circular-deck";
import {amCompoundCircularLabs,compoundExperiment,gapAngles,gapGeometry,type AmCompoundCircularModel} from "../src/lib/public-am-compound-circular-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return compoundExperiment(q.model as AmCompoundCircularModel,q.seed);
};

test("0606 9.1e · sixty minutes, rings, caps, holes, tangent gaps and joins",()=>{
  checkAdditionalHour(deck,"circular-compound-circular-shapes",21,[
    [65,36],"~0.75(8^2-6^2)~",[90,53],[2.5,38.5],[16,8],
    [112,8],[38,3],"The perimeters are equal.|The areas differ by ~25\\pi~ cm².",183.45,17,[7,14],
    [64,6],[312,18],"The total rim length stays the same.|The area removed doubles.",3,[259.47,134.27],
    "~9\\tan(0.6)~",[6.74,24.68],20.07,"1/3,5.38","2/3,27.79",
    [5,3],28.5,[43.75,27.5],12,[20,4],[1.5,30],[1.5,48],[16,8],[17.65,30.24]
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(!ok(1,"25","36")&&!ok(3,"90","45")&&ok(4,"5/2","77/2")&&!ok(5,"16","0"));
  assert(!ok(6,"112","32")&&!ok(7,"44","3")&&!ok(9,"296.55")&&!ok(10,"13")&&!ok(11,"14","7"));
  assert(!ok(12,"64","3")&&!ok(13,"312","12")&&!ok(15,"6")&&!ok(16,"259.47","84"));
  assert(!ok(18,"6.74","13.48")&&!ok(19,"56.07")&&ok(20,"2/6","5.38")&&!ok(21,"1/3","27.79"));
  assert(!ok(22,"3","5")&&!ok(23,"34.5")&&!ok(24,"43.75","37.5")&&!ok(25,"6"));
  assert(!ok(26,"20","6")&&!ok(27,"1.5","28")&&!ok(28,"2","64")&&!ok(29,"16","-8")&&!ok(30,"30.24","17.65"));
  assert.equal(deck.groups.at(-1)?.start,28);
  for(const n of [1,3,16,24,30])assert.equal(labAt(n).answer,deck.fullLesson[n-1].answer);
  assert.equal(labAt(9).size,"183.45");
  assert.equal(labAt(19).size,"20.07");
  assert.equal(labAt(20).size,"5.38");
  assert.equal(labAt(21).length,"27.79");
  assert.equal(labAt(23).perimeter,28.5);
});

test("0606 9.1e · every layer and shape parameter satisfies an independent geometric identity",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amCompoundCircularLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=compoundExperiment(key as AmCompoundCircularModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.header+d.report,/Infinity|NaN|undefined/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      const {r,v:L,angle:t,area:A,perimeter:P}=d;
      assert(A>0&&P>0);
      if(d.ring){
        close(A,(r+L/2)*t*L);
        close(P,2*(A/L+L));
      }else if(d.cap){
        assert(L>r);
        close(P,2*(L+2*r)-2*r+Math.PI*r);
        close(Math.abs(A-2*r*L),Math.PI*r*r/2);
        assert.equal(A<2*r*L,d.inward);
      }else if(d.plate){
        assert(2*r<12&&d.hole*2*r<L);
        close(2*(L*12-A),r*(P-2*(L+12)));
        close(P-2*(L+12),2*Math.PI*r*d.hole);
      }else if(d.construction){
        const {op,tangent}=d.construction;
        close(Math.hypot(r,tangent),op);
        close(A,op*r*Math.sin(t/2)-r*r*t/2);
        close(P,2*Math.sqrt(op**2-r*r)+r*t);
      }else{
        assert(t+d.other<2*Math.PI);
        close(A,(r*r*t+L*L*d.other)/2);
        close(P,r*(2+t)+L*(2+d.other)-2*Math.min(r,L));
      }
    }
    scan([]);
  }
});

test("0606 9.1e · changing the area can leave the perimeter fixed",()=>{
  for(let r=2;r<=7;r++)for(let L=9;L<=22;L++){
    const outside=compoundExperiment("amRoundEnd",[r,L,0,2]);
    const inside=compoundExperiment("amRoundEnd",[r,L,1,2]);
    close(outside.area-inside.area,Math.PI*r*r);
    close(outside.perimeter,inside.perimeter);
  }
  const two=compoundExperiment("amAperture",[2,24,2,2]),one=compoundExperiment("amAperture",[4,24,1,2]);
  close(two.perimeter,one.perimeter);
  close(2*(288-two.area),288-one.area);
  const before=compoundExperiment("amJoinedFans",[8,4,10,20,2]);
  const after=compoundExperiment("amJoinedFans",[8,6,10,20,2]);
  assert.equal(after.area-before.area,20);
  assert.equal(after.perimeter-before.perimeter,4);
  for(const {angle} of gapAngles)assert(angle>0&&angle<Math.PI);
});

test("0606 9.1e · worked examples and independent study",()=>{
  assert.equal(compoundExperiment("amAnnulusBuild",[3,5,20,2]).answer,"55,32");
  const cap=compoundExperiment("amRoundEnd",[4,15,0,2]);
  close(cap.area,120+8*Math.PI);
  close(cap.perimeter,38+4*Math.PI);
  const plate=compoundExperiment("amAperture",[2,24,2,2]);
  close(plate.area,288-8*Math.PI);
  close(plate.perimeter,72+8*Math.PI);
  close(gapGeometry(6,Math.PI/2).area,36-9*Math.PI);
  close(gapGeometry(6,Math.PI/2).perimeter,12+3*Math.PI);
  assert.equal(compoundExperiment("amJoinedFans",[6,4,15,20,2]).answer,"43,29");
  const cut=compoundExperiment("amRoundEnd",[3,10,1,2]);
  close(cut.area,60-4.5*Math.PI);
  close(cut.perimeter,26+3*Math.PI);
  assert.equal(compoundExperiment("amAnnulusBuild",[4,5,15,2]).answer,"48.75,29.5");
  const notch=compoundExperiment("amRoundEnd",[5,18,1,2]);
  close(notch.area,180-12.5*Math.PI);
  close(notch.perimeter,46+5*Math.PI);
  assert.equal(compoundExperiment("amTangentPocket",[9,3,0,2]).answer,"6.82,23.11");
});
