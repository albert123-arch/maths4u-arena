import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { checkMeasurement } from "../src/lib/measurement-check";
import { measurementBase, measurementTitles, measurementTopic, measurementTier, measureSteps, type MeasurementTopic } from "../src/lib/measurement-index";
import { measurementLessons } from "../src/lib/measurement-lessons";
import { initialCase, observation, setups, sectorValues } from "../src/lib/measurement-labs";
import { foldingPrism, project, projectedFaces, solidFaces } from "../src/lib/measurement-geometry";
import { checkExact } from "../src/lib/exact-answer";

// Reconstruct from the givens, independently of the server answer table.
const keys=["recall","first","second","apply","exit"] as const;
const expected:Record<MeasurementTopic,(string|number)[]>={
  metric:[1.8*1000,1350,2000-1350-460,"2435/1000","75/1000"],
  units:[100**2,0.024*1000**2,24000/600,825000*4/1e6,36500/100**2],
  flat:[11*6,84/14,14*6/2,2*112/8-11,12*3],
  edges:[38/2-12,8+14,8+14+5+5,54/2-17,40-1.8],
  circles:[18/2,"2*π*12","144*pi/4","2*9+18*pi/3","7^2*pi"],
  sectors:[360-135,360*13/18,"81*pi*13/18","2*15+30*pi*228/360","20*pi*35/100"],
  notch:[16*12-5*4,"16π/2","52-8+8π/2","(81-25)pi","60+pi*(5/2)^2/2"],
  prisms:[7*4*9,9*8/2,450/36,"64pi*30/4",40*25*18*3/4000],
  "prism-surface":["2*(10+35+14)","2*pi*4*11","88pi+2*16pi",15*8+2*(15+8)*4,"60pi+25pi"],
  spheres:["6^2*pi",Math.sqrt(196/4),"196pi/2",9**3/3**3,"2*25pi"],
  solids:[2*3**2,"(25-9)*pi*10","(100+60+32)*pi","6*36+12π-2π","(10*9+4*27/3)*pi"],
  frustum:[18/2,3*4/(8-4),"(8^2*6-4^2*3)*pi/3","(15*13+5^2)*pi",Math.sqrt(10**2-6**2)],
};

for(const topic of Object.keys(expected) as MeasurementTopic[]){
  test(topic+" · timeline, formulas, answer equivalence, incorrect input and all measurements",()=>{
    const id=measurementBase+topic;
    assert.equal(measurementTopic(id),topic);
    assert.equal(measurementTitles[topic].length>0,true);
    assert.equal(measurementTier(topic)==="Extended",topic==="sectors"||topic==="frustum");
    const lesson=measurementLessons[topic];
    assert.ok(lesson.working.length>=3);
    for(const tex of [lesson.rule,...lesson.working.map(([,formula])=>formula)]) katex.renderToString(tex,{throwOnError:true});
    for(const [j,key] of keys.entries()){
      const value=String(expected[topic][j]);
      assert.ok(lesson[key].length>0);
      assert.ok(checkMeasurement(id,key,value)?.correct,topic+" "+key+" "+value);
      assert.equal(checkMeasurement(id,key,"0")?.correct,false);
      assert.equal(checkMeasurement(id,key,"22 cm")?.correct,false);
      assert.equal(checkMeasurement(id,key,"")?.correct,false);
    }
    assert.equal(checkMeasurement(id,"__proto__","9"),undefined);
    assert.equal(checkMeasurement(id,"skin","360"),undefined);
    const options=setups[topic].options;
    assert.ok(options[initialCase(topic)]);
    for(const i of [-1,options.length,0.5,NaN])assert.throws(()=>observation(topic,i),RangeError);
    const rows=options.map((_,i)=>observation(topic,i));
    assert.equal(new Set(rows.map(row=>row.name)).size,rows.length);
    for(const row of rows)for(const field of [row.a,row.b]){
      assert.doesNotMatch(field,/NaN|Infinity|undefined/);
      katex.renderToString(field,{throwOnError:true});
    }
  });
}

test("stable 60 minutes and a separate pyramid comparison in the original cone lesson",()=>{
  assert.equal(measureSteps[0][2],0);
  for(const [i,[,,start,end]] of measureSteps.entries()){
    assert.ok(start<end);
    if(i>0)assert.equal(start,measureSteps[i-1][3]);
  }
  assert.equal(measureSteps.at(-1)![3],60);
  assert.equal(measurementTopic(measurementBase+"cones"),undefined);
  assert.equal(measurementTopic(measurementBase+"constructor"),undefined);
  assert.equal(checkMeasurement("another-lesson","height","12"),undefined);
  assert.equal(checkMeasurement(measurementBase+"cones","height",String(400*3/100))?.correct,true);
  assert.equal(checkMeasurement(measurementBase+"cones","skin",String(100+4*10*13/2))?.correct,true);
  assert.equal(checkMeasurement(measurementBase+"cones","skin","260")?.correct,false);
  assert.deepEqual(observation("pyramid",0),{name:"6",a:"96",b:"48"});
  assert.deepEqual(observation("pyramid",1),{name:"12",a:"384",b:"384"});
});

