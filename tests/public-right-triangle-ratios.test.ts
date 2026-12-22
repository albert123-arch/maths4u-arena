import test from "node:test";
import assert from "node:assert/strict";
import {rightTriangleRatiosDeck as deck} from "../src/lib/public-right-triangle-ratios-deck";
import {chord,dimensions,exactAngles,exactRows,linked,recover,unit} from "../src/lib/public-right-triangle-ratios-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("15.3 preserves seven parts, 196 practice checks and three independent exit prompts",()=>{
  checkLesson(deck,[
    "16,12,3/4","AC","BC","AB","AC","BC","AB","AC",[8,15],[15,8,17],"AC is longest|AB is adjacent to A",
    "Angle at A|Height divided by base","2/5",[10,0.4],"(16, 6)|(28, 10.5)",17.5,6.9,"Keep run 7, raise height to 5|Keep height 4, shorten run to 6",[72,75],"4/3,3/4",
    "21/20","0.781","tan 34° = x/11","7.4","9.6","11.3","5.5","4.5","5.0","13.0","7.1","21.6","11.9","3.4",
    "5/7","3/5","7/4","9/4","tan θ = 15/x|x = 15/tan θ","tan A = 35/12|tan C = 12/35",10.5,
    "14.0","32.5","17.3","8.2","5.4","5.1","3.5","1.6","12.6","30.1","9.7","13.6","5.6","31.3","7.9",
    "24.1","25.7","5.4",21,35,"3.6",3,"x = 18/tan 61°|x is below 18 cm",
    "atan(9/14)","13.5","76.5",24,"35.2","26.6","8.7","21.0","66.8","43.5","4.6",
    "7.1","21.8","12.7","61.7","1.5","39.1","35.0","45.0","71.7","58.0","19.8",24,"134.8","12.7","19.7",
    "sin A","cos C","BC/AB|sin A / cos A","9.5","15.3","r² + h² = 324|h/r = tan 32°","12/13","12/13","16.4","16.7",
    "3/5","4/5","3/4","8/17","15/17","8/15","12/13","5/13","12/5","21/29","20/29","21/20","9/41","40/41","9/40","15/17","8/17","15/8","28/53","45/53","28/45",
    "4.5","7.8","21.5","12.2","7.1","10.4","21.4","42.1","7/25","8/17","12/37","40/41","3/5","3/5","11/61","24/25","21/29,20/29",
    "6.2","3.9","18.6","11.3","15.1","19.1","20.0","31.0","20.0","14.2","25.3","33.9","34.1","51.3","9.7","29.0","16.3","53.1","36.9","67.4","14.3","22.6","13.1",
    "8.6",6,"10.4","4.8","18.7","16.8","4.3","2.5","9.1",95,"15.6",
    142,-0.6,296,"-5/13",206,"3/4",[0,-1],"90°|270°",1,[17,163],[128,232],[117,297],"-5/13",
    "1/2","~\\frac{\\sqrt3}{2}~","~\\frac{1}{\\sqrt3}~|~\\frac{\\sqrt3}{3}~","~\\frac{\\sqrt2}{2}~|cos 45°",2,"1/2","~\\frac{\\sqrt3}{2}~|cos 30°","~\\sqrt3~","sin 90° = 1|cos 90° = 0|tan 90° is undefined","sin 0°|tan 0°",1,
    "45/53","13.9","25.6"
  ],[1,12,21,35,42,57,65,76,91,101,122,139,162,173,186,197],[2,4,14,18,21,24,31,36,47,52,58,63,66,72,82,88,91,96,106,119,123,142,152,165,175,188,193,197,198,199],11);
});

const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-7,a+" vs "+b);
const deg=180/Math.PI;
const cards=deck.fullLesson;
const answers=(i:number)=>cards[i-1].answer.split(",").map(Number);
const sin=(a:number)=>Math.sqrt((1-Math.cos(2*a/deg))/2);
const cos=(a:number)=>sin(90-a);
const run=(h:number,a:number)=>h*cos(a)/sin(a);
const slope=(h:number,a:number)=>Math.hypot(h,run(h,a));

