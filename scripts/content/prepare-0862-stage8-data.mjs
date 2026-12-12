// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { blue, width, escape, fixed, pair, line, label, ray, canvas } from "./0862-geometry-svg.mjs";
import { tableRows, niceStep, frequencyPlot } from "./0862-data-svg.mjs";

const root = "content/original/0862", data = root + "/data-svg";
const publicPath = "/assets/study/0862/stage-8";
const oldFigures = JSON.parse(readFileSync(root + "/practice-diagrams.json", "utf8"));
const study = JSON.parse(readFileSync(root + "/stage-8-study.json", "utf8"));
const key = "0862-s8-statistics", previousVersion = "1.1.0", version = "1.1.1";
const sky = "#b6dcef", gold = "#f6dda4", pale = "#f1f6fa";
const grid = { color: "#bdcfdd", weight: 1 };
const rect = (x,y,w,h,fill = pale) =>
  `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(w)}" height="${fixed(h)}" fill="${fill}" stroke="${blue}" stroke-width="1.6"/>`;
const dot = (x,y,r,fill = sky) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${r}" fill="${fill}" stroke="${blue}" stroke-width="1.5"/>`;

function venn(total, left, a, right, b, overlap) {
  assert(overlap <= Math.min(a,b) && a+b-overlap <= total);
  return canvas(rect(35,51,370,204,"#fff")
    + '<circle cx="166" cy="151" r="72" fill="#93cbf1" fill-opacity=".43" stroke="#225778" stroke-width="3"/>'
    + '<circle cx="274" cy="151" r="72" fill="#f9d891" fill-opacity=".43" stroke="#895e11" stroke-width="3" stroke-dasharray="7 4"/>'
    + label(220,34,total+" learners altogether",21)
    + label(124,73,left+": "+a+" in total",16) + label(312,73,right+": "+b+" in total",16)
    + label(220,157,overlap,23) + label(220,243,"Overlap: both activities",16),
  `${total} learners in total. ${left} has ${a} and ${right} has ${b}, each including the ${overlap} who chose both.`, {height:269});
}

function blankChart(alt = "An empty grid for planning the display. Axes, scale and data are left to fill in.") {
  let drawing = "";
  for (let i=0;i<=9;i++) drawing += line([67+34*i,35],[67+34*i,190],grid);
  for (let i=0;i<=5;i++) drawing += line([67,35+31*i],[373,35+31*i],grid);
  drawing += line([67,35],[67,190]) + line([67,190],[373,190]);
  return canvas(drawing,alt,{height:217});
}

function sampling(stem, _html, worked) {
  const school = /across (\d+) classes.*only the (\d+) learners in a sports club/.exec(stem);
  if (school) {
    const [classes, club] = school.slice(1).map(Number);
    const cols = Math.ceil(classes/5), step = Math.min(21, 197/cols);
    const drawing = label(131,29,"Whole school",19) + rect(26,45,214,146,"#fff")
      + Array.from({length:classes},(_,i) => rect(34+i%cols*step,55+Math.floor(i/cols)*21,step-4,17,sky)).join("")
      + label(134,174,classes+" classes",18) + rect(259,45,155,146,gold)
      + label(336,91,"Sports club",19) + label(336,120,club+" learners",19) + label(336,156,"People asked",16);
    return canvas(drawing,`The survey is about the whole school of ${classes} classes. The first group asked is the sports club of ${club} learners.`,{height:210});
  }
  const skipped = /trial(?: survey of| with) (\d+) learners, (\d+) (?:skipped|people left)/.exec(stem);
  if (skipped) {
    const [total, blanks] = skipped.slice(1).map(Number);
    assert(blanks <= total);
    return canvas(label(220,33,"Trial survey: "+total+" learners",21)
      + rect(48,67,344,32,"#fff") + rect(48,67,344*blanks/total,32,gold) + rect(55,125,22,18,gold)
      + label(235,140,blanks+" left the question blank",18),
    `The trial involved ${total} learners. ${blanks} left the trip question blank.`,{height:166});
  }
  if (!worked) {
    assert.match(stem,/^A survey team invites/);
    return undefined;
  }
  const route = /invites (\d+) learners.*chosen route colour/.exec(stem);
  if (route) return canvas(label(220,29,route[1]+" learners",20) + line([220,54],[220,81])
    + line([220,81],[106,154],{color:"#367aa9",weight:5})
    + line([220,81],[220,154],{color:"#99661c",weight:5,dash:true})
    + line([220,81],[334,154],{color:"#227458",weight:5})
    + label(220,194,"Each learner chooses a route",18),
  `The survey asks ${route[1]} learners which coloured route they chose.`,{height:216});
  assert.match(stem,/^Predict whether narrow leaves are shorter than wide leaves/);
  return canvas('<path d="M81 128 Q221 34 361 128 Q221 222 81 128 Z" fill="#c9ead6" stroke="#227458" stroke-width="3"/>'
    + line([81,128],[361,128],{dash:true}) + label(221,53,"Length along the centre line",18)
    + line([221,81],[221,175],{weight:2.6}) + label(280,214,"Measure the widest width",18),
  "One leaf with a dashed length line along its centre and a cross-line at its widest part.",{height:236});
}

