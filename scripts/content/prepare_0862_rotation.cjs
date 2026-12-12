// Run with node --import tsx scripts/content/prepare_0862_rotation.cjs.
// Read the immutable predecessor and generate versioned, content-addressed assets.
const assert = require("node:assert/strict");
const {createHash} = require("node:crypto");
const {mkdirSync, writeFileSync} = require("node:fs");
const {contentPackage} = require("../../src/lib/content-package-content");

const root = "content/original/0862";
const path = root + "/rotation-svg";
mkdirSync(path, {recursive:true});
const key = "0862-s7-position-transform";
const bank = contentPackage(key,"1.1.0");
assert.equal(bank.version,"1.1.0");
const previous = bank.questions.filter(q => q.lesson === "transformations");
assert.equal(previous.length,48);
const assets = [], diagrams = {}, updates = [], questions = [], starters = [];
const hash = value => createHash("sha256").update(value).digest("hex");
const escape = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
const pair = ([x,y]) => "(" + [x,y].join(", ") + ")";
const letters = ["A","B","C"];
const WIDTH = 400, PAD = 35, SPAN = 330;
const radius2 = ([x,y],[u,v]) => (x-u)**2+(y-v)**2;
function turn([x,y],[u,v],angle) {
  const a=x-u, b=y-v;
  return angle === 180 ? [u-a,v-b] : angle === 90 ? [u-b,v+a] : [u+b,v-a];
}
function sign(n) {return n < 0 ? "−" + Math.abs(n) : String(n);}
function scope(initial, step) {
  const coordinates = initial.flatMap(p=>p.at);
  const extent = Math.max(5, ...coordinates.map(x=>Math.abs(x)));
  if (step) return {extent:Math.ceil((extent+1)/step)*step,step};
  const scale=extent<8 ? 1 : extent<18 ? 2 : extent<47 ? 5 : 10;
  return {extent:Math.ceil((extent+1)/scale)*scale,step:scale};
}
function svg(points, polygons, grid, line, description, titleId="title") {
  const {extent,step} = grid;
  const x = n => +(PAD+(n+extent)*SPAN/(2*extent)).toFixed(2);
  const y = n => +(PAD+(extent-n)*SPAN/(2*extent)).toFixed(2);
  const text = (a,b,label,colour="#15304a",size=14) =>
    `<text x="${a}" y="${b}" text-anchor="middle" font-size="${size}" fill="${colour}">${escape(label)}</text>`;
  const lineTo = (a,b,c,w=1,dash="") => `<line x1="${x(a[0])}" y1="${y(a[1])}" x2="${x(b[0])}" y2="${y(b[1])}" stroke="${c}" stroke-width="${w}"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const body = [];
  for(let v=-extent;v<=extent;v+=step) {
    body.push(lineTo([v,-extent],[v,extent],v?"#dce7ee":"#567087",v?1:2),
      lineTo([-extent,v],[extent,v],v?"#dce7ee":"#567087",v?1:2));
    if(v%(step*(extent/step>6?2:1))===0) body.push(text(x(v),385,sign(v)),text(19,y(v)+5,sign(v)));
  }
  body.push(text(382,205,"x"),text(200,19,"y"));
  if(line) body.push(lineTo(...(line==="x"?[[-extent,0],[extent,0]]:[[0,-extent],[0,extent]]),"#a1490b",3,"7 5"));
  for(const {vertices,image} of polygons) body.push(`<polygon points="${vertices.map(p=>[x(p[0]),y(p[1])].join(",")).join(" ")}" fill="${image?"#774190":"#1b68b3"}" fill-opacity="0.14" stroke="${image?"#774190":"#1b68b3"}" stroke-width="2.5"${image?' stroke-dasharray="5 3"':''}/>`);
  for(const [i,{at,label,kind}] of points.entries()){
    const colour = kind==="image" ? "#774190" : kind==="centre" || kind==="proposed" ? "#96420a" : "#195b93";
    const [a,b]=[x(at[0]),y(at[1])];
    body.push(kind==="centre" ? `<rect x="${a-4}" y="${b-4}" width="8" height="8" fill="white" stroke="${colour}" stroke-width="2"/>`
      : `<circle cx="${a}" cy="${b}" r="4" fill="${colour}" stroke="white" stroke-width="1"/>`);
    // Alternate label positions for close vertices in overview grids.
    const close = points.some((p,j)=>j!==i && Math.hypot(x(p.at[0])-a,y(p.at[1])-b)<29);
    const dx = close ? [-14,14,0][i%3] : 10;
    const dy = close ? [-9,17,-14][i%3] : -9;
    body.push(text(a+dx,b+dy,label,colour,15));
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-labelledby="${titleId}"><title id="${titleId}">${escape(description)}</title><rect width="400" height="400" fill="white" rx="9"/><g font-family="system-ui,sans-serif">${body.join("")}</g></svg>\n`;
}
const spot = (at,label,kind) => ({at,label,kind});
function attach(uid, role, points, polygons, grid, line) {
  const caption = points.map(({at,label})=>label+" "+pair(at)).join(", ") + (line ? ". Mirror line is the "+line+"-axis" : "") + ".";
  const blob = svg(points,polygons,grid,line,caption);
  const sha256 = hash(blob);
  const file = path+"/"+sha256+".svg";
  const file_id = "pkg_rot_"+sha256;
  writeFileSync(file,blob);
  assets.push({question_uid:uid,file_id,path:file,sha256,size:Buffer.byteLength(blob),width:WIDTH,height:WIDTH,mime:"image/svg+xml",role,caption});
  const scale = grid.step===1 ? "" : " Each small square represents "+grid.step+" units.";
  return {file_id,caption,html:`<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="400" height="400"><figcaption>${escape(caption+scale)}</figcaption></figure>`};
}
function addDiagram(q, input, output, options={}) {
  const {line,triangle,triangleImage,angle,centre,controls,noSolution} = options;
  const grid=scope(input,options.step);
  const statement=attach(q.id,"STATEMENT",input,[
    ...(triangle?[{vertices:triangle}]:[]),...(triangleImage?[{vertices:triangleImage,image:true}]:[]),
  ],grid,line);
  const index=q.prompt_html.indexOf("<ol");
  const prompt_html=index<0 ? q.prompt_html+statement.html : q.prompt_html.slice(0,index)+statement.html+q.prompt_html.slice(index);
  if(controls) diagrams[q.id]={...grid,file:statement.file_id,description:statement.caption,controls,...(angle&&centre&&{rotation:{angle,centre,source:input.find(p=>p.label==="A").at}})};
  let solution_html=q.solution_html;
  if(!noSolution){
    const combined=[...input,...output];
    const solution=attach(q.id,"SOLUTION",combined,[
      ...(triangle?[{vertices:triangle}]:[]),...(output.length===3?[{vertices:output.map(p=>p.at),image:true}]:[]),
    ],scope(combined),line);
    solution_html+=solution.html;
  }
  return {...q,prompt_html,solution_html};
}
const coordinates = html => [...html.matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(([,x,y])=>[+x,+y]);
const maths = value => "\\("+value+"\\)";
const p = text => "<p>"+text+"</p>";
for(const q of previous) {
  const values=coordinates(q.prompt_html);
  const phrase=q.prompt_html.replace(/<[^>]+>/g," ");
  const rotation = /rotat/i.test(phrase);
  const reflection = /Reflect its shape/.test(phrase);
  const enlargement = /Enlarge it/.test(phrase);
  const quick=q.collection!=="exam";
  const centre=rotation?values.at(-1):enlargement?[0,0]:null;
  const axis=reflection?phrase.match(/([xy])-axis/)[1]:!rotation&&!enlargement?"y":undefined;
  const angle=rotation?(phrase.includes("180°")?180:phrase.includes("anticlockwise")?90:-90):undefined;
  const factor=enlargement?+phrase.match(/scale factor (\d+)/)[1]:undefined;
  const input=(rotation?values.slice(0,-1):values).map((a,i)=>spot(a,letters[i],"source"));
  const namedTriangle=rotation&&input.length===3;
  const triangle=namedTriangle?input.map(s=>s.at):undefined;
  const named=q.fields.length ? ["A′"] : undefined;
  const map = a => rotation?turn(a,centre,angle):reflection?(axis==="y"?[-a[0],a[1]]:[a[0],-a[1]]):
    enlargement?a.map(n=>n*factor):null;
  if(centre)input.push(spot(centre,"O","centre"));
  let output;
  if(!rotation&&!reflection&&!enlargement){
    const move=phrase.match(/(\d+) units? (right|left) and (\d+) units? (up|down)/);
    const [x,y]=values[0];
    const moved=[x+Number(move[1])*(move[2]==="right"?1:-1),y+Number(move[3])*(move[4]==="up"?1:-1)];
    assert.deepEqual([moved,[-moved[0],moved[1]]],coordinates(q.answer_html),q.id);
    output=[spot(moved,"A₁","image"),spot([-moved[0],moved[1]],"A′","image")];
  }else{
    const targets=(quick?values.slice(0,1):(rotation?values.slice(0,-1):values)).map(map);
    if(quick)assert.deepEqual(targets[0],coordinates(q.fields[0].expected)[0],q.id);
    else assert.deepEqual(targets,coordinates(q.answer_html).slice(0,targets.length),q.id);
    output=targets.map((a,i)=>spot(a,letters[i]+"′","image"));
  }
  let wording=q.prompt_html;
  let hint=q.hint_html;
  if(quick){
    const kind=rotation?(namedTriangle?"Rotate triangle ABC":"Rotate A") + " through "+(angle===180?"180°":angle===90?"90° anticlockwise":"90° clockwise")+" about O.":
      reflection?"Reflect A in the "+axis+"-axis.":"Enlarge the design by scale factor "+factor+" about O.";
    wording=p(kind)+p("Mark A′, the new position of A.");
    if(rotation)hint=p("Start at O. Count the horizontal and vertical steps from O to A. Turn those steps "+(angle===180?"through a half turn":angle===90?"anticlockwise":"clockwise")+". Start at O again to locate A′.");
  }
  const illustrated=addDiagram({...q,prompt_html:wording,hint_html:hint},input,output,{line:axis,triangle,angle,centre,controls:named});
  updates.push({id:q.id,prompt_html:illustrated.prompt_html,solution_html:illustrated.solution_html,hint_html:illustrated.hint_html});
}

function addShort(id,title,prompt,answer,solution,hint,input,output,options) {
  const uid="s7-rotation-"+id;
  const fields=answer.map(({value,label,choices},i)=>({key:"part"+(i+1),label,type:choices?"choice":"pairs",expected:choices?value:pair(value),...(choices&&{options:choices})}));
  const marks=fields.length;
  starters.push(uid);
  questions.push(addDiagram({id:uid,family_uid:uid,lesson:"transformations",title,collection:"short",
    prompt_html:p(prompt),answer_html:p(answer.map(a=>a.choices?a.choices[a.value]:a.label+" = "+maths(pair(a.value))).join(". ")+"."),
    solution_html:p(solution),hint_html:p(hint),marks,difficulty:marks===3?3:2,fields,
    parts:answer.map((a,i)=>({label:marks===1?"":"("+letters[i].toLowerCase()+")",marking_criteria:[{code:"B1",marks:1,description_html:p(a.choices?"Choose "+a.choices[a.value]+".":"Give "+a.label+" = "+maths(pair(a.value))+".")}]})),
    verification:"Maths4U original. Coordinates checked against the rotation or midpoint; all visual states reviewed."},input,output,options));
}
const point = (label,value) => ({label,value});
const A = spot([3,4],"A","source"), O = spot([1,-1],"O","centre");
addShort("quarter-turn","Mark a quarter turn",
  "Rotate A 90° anticlockwise about O. Mark A′, the new position of A.",[point("A′",[-4,1])],
  "From O to A, move 2 right and 5 up. A quarter turn anticlockwise changes this to 5 left and 2 up. From O this lands at "+maths("(-4,1)")+".",
  "Start at O. Count the steps to A. Turn the direction of those steps anticlockwise.",[A,O],[spot([-4,1],"A′","image")],{controls:["A′"],angle:90,centre:O.at});
addShort("half-turn-centre","Find the centre",
  "A half turn takes A to A′. Mark O, the centre of the turn.",[point("O",[0,2])],
  "The centre is halfway between A and A′. From A to A′ is 4 right and 2 down. Half of that is 2 right and 1 down, so O is "+maths("(0,2)")+".",
  "A and A′ are on opposite sides of O and equally far from it.",
  [spot([-2,3],"A","source"),spot([2,1],"A′","image")],[spot([0,2],"O","centre")],{controls:["O"]});
addShort("repair","Repair a turn",
  "Sam put the new point at S. Rotate A 90° clockwise about O and mark the correct point A′.",[point("A′",[0,-2])],
  "Sam turned anticlockwise. From O, A is 3 right and 1 up. Clockwise this becomes 1 right and 3 down, so A′ is "+maths("(0,-2)")+".",
  "Look from O towards A. Imagine turning in the same direction as the hands of a clock.",
  [spot([2,2],"A","source"),spot([-1,1],"O","centre"),spot([-2,4],"S","proposed")],[spot([0,-2],"A′","image")],{controls:["A′"],angle:-90,centre:[-1,1]});
const source=[[1,1],[4,1],[2,3]], target=source.map(a=>turn(a,[0,0],90));
addShort("whole-triangle","Build the image",
  "Rotate triangle ABC 90° anticlockwise about O. Mark A′, B′ and C′.",target.map((a,i)=>point(letters[i]+"′",a)),
  "Turn each arrow from O to a vertex. A point that is x right and y up ends y left and x up. The three new corners are "+target.map((a,i)=>letters[i]+"′ "+maths(pair(a))).join(", ")+".",
  "Turn OA first. Use the same centre and direction for the other two corners.",
  [...source.map((a,i)=>spot(a,letters[i],"source")),spot([0,0],"O","centre")],target.map((a,i)=>spot(a,letters[i]+"′","image")),
  {controls:["A′","B′","C′"],triangle:source});
const directionSource=[3,2], directionCentre=[1,1], directionTarget=turn(directionSource,directionCentre,-90);
addShort("read-turn","Describe the turn",
  "A turns about O to reach A′. Which turn is shown?",
  [{label:"Turn",value:"clockwise",choices:{half:"180°",clockwise:"90° clockwise",anticlockwise:"90° anticlockwise"}}],
  "From O, A is 2 right and 1 up. A′ is 1 right and 2 down. The shorter turn is 90° clockwise.",
  "Imagine arrows from O to A and from O to A′. Which way would a clock hand turn to get from the first arrow to the second?",
  [spot(directionSource,"A","source"),spot(directionTarget,"A′","image"),spot(directionCentre,"O","centre")],[],{noSolution:true});
const reflection=source.map(([x,y])=>[-x,y]);
addShort("find-impostor","Rotation or reflection?",
  "Maya says a rotation maps A to A′, B to B′ and C to C′. Which statement explains what the grid shows?",
  [{label:"Explanation",value:"mirror",choices:{turn:"Yes. Matching side lengths prove it is a rotation.",mirror:"No. The order of the corners around the shape is reversed.",size:"No. The lengths of the sides are different."}}],
  "Following A, B, C goes round the first triangle anticlockwise. Following A′, B′, C′ goes clockwise. A turn keeps the order, while a reflection reverses it.",
  "Trace A, B, C and then A′, B′, C′. Compare the direction you go round each shape.",
  [...source.map((a,i)=>spot(a,letters[i],"source")),...reflection.map((a,i)=>spot(a,letters[i]+"′","image"))],[],
  {triangle:source,triangleImage:reflection,noSolution:true});

const written = [
  {centre:[0,0],triangle:[[-3,0],[-1,0],[-2,2]]},
  {centre:[1,0],triangle:[[2,1],[4,1],[4,3]]},
  {centre:[0,1],triangle:[[-3,2],[-1,2],[-1,4]]},
  {centre:[-1,0],triangle:[[0,-1],[2,-1],[2,-3]]},
];
for(const [{centre,triangle},variant_index] of written.map((value,index)=>[value,index])){
  const uid="s7-rotation-paper-"+variant_index;
  const image = triangle.map(a=>turn(a,centre,180));
  assert.deepEqual(image.map(a=>radius2(a,centre)),triangle.map(a=>radius2(a,centre)));
  const correct=image.map((a,i)=>letters[i]+"′ "+maths(pair(a))).join(", ");
  questions.push(addDiagram({id:uid,family_uid:"s7-rotation-paper",lesson:"transformations",title:"Build a half turn on paper",collection:"exam",variant_index,
    prompt_html:p("Rotate triangle ABC 180° about O.")+'<ol type="a"><li>'+p("Draw the new triangle on a copy of the grid. Label its corners A′, B′ and C′.")+' [2]</li><li>'+p("Explain how you can use O to check the position of A′.")+' [1]</li></ol>',
    answer_html:p(correct+". O is the midpoint of AA′."),
    solution_html:p("Put each new vertex on the opposite side of O at the same distance. Join "+correct+". Check that A, O and A′ are on one straight line and that OA = OA′."),
    hint_html:p("Follow the line from A through O. Continue past O by the same distance."),
    marks:3,difficulty:3,fields:[],parts:[
      {label:"(a)",marking_criteria:[{code:"B1",marks:1,description_html:p("Give at least two correct image vertices.")},{code:"B2",marks:1,description_html:p("Draw and label the complete triangle at "+correct+".")}]},
      {label:"(b)",marking_criteria:[{code:"B1",marks:1,description_html:p("Say O is the midpoint of AA′, or give both the straight-line and equal-distance checks.")}]}
    ],verification:"Maths4U original. Half-turn coordinates checked by midpoint and equal squared distance."},
    [...triangle.map((a,i)=>spot(a,letters[i],"source")),spot(centre,"O","centre")],
    image.map((a,i)=>spot(a,letters[i]+"′","image")),{triangle,step:1}));
}
const edition={previousVersion:"1.1.0",version:"1.2.0",starters,updates,questions,assets,diagrams};
writeFileSync(root+"/stage-7-rotation-visuals.json",JSON.stringify(edition,null,2)+"\n");
console.log(updates.length+" revised, "+questions.length+" new, "+assets.length+" asset placements.");

// Parallel forms for a supervised usability check, with a fresh paper task
// after a delay. The learner handout contains source data only.
const forms = [
  {turn:[[2,3],[0,1]],half:[[-2,-1],[2,3]],paper:{centre:[0,-1],triangle:[[-3,0],[-1,0],[-3,2]]}},
  {turn:[[0,3],[-2,1]],half:[[-3,-2],[1,2]],paper:{centre:[1,1],triangle:[[2,0],[4,0],[4,2]]}},
];
const worksheet = forms.map(({turn:[a,o],half:[first,last],paper},index) => {
  const panels = [
    ["Rotate A 90° anticlockwise about O. Mark A′.",[spot(a,"A","source"),spot(o,"O","centre")],[]],
    ["A half turn takes P to P′. Mark O, the centre.",[spot(first,"P","source"),spot(last,"P′","image")],[]],
    ["Rotate ABC 180° about O. Draw and label A′B′C′.",[...paper.triangle.map((point,i)=>spot(point,letters[i],"source")),spot(paper.centre,"O","centre")],[{vertices:paper.triangle}]],
  ];
  return `<section aria-label="Form ${letters[index]}"><h1>Stage 7 · Rotation · Form ${letters[index]}</h1>
    <p>Name _____________________ &nbsp;&nbsp; Date _____________</p>
    ${panels.map(([instruction,points,shapes],i)=>`<article><div><h2>${i===2?"Later paper check":"Question "+(i+1)}</h2><p>${instruction}</p><p>${points.map(pt=>pt.label+" "+pair(pt.at)).join(", ")}.</p>${i===2?"<p>Explain how you can use O to check your A′.</p><p>________________________________</p><p>________________________________</p>":""}</div>${svg(points,shapes,{extent:5,step:1},null,points.map(pt=>pt.label+" "+pair(pt.at)).join(", "),`form-${index}-grid-${i}`)}</article>`).join("")}
    </section>`;
}).join("");
writeFileSync("docs/arena-rotation-pilot-forms.html",`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Arena · Stage 7 rotation pilot forms</title>
<style>
@page{size:A4;margin:12mm}
body{color:#142d46;font:15px/1.35 system-ui,sans-serif;margin:0 auto;max-width:800px}
section{padding:10px;break-after:page}section:last-child{break-after:auto}
h1{margin:0 0 4px;font-size:24px}h2{font-size:17px}article{display:grid;align-items:center;grid-template-columns:1fr min(50%,227px);gap:16px;break-inside:avoid}svg{width:100%;display:block}
</style><main>${worksheet}</main></html>\n`);
