import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amTrigIdentitiesDeck as deck} from "../src/lib/public-am-trig-identities-deck";
import {amTrigIdentitiesLabs,balanceTrial,divideTrial,reduceTrial,crossingTrial,squareLevels,snapSquareLevel,type AmTrigIdentitiesModel} from "../src/lib/public-am-trig-identities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
const rad=(a:number)=>a*Math.PI/180;
const value=(n:string)=>{
  const [u,v="1"]=n.split("/");
  return Number(u)/Number(v);
};

test("0606 10.4 · signs, restrictions, one-ratio forms and complete solution sets",()=>{
  checkAdditionalHour(deck,"trig-reciprocal-functions",21,[
    .75,"~-\\sqrt2/2~","~\\cos A~|~\\sin^2 A~|~\\cos^2 A~",[.25,-.5],"-15/17",
    "25/9","-13/12","15/8,289/64","~\\sin^2 A+\\cos^2 A=1~|~1+\\cot^2 A=\\operatorname{cosec}^2 A~","-25/24","~\\sec^2 A=9/16~",
    [1,2],[3,5],[5,-3],"2 whenever cosine is non-zero.","~\\sin A~",
    [30,150],[45,135,225,315],"0.644,2.50",[1,.5],[30,150],
    [0,180],[0,180,210,330],[.5,1.5],[90,120,240,270],4,[.5,1,1.5],
    "-17/8",[3,-4],[0,30,150,180,360]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(5,"-30/34")&&ok(6,"50/18")&&ok(8,"30/16","578/128")&&ok(20,"1","1/2")&&ok(27,"1/2","1","3/2"));
  assert(!ok(19,"0.644","2.5")&&!ok(19,"0.643","2.50")&&!ok(19,"0.644","2.498"));
  for(const [n,...v] of [[1,-.75],[4,.25,.5],[5,15/17],[6,5/3],[7,13/12],[8,8/15,289/64],[10,25/24],
    [12,5,2],[13,3,-5],[14,5,3],[17,30,330],[18,45,135],[20,2,.5],[21,60,120],[22,30,150],
    [23,210,330],[24,.5,1],[25,120,240],[26,3],[27,.5,1.5],[28,17/8],[29,3,4],[30,30,150],[30,0,30,150,180]])assert(!ok(n,...v.map(String)));
});

test("0606 10.4 · every identity model setting and all substitution paths",()=>{
  const formulas=new Set<string>();
  for(const model of Object.keys(amTrigIdentitiesLabs) as AmTrigIdentitiesModel[]){
    const lab=amTrigIdentitiesLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const [i,j,k,h]=v;
      const d=model==="amSquareBalance"?balanceTrial(i):model==="amDivideSquares"?divideTrial(i,j,k):
        model==="amTrigReduction"?reduceTrial(i,j,k,h):crossingTrial(model,v);
      assert.equal(lab.result(v),d.report);
      assert.doesNotMatch(d.header+d.prompt+d.note+d.report+d.summary,/undefined|NaN|Infinity/);
      d.reason.forEach(s=>formulas.add(s));
      if(v.at(-1)!==2)return;
      if("sin2" in d){
        close(d.sin2+d.cos2,1);
        close(d.cos2,Math.cos(rad(i))**2);
        close(d.sin2,Math.sin(rad(360-i))**2);
      }else if("base" in d){
        close(d.x*d.x+d.y*d.y,d.r*d.r);
        if(d.base){
          close(value(d.big!),1+value(d.small!));
          close(value(d.big!),d.r*d.r/(k?d.y*d.y:d.x*d.x));
        }else assert.deepEqual([d.big,d.small],[null,null]);
      }else if("chosen" in d){
        for(const angle of [12,41,123,254]){
          const s=Math.sin(rad(angle))**2,c=Math.cos(rad(angle))**2;
          const pair=[[s,c],[1/c,s/c],[1/s,c/s]][i];
          close(j*pair[0]+k*pair[1],d.a*pair[h]+d.b);
        }
      }else{
        const f=d.fn?Math.cos:Math.sin;
        const rhs=d.factor?j/2:squareLevels[j];
        const all=d.factor?[0,rhs]:[Math.sqrt(rhs),-Math.sqrt(rhs)];
        const ref=new Set<number>();
        for(const z of all){
          const a=(d.fn?Math.acos:Math.asin)(z)*180/Math.PI;
          for(const root of [a,d.fn?-a:180-a])for(const turn of [-360,0,360]){
            const x=Math.round((root+turn)*1e7)/1e7;
            if(x>=0&&(d.closed?x<=d.hi:x<d.hi))ref.add(x);
          }
        }
        assert.equal(d.angles.length,ref.size);
        d.angles.forEach((x,n)=>{
          assert(Math.abs(x-[...ref].sort((a,b)=>a-b)[n])<1e-6);
          const [left,right]=d.at(x);
          close(left,right);
          assert.equal(d.lost.includes(x),d.divide&&Math.abs(f(rad(x)))<1e-8);
        });
        assert.equal(d.angles.length,d.retained.length+d.lost.length);
        if(!d.factor)assert.equal(snapSquareLevel(269-180*d.level),j);
      }
    }
    scan([]);
  }
  for(const f of formulas)katex.renderToString(f,{strict:"error",throwOnError:true});
});

test("0606 10.4 · angle labels, zero cancellation and endpoints",()=>{
  const square=crossingTrial("amSquareIntersections",[1,4,1,1,2]);
  assert.deepEqual(square.angles.map(square.name),["≈0.644","≈2.50"]);
  const d=crossingTrial("amZeroFactor",[0,1,1,1,0,2]);
  assert.deepEqual(d.lost,[0,180,360]);
  assert.deepEqual(d.retained,[30,150]);
  assert.equal(crossingTrial("amZeroFactor",[0,0,0,1,0,2]).retained.length,0);
  assert.deepEqual(crossingTrial("amZeroFactor",[1,-2,0,0,1,2]).angles,[90,180,270]);
});

test("0606 10.4 · demonstrations and homework",()=>{
  close((5/13)**2+(-12/13)**2,1);
  close(1+144/25,169/25);
  close(1+25/144,169/144);
  for(const x of [.2,.6,1.8,3.9]){
    const s=Math.sin(x)**2,c=Math.cos(x)**2;
    close(4*s-c,4-5*c);
    close(3/s-2*c/s,3+c/s);
    close(4/c-5*s/c,4-s/c);
  }
  for(const x of [Math.PI/3,2*Math.PI/3])close(1-Math.sin(x)**2,.25);
  for(const x of [60,90,270,300]){
    const t=rad(x);
    close(2*Math.cos(t)**2,Math.cos(t));
    close(2-2*Math.sin(t)**2,Math.cos(t));
  }
  close(1+(-12/5)**2,(-13/5)**2);
});