test("reverse measurements use the correct face, capacity or displaced volume",()=>{
  const cases={
    prisms:[(30*20*14+3000)/(40*15),"216*pi/18",Math.sqrt(4000/40)],
    "prism-surface":[(274-12*7)/(2*(12+7)),(264-6*8)/(6+8+10)],
    cones:[16**2+2*16*Math.hypot(8,15),Math.sqrt(3*196/12),"8*17*pi"],
    spheres:[Math.cbrt(288*3/4)]
  };
  for(const [topic,values] of Object.entries(cases)){
    for(const [i,value] of values.entries()){
      assert.ok(checkMeasurement(measurementBase+topic,"case"+i,String(value))?.correct);
      assert.equal(checkMeasurement(measurementBase+topic,"case"+i,"2")?.correct,false);
    }
    assert.equal(checkMeasurement(measurementBase+topic,"case"+values.length,"2"),undefined);
  }
});

test("circular labs retain exact fractions and respect sector scope",()=>{
  for(const topic of ["circles","sectors"] as const){
    for(const [i] of setups[topic].options.entries()){
      const {r,theta}=sectorValues(topic,i);
      if(topic==="circles")assert.equal(360%theta,0);
      const {a,b}=observation(topic,i);
      for(const [value,coefficient] of [[a,2*r],[b,r*r]] as const){
        const actual=value.replace(/\\tfrac\{(.+?)\}\{(\d+)\}/,"($1)/$2");
        assert.ok(checkExact({type:"number",key:"arc",label:"arc",expected:coefficient*theta+"pi/360"},actual));
      }
    }
  }
  assert.match(checkMeasurement(measurementBase+"circles","first","75.4")!.feedback,/rounding/);
});

test("compare equal areas, hidden faces, layer volumes and similar cones",()=>{
  assert.deepEqual([0,1].map(i=>observation("notch",i).a),["56","64"]);
  assert.deepEqual([0,1].map(i=>observation("edges",i).b),["32","32"]);
  assert.deepEqual([0,1].map(i=>observation("solids",i).a),["93\\pi","75\\pi"]);
  assert.deepEqual([0,1,2].map(i=>observation("spheres",i).b),["144\\pi","72\\pi","108\\pi"]);
  for(let n=2;n<=12;n++)assert.equal(+observation("prisms",0,n).b,2*Number(observation("prisms",1,n).b));
  for(const n of [0,1,3.2,13])assert.throws(()=>observation("prisms",0,n),RangeError);
  for(const [i,r] of [2,4,5,6].entries()){
    const {a,b}=observation("frustum",i);
    assert.equal(+a/(6+Number(a)),r/8);
    assert.equal(b,(64*(6+Number(a))-r*r*Number(a))/3+"\\pi");
  }
});

test("hinges are isometries and both free edges meet when folded",()=>{
  const sides=(t:number)=>foldingPrism(5,t).flatMap(({corners})=>corners.map((p,i)=>{
    const q=corners[(i+1)%corners.length];
    return Math.hypot(...p.map((x,j)=>x-q[j]));
  }));
  for(const f of [.25,.5,.75,1])sides(f).forEach((d,j)=>assert.ok(Math.abs(d-sides(0)[j])<1e-8));
  const [,left,right]=foldingPrism(5,1);
  assert.ok(left.corners[0].every((n,i)=>Math.abs(n-right.corners[0][i])<1e-8));
});

test("solid projections retain real faces and finite coordinates when rotated",()=>{
  for(const topic of Object.keys(setups) as (keyof typeof setups)[]){
    if(!setups[topic].spatial)continue;
    for(const [i] of setups[topic].options.entries()){
      if(topic==="units" && i!==2)continue;
      const mesh=solidFaces(topic,i,8,1,true);
      for(const view of ["Front","Side","Top","Rotate","Below"] as const){
        const faces=projectedFaces(mesh,project(view,-44),topic==="spheres"&&i===1);
        assert.ok(faces.length,topic+" "+view);
        assert.ok(faces.every(f=>f.points.flat().every(Number.isFinite)));
      }
    }
  }
});