test("15.3 checks all 100 rounded results with alternative formulas and preserves written precision",()=>{
  const direct=new Map<number,number>([
    [22,sin(38)/cos(38)],[58,1.6+32*sin(37)/cos(37)],[67,Math.acos(1.8/Math.hypot(7.5,1.8))*deg],
    [71,Math.atan2(12*(24-17),17*24+144)*deg],[88,2*Math.acos(5/13)*deg],[89,Math.acos(40/41)*deg],
    [162,2.2+14*sin(27)],[164,Math.sqrt(12**2-6**2)],[165,8*sin(31)/cos(31)],[166,16/cos(31)],
    [167,run(5,24)+run(5,42)],[168,run(3,35)],[169,run(3,50)],[170,slope(3,35)+slope(3,50)],
    [172,Math.sqrt(18**2-9**2)]
  ]);
  let checked=0;
  for(const c of cards.filter(q=>q.format==="precision")){
    const [a,b,v]=c.seed;
    let result=direct.get(c.n);
    if(result===undefined&&c.model==="rtLength"){
      const unitSides=[cos(a),sin(a),1];
      const fn=c.steps[0].match(/\\(tan|sin|cos)/)?.[1];
      const pair=fn==="tan"?[0,1]:fn==="sin"?[1,2]:[0,2];
      assert.ok(fn&&pair.includes(b),c.title);
      const missing=pair.find(i=>i!==b)!;
      result=v*unitSides[missing]/unitSides[b];
    }
    if(result===undefined&&c.model==="rtAngle"){
      result=deg*(a===0?Math.asin(b/Math.hypot(b,v)):a===1?Math.atan2(b,Math.sqrt(v*v-b*b)):Math.atan2(Math.sqrt(v*v-b*b),b));
    }
    if(result===undefined&&c.model==="rtSides"){
      const h=Math.hypot(a,b);
      result=deg*Math.acos((v?b:a)/h);
    }
    assert.ok(result!==undefined,c.title);
    assert.equal(c.answer,result.toFixed(c.n===22?3:1),c.title);
    assert.ok(!assess(c,[c.answer+"0"]).correct);
    checked++;
  }
  assert.equal(checked,100);
});

test("15.3 exact ratios are relative to the marked corner and simplify correctly",()=>{
  const gcd=(n:number,d:number):number=>d?gcd(d,n%d):n;
  for(const c of cards.filter(q=>q.format==="simplest"&&(q.model==="rtSides"||q.model==="rtMissing"))){
    const [first,second,flip,atC]=c.seed;
    const unknown=c.model==="rtMissing",recovered=Math.sqrt(second**2-first**2);
    const [a,b,mark]=unknown?[flip?recovered:first,flip?first:recovered,atC]:[first,second,flip];
    const o=mark?a:b,g=mark?b:a,h=Math.hypot(a,b);
    const [n,d]=c.answer.split("/").map(Number);
    const fn=c.prompt.match(/\b(sin|cos|tan) [AC]\b/)?.[1];
    assert.ok(fn,c.title);
    near(n/d,fn==="tan"?o/g:fn==="sin"?o/h:g/h);
    assert.equal(gcd(n,d),1);
  }
  assert.deepEqual(answers(19),[3*24,3*Math.hypot(24,7)]);
  assert.equal(answers(63)[0],Math.hypot(12,9)-12);
});

test("15.3 the triangle labs round-trip all acute degrees and flag impossible data",()=>{
  for(let a=1;a<90;a++)for(const i of [0,1,2]){
    const p=dimensions([a,i,8]);
    near([p.adj,p.opp,p.hyp][i],8);
    near(Math.hypot(p.adj,p.opp),p.hyp);
    for(const input of [[0,p.opp,p.adj],[1,p.opp,p.hyp],[2,p.adj,p.hyp]])near(recover(input)!.degrees,a);
    const l=linked([a,90-a,6]);
    near(l.span,Math.hypot(l.leftSide,l.rightSide));
  }
  for(const i of [1,2]){
    assert.equal(recover([i,4,4]),null);
    assert.equal(recover([i,7,4]),null);
  }
  near(recover([0,4,4])!.degrees,45);
  for(let d=0;d<40;d++)near(Math.hypot(chord([40,d])!.half,d),40);
  assert.equal(chord([40,40]),null);
  assert.equal(chord([40,45]),null);
});

test("15.3 the unit circle and exact table agree on signs, symmetry and vertical radii",()=>{
  for(let a=0;a<=360;a++){
    const p=unit(a),q=unit(360-a);
    near(p.x*p.x+p.y*p.y,1);
    near(p.x,q.x);
    near(p.y,-q.y);
    if(a===90||a===270)assert.equal(p.tangent,null);
    else near(p.tangent!,Math.tan(a/deg));
  }
  const exact:Record<string,number>={"0":0,"1":1,"1/2":0.5,"√2/2":Math.SQRT1_2,"√3/2":Math.sqrt(3)/2,"√3/3":1/Math.sqrt(3),"√3":Math.sqrt(3)};
  exactAngles.forEach((a,i)=>{
    const [s,c,t]=exactRows[i],p=unit(a);
    near(exact[s],p.y);
    near(exact[c],p.x);
    if(a===90)assert.equal(t,"not defined");
    else near(exact[t],p.tangent!);
  });
  for(const x of answers(182))near(Math.sin(x/deg),Math.sin(17/deg));
  for(const x of answers(183))near(Math.cos(x/deg),Math.cos(128/deg));
  for(const x of answers(184))near(Math.tan(x/deg),Math.tan(117/deg));
  assert.deepEqual(cards.filter(q=>q.title.startsWith("Optional enrichment")).map(c=>c.n),[181,185]);
  assert.ok(!deck.hour.includes(181)&&!deck.hour.includes(185));
});