function tables(stem, html, worked) {
  const cycling = /Of (\d+) learners, (\d+) chose cycling and (\d+) chose art\. Exactly (\d+) chose both/.exec(stem);
  if (cycling) return venn(+cycling[1],"Cycling",+cycling[2],"Art",+cycling[3],+cycling[4]);
  const music = /asks (\d+) pupils.*Of these, (\d+) took part in art, (\d+) took part in music and (\d+) took part in both/.exec(stem);
  if (music) return venn(+music[1],"Art",+music[2],"Music",+music[3],+music[4]);
  const carroll = /There are (\d+) pupils\. (\d+) take Art, (\d+) take Music and (\d+) take both/.exec(stem);
  if (carroll) return venn(+carroll[1],"Art",+carroll[2],"Music",+carroll[3],+carroll[4]);

  if (stem.startsWith("The table counts a first activity choice")) {
    if (!worked) return undefined;
    const [name, library, musicRoom, total] = tableRows(html)[0];
    assert.equal(library,"?");
    return canvas(label(220,32,"Group "+name+": "+total+" learners",21)
      + line([220,55],[115,95]) + line([220,55],[325,95])
      + rect(44,96,147,69,"#fff") + rect(249,96,147,69,sky)
      + label(117,122,"Library",18) + label(117,148,"?",22)
      + label(323,122,"Music room",18) + label(323,148,musicRoom,20),
    `Group ${name} has ${total} learners. ${musicRoom} chose the music room. The library count is blank.`,{height:185});
  }
  if (/^The table (?:shows the votes in|gives the number of votes from each) tutor group/.test(stem) || stem.startsWith("The table shows the votes in two tutor groups")) {
    const rows = tableRows(html).map(([name,a,b])=>[name,Number(a),Number(b)]);
    const step = niceStep(Math.max(...rows.map(([,a,b])=>a+b)),6);
    const max = Math.ceil(Math.max(...rows.map(([,a,b])=>a+b))/step)*step;
    const base = 201, y = n => base-143*n/max;
    let drawing = label(104,23,"Votes",17) + rect(168,9,15,15,sky) + label(223,23,"Tutor A",15)
      + rect(284,9,15,15,gold) + label(337,23,"Tutor B",15);
    for(let n=0;n<=max;n+=step) drawing += line([68,y(n)],[399,y(n)],grid)+label(47,y(n)+5,n,15);
    rows.forEach(([name,a,b],index)=>{
      const x = 103 + index*152;
      drawing += rect(x,y(a),77,base-y(a),sky) + rect(x,y(a+b),77,y(a)-y(a+b),gold)
        + label(x+38.5,228,name,19);
      for (const [count,low] of [[a,0],[b,a]]) {
        if (count > 0) {
          const height = y(low)-y(low+count);
          drawing += label(height>=18 ? x+38.5 : x-15, y(low+count/2)+5, count, 15);
        }
      }
    });
    return canvas(drawing+line([68,y(max)],[68,base])+line([68,base],[399,base]),
      "Stacked votes with a key for the two tutor groups. "+ rows.map(([name,a,b])=>`${name}: Tutor A ${a} and Tutor B ${b}`).join(". ")+".",{height:250});
  }
  const pie = /Of (\d+) votes for a project, (\d+) choose design A/.exec(stem);
  if (pie) {
    const total = +pie[1], count = +pie[2], span = 360*count/total;
    assert(span>0 && span<360);
    const centre=[131,124], r=82;
    return canvas(dot(...centre,r,gold)
      + `<path d="M131,124 L131,42 A82,82 0 ${+(span>180)} 1 ${pair(ray(centre,r,90-span))} Z" fill="${sky}" stroke="${blue}" stroke-width="2"/>`
      + rect(251,74,22,17,sky) + label(340,90,"Design A: "+count,18)
      + rect(251,118,22,17,gold) + label(322,134,"Design B",18)
      + label(220,239,"All "+total+" votes",20),
    `Pie chart for all ${total} votes. Design A has ${count} votes. Sector angles are unlabelled.`,{height:258});
  }
  assert(worked,stem);
  if (stem.startsWith("On squared paper")) return blankChart();
  if (stem.startsWith("Draw and label a pie chart")) return canvas(dot(220,122,84,"#fff"),
    "An empty circle for drawing the sectors. No angles are marked.",{height:226});
  const raw = /club choice: (.*?)\.$/.exec(stem);
  assert(raw,stem);
  const values = raw[1].split(", ");
  const classFill = { Both:gold, "Only Art":sky, Neither:"#fff", "Only Music":"#c9ead7" };
  return canvas(values.map((value,i)=>{
    assert(value in classFill, value);
    const x=18+104*(i%4), y=24+43*Math.floor(i/4);
    return rect(x,y,96,35,classFill[value])+label(x+48,y+23,value,15);
  }).join(""),"The individual replies, in their recorded order: "+values.join(", ")+".",{height:44+43*Math.ceil(values.length/4)});
}

