// node --import tsx scripts/content/prepare-0862-stage9-visuals.mjs
// Only use public givens. Never import answers, grading fields or a solution as a diagram.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {contentPackage,packageTopic} from "../../src/lib/content-package-content.ts";
import {validatePackageSvg} from "../../src/lib/content-package-svg.ts";
import {builders} from "./prepare-0862-stage9-geometry.mjs";
import {figure,grid} from "./prepare-0862-coordinate-figures.mjs";
import {axes,unnumberedAxes} from "./0862-stage8-graph-svg.mjs";
import {blue,canvas,dot,escape,fixed,label,light,line,polygon,ray,squareMark,width} from "./0862-geometry-svg.mjs";

const root="content/original/0862/", path="/assets/study/0862/stage-9/";
const read=name=>JSON.parse(readFileSync(root+"stage-9-"+name+".json","utf8"));
const lessons={...read("study"),...read("thinking-study")};
const files=new Map();
function image({blob,svg=blob,caption,height}){
  assert(!/undefined|NaN|Infinity/.test(svg),caption);
  validatePackageSvg(Buffer.from(svg),width,height);
  const name="model-"+createHash("sha256").update(svg).digest("hex").slice(0,20)+".svg";
  files.set(name,svg);
  return '<p><img src="'+path+name+'" alt="'+escape(caption)+'" width="'+width+'" height="'+height+'"></p>';
}
const table=(heads,...rows)=>'<table><thead><tr>'+heads.map(v=>'<th scope="col">'+v+'</th>').join("")+
  '</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
const math=x=>"\\("+x+"\\)";
const nums=s=>[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]);
const pairs=s=>[...s.replaceAll("−","-").matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(m=>[+m[1],+m[2]]);
const point=(at,label,role="source")=>({at,label,role});
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const gold="#ffdf97",paper="#fff";
const box=(x,y,w,h,fill=light)=>polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill);
const circle=(x,y,r,fill=light)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+blue+'" stroke-width="2.5" fill="'+fill+'"/>';
const draw=(body,caption,height,schematic=false)=>image(canvas(body,caption,{height,schematic}));
function chain(...terms){
  const w=420/terms.length;
  return draw(terms.map((t,i)=>box(20+w*i,24,w-20,54,i===0?light:i===terms.length-1?gold:paper)
    +label(10+w*(i+.5),57,t,Math.min(18,Math.floor((w-25)*1.52/String(t).length)))+
    (i?label(10+w*i,57,"→",17):"")).join(""),terms.join(" then ")+".",102);
}
function rectangle(w,h){
  return draw(box(102,51,248,112)+label(226,38,w,18)+label(53,114,h,17),
    "Rectangle with sides "+w+" and "+h+".",201,true);
}
function diameter(d){
  return draw(circle(220,117,94)+line([126,117],[314,117])+dot([220,117])+label(220,101,d,19),"Circle with diameter "+d+".",235);
}
function partition(a,b){
  return draw(box(85,47,170,97)+box(255,47,90,97,gold)+box(85,144,170,56,gold)+box(255,144,90,56,paper)+
    label(170,34,"x")+label(300,34,a)+label(55,103,"x")+label(55,178,b)+
    label(170,104,"?")+label(300,104,"?")+label(170,180,"?")+label(300,180,"?"),
    "A rectangle split into four parts. The width is x plus "+a+" and the height is x plus "+b+".",240,true);
}
function tree(a,b,one,two,replace){
  const arm=(x,y,u,v)=>line([x,y],[u,v]);
  const branch=(y,t)=>arm(47,135,163,y)+label(213,y+6,t,17)+arm(264,y,316,y-25)+arm(264,y,316,y+25)
    +label(368,y-19,one,16)+label(368,y+31,two,16);
  return draw(label(220,26,replace,17)+dot([47,135])+branch(79,one+" "+a)+branch(191,two+" "+b),
    replace+". First draw from "+a+" "+one+" and "+b+" "+two+". Branches show both possible colours on the next draw.",245);
}
function plot(series,xName="x",yName="y",mode="line"){
  const {drawing,x,y,height}=axes(series.flat(),{xName,yName});
  const pos=([a,b])=>[x(a),y(b)];
  const traces=series.map((points,k)=>points.map((p,i)=>
    (i&&mode!=="scatter"?line(pos(points[i-1]),pos(p),k?{color:"#9b4400",dash:true}:{}):"")+
    (mode==="curve"?"":dot(pos(p)))).join("")).join("");
  const key=series.length===2?label(322,24,"A solid · B dashed",15):"";
  return image({ ...canvas(drawing+traces+key,yName+" against "+xName+". "+
    series.map((pts,k)=>(k?"Dashed":"First")+" series "+(mode==="curve"?"shown on the grid":pts.map(p=>"("+p.join(", ")+")").join(", "))).join(". "),{height})});
}
function coordinates(n,s){
  const pts=pairs(s);
  if(/rectangle measures|Points A and B|Point P starts|Rotate point|A triangle has vertices|The centre of an enlargement/.test(s))
    return image(figure({prompt_html:s,lesson:n,id:n}));
  if(pts.length===2)return image(grid([point(pts[0],"C","centre"),point(pts[1],"P")]));
  assert([3,4,6].includes(pts.length),s);
  const names=["A","B","C"];
  const triangle=pts.slice(0,3),triangles=[triangle];
  const marks=triangle.map((p,i)=>point(p,names[i]));
  if(pts.length===6){
    const suffix=s.includes("prime\\prime")?"″":"′";
    triangles.push(pts.slice(3));
    pts.slice(3).forEach((p,i)=>{
      const shared=marks.find(m=>m.at[0]===p[0]&&m.at[1]===p[1]);
      if(shared)shared.label+=" = "+names[i]+suffix;
      else marks.push(point(p,names[i]+suffix,"image"));
    });
  }else if(pts.length===4)marks.push(point(pts[3],"O","centre"));
  return image(grid(marks,null,triangles));
}
function geometry(n,s){
  if(n==="rigid-moves"||n==="scale-and-area")return coordinates(n,s);
  if(s.startsWith("A log records"))return table(["Reading","Scale factor","Converted value"],[s.slice(14,-1),"?","?"]);
  const stem=s.replace("track is a circle. Its diameter is","track has diameter")
    .replace("legs of the cut are","sides of the cut are")
    .replace("right-triangle cross-section with legs","right-angled triangular cross-section. The sides meeting at the right angle are")
    .replace("has an 8 cm","has a 8 cm")
    .replace("has hypotenuse","has a hypotenuse of").replace("and one leg","and one shorter side of")
    .replace("One acute angle is","An acute angle is").replace("and another interior angle of","A second interior angle of that triangle is");
  return image(builders[n](stem));
}

