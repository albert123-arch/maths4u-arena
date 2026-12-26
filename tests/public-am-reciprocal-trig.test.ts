import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amReciprocalTrigDeck as deck} from "../src/lib/public-am-reciprocal-trig-deck";
import {amReciprocalTrigLabs,angleCard,angleIn,inverseTrial,switchRatio,projectRatio,snapProjection,snapRadians,type AmReciprocalTrigModel} from "../src/lib/public-am-reciprocal-trig-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const pi=Math.PI;
const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9,x+" vs "+y);
const read=(s:string)=>{
  const [top,bottom="1"]=s.split("/");
  return Number(top)/Number(bottom);
};

test("0606 10.1b · reciprocal values, signs, inverse key selection and precision",()=>{
  checkAdditionalHour(deck,"trig-reciprocal-functions",21,[
    -1.75,-.375,"~\\cos^{-1}(3/5)~",-2.5,"~\\sec A=-1~|~\\cot B=0~|~\\operatorname{cosec} D=-3/2~",
    [2,3],"~(-2,-\\sqrt3)~",[-2,3],"Cosecant|Cotangent",[-1,0],
    "53.1","34.8","~\\tan^{-1}(4/3)~","73.7","28.1",
    "0.841","0.490","0.951","1.107","1.186,68.0",
    "157.4","5.640","208.1","Quadrant I|Quadrant IV","2.061","3.898","146.3,2.553",
    "No real angle has this cosecant.","1.153","241.9,4.222"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"-14/8")&&ok(2,"-0.375")&&ok(4,"-15/6"));
  for(const [n,...v] of [[1,1.75],[2,-8],[4,-.4],[6,-2,3],[8,2,3],[10,0,0],[11,36.9],[12,34.9],[14,16.3],
    [15,61.9],[16,48.19],[17,.49],[18,.95],[19,.464],[20,1.186,68],[21,22.6],[22,5.64],[23,28.1],[25,1.081],
    [26,2.385],[27,146.2,2.553],[29,.418],[30,241.9,4.223]])assert(!ok(n,...v.map(String)));
  for(const q of deck.fullLesson){
    if(q.format!=="precision")continue;
    const [i,j]=q.seed;
    const t=q.model==="amSignedQuadrants"?inverseTrial("amSignedQuadrants",q.seed).theta:angleCard(i,j).alpha;
    const deg=(t*180/pi).toFixed(1),rad=t.toFixed(3);
    const expected=q.n===20?[rad,deg]:q.n===27||q.n===30?[deg,rad]:[[11,12,14,15,21,23].includes(q.n)?deg:rad];
    assert.equal(q.answer,expected.join(","));
    assert(!ok(q.n,...expected.map(x=>x+"0")));
  }
});

test("0606 10.1b · all pairs and intersections, including parallel lines",()=>{
  for(let kind=0;kind<6;kind++)for(let p=-8;p<=8;p++)for(let q=1;q<=8;q++){
    const d=switchRatio(kind,p,q);
    const possible=kind%3===2||(kind<3?Math.abs(p/q)<=1:Math.abs(p/q)>=1);
    assert.equal(d.valid,possible);
    close(read(d.from),p/q);
    if(!possible)assert.equal(d.to,"no angle");
    else if(!p)assert.equal(d.to,"not defined");
    else{
      close(read(d.to)*read(d.from),1);
      const back=switchRatio(d.mate,p>0?q:-q,Math.abs(p));
      assert.equal(back.to,d.from);
    }
  }
  for(let a=0;a<360;a+=15)for(const axis of [0,1]){
    const d=projectRatio(a,axis);
    const x=Math.cos(a*pi/180),y=Math.sin(a*pi/180);
    assert.equal(snapProjection(x,y),a);
    if(Math.abs(axis?y:x)<1e-10){
      assert.equal(d.k,null);
      assert.equal(d.label,"not defined");
      assert.equal(d.offset,"not defined");
      continue;
    }
    assert(d.k!==null&&d.u!==null&&d.v!==null);
    close(d.u,x*d.k);
    close(d.v,y*d.k);
    close(axis?d.v:d.u,1);
    close(Math.hypot(d.u,d.v),Math.abs(d.k));
    close(axis?d.u:d.v,axis?x/y:y/x);
  }
  assert.equal(projectRatio(120,0).label,"−2");
  assert.equal(projectRatio(330,1).offset,"−√3");
  assert.equal(projectRatio(270,1).offset,"0");
  assert.equal(projectRatio(270,1).label,"−1");
});