function readingsPlot(rows, axis) {
  const values = rows.flatMap(row=>row.values);
  assert(values.length && values.every(Number.isSafeInteger));
  const step=niceStep(Math.max(...values)-Math.min(...values),7);
  const lo=Math.floor(Math.min(...values)/step)*step, hi=Math.max(lo+step,Math.ceil(Math.max(...values)/step)*step);
  const left=86, right=401, x=n=>left+(n-lo)*(right-left)/(hi-lo);
  let drawing="", previousAxis=0;
  for(const [i,row] of rows.entries()){
    const stacks=new Map();
    for(const n of row.values) stacks.set(n,(stacks.get(n)??0)+1);
    const y=previousAxis+Math.max(104,47+Math.max(...stacks.values())*13);
    previousAxis=y;
    drawing+=line([left,y],[right,y])+label(46,y-23,row.name,16);
    for(let n=lo;n<=hi;n+=step) drawing+=line([x(n),y],[x(n),y+7],grid);
    const spacing=(right-left)/(hi-lo);
    for(const [n,count] of stacks) {
      for(let offset=1;offset<=count;offset++) drawing+=dot(x(n),y-offset*13,5.1,i?gold:sky);
      // The source table supplies exact values for closely spaced points.
      if(spacing>=19) drawing+=label(x(n),y-11-count*13,n,14);
    }
  }
  const bottom=previousAxis;
  for(let n=lo;n<=hi;n+=step) drawing+=label(x(n),bottom+28,n,15);
  return canvas(drawing+label(244,bottom+56,axis,17),
    "Dot plots on the same scale. "+rows.map(({name,values})=>name+": "+values.join(", ")).join(". ")+".",{height:bottom+74});
}