const maths=s=>[...s.matchAll(/\\\((.*?)\\\)/g)].map(m=>m[1]);
function algebra(n,s,html,a,i){
  const [b,c,d,e]=a, m=maths(s);
  if(n==="indices"){
    if(/Divide|times/.test(s))return table(["Base","First power","Operation","Second power"],[b,c,s.startsWith("Divide")?"÷":"×",e]);
    return table(["Power","Value"],...m.map(x=>[math(x),"?"]));
  }
  if(n==="standard-form"){
    if(s.includes("sensor"))return table(["Metres","Standard form"],[s.split(" ")[3],"?"]);
    if(s.includes("counter")||/device displays/.test(s))return table(["Display","Operation","New display"],[math(m[0]),s.includes("counter")?"Divide by a power of 10":"Multiply by a power of 10","?"]);
    return table(["Number","Coefficient A","Exponent n"],[math(m[0]),"?","?"]);
  }
  if(n==="number-types"){
    if(s.startsWith("Compare"))return table(["Number","Can it be a fraction?"],...m.map(x=>[math(x),"?"]));
    if(s.startsWith("A square"))return draw(box(149,42,142,142)+label(220,119,b+" units²",18)+label(220,32,"?"),"Square of area "+b+" square units.",207);
    return draw(box(140,74,118,118)+polygon([[140,74],[199,27],[317,27],[258,74]],gold)+
      polygon([[258,74],[317,27],[317,145],[258,192]],paper)+label(199,139,b+" units³",17)+label(199,219,"?"),"Cube of volume "+b+" cubic units.",234);
  }
  if(n==="expressions"){
    if(s.includes("rectangle"))return partition(b,c);
    if(s.includes("non-zero"))return table(["Part","Number factor","Power of x"],["Top",b,c],["Bottom",d,e]);
    if(s.includes("display"))return chain("x","Cube","× "+b,"+ "+c,"?");
    if(s.startsWith("Using"))return table(["First","Next"],["Square root of x","Add y"],["Add x and y","Square root"]);
    return table(["Input x",math("x^2"),"Final value"],[b,"?","?"]);
  }
  if(n==="formulae"){
    if(s.includes("enclosure"))return rectangle("L","w");
    if(s.includes("mats"))return draw(box(86,48,118,118)+box(210,48,118,118,gold)+label(145,32,"s")+label(269,32,"s")+label(207,196,"98 cm² altogether",18),"Two equal squares with total area 98 square centimetres.",212);
    if(s.includes("cube"))return chain("t","+ 1","Cube","125");
    const power=s.includes("ks^2")?2:s.includes("kr^3")?3:1;
    const start=["","n","s","r"][power];
    return chain(start,...(power===1?[]:[power===2?"Square":"Cube"]),"× "+a.at(-2),a.at(-1));
  }
  if(n==="equations-limits"){
    if(s.includes("art club"))return table(["Once","Per session","Bill"],[b,c,d]);
    if(s.includes("machine"))return table(["Start","Per hour","Maximum"],[b,c,d]);
    if(s.includes("device"))return table(["Start (°C)","Fall per min","Minimum (°C)"],[b,c,d]);
    if(s.includes("real x"))return table(["Numerator","Denominator","Quotient"],[b,math(m[0].match(/\}\{(.*?)\}=/)[1]),a.at(-1)]);
    const mid=Number(s.match(/is ([\d,]+), rounded/)[1].replaceAll(",","")),step=a.at(-1);
    return draw(line([30,74],[410,74])+[mid-step,mid,mid+step].map((v,j)=>line([60+160*j,63],[60+160*j,84])+label(60+j*160,110,v,17)).join("")+
      label(220,34,"Where would the rounding change?",17),"Consecutive marks "+[mid-step,mid,mid+step].join(", ")+".",132);
  }
  if(s.includes("plant sale"))return table(["Type","Price","Sold"],["Herb",c,"?"],["Flower",d,"?"],["Total",e+" credits",b]);
  if(s.includes("target"))return table(["Points per hit","Number of hits"],[d,"?"],[e,"?"],["Total "+c,b]);
  if(s.includes("Plan A"))return table(["Plan","Joining (£)","Session (£)"],["A",b,c],["B",d,e]);
  if(s.includes("lines")||s.includes("The lines")){
    if(i===4)return plot([[[-1,0],[7,8]],[[-1,8],[7,0]]]);
    return table(["Line","At x = 0","At x = 1"],[math(m[0]),"?","?"],[math(m[1]),"?","?"]);
  }
  return table(["Equation","Left side","Right side"],...m.slice(0,2).map((term,j)=>[j+1,...term.split("=").map(math)]));
}
function number(n,s,html,a,m){
  const [b,c,d]=a;
  if(s.includes("fraction ")||s.includes("decimal form"))return table(["Fraction","Lowest terms","Decimal"],[math(m[0]),"?","?"]);
  if(s.includes("ribbon"))return table(["First cut (m)","Second cut (m)","Total (m)"],[math(m[0]),math(m[1]),"?"]);
  if(s.includes("calculation is")){
    const [first,inside]=m[0].split("+(");
    return table(["Outside","Inside the brackets"],[math(first),math(inside.slice(0,-1))]);
  }
  if(s.startsWith("Work with the expression"))return table(["Add after squaring","Quantity to square"],[b,math(m[0].split("+(")[1].split(")^")[0])]);
  if(s.startsWith("Work with"))return table(["First factor","Second factor","Product"],[math(m[0]),math(m[1]),"?"]);
  if(/jug|portion/.test(s))return table(["Available (L)","One portion (L)","Portions"],[math(m[0]),math(m[1]),"?"]);
  if(s.includes("strip"))return rectangle(b+" m",c+" m");
  if(s.includes("roll"))return table(["Roll (m)","One piece (m)","Roll ÷ piece"],[b,c,"?"]);
  if(s.includes("maker"))return table(["Pieces","Each (m)"],[b,c],[1,d]);
  if(s.includes("jacket"))return chain("?","−"+b+"%","£"+c);
  if(s.includes("Plan A"))return table(["Plan","Start","Round 1","Round 2"],["A",b,"+"+c+"%","+"+c+"%"],["B",b,"+"+d+"%","No change"]);
  if(/account|container/.test(s)){
    const op=(/loses|water/.test(s)?"−":"+")+c+"%";
    return chain(b,op,op,"?");
  }
  if(/increases|grows/.test(s))return chain(b,"+"+c+"%","−"+d+"%","?");
  if(s.includes("counters"))return draw(label(220,30,d+" counters in total",18)+repeat(b+c,j=>box(30+j*380/(b+c),48,380/(b+c),42,j<b?light:gold))+
    label(30+b*190/(b+c),116,"Red",16)+label(410-c*190/(b+c),116,"Green",16),"Red and green in "+b+" and "+c+" equal parts, total "+d+".",136);
  if(s.includes(" of cord"))return table(["Length (m)","Cost"],[b,c],[nums(html.split("</p>")[1].replace(/<[^>]+>/g,""))[0],"?"]);
  if(s.includes("machines"))return table(["Machines","Time (min)"],[b,c],[nums(html.split("</p>")[1].replace(/<[^>]+>/g,""))[0],"?"]);
  if(s.includes("badge"))return table(["One badge","Quantity","Budget"],["x pence","y","£"+b]);
  if(s.includes("sheets"))return table(["Boxes","Sheets"],[1,b],["x","y"]);
  if(s.includes("paint"))return table(["Coats","Area per tin"],[1,b+" m²"],["More","?"] );
  return "";
}
function probability(s,a,m){
  const [b,c,d,e,h]=a;
  if(s.includes("yellow"))return table(["Blue","Yellow","Red"],[b,c,d]);
  if(s.includes("spinner")){
    const at=i=>ray([139,131],105,90-360*i/b);
    return draw(circle(139,131,105,paper)+repeat(b,i=>line([139,131],at(i),{weight:1.3}))+dot([139,131])+
      [b+" equal sectors","A: "+c,"B: "+d,"C: ?"].map((t,i)=>label(340,67+i*44,t,18)).join(""),
      "Spinner with "+b+" equal sectors. A appears "+c+" times and B appears "+d+" times.",264);
  }
  if(s.includes("bag"))return tree(b,c,"Red","Blue",/Return|Put the first/.test(s)?"Replace and mix":s.includes("Keep")?"Keep the first out":"Compare both rules");
  if(s.includes("simulator"))return table(["Trials","Chance per trial","Expected hits"],[s.includes("runs")?b:d,math(m[0]),"?"]);
  if(s.includes("game"))return table(["Plays","Win chance","Observed wins"],[d,math(m[0]),e]);
  if(s.includes("computer"))return table(["Outcomes","Success","Short run"],["1 to "+c,"1 to "+d,h+" in "+e]);
  if(s.includes("slips"))return table(["Trials","Predicted hits","Observed hits"],[20,"?","?"],[100,"?","?"]);
  return "";
}

