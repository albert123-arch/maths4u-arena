import assert from "node:assert/strict";
import { blue, width, fixed, pair, arrow, dot, label, line, canvas } from "./0862-geometry-svg.mjs";
import { niceStep, tableRows } from "./0862-data-svg.mjs";
import { fractionLabel } from "./0862-stage7-number-svg.mjs";

const sky = "#dceef8", gold = "#f6dfac";
const grid = { color: "#c7dce9", weight: 1 };
const signed = value => String(value).replace("-", "−");
const rect = (x,y,w,h,fill=sky,dash=false) =>
  `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(w)}" height="${fixed(h)}" rx="4" fill="${fill}" stroke="${blue}" stroke-width="1.8"${dash ? ' stroke-dasharray="6 4"' : ""}/>`;
const stripMath = text => text.replace(/\\[()]/g,"");
const fraction = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/;

function termLabel(x,y,term) {
  const rational = fraction.exec(term);
  if (!rational) return label(x,y+5,signed(term),21);
  const [,negative,n,d] = rational;
  return (negative ? label(x-26,y+4,"−",19) : "")
    + fractionLabel(x+(negative?5:0),y,[Number(n),Number(d)],17);
}

function spoken(term){
  const rational=fraction.exec(term);
  return rational ? (rational[1]?"negative ":"")+rational[2]+" over "+rational[3] : term;
}

function sequence(stem) {
  const tiles=/first pattern has (\d+) tiles.*(?:add (\d+) tiles|has (\d+) extra tiles)/.exec(stem);
  if(tiles){
    const first=+tiles[1], extra=+(tiles[2]??tiles[3]);
    assert(first>0&&first<=40&&extra>0&&extra<=16,stem);
    const tileGroup=(count,x0)=>Array.from({length:count},(_,i)=>
      rect(x0+24*(i%7),52+24*Math.floor(i/7),20,20,x0<220?sky:gold)).join("");
    const bottom=72+24*Math.max(Math.ceil(first/7),Math.ceil(extra/7));
    return canvas(label(124,29,"First pattern",20)+label(324,29,"Added at each step",19)
      +tileGroup(first,41)+tileGroup(extra,241)
      +label(124,bottom,first+" tiles",18)+label(324,bottom,extra+" tiles",18),
    `The first pattern contains ${first} tiles. Each new pattern adds ${extra} tiles. Tile arrangement is schematic.`,{height:bottom+23});
  }
  const terms=/(?:A sequence begins|An arithmetic sequence starts) \\\((.*?)\\\)/.exec(stem);
  assert(terms,stem);
  const values=terms[1].split(/,\s*(?:\\;)?\s*/);
  assert(values.length===4&&values.every(value=>fraction.test(value)||/^-?\d+$/.test(value)),stem);
  const next=stem.startsWith("A sequence begins");
  const displayed=next?[...values,"?"]:values;
  const spacing=82, first=(width-spacing*(displayed.length-1))/2;
  let drawing=label(220,27,"Position in the sequence",19);
  for(const [i,value] of displayed.entries()){
    const x=first+i*spacing;
    drawing+=label(x,58,i+1,16)+rect(x-34,68,68,62,value==="?"?"#fff":sky,value==="?")
      +termLabel(x,99,value);
  }
  return canvas(drawing,"Terms in order: "+values.map(spoken).join(", ")+". "+(next?"The fifth term is blank.":""),{height:149});
}

function machine(input,ops,output){
  assert(ops.length===2);
  const labels=["Input","Step 1","Step 2","Output"], values=[input,...ops,output];
  let drawing="";
  for(const [i,text] of values.entries()){
    const x=57+108*i;
    drawing+=label(x,33,labels[i],17)+rect(x-39,45,78,69,text==="?"?"#fff":i===1||i===2?gold:sky,text==="?")
      +termLabel(x,81,text);
    if(i<3) drawing+=line([x+42,79],[x+67,79])+arrow(x+66,79);
  }
  return canvas(drawing,`Input ${input==="?"?"is blank":spoken(input)}. First ${ops[0]}, then ${ops[1]}. Output ${output==="?"?"is blank":spoken(output)}.`,{height:136});
}

