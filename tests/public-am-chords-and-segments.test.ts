import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amChordsAndSegmentsDeck as deck} from "../src/lib/public-am-chords-and-segments-deck";
import {amChordsAndSegmentsLabs,chordExperiment,segmentGeometry,chordCards,chordMark,chordTurns,type AmChordsAndSegmentsModel} from "../src/lib/public-am-chords-and-segments-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return chordExperiment(q.model as AmChordsAndSegmentsModel,q.seed);
};

test("0606 9.1d · sixty minutes, half-angles, segment boundaries, areas and final accuracy",()=>{
  checkAdditionalHour(deck,"circular-chords-and-segments",21,[
    [4,8],5,10,[8,9],"The nearer chord is 24 cm long.|The two lengths differ by 14 cm.",
    8,11.29,"~9\\sqrt3~",[13.05,2.54],7,1.855,
    "~12~|~16\\sin(0.75)~",[6,2],61.27,[14,7],26.93,
    "~40.5(1.4-\\sin(1.4))~",[45,10.77],86.23,[16,32],[3,9],
    "~D-(S-T)~|~(D-S)+T~",[75,50],174.63,63.19,30.3,16.35,2.352,[34.36,36.18],"210.30"
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(!ok(1,"8","4")&&ok(2,"10/2")&&!ok(3,"14")&&!ok(4,"8","25"));
  assert(!ok(6,"4")&&!ok(7,"12")&&!ok(9,"13.05","2.53")&&!ok(11,"0.927"));
  assert(!ok(13,"2","6")&&!ok(14,"29.85")&&!ok(15,"7","7")&&!ok(16,"26.92"));
  assert(!ok(18,"45","34.23")&&!ok(19,"120")&&!ok(20,"16","16")&&!ok(21,"3","3"));
  assert(!ok(23,"75","-50")&&!ok(24,"174.62")&&!ok(25,"15.35")&&!ok(26,"0.303"));
  assert(!ok(27,"64.35")&&!ok(28,"1.176")&&!ok(29,"36.18","34.36"));
  assert(!ok(30,"210.3")&&!ok(30,"210.29")&&ok(30,"210.30"));
  assert.equal(deck.groups.at(-1)?.start,28);
  for(const n of [2,3,7,14,19,24,25,30])assert.equal(labAt(n).answer,deck.fullLesson[n-1].answer);
  close(labAt(28).angle,2*Math.asin(12/13));
  assert.equal(labAt(29).area.toFixed(2),"36.18");
});

test("0606 9.1d · all chord observations, angle marks, layers, edges and opposite areas",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amChordsAndSegmentsLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=chordExperiment(key as AmChordsAndSegmentsModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.header+d.report,/Infinity|NaN|undefined/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      const {r,angle,chord,distance}=d;
      close(chord**2,2*r*r*(1-Math.cos(angle)));
      close(chord**2/4+distance**2,r*r);
      close(d.smallArc+d.largeArc,2*Math.PI*r);
      close(d.triangle,r*r*Math.sin(angle)/2);
      close(d.sector,d.small+d.triangle);
      close(d.large,r*r*(2*Math.PI-angle+Math.sin(angle))/2);
      assert(d.small>0&&d.small<=d.large&&chord<d.smallArc&&chord<=2*r);
      if(d.right){
        const [R,h]=chordCards[d.u-1];
        assert.equal(+d.answer,[2*Math.sqrt(R*R-h*h),h,R][d.v]);
      }else{
        const target=d.direct?chord:d.border?chord+d.arc:d.layers?[d.sector,d.triangle,d.small][d.w]:d.longer?d.large:d.small;
        assert.equal(d.answer,target.toFixed(2));
      }
    }
    scan([]);
  }
});

test("0606 9.1d · snap to exact turns and recover limiting cases",()=>{
  assert.equal(chordMark(0),1);
  assert.equal(chordMark(Math.PI),chordTurns.length);
  for(const [i,t] of chordTurns.entries()){
    if(i)assert(chordTurns[i-1].angle<t.angle);
    assert.equal(chordMark(t.angle),i+1);
  }
  for(const r of [3,8,11,15]){
    const d=segmentGeometry(r,Math.PI);
    close(d.distance,0);
    close(d.chord,2*r);
    close(d.small,d.large);
    close(d.triangle,0);
    close(d.small,Math.PI*r*r/2);
    assert.equal(segmentGeometry(r,Math.PI/3).chord.toFixed(2),r.toFixed(2));
  }
  const minor=32*(1.8-Math.sin(1.8));
  assert.equal((64*Math.PI-minor).toFixed(2),"174.63");
  assert.equal((64*Math.PI-Number(minor.toFixed(2))).toFixed(2),"174.62");
});

test("0606 9.1d · six worked examples and independent study",()=>{
  close(Math.hypot(6,8),10);
  close(12*Math.sin(Math.PI/4),6*Math.sqrt(2));
  assert.equal((8+10*Math.sin(.8)).toFixed(2),"15.17");
  assert.equal((18*(1.6-Math.sin(1.6))).toFixed(2),"10.81");
  assert.equal((49/2*(2*Math.PI-2.2+Math.sin(2.2))).toFixed(2),"119.85");
  assert.equal((8+8*Math.sin(1)).toFixed(2),"14.73");
  assert.equal(2*Math.sqrt(625-49),48);
  assert.equal(25-7,18);
  const d=segmentGeometry(11,2.2);
  assert.equal((d.smallArc+d.chord).toFixed(2),"43.81");
  assert.equal(d.small.toFixed(2),"84.19");
  assert.equal(d.large.toFixed(2),"295.95");
  close(d.small+d.large,121*Math.PI);
});