function rows(html){
  return [...(html.match(/<tbody>(.*?)<\/tbody>/)?.[1]??"").matchAll(/<tr>(.*?)<\/tr>/g)].map(row=>
    [...row[1].matchAll(/<t[dh]\b[^>]*>(.*?)<\/t[dh]>/g)].map(cell=>Number(cell[1])));
}
function graphs(n,s,html,a,m,i){
  const [b,c,d,e]=a;
  if(n==="sequencing"){
    if(s.includes("position")){
      const target=Number(html.match(/value at position (\d+)/)?.[1]??c+1);
      return table(["Position","Rule","Term"],[c,math(m[0]),"?"],[target,math(m[0]),"?"]);
    }
    const terms=m.length?m.slice(0,4).map(math):a.slice(0,4);
    assert(terms.length===4,s);
    return table(["Position",1,2,3,4],["Term",...terms],["Gap","–","?","?","?"]);
  }
  if(n==="inputs-and-rules"){
    if(s.includes("club"))return table(["Type","Minutes","Count"],["Documentary",b,"x"],["Review",c,"y"]);
    if(s.includes("tank"))return table(["Cycles",0,1,2],["Litres",b,"?","?"] );
    const inverse=s.includes("positive");
    return chain(inverse?"?":c,"Square","+ "+b,inverse?c:"?");
  }
  if(n==="draw-and-read-lines"){
    const ps=pairs(s);
    if(ps.length)return image(grid(ps.map((p,j)=>point(p,j?"B":"A"))));
    if(s.includes("curve has")){
      const grid=unnumberedAxes();
      return image({...grid,svg:grid.svg.replace("the line","the curve"),caption:grid.caption.replace("the line","the curve")});
    }
    const input=Number(html.match(/x\s*=\s*(-?\d+)/)?.[1]);
    assert(Number.isFinite(input),html);
    const quad=s.includes("^2");
    return table(["x",...(quad?[-Math.abs(input),-1,0,1,Math.abs(input)]:[input,0,1])],["y",...Array(quad?5:3).fill("?")]);
  }
  if(i===2||i===6||i===7)return "";
  if(i===4)return plot([[[0,0],[12,60]],[[0,0],[6,36]]],"Time (s)","Distance (m)");
  if(/Route A/.test(s))return plot([[[0,0],[c,b]],[[0,0],[e,d]]],"Time (s)","Distance (m)");
  if(s.includes("volume"))return plot([[[0,0],[b,c]]],"Volume (cm³)","Mass (g)");
  return plot([[[0,0],i===1?[b,c]:[c,b]]],"Time (min)","Distance (m)");
}
function data(n,s,html,a,i){
  const [b,c,d,e]=a;
  const r=rows(html);
  if(n==="data-collection"){
    if(s.includes("shelter"))return table(["Year group","Sample","Location"],[b,c,"Bike shelter"]);
    if(s.includes("music"))return table(["Class","Music","Total"],[1,b,c],[2,d,e]);
    if(s.includes("paper"))return table(["Shape","Trial 1","Trial 2","Trial 3"],["Flat","?","?","?"],["Crumpled","?","?","?"]);
    return table(["Day","Observation","Unit if needed"],[1,"?","?"],[b,"?","?"]);
  }
  if(n==="categorical-displays"){
    if(s.startsWith("A class"))return draw(box(18,15,404,226,paper)+circle(166,128,90)+circle(274,128,90,"none")+
      label(124,81,"A",18)+label(315,81,"B",18)+label(134,134,c)+label(219,134,e)+label(300,134,d)+label(388,216,"?")+
      label(220,36,b+" pupils",16),"Venn diagram. A only "+c+", B only "+d+", both "+e+". Class total "+b+".",258);
    if(s.includes("puzzles"))return draw(circle(120,115,90)+line([120,25],[120,115])+dot([120,115])+label(317,95,b+" pupils",18)+label(317,131,c+" chose puzzles",17),
      "An unmarked pie chart with a starting radius. "+c+" out of "+b+" chose puzzles.",228);
    if(i===11)return table(["Art / Music","Yes","No"],["Yes","?","?"],["No","?","?"]);
    if(r.length===2&&r[0].length===3&&!i){
      const max=Math.max(...r.flatMap(x=>x.slice(1)));
      return draw(line([48,194],[395,194])+r.map(([week,x,y],j)=>[x,y].map((v,k)=>{
        const at=73+184*j+58*k,h=122*v/max;
        return box(at,194-h,53,h,k?gold:light)+label(at+26,184-h,v,17)+label(at+26,215,k?"Art":"Coding",14);
      }).join("")+label(128+184*j,242,"Week "+week,16)).join(""),"Visits for coding and art by week. "+r.map(r=>r.join(", ")).join(". "),258);
    }
    return "";
  }
  if(n==="chart-choices"){
    if(/temperature logger/.test(s))return plot([r],"Minute","Temperature (°C)");
    if(/practice sessions/.test(s))return plot([r],"Sessions","Score","scatter");
    if(i===10||i===14)return table(i===10?["A leaves","Stem","B leaves"]:["Stem","Leaves"],
      ...(i===10?[["?",1,"?"],["?",2,"?"],["?",3,"?"]]:[3,4,5,6].map(x=>[x,"?"])));
    if(i===12)return table(["Load (N)",0,2,3,6],["Length (cm)",10,12,13,16]);
    return "";
  }
  if(s.startsWith("Group A"))return table(["Group","Middle","Range"],["A","?","?"],["B",a[5],a[6]]);
  if(s.includes("walking"))return table(["Walking","Cycling","Other"],[c,d,e]);
  if(s.includes("score")){
    const start=d??0, h=v=>126*(v-start)/(c-start);
    return draw(line([54,38],[54,183])+line([54,183],[403,183])+label(29,190,start,16)+
      [b,c].map((v,j)=>box(106+159*j,183-h(v),84,h(v),j?gold:light)+label(148+159*j,173-h(v),v,17)+label(148+159*j,207,j?"After":"Before",16)).join(""),
      "Scores "+b+" and "+c+". Both bars start at "+start+".",221);
  }
  if(s.includes("Club A"))return table(["Club","Members","Mean"],["A",b,c],["B",d,e]);
  return "";
}
function review(n,s,html,a,m){
  const [b,c,d,e]=a;
  if(s.includes("envelopes"))return tree(b,c,"Plain","Striped","Compare the two boxes");
  if(s.includes("pond"))return draw(circle(148,130,108,gold)+circle(148,130,fixed(108*b/c),paper)+dot([148,130])+
    line([148,130],[256,130])+label(344,99,"Pond "+b+" m",17)+label(344,136,"Garden "+c+" m",17)+label(344,169,"Both radii",16),
    "Ring between the pond of radius "+b+" m and outer circle of radius "+c+" m.",262);
  if(s.includes("circular"))return diameter(b+" m");
  if(s.includes("sign-ups"))return chain(b,"+"+c+"%","+"+c+"%","?");
  if(s.includes("solid block"))return table(["Volume (cm³)","Mass (g)","Density"],[b,c,"?"]);
  if(s.includes("court"))return draw(polygon([[89,194],[89,45],[363,194]])+squareMark([89,194])+label(48,127,b+" m",17)+label(226,219,c+" m",17)+label(248,111,"?"),
    "Right triangle with legs "+b+" m and "+c+" m.",254,true);
  if(s.includes("wins")||s.includes("games"))return table(["Day",1,2,3],["Wins",b,c,d]);
  if(s.includes("packs"))return table(["Start","Sold before lunch","Remaining at lunch"],[b,"Half","?"]);
  if(s.includes("red or blue"))return table(["Total","Red","Blue"],[b,"?","?"]);
  if(s.includes("Work out"))return table(["Amount","Size of one share"],m[0].split("\\div").map(math));
  if(s.includes("Nora"))return image(grid([point(pairs(html)[0],"P")],{axis:"x",value:0}));
  if(s.includes("bag"))return tree(b,c,"Blue","White","Keep the first out");
  if(s.includes("design"))return rectangle(b+" cm",c+" cm");
  if(s.includes("poster"))return table(["Poster","Area (cm²)","Side (cm)"],["Small",b,d],["Large",c,"?"]);
  if(s.includes("volunteers"))return table(["Group","People","Mean"],["All",d,e],["Senior",b,a[4]],["Junior",c,"?"]);
  return "";
}
function visual(n,html,i){
  if(html.includes("<img"))return "";
  const s=html.split("</p>")[0].split("<table")[0].replace(/<[^>]*>/g,"");
  const a=nums(s),m=maths(s);
  if(builders[n]||["rigid-moves","scale-and-area"].includes(n))return geometry(n,s);
  if(["indices","standard-form","number-types","expressions","formulae","equations-limits","linear-systems"].includes(n))return algebra(n,s,html,a,i);
  if(["fraction-sums","products-and-decimals","mixed-calculations","compound-percentages","ratio-models"].includes(n))return number(n,s,html,a,m);
  if(n==="outcomes"||n==="expected-frequency")return probability(s,a,m);
  if(["sequencing","inputs-and-rules","draw-and-read-lines","compound-rates"].includes(n))return graphs(n,s,html,a,m,i);
  if(["data-collection","categorical-displays","chart-choices","compare-and-question"].includes(n))return data(n,s,html,a,i);
  return review(n,s,html,a,m);
}
// Each prompt keeps the requested answer and the same data. Discussion is optional.
const contrasts={
  "rigid-moves":["Which end is the starting point for the fraction of the journey?","Would reversing the two moves change the image?","Check the distance from the centre before and after the turn.","Test your description on all three vertices."],
  "scale-and-area":["What happens to distances from the centre?","Why measure from the centre rather than from the origin?","Compare the factors for one side and the area.","How would you recover the original dimensions?"],
  "circles-compound":["How would using the diameter as a radius affect your calculation?","Which edge is shared and which edges are exposed?","Mark the part that was removed. Why subtract its area?"],
  "units-volume":["Should the converted number be larger or smaller?","Which face is repeated along the length of the prism?","What would doubling the radius do to the volume?"],
  "surface-symmetry":["Can you group the faces into identical pairs?","Which two circles would you need for the net?","Where exactly does the marked height lie?","How many rectangles would the net contain?"],
  pythagoras:["Why is the direct path shorter?","How do you know which side is longest?","Check the claim by comparing two sums of squares."],
  "polygons-angles":["How many triangles could you draw from one vertex?","Why do the exterior turns add to a full turn?","Which angle can you transfer across the parallel lines?"],
  "bearings-construction":["Where would you draw north for the return journey?","How would the map distance change if one centimetre represented twice as far?","Which arcs must stay visible to justify the construction?","Which angle repeats all the way around the centre?"],
  "checkpoint-no-calculator":["Check the first sale by doubling the amount sold.","Which side is opposite the right angle?","Would changing the order of the days change the mean?"],
  "checkpoint-calculator":["What if you rounded after the first year?","What would happen if the diameter doubled?","What would the mass be for one cubic centimetre?"],
  indices:["Check the bases before using an index law.","Would reversing the division change the sign of the exponent?","Test the claim that a negative exponent gives a negative number."],
  "standard-form":["Predict which way the decimal point will move.","Which coefficient could start the standard form?","Should the result be larger or smaller than the original?"],
  "number-types":["Can a number written with a root sign still be rational?","Check your answer using two consecutive square numbers.","Which two cubes enclose the volume?"],
  expressions:["Compare squaring x with squaring the whole product.","Label each of the four areas. Which terms can you combine?","Why would putting x equal to zero break this calculation?","Would adding before multiplying give the same rule?"],
  formulae:["Test your answer in the original rule.","A pupil divides by k and stops. What does that give?","Would a square root undo the last power? Explain."],
  "equations-limits":["What would the club charge for zero sessions?","Which input makes the denominator zero? Exclude it before solving.","Test the last possible minute and the minute after it.","Check the two halfway marks by rounding them."],
  "linear-systems":["Which variable disappears if you subtract the equations?","Can you check the intersection without drawing both lines?","Estimate the cost if all the plants were herbs. What changes when one herb is replaced by a flower?"],
  "fraction-sums":["Would an equivalent fraction have a different decimal expansion?","Estimate the combined length before finding the exact total.","Could the part inside the brackets be negative?"],
  "products-and-decimals":["Predict whether the product will exceed the first factor.","Could a partial serving be left over?","Would doubling both dimensions double the area?","Check your answer by reversing the calculation."],
  "mixed-calculations":["Which part must be squared?","Sketch a bar with the repeated lengths and the extra piece.","Estimate the sign of the result before calculating."],
  "compound-percentages":["Would adding both rates give the same result?","Which amount is the second loss based on?","Which percentage acts on the larger amount?"],
  "ratio-models":["Each box represents one share. What does a share stand for here?","What would exactly one metre cost?","Should increasing the number of machines increase or decrease the time?"],
  outcomes:["Can the same counter be both colours?","Which sections have no A or B?","Does the number in the bag change before the second draw?","What changes if the first counter is red?"],
  "expected-frequency":["Could the observed count differ from the prediction?","Compare the predicted count with the actual wins.","Separate the run you observed from the rule used by the computer."],
  sequencing:["Check whether each jump goes up or down.","Write the gaps on a second row.","Could you show the same pattern with a common denominator?","Check the difference between a term and its position."],
  "inputs-and-rules":["Would the opposite input give the same output?","Why does the word positive matter here?","Which value describes the tank before the first cycle?"],
  "draw-and-read-lines":["Substitute your point into the original equation to check it.","What would happen if you changed the sign of x?","Would reading the points in reverse order change the gradient?"],
  "compound-rates":["State the time unit before you calculate.","Which line is steeper? Check your prediction numerically.","What does one horizontal unit represent?"],
  "data-collection":["Could the recorded variable have a value between two whole numbers?","Who might this survey miss?","Would comparing the two counts alone be fair?"],
  "categorical-displays":["Which pupils could be counted twice?","What is the difference between the number of tickets and the number of people?","Read one week at a time.","What angle would represent everyone?"],
  "chart-choices":["Does the temperature always rise?","Is the frequency the horizontal or vertical coordinate?","Which axis shows the number of sessions?","Read the key before ordering the scores."],
  "compare-and-question":["Could two groups have the same median and different ranges?","Why can we only estimate the mean?","Would the increase look different on a scale that starts at zero?","What would count as a majority?"],
  "test-a-claim":["Would averaging the two means give each person the same weight?","Draw both orders of the colours.","What happens to the number of squares in a row and the number of rows?"]
};
// A second pass through a family can ask pupils to interpret a record or diagnose a mistake.
// The final question and its required answer stay unchanged.
function alternative(n,slot,html){
  const text=html.split("</p>")[0].slice(3);
  const [b,c,d]=nums(text);
  const lead={
    expressions:{
      9:"A lamp controller has input x = "+b+". A pupil multiplies before squaring. Check the order of operations.",
      10:"A floor plan is divided into four rectangles. Read the side lengths from the plan. Let x be positive.",
      11:"Consider "+math(maths(text)[1])+" for non-zero x. A pupil divides the coefficients but keeps the top power of x. Check that step.",
      12:"Read the machine from left to right. It starts with x.",
    },
    formulae:{
      7:"The machine must produce "+c+". Read the multiplier from the diagram. Find the positive input.",
      8:"Identical square tiles cover "+d+" square units in total. There are "+c+" tiles. Each has side s. Use "+math("A=ks^2")+" with k equal to the number of tiles.",
      9:"A crate holds "+c+" identical cubes. Together the cubes occupy "+d+" cubic units. Their edge length is r. Use "+math("V=kr^3")+" with k equal to the number of cubes.",
      10:"A club collects "+c+" credits from n members. Each pays "+b+" credits. Use "+math("T=kn")+" to find the membership.",
      11:text+" A pupil takes the square root of the total before dividing by k. Test that method.",
      12:text+" Show on paper how to run the machine backwards. Check the sign of your answer.",
    },
    "linear-systems":{
      7:"Both rows in the table must be true for the same x and y.",
      8:"The table gives two rules. Find the point where both rules give the same output for the same input.",
      9:"The cashier has the total number of plants and the money collected. Use the price list to recover the two missing counts.",
      12:"A customer says all "+b+" plants were herbs. The receipt below shows the actual total. Reconstruct the sale.",
    },
    "equations-limits":{
      9:"The club receipt shows a one-off fee and a price per session. All amounts are in tokens. The session count is missing.",
      10:"The division table shows the result and both parts of a fraction.",
    },
    "inputs-and-rules":{
      7:"Follow the machine from left to right. Pay attention to the sign of the input.",
      8:"Read the machine backwards from the output. Only a positive input is allowed.",
      11:"Two opposite inputs give the same output in this machine. The operator used the positive one.",
    },
    "compound-percentages":{
      10:"The account record shows the starting balance in credits and the changes for two rounds. Each change applies to the latest balance.",
      11:"The account loses the same percentage twice. Use the starting balance in credits and both changes shown below.",
      12:"A team’s score changes twice. The second percentage applies to the score after the first change. Read the score record.",
    },
    "expected-frequency":{
      10:"Use the trial record to predict the success count. The chance stays the same on every trial.",
      11:"The game record shows the win probability, the number of plays and the actual wins. Compare the prediction with the result.",
    },
    "ratio-models":{
      10:"The bar shows equal shares of red and green counters. Use the total above the bar to recover the missing count.",
      11:"A supplier charges the same price per metre. Complete the cord price list.",
      12:"The factory must finish the same order. All machines share the work equally and run at the same speed. Complete the time record.",
    },
    "compound-rates":{
      10:"Read the cyclist’s distance graph. The final point represents "+b+" m in "+c+" minutes.",
      11:"Route A is solid and route B is dashed. Both start at the same time. Compare "+b+" m and "+d+" m over "+c+" seconds.",
      12:"The material has a constant density. The marked sample has volume "+b+" cm³ and mass "+c+" g.",
    },
  }[n]?.[slot];
  return lead?"<p>"+lead+html.slice(html.indexOf("</p>")):html;
}
function plottingSpace(n,html,i){
  if(n==="categorical-displays"&&i===10){
    return draw(circle(220,129,104,paper)+dot([220,129])+line([220,129],[220,25]),
      "Blank circle with a starting radius. Construct the sectors from the table.",255);
  }
  const labels=n==="draw-and-read-lines"&&/draw the line|draw a smooth curve/.test(html)?["x","y"]:
    n==="chart-choices"&&/other two points to plot|Draw a frequency polygon/.test(html)?["Class midpoint","Frequency"]:
    n==="chart-choices"&&(i===11||i===12)?(i===11?["First measurement","Second measurement"]:["Load (N)","Length (cm)"]):
    n==="compound-rates"&&i===7?["Time (s)","Distance (m)"]:
    n==="categorical-displays"&&i===9?["Category","Count"]:null;
  if(!labels)return "";
  const [x,y]=labels;
  const vertical=x==="x"?220:60, horizontal=x==="x"?185:225;
  const pale={color:"#c4d9e9",weight:1};
  return draw(repeat(17,j=>line([60+j*20,45],[60+j*20,225],pale))+
    repeat(10,j=>line([60,45+j*20],[380,45+j*20],pale))+
    line([vertical,45],[vertical,225])+line([60,horizontal],[380,horizontal])+
    label(220,28,y,17)+label(220,250,x,17),"Blank grid. Horizontal axis "+x+", vertical axis "+y+". Choose scales before plotting.",267);
}
function render(n,html,i,id=""){
  const add=visual(n,html,i)+plottingSpace(n,html,i);
  assert(!/undefined|NaN|Infinity/.test(add),html+" "+add.slice(0,140));
  assert(add||/<img |<table/.test(html),n+" "+html.slice(0,150));
  const slot=Number(id.match(/-P(\d+)-/)?.[1]);
  const group=contrasts[n];
  const cue=html.startsWith("<p>A machine uses") && slot===7?"Test the last possible whole hour and the hour after it.":
    n==="compare-and-question"&&slot===7?"Would a chart starting just below the first score exaggerate the change?":
    group && slot>group.length && slot<=2*group.length?group[slot-group.length-1]:undefined;
  if(slot)html=alternative(n,slot,html);
  html=html.replaceAll("\\(sqrt{","\\(\\sqrt{").replaceAll("\\(frac{","\\(\\frac{")
    .replace(/In a (8|11|18)-day/,"In an $1-day")
    .replace("The straight line obeys","The straight line has equation")
    .replace("\\(1x+","\\(x+")
    .replace("the two outer values","the given x-coordinate and its opposite")
    .replace("Each entry records one learner’s club choice:","Each entry shows the clubs one pupil chose.")
    .replace("Give the whole number just below its","Find the largest whole number less than its")
    .replace("A measurement is ","A jug holds ")
    .replace("For a lamp circuit, the value of","In a lamp circuit, the value of");
  if(!add&&!cue)return html;
  if(html.startsWith("<table"))return html+add;
  const at=html.indexOf("</p>")+4;
  return html.slice(0,at)+add+html.slice(at)+(cue?"<p>Discuss after answering. "+cue+"</p>":"");
}
// Graphs requested as constructions appear only with the last worked step.
function completed(n,html,i){
  if(n==="draw-and-read-lines"){
    if(i<=2){
      const [a,b,c]=nums(html.split("</p>")[0]);
      const input=+html.match(/x = (-?\d+)/)[1];
      return plot([[input,0,1].sort((a,b)=>a-b).map(x=>[x,(c-a*x)/b])]);
    }
    if(i<=4){
      const k=i===3?-2:2, end=i===3?9:10;
      return plot([Array.from({length:8*end+1},(_,j)=>{const x=j/4-end;return [x,x*x+k];})],"x","y","curve");
    }
    return plot([pairs(html).slice(0,2)]);
  }
  if(n==="chart-choices"){
    if(i===2)return plot([rows(html)],"Time (min)","Temperature (°C)");
    if(i===6)return plot([rows(html)],"Distance (km)","Time (min)","scatter");
    if(i===9)return plot([rows(html).map(([,v],j)=>[5+10*j,v])],"Time (min)","Frequency");
    if(i===11)return plot([rows(html)],"First measurement","Second measurement","scatter");
    if(i===12)return plot([[[0,10],[2,12],[3,13],[6,16]]],"Load (N)","Length (cm)");
  }
  if(n==="compound-rates"&&i===7)return plot([1,2].map(j=>rows(html).map(row=>[row[0],row[j]])),"Time (s)","Distance (m)");
  if(n==="categorical-displays"&&i===10){
    const o=[146,136],angles=[90,0,-150],names=["Train","Cycle","Walk"];
    return draw(circle(...o,115)+angles.map((v,j)=>line(o,ray(o,115,v))+
      label(...ray(o,68,[45,-75,-210][j]),names[j],16)+label(345,80+50*j,names[j]+" "+[90,150,120][j]+"°",16)).join(""),
      "Pie chart. Train 90 degrees, cycle 150 degrees and walk 120 degrees.",276);
  }
  return null;
}
const lessonsView={};
for(const [id,lesson] of Object.entries(lessons)){
  const n=id.slice(14), {packageKey,version}=packageTopic(id);
  const questions=contentPackage(packageKey,version).questions.filter(q=>q.lesson===n);
  const examples=lesson.examples.map(({question},j)=>render(n,question,j+1));
  const practice={};
  for(const q of questions){
    const view=render(n,q.prompt_html,0,q.id);
    if(view!==q.prompt_html)practice[q.id]=view;
  }
  const solutions=lesson.examples.map(({question},j)=>completed(n,question,j+1));
  lessonsView[id]={version,examples,practice,solutions};
}
mkdirSync("public"+path,{recursive:true});
for(const [name,svg] of files)writeFileSync("public"+path+name,svg);
writeFileSync(root+"stage9-visuals.json",JSON.stringify(lessonsView,null,2)+"\n");
console.log("Lessons",Object.keys(lessonsView).length,"SVG",files.size,"prompts",Object.values(lessonsView).reduce((n,l)=>n+Object.keys(l.practice).length,0));