const xTicks = (lo,hi,step) => Array.from({length:Math.round((hi-lo)/step)+1},(_,i)=>lo+i*step);
export function axes(points,{xName="x",yName="y",timeTicks,domain=[],height=288}={}){
  const all=[...points,...domain];
  const allX=all.map(p=>p[0]),allY=all.map(p=>p[1]);
  const auto = (numbers,ticks) => {
    const low=Math.min(0,...numbers), high=Math.max(1,...numbers);
    const step=niceStep(high-low,ticks);
    return [Math.floor(low/step)*step,Math.ceil(high/step)*step,step];
  };
  const [minX,maxX,dx]=timeTicks ? [0,timeTicks.at(-1),1] : auto(allX,7);
  const [minY,maxY,dy]=auto(allY,6);
  assert(maxX>minX&&maxY>minY);
  const left=66,right=396,top=48,bottom=216;
  const x=n=>left+(right-left)*(n-minX)/(maxX-minX);
  const y=n=>bottom-(bottom-top)*(n-minY)/(maxY-minY);
  const axisX=x(0), axisY=y(0);
  let drawing=label(yName==="y"?axisX:138,24,yName,16)
    + (xName==="x"?label(415,axisY+5,xName,17):label(231,269,xName,17));
  for(const t of timeTicks??xTicks(minX,maxX,dx)){
    drawing+=line([x(t),top],[x(t),bottom],grid)+label(x(t),240,signed(t),14);
  }
  for(const v of xTicks(minY,maxY,dy)){
    drawing+=line([left,y(v)],[right,y(v)],grid)+label(left-20,y(v)+5,signed(v),14);
  }
  drawing+=line([left,axisY],[right,axisY])+line([axisX,top],[axisX,bottom]);
  return { drawing,x,y,height };
}

export function unnumberedAxes(){
  let drawing="";
  const left=51,top=32,unit=26;
  for(let i=0;i<=12;i++) drawing+=line([left+unit*i,top],[left+unit*i,top+7*unit],grid);
  for(let i=0;i<=7;i++) drawing+=line([left,top+unit*i],[left+12*unit,top+unit*i],grid);
  return canvas(drawing+line([left,top+5*unit],[left+12*unit,top+5*unit])
    +line([left+3*unit,top],[left+3*unit,top+7*unit])
    +label(left+3*unit,21,"y",19)+label(left+12*unit+18,top+5*unit+6,"x",19),
  "Blank x and y axes for plotting the line. Scales and points are left for the learner.",{height:239});
}

const pointText=([a,b])=>`(${a}, ${b})`;
function pointPlot(points,options={}){
  const { drawing,x,y,height }=axes(points,options);
  let marks=drawing;
  if(options.triangle){
    const [[a,b],[c,d]]=points;
    marks+=line([x(a),y(b)],[x(c),y(d)],{weight:2.5})
      +line([x(a),y(b)],[x(c),y(b)],{dash:true,weight:1.7})
      +line([x(c),y(b)],[x(c),y(d)],{dash:true,weight:1.7});
  }
  if(options.join){
    marks+=`<polyline points="${points.map(([a,b])=>pair([x(a),y(b)])).join(" ")}" fill="none" stroke="${blue}" stroke-width="2.7"/>`;
  }
  for(const [index,point] of points.entries()){
    const [a,b]=point, px=x(a),py=y(b);
    const offset=options.travel ? (index===0?13:index===points.length-1?-13:0) : px>342?-34:px<99?34:0;
    marks+=dot([px,py],4.7);
    if(options.labels!==false) marks+=label(px+offset,py-11,options.travel?b:pointText(point),15);
  }
  if(options.offLine){
    const [a,b]=options.offLine, px=x(a), py=y(b);
    marks+=`<circle cx="${fixed(px)}" cy="${fixed(py)}" r="5" fill="#fff" stroke="#945527" stroke-width="2.5"/>`
      +label(px-76,py+5,pointText(options.offLine)+" is off the line",14);
  }
  const correction=options.offLine?` The original point ${pointText(options.offLine)} is off the line.`:"";
  return canvas(marks,(options.description??"Given points")+": "+points.map(pointText).join(", ")+"."+correction,{height});
}