function dataGraphs(stem,html,worked) {
  if (stem.startsWith("A class groups stopwatch")) {
    if (html.includes("Describe a frequency diagram")) return blankChart("Blank grid for planning a frequency diagram. The table supplies the measurements.");
    const groups=tableRows(html).map(([interval,count])=>{
      const [start,end]=[...interval.matchAll(/\d+/g)].map(match=>+match[0]);
      return {start,end,count:+count};
    });
    assert(groups.every((g,i)=>g.end-g.start===groups[0].end-groups[0].start&&g.count>0&&(!i||g.start===groups[i-1].end)));
    return canvas(frequencyPlot(groups,{continuous:true,xLabel:"Time (seconds)",yLabel:"Frequency"}),
      "Grouped stopwatch readings. "+groups.map(g=>`${g.start} to below ${g.end} seconds: ${g.count}`).join(". ")+".");
  }
  if (stem.startsWith("These are game scores.")) {
    const values=tableRows(html).flatMap(([stem,leaves])=>leaves.trim().split(/\s+/).map(leaf=>10*Number(stem)+Number(leaf)));
    return readingsPlot([{name:"Scores",values}],"Game score");
  }
  const key = /Each complete badge represents (\d+) items/.exec(stem);
  if (key) {
    const badge=(x,y)=>`<path d="M${x} ${y-7} l7 7 -7 7 -7 -7 Z" fill="${sky}" stroke="${blue}" stroke-width="1.5"/>`;
    const rows=tableRows(html);
    const columns=11;
    let drawing=badge(42,32)+label(213,38,"One badge represents "+key[1]+" items",18);
    let y=81;
    rows.forEach(([name,count])=>{
      assert(Number(count)>0&&Number(count)<=33, count);
      drawing+=label(101,y+6,name,17)
        +Array.from({length:Number(count)},(_,j)=>badge(198+19*(j%columns),y+21*Math.floor(j/columns))).join("");
      y+=26+21*Math.ceil(Number(count)/columns);
    });
    return canvas(drawing,`Each badge represents ${key[1]} items. `+rows.map(([name,count])=>name+": "+count+" equal-sized badges").join(". ")+".",{height:y-16});
  }
  assert(worked,stem);
  if (stem.startsWith("Readings:")) {
    return canvas(label(158,40,"Stem",20)+label(275,40,"Leaves",20)+line([220,26],[220,173])
      + line([90,56],[350,56])+label(160,201,"Key:",17)+line([189,202],[306,202],grid),
    "The empty stem-and-leaf layout. No scores have been sorted or entered.",{height:226});
  }
  if (stem.startsWith("A pupil council")) {
    return canvas(rect(69,28,302,193,"#fff")+label(220,59,"Title",22)+line([103,72],[335,72],grid)
      +label(220,98,"Key",17)+rect(111,108,31,30,gold)+label(244,129,"One symbol represents …",15)
      +line([102,158],[338,158],grid)+line([102,185],[338,185],grid),
    "A blank infographic layout with room for a title, key and the data.",{height:246});
  }
  assert.match(stem,/^(Construct a frequency|Draw a scatter|Draw a time-series|At depths)/);
  return blankChart();
}