test("0606 10.1b · all 48 cards, three inverse keys, 158 dial settings and quadrant signs",()=>{
  for(let i=0;i<3;i++)for(let j=1;j<=16;j++){
    const {alpha,p,q}=angleCard(i,j);
    assert(alpha>0&&alpha<pi/2);
    const fn=[Math.cos,Math.sin,Math.tan][i];
    close(fn(alpha),q/p);
    for(const h of [0,1,2]){
      const d=inverseTrial("amInverseKeys",[i,j,h,2]);
      if(h<2&&q>p)assert.equal(d.response,null);
      else{
        assert(d.response!==null);
        close([Math.cos,Math.sin,Math.tan][h](d.response),q/p);
      }
      assert.equal(d.summary.startsWith("Correct"),h===i);
    }
    for(let h=0;h<=157;h++){
      const d=inverseTrial("amRadianDial",[i,j,h,2]);
      assert.equal(snapRadians(Math.cos(d.trial),Math.sin(d.trial)),h);
      assert.equal(d.summary.startsWith("Nearest"),Math.abs(d.trial-alpha)<.005);
      if(h!==d.nearest)assert.equal(d.summary,d.trial<alpha?"Turn further":"Turn back");
    }
    for(let h=0;h<=1;h++)for(let n=1;n<=4;n++){
      const d=inverseTrial("amSignedQuadrants",[i,j,h,n,2]);
      assert.equal(d.possibilities.length,2);
      assert.equal(d.accepted,Math.sign(fn(d.theta))===(h?-1:1));
      for(const k of d.possibilities){
        const t=angleIn(alpha,k);
        assert(t>(k-1)*pi/2&&t<k*pi/2);
        close(1/fn(t),(h?-1:1)*p/q);
      }
    }
  }
});

test("0606 10.1b · every model report and mathematical explanation",()=>{
  const formulas=new Set<string>();
  let count=0;
  for(const model of Object.keys(amReciprocalTrigLabs) as AmReciprocalTrigModel[]){
    const lab=amReciprocalTrigLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=model==="amReciprocalPairs"?switchRatio(v[0],v[1],v[2]):
        model==="amTangentProjection"?projectRatio(v[0],v[1]):inverseTrial(model,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.report,/undefined|NaN|Infinity|null/);
      d.reason.forEach(t=>formulas.add(t));
      count++;
    }
    scan([]);
  }
  assert.equal(count,3*(6*17*8+24*2+48*3+48*158+48*8));
  for(const t of formulas)katex.renderToString(t,{throwOnError:true,strict:"error"});
});

test("0606 10.1b · six demonstrations and homework",()=>{
  assert.equal(switchRatio(0,5,8).to,"8/5");
  assert.equal((Math.acos(5/8)*180/pi).toFixed(2),"51.32");
  const d=projectRatio(135,0);
  close(d.k!,-Math.SQRT2);
  close(d.v!,-1);
  assert.equal((Math.atan(12/5)*180/pi).toFixed(1),"67.4");
  assert.equal(Math.asin(5/6).toFixed(6),"0.985111");
  assert.equal((Math.asin(5/6)*180/pi).toFixed(4),"56.4427");
  assert.equal((180+Math.acos(3/5)*180/pi).toFixed(4),"233.1301");
  assert.equal((2*pi-Math.atan(24/7)).toFixed(6),"4.996183");
  assert.equal(switchRatio(1,-7,9).to,"-9/7");
  assert.equal(projectRatio(270,1).offset,"0");
  assert.equal(projectRatio(0,1).offset,"not defined");
  const t=2*pi-Math.atan(7/24);
  close(1/Math.tan(t),-24/7);
  assert.equal((t*180/pi).toFixed(1),"343.7");
  assert.equal(t.toFixed(3),"5.999");
});
