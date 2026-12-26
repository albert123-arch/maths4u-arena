import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amIntervalTrigDeck as deck} from "../src/lib/public-am-interval-trig-deck";
import {amIntervalTrigLabs,intervalRoots,intervalTrial,snapCut,type AmIntervalTrigModel} from "../src/lib/public-am-interval-trig-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const rad=(x:number)=>x*Math.PI/180;
const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,a+" vs "+b);
test("0606 10.5a · every solution, signed intervals, accuracy and half-open bounds",()=>{
  checkAdditionalHour(deck,"trig-interval-solutions",21,[
    [30,150],[240,300],"1/4,3/4",[1,270],"36.87,143.13",
    [0,360],-180,[-.25,.25],[120,240],"-53.13,53.13",
    [-45,135],"1/3,4/3",5,"53.13,233.13","-0.644,2.50","45°|225°",
    [210,330],"1/3,5/3",[90,270],"~\\sec x=1/2~|~\\operatorname{cosec}x=0~","116.57,296.57","53.13,126.87",
    [30,90],"1/6,1/2,5/6",[60,100,180],[0,150],"0.0600,0.987",
    [-90,90],"3/2",[30,110,150]
  ]);
  const ok=(n:number,...args:string[])=>assess(deck.fullLesson[n-1],args).correct;
  assert(ok(3,"6/8","0.25")&&ok(12,"8/6","2/6")&&ok(24,"5/6","1/2","2/12")&&ok(29,"1.5"));
  for(const [n,...values] of [[1,30],[6,360,360],[7,180],[9,120,-120],[11,-45,45],[13,4],[19,0,180],[23,15,75],[25,60,100,570],[26,0,180],[28,90,270],[30,30,110,140]]){
    assert(!ok(n,...values.map(String)));
  }
  assert(!ok(15,"-0.644","2.5")&&!ok(27,"0.06","0.987")&&!ok(27,"0.0599","0.987"));
  assert(!ok(5,"36.87","143.14")&&!ok(21,"-63.43","116.57"));
});

test("Enumerate independently on a 15 degree grid across repeated and negative turns",()=>{
  for(const fn of [0,1,2]){
    const f=[Math.sin,Math.cos,Math.tan][fn];
    for(const y of [-1,-Math.sqrt(3)/2,-Math.SQRT1_2,-.5,0,.5,Math.SQRT1_2,Math.sqrt(3)/2,1,Math.sqrt(3)]){
      if(fn===2&&![1,0,Math.sqrt(3)].includes(Math.abs(y)))continue;
      for(const [lo,hi] of [[-1080,1080],[-360,-180],[-90,270],[-30,510],[0,360],[30,570],[90,90]]){
        for(const left of [false,true])for(const right of [false,true]){
          const expected:number[]=[];
          for(let x=lo;x<=hi;x+=15){
            if((x!==lo||left)&&(x!==hi||right)&&Math.abs(f(rad(x))-y)<1e-8)expected.push(x);
          }
          assert.deepEqual(intervalRoots(fn,y,lo,hi,left,right),expected);
        }
      }
    }
  }
  assert.deepEqual(intervalRoots(0,1.01,-90,720),[]);
  assert.deepEqual(intervalRoots(1,-1.01,-90,720),[]);
});

test("All interval lab settings · verify the original equations, touch positions and endpoint flags",()=>{
  const reasons=new Set<string>();
  for(const model of Object.keys(amIntervalTrigLabs) as AmIntervalTrigModel[]){
    const lab=amIntervalTrigLabs[model];
    function visit(v:number[]){
      if(v.length<lab.fields.length-1){
        const [,lo,hi]=lab.fields[v.length];
        for(let i=lo;i<=hi;i++)visit([...v,i]);
        return;
      }
      const d=intervalTrial(model,[...v,2]);
      reasons.add(d.reason);
      assert(!/NaN|undefined|Infinity|= ≈/.test(d.report));
      assert.deepEqual(d.roots,d.closed.filter(a=>(a!==d.lower||d.left)&&(a!==d.upper||d.right)));
      assert.deepEqual([...new Set(d.x)].sort((a,b)=>a-b),d.x);
      if(d.impossible)assert.equal(d.x.length,0);
      if(!d.reciprocal)assert.equal(snapCut(d.circle?172-109*d.level:176-110*d.level/(d.tan?2.5:1.25),d.tan,d.circle),v[d.transform?1:0]);
      for(const [i,x] of d.x.entries()){
        const u=d.transform?v[2]*x+30*v[3]:x;
        close(u,d.roots[i]);
        if(d.transform)assert(x>=0&&(x<180||d.right&&x===180));
        if(d.reciprocal){
          const a=Math.sin(rad(x)),b=Math.cos(rad(x));
          close([1/a,1/b,b/a][v[0]],[-2,-1,-.5,0,.5,1,2,1.25][v[1]]);
        }else close([Math.sin,Math.cos,Math.tan][d.fn](rad(u)),d.level);
      }
    }
    visit([]);
  }
  for(const tex of reasons)katex.renderToString(tex,{throwOnError:true,strict:"error"});
  assert.equal(reasons.size,9);
});

test("Each seeded plot agrees with the question in its own units",()=>{
  for(const q of deck.fullLesson){
    if(q.choices)continue;
    const d=intervalTrial(q.model as AmIntervalTrigModel,q.seed);
    const values=d.x.map(x=>d.rad?q.format==="precision"?rad(x):x/180:x);
    const entries=q.n===4?[values.length,...values]:q.n===13?[values.length]:values;
    const expected=q.answer.split(",");
    assert.equal(entries.length,expected.length,q.title);
    entries.forEach((a,i)=>{
      const [p,r="1"]=expected[i].split("/");
      if(q.format==="precision")assert.equal(d.rad?a.toPrecision(3):a.toFixed(2),p,q.title);
      else close(a,Number(p)/Number(r));
    });
  }
});