function compare(stem,html) {
  if (stem.startsWith("A group records the frequency")) {
    const values=tableRows(html).flatMap(([value,count])=>Array(Number(count)).fill(Number(value)));
    return readingsPlot([{name:"Scores",values}],"Score");
  }
  if (stem.startsWith("Two groups measure")) {
    return readingsPlot(tableRows(html).map(([name,readings])=>({name:"Group "+name,values:[...readings.matchAll(/-?\d+/g)].map(hit=>+hit[0])})),
      "Reading");
  }
  const seeds = /(?:Each group plants|Two groups each test) (\d+) seeds.*(?:In group A, (\d+) seeds sprout\. In group B, (\d+) seeds sprout|Group A counts (\d+) sprouted seeds\. Group B counts (\d+))/.exec(stem);
  assert(seeds,stem);
  const total=+seeds[1], counts=[+(seeds[2]??seeds[4]),+(seeds[3]??seeds[5])];
  assert(counts.every(n=>n<=total));
  const bars=counts.map((count,i)=>{
    const y=59+68*i;
    return label(64,y+19,"Group "+(i?"B":"A"),17)+rect(113,y,283,29,"#fff")
      +rect(113,y,283*count/total,29,i?gold:sky)+label(253,y+51,count+" sprouted",17);
  }).join("");
  return canvas(label(220,29,total+" seeds planted in each group",20)+bars,
    `Each group planted ${total} seeds. In group A ${counts[0]} sprouted and in group B ${counts[1]} sprouted.`,{height:190});
}

const builders={sampling,"tables-charts":tables,"data-graphs":dataGraphs,"compare-data":compare};
function stemFrom(html) {
  const head = html.match(/^<p>(.*?)(?:<table|<div|<\/p>)/)?.[1];
  assert(head,html.slice(0,100));
  return head;
}
function insert(html,src,caption,height) {
  const table = html.indexOf("<table"), endParagraph = html.indexOf("</p>");
  let at = endParagraph+4;
  if(table>=0&&table<endParagraph) {
    at=html.indexOf("</table>")+8;
    if(html.startsWith("</p>",at)) at+=4;
  }
  return html.slice(0,at)+`<figure><img src="${src}" alt="${escape(caption)}" width="${width}" height="${height}"></figure>`+html.slice(at);
}

const pack=contentPackage(key,previousVersion);
assert.equal(pack.version,previousVersion);
mkdirSync(data,{recursive:true});
const counts={}, prompts={}, assets=[];
for(const question of pack.questions){
  if(oldFigures[question.id]) continue;
  const html=question.prompt_html;
  assert(!/<(?:img|svg)\b/.test(html),question.id);
  const figure=builders[question.lesson](stemFrom(html),html,false);
  if(!figure) continue;
  const {svg,caption,height}=figure;
  const bytes=Buffer.from(svg);
  validatePackageSvg(bytes,width,height);
  const sha256=createHash("sha256").update(bytes).digest("hex");
  const file_id="pkg_data8_"+sha256, path=data+"/"+sha256+".svg";
  writeFileSync(path,bytes);
  assets.push({question_uid:question.id,role:"STATEMENT",file_id,path,sha256,size:bytes.length,width,height,mime:"image/svg+xml",caption});
  prompts[question.id]=insert(html,"/api/files/"+file_id,caption,height);
  counts[question.lesson]=(counts[question.lesson]??0)+1;
}
assert.deepEqual(counts,{sampling:32,"tables-charts":38,"data-graphs":38,"compare-data":48});
writeFileSync(root+"/stage8-data-edition.json",JSON.stringify({key,previousVersion,version,prompts,assets},null,2)+"\n");

const examples={};
let added=0, retained=0;
for(const lesson of pack.lessons){
  examples[lesson.id]=study[lesson.id].examples.map(({question},index)=>{
    if(/<(?:img|svg)\b/.test(question)) { retained++; return null; }
    const {svg,caption,height}=builders[lesson.key](stemFrom(question),question,true);
    validatePackageSvg(Buffer.from(svg),width,height);
    const file="worked-data-"+lesson.key+"-"+(index+1)+".svg";
    writeFileSync("public"+publicPath+"/"+file,svg);
    added++;
    return insert(question,publicPath+"/"+file,caption,height);
  });
}
assert.equal(added,35);
assert.equal(retained,5);
writeFileSync(root+"/stage8-worked-data.json",JSON.stringify(examples,null,2)+"\n");
console.log(JSON.stringify({practice:counts,worked:added,retained}));