export function completedWorkedLine(stem){
  if(!/^(Plot |A learner claims )/.test(stem)) return undefined;
  const text=stripMath(stem), equation=/y=(-?\d+)x([+-]\d+)/.exec(text);
  assert(equation,stem);
  const rule = x => +equation[1]*x + +equation[2];
  if(stem.startsWith("Plot ")){
    const range=/between (-?\d+) and (-?\d+), inclusive/.exec(text);
    assert(range,stem);
    const first=+range[1], last=+range[2];
    const points=Array.from({length:last-first+1},(_,index)=>[first+index,rule(first+index)]);
    return pointPlot(points,{join:true,description:"Completed straight line"});
  }
  const claimed=[...text.matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(hit=>[+hit[1],+hit[2]]);
  const offLine=claimed.filter(([x,y])=>rule(x)!==y);
  assert(claimed.length===3&&offLine.length===1,stem);
  return pointPlot(claimed.map(([x])=>[x,rule(x)]),{join:true,offLine:offLine[0],description:"Corrected points joined on the straight line"});
}

function costCards(first,second,heading){
  return canvas(label(220,27,heading,20)+rect(39,49,166,65,sky)+rect(235,49,166,65,gold)
    +label(122,76,"Fixed charge",17)+label(122,101,first,18)
    +label(318,76,"Charge per "+second[1],17)+label(318,101,second[0],18),
  `${heading}. Fixed charge: ${first}. Charge per ${second[1]}: ${second[0]}.`,{height:135});
}

function functions(stem,html){
  const forward=/triples its input and subtracts \\\(?(\d+)\\\).*input is \\\((-?\d+)\\\)/.exec(stem);
  if(forward) return machine(forward[2],["× 3","− "+forward[1]],"?");
  const bracket=/uses \\\(y=(\d+)\(x-(\d+)\)\\\).*output is \\\((\d+)\\\)/.exec(stem);
  if(bracket) return machine("?",["− "+bracket[2],"× "+bracket[1]],bracket[3]);
  const reverse=/multiplies the input by (\d+) and then adds (\d+)\. One output is \\\((.*?)\\\)/.exec(stem);
  if(reverse) return machine("?",["× "+reverse[1],"+ "+reverse[2]],reverse[3]);
  const card=/card costs (\d+) credits to activate\. Each trip costs (\d+) credits/.exec(stem);
  if(card) return costCards(card[1]+" credits",[card[2]+" credits","trip"],"Transport card");
  const booking=/booking costs \\\((\d+)\\\) credits plus \\\((\d+)\\\) credits for each part/.exec(stem);
  if(booking) return costCards(booking[1]+" credits",[booking[2]+" credits","part"],"Repair booking");
  const bike=/A (\d+)-hour booking costs £(\d+)\. A (\d+)-hour booking costs £(\d+)/.exec(stem);
  if(bike) return pointPlot([[+bike[1],+bike[2]],[+bike[3],+bike[4]]],{xName:"Booking time (hours)",yName:"Cost (£)",description:"Two quoted bookings"});
  if(stem.startsWith("Plot ")) return unnumberedAxes();
  const claimed = [...stem.matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(hit=>[+hit[1],+hit[2]]);
  if(claimed.length===3) return pointPlot(claimed,{description:"The learner’s three proposed points"});
  assert.match(stem,/^(The rule is|The table shows a linear rule)/);
  const known=tableRows(html).filter(([,y])=>y!=="?").map(row=>row.map(value=>Number(stripMath(value))));
  assert(known.length===2&&known.flat().every(Number.isFinite),stem);
  return pointPlot(known,{description:"The two given input–output points"});
}

function costPlans(stem){
  const plan = /Plan A has total cost \\\(y=(\d*)x(?:\+(\d+))?\\\) and Plan B has \\\(y=(\d*)x(?:\+(\d+))?\\\)/.exec(stem);
  assert(plan,stem);
  const values = [[plan[2]??"0",plan[1]||"1"],[plan[4]??"0",plan[3]||"1"]];
  let drawing=label(220,30,"Compare the two fares",22);
  for(const [i,[initial,rate]] of values.entries()){
    const x=110+220*i;
    drawing+=rect(x-88,50,176,108,i?gold:sky)+label(x,77,i?"Plan B":"Plan A",19)
      +label(x,107,initial+" credits at start",16)+label(x,132,rate+" credits per ride",16);
  }
  return canvas(drawing, "Plan A starts at "+values[0][0]+" credits and adds "+values[0][1]+" per ride. Plan B starts at "+values[1][0]+" credits and adds "+values[1][1]+" per ride.",{height:178});
}

function compareRates(rows,names,units){
  const series=[rows.map(([time,a])=>[time,a]),rows.map(([time,,b])=>[time,b])];
  const {drawing,x,y,height}=axes(series.flat(),units);
  const second=names[1]==="Green"?"#287654":"#9a610d";
  const lines=series.map((points,index)=>line([x(points[0][0]),y(points[0][1])],[x(points[1][0]),y(points[1][1])],
    {color:index?second:blue,dash:!!index,weight:3})+points.map(([a,b])=>dot([x(a),y(b)],4)).join("")).join("");
  const legend=line([71,285],[94,285])+label(126,290,names[0],15)
    +line([262,285],[285,285],{color:second,dash:true})+label(321,290,names[1],15);
  return canvas(drawing+lines+legend,names.map((name,i)=>name+" given points: "+series[i].map(pointText).join(", ")).join(". ")+".",{height:height+20});
}

function paths(stem){
  const carts=/straight (\d+) m path.*Cart A starts at the 0 m mark and moves (\d+) m each second.*Cart B starts at the (\d+) m mark and moves (\d+) m each second/.exec(stem);
  const friends=/along a (\d+) m path.*Kai starts at the 0 m mark and walks (\d+) m each second.*Lou starts at the (\d+) m mark and walks (\d+) m each second.*gate crosses the path at the (\d+) m mark/.exec(stem);
  const route=carts??friends;
  assert(route&&route[1]===route[3],stem);
  const [distance,faster,,slower,gate]=route.slice(1).map(Number);
  const names=friends?["Kai","Lou"]:["Cart A","Cart B"];
  let drawing=label(74,43,names[0],20)+label(366,43,names[1],20)
    +line([65,105],[375,105])+dot([65,105],5)+dot([375,105],5)
    +line([71,76],[129,76])+arrow(127,76)+line([369,76],[311,76])
    +'<path d="M 321 70 L 311 76 L 321 82" fill="none" stroke="'+blue+'" stroke-width="2.5"/>'
    +label(112,65,faster+" m/s",16)+label(327,65,slower+" m/s",16)
    +label(65,137,"0 m",19)+label(375,137,distance+" m",19);
  if(friends){
    const x=65+310*gate/distance;
    drawing+=line([x,90],[x,119],{dash:true})+label(x,138,"Gate: "+gate+" m",17);
  }
  return canvas(drawing,`${names[0]} moves from 0 m towards ${distance} m at ${faster} m/s. ${names[1]} moves in the opposite direction at ${slower} m/s.`
    +(friends?` The gate is at ${gate} m.`:""),{height:160});
}

function straight(stem,html){
  const points=[...stem.matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(hit=>[+hit[1],+hit[2]]);
  if(stem.startsWith("One straight line")){
    assert.equal(points.length,2,stem);
    return pointPlot(points,{triangle:true,description:"Two given points with horizontal and vertical guides"});
  }
  if(stem.startsWith("Plan A has total cost")) return costPlans(stem);
  if(stem.startsWith("A traveller")){
    const rows=tableRows(html).map(row=>row.map(Number));
    assert(rows.length===4&&rows.flat().every(Number.isFinite)&&rows[0][0]===0);
    return pointPlot(rows,{xName:"Time (minutes)",yName:"Distance from home (km)",timeTicks:rows.map(([x])=>x),
      travel:true,join:stem.includes("are joined"),description:"Recorded time and distance from home"});
  }
  const curtain=/After (\d+) s.*?is (\d+) cm.*?After (\d+) s.*?is (\d+) cm/.exec(stem);
  const tank=/depth is (\d+) cm after (\d+) minutes and (\d+) cm after (\d+) minutes/.exec(stem);
  if(curtain) return pointPlot([[+curtain[1],+curtain[2]],[+curtain[3],+curtain[4]]],{triangle:true,xName:"Time (seconds)",yName:"Height (cm)",description:"Two measured heights"});
  if(tank) return pointPlot([[+tank[2],+tank[1]],[+tank[4],+tank[3]]],{triangle:true,xName:"Time (minutes)",yName:"Depth (cm)",description:"Two measured depths"});
  if(stem.startsWith("A club fills")) return compareRates(tableRows(html).map(row=>row.map(Number)),["Blue","Green"],{xName:"Time (seconds)",yName:"Volume (mL)"});
  const displays=/Room A shows (\d+) and Room B shows (\d+)\. Two minutes later, Room A shows (\d+) and Room B shows (\d+)/.exec(stem);
  if(displays) return compareRates([[0,+displays[1],+displays[2]],[2,+displays[3],+displays[4]]],["Room A","Room B"],{xName:"Time (minutes)",yName:"Display reading"});
  if(stem.startsWith("On a journey graph")) {
    const start=/Scooter A starts at (\d+) m/.exec(stem);
    assert(start,stem);
    return pointPlot([[0,+start[1]]],{domain:[[3,16]],xName:"Time (seconds)",yName:"Position (m)",description:"Scooter A at the start"});
  }
  if(stem.startsWith("Two toy trains")){
    const start=/Train A starts at the (\d+) m/.exec(stem);
    assert(start&&points.length===1,stem);
    return pointPlot([[0,+start[1]],...points],{xName:"Time (seconds)",yName:"Position (m)",description:"Train A’s two given positions"});
  }
  return paths(stem);
}

export const stage8GraphBuilders={sequences:sequence,"linear-functions":functions,"straight-lines":straight};
