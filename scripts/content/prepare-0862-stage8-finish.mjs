// node --import tsx scripts/content/prepare-0862-stage8-finish.mjs
// Only the public givens are used. Never read a field, solution or marking key.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {contentPackage} from "../../src/lib/content-package-content.ts";
import {validatePackageSvg} from "../../src/lib/content-package-svg.ts";
import {builders} from "./prepare-0862-stage8-geometry.mjs";
import {grid} from "./prepare-0862-coordinate-figures.mjs";
import {canvas, dot, escape, label, light, line, polygon, width} from "./0862-geometry-svg.mjs";

const root = "content/original/0862/";
const source = name => JSON.parse(readFileSync(root+name+".json","utf8"));
const lessons = {...source("stage-8-study"), ...source("stage-8-thinking-study")};
const path = "/assets/study/0862/stage-8/";
const files = new Map();
const first = html => html.split("</p>")[0].replace(/<[^>]+>/g,"");
const numbers = text => [...text.matchAll(/\d+/g)].map(m=>Number(m[0]));
const run = (count,f) => Array.from({length:count},(_,i)=>f(i)).join("");
const box = (x,y,w,h,fill=light) => polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill);
const paper = "#fff", sand = "#ffe6ab";
function image({svg,caption,height}) {
  validatePackageSvg(Buffer.from(svg),width,height);
  const name = "transfer-"+createHash("sha256").update(svg).digest("hex").slice(0,20)+".svg";
  files.set(name,svg);
  return '<p><img src="'+path+name+'" alt="'+escape(caption)+'" width="'+width+'" height="'+height+'"></p>';
}
function insert(html,visual) {
  const split = html.indexOf("</p>")+4;
  return html.slice(0,split)+visual+html.slice(split);
}
function table(headers,rows){
  return "<table><thead><tr>"+headers.map(v=>'<th scope="col">'+v+'</th>').join("")+
    "</tr></thead><tbody>"+rows.map(row=>"<tr>"+row.map(v=>"<td>"+v+"</td>").join("")+"</tr>").join("")+"</tbody></table>";
}
function strip(count,caption,firstLabel="?",total=""){
  const w=380/count;
  return image(canvas(run(count,i=>box(30+w*i,52,w,48,i===0?sand:light))+
    label(220,35,total,19)+label(30+w/2,83,firstLabel,18),caption,{height:120}));
}
function chain(items,caption) {
  const w=400/items.length;
  return image(canvas(items.map((value,i)=>box(12+i*w,22,w-16,56,i%2?light:paper)
    +label(12+i*w+(w-16)/2,57,value,18)+(i?label(4+i*w,56,"→",17):"")).join(""),caption,{height:100}));
}
function interval(lo,hi,left,right,blank=false){
  let drawing=line([24,69],[416,69]);
  for(const [x,t,closed] of [[96,lo,left],[344,hi,right]]){
    drawing+=line([x,62],[x,76])+label(x,103,t,19);
    if(!blank)drawing+='<circle cx="'+x+'" cy="69" r="8" fill="'+(closed?"#225778":paper)+'" stroke="#225778" stroke-width="3"/>';
  }
  if(!blank)drawing=line([96,69],[344,69],{color:"#225778",weight:7})+drawing;
  return image(canvas(drawing+label(220,30,blank?"Copy and mark the allowed values":"Open ends are excluded",18),
    blank?"Unfilled number line with ticks at "+lo+" and "+hi+".":"Interval from "+lo+(left?" inclusive":" exclusive")+" to "+hi+(right?" inclusive.":" exclusive."),{height:122}));
}
function garden(total,widths){
  const side=widths.length===1?220:142;
  return image(canvas(label(220,27,total+" m of fencing per rectangle",19)+widths.map((w,i)=>{
    const x=widths.length===1?110:36+i*220;
    return box(x,66,side,88)+label(x+side/2,55,"?",18)+label(x+side/2,118,"Width "+w+" m",18);
  }).join(""),"Rectangular plots with perimeter "+total+" m and widths "+widths.join(" and ")+" m.",{schematic:true,height:192}));
}
function tiles(k,f){
  const size=Math.min(17,Math.floor(340/(k*2+f)));
  const row=n=>label(42,n*45,"Row "+n,16)+run(n*k+f,i=>box(84+i*size+7*Math.floor(i/k>n?n:i/k),n*45-15,size,size,i>=n*k?sand:light));
  return image(canvas(row(1)+row(2)+label(220,130,"Groups of "+k+" and "+f+" extra",18),
    "Rows one and two. Each group has "+k+" tiles. The last "+f+" tiles stay separate.",{height:150}));
}
function terms(items){
  return table(["Term 1","Term 2","Term 3"],[items.map(x=>"\\("+x+"\\)")]);
}
function splitProduct(a,b,c){
  return table(["Outside factor","First term","Second term"],[["\\("+a+"\\)","\\("+b+"\\)","\\("+c+"\\)"],["Product","?","?"]]);
}
function rectangle(w,h,caption){
  return image(canvas(box(103,50,232,112)+label(219,35,w,19)+label(57,112,h,18),caption,{height:197,schematic:true}));
}
function algebra(n,i){
  const j=i%2;
  if(n==="expressions"){
    if(i===1)return table(["Card","Power of x","Combine with"],[["\\(6x\\)","1","?"],["\\(3x^2\\)","2","?"],["\\(-x\\)","1","?"]]);
    if(i===3)return table(["Receipt","Quantity","Unit cost"],[["Entry",1,19],["Activity","n",3]]);
    if(i===5)return table(["Expression","Value at x = 1"],[["\\(10x(4x^2-1)\\)","?"],["Your expansion","?"]]);
    if(i===7)return table(["Term","Number factors","Letter factors"],[["\\(24x^2\\)","2 × 2 × 2 × 3","x × x"],["\\(28x\\)","2 × 2 × 7","x"]]);
    if(i<2)return terms([(5+j)+"x","3x^2","-x"]);
    if(i<4)return table(["Paid once","Per activity","Activities"],[[18+j,3,"n"]]);
    if(i<6)return splitProduct((9+j)+"x","4x^2","-1");
    return table(["Term","Shared factor","Other factor"],[["\\("+(18+j*6)+"x^2\\)","?","?"],["\\("+(21+j*7)+"x\\)","?","?"]]);
  }
  if(n==="equations-intervals"){
    return [
      ()=>table(["Club","Per session","Fixed"],[["A",3,2],["B",2,7]]),
      ()=>rectangle("2x − 1 cm","x + 2 cm","Rectangle of perimeter 38 cm. Each length is given in terms of x."),
      ()=>strip(5,"Five equal pieces of rope. The first piece is cut again.","?","Whole rope L metres"),
      ()=>table(["Total","Equal shares","One share"],[["\\(x+4\\)",3,"\\(x-2\\)"]]),
      ()=>chain(["s","× 3","+ 5","T"],"Three stages, followed by five extra minutes."),
      ()=>rectangle("l","w","A rectangle with length l and width w."),
      ()=>interval(-2,4,true,false),()=>interval(3.5,7,true,false)
    ][i]();
  }
  if(i<2)return tiles(6-j,1+j);
  if(i<4)return garden(i===2?70:24,[3,5]);
  return i===4?chain(["825","+40%","−40%","?"],"Increase 825 by 40 percent, then reduce the new amount by 40 percent.")
    :chain(["£80","£100","£80"],"The price rises from £80 to £100 then returns to £80.");
}
function transformation(n,i,s){
  const points=[...s.replaceAll("−","-").matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(m=>[+m[1],+m[2]]);
  const triangle=points.length===3&&s.includes("triangle")||s.startsWith("Plot A");
  const rotate=n==="rotations-enlargements";
  const mirror=s.match(/(?:line is |line )\\?\(?x\s*=\s*(-?\d+)/);
  const names=triangle?["A","B","C"]:rotate?["C","P","P′"]:["A","A′"];
  assert.equal(points.length,triangle?3:rotate?(i<4?2:3):(i<4?1:2),s);
  const {blob,caption,height}=grid(points.map((at,k)=>({at,label:names[k],role:names[k].endsWith("′")?"image":rotate&&!triangle&&!k?"centre":"source"})),
    mirror?{axis:"x",value:+mirror[1]}:null,triangle?[points]:[]);
  return image({svg:blob,caption,height});
}
function geometry(n,i,s){
  if(n.endsWith("reflections")||n.endsWith("enlargements"))return transformation(n,i,s);
  if(n==="area-distance"&&i>=4)return table(["Miles","Kilometres"],[[1,1.6],[i===4?155:160,"?"],["?",i===4?256:264]]);
  if(n==="constructions-midpoints"&&i>=6){
    const [a,b]=i===6?["A","B"]:["X","Y"];
    return image(canvas(line([74,128],[366,128])+dot([74,128])+dot([366,128])+label(74,154,a)+label(366,154,b)+label(220,114,"8 cm"),
      "Starting segment "+a+b+". Leave room above and below for compass arcs.",{height:206,schematic:true}));
  }
  const stem=s.replace(/an? (\d+ cm) base and a (\d+ cm) sloping side\. The perpendicular height above its base is (\d+ cm)/,"base is $1 long and its sloping side is $2 long. Its perpendicular height is $3")
    .replace("separate segment XY","separate line segment XY");
  return image(builders[n](stem));
}
const abstract=["expressions","equations-intervals","test-a-pattern"];
const examples={};
const secondApproach={
  1:"Sort the cards by the power of x. Which pair can you combine?",
  3:"The club receipt shows quantities and prices in credits. Only one entry ticket is needed.",
  5:"Check a classmate’s claim that \\(10x(4x^2-1)\\) expands to \\(40x^3-1\\).",
  7:"A pupil takes out a factor of 2 from \\(24x^2+28x\\) and stops. Use the factor lists to finish the job."
};
for(const [id,l] of Object.entries(lessons)){
  const n=id.slice(14);
  if(!abstract.includes(n)&&!builders[n]&&!["translations-reflections","rotations-enlargements"].includes(n))continue;
  examples[id]=l.examples.map(({question},i)=>{
    if(question.includes("<img"))return null;
    const prompt=n==="expressions"&&secondApproach[i]?question.replace(first(question),secondApproach[i]):question;
    return insert(prompt,abstract.includes(n)?algebra(n,i):geometry(n,i,first(question)));
  });
}

// Keep a final algebra set free of scaffolding. Earlier items alternate between
// seeing the model, repairing a mistake and constructing a representation.
function practiceView(q){
  const html=q.prompt_html, s=first(html),a=numbers(s);
  const slot=Number(q.id.match(/-P(\d+)-/)?.[1]??0);
  const challenge=slot>=5&&slot<=8;
  const question=html.slice(html.indexOf("</p>")+4);
  const prompt=x=>"<p>"+x+"</p>"+question;
  const lead=(text,view)=>"<p>"+text+"</p>"+view+question;
  if(q.lesson==="expressions"){
    if(slot>8)return html;
    if(s.startsWith("The expression")&&s.includes("+")){
      const [m,b,,k]=a;
      return challenge?prompt("Noah says \\("+m+"x+"+b+"x^2-"+k+"x\\) has no squared term after simplification. Explain the mistake on paper. Enter the simplified expression.")
        .replace(question,""):insert(html,terms([m+"x",b+"x^2","-"+k+"x"]));
    }
    if(s.startsWith("A coding")){
      const fee=s.match(/and \\\((.*?)\\\)/)[1];
      if(challenge)return lead("Read the club price card. Write the cost of n activities including entry.",table(["Entry (credits)","Each activity (credits)"],[[a[0],"\\("+fee+"\\)"]])).replace(question,"");
      return insert(html,table(["Entry","Activity charge","Count"],[[a[0],"\\("+fee+"\\)","n"]]));
    }
    if(s.startsWith("Consider"))return challenge?prompt("A pupil claims x is the greatest factor shared by \\("+a[0]+"x^2\\) and \\("+a[2]+"x\\). Check the numbers as well as the letters."):
      insert(html,table(["Term","Shared factor","Other factor"],[["\\("+a[0]+"x^2\\)","?","?"],["\\("+a[2]+"x\\)","?","?"]]));
    assert.match(s,/x\(/);
    return challenge?prompt("A pupil multiplied only the first term in \\("+a[0]+"x("+a[1]+"x^2-"+a[3]+")\\). Repair the expansion.").replace(question,""):
      insert(html,splitProduct(a[0]+"x",a[1]+"x^2","-"+a[3]));
  }
  if(q.lesson==="equations-intervals"){
    if(s.startsWith("Plan A"))return insert(html,table(["Plan","Fixed (£)","Per hour (£)"],[["A",a[0],a[1]],["B",a[2],a[3]]]));
    if(s.startsWith("Plan P")){
      const view=table(["Plan","Per use","Paid once"],[["P",a[0],a[1]],["Q",a[2],a[3]]]);
      if(challenge)return lead("The price list shows costs in credits. For how many uses would you pay the same under both plans?",view).replace(question,"");
      return slot>8?html:insert(html,view);
    }
    if(s.startsWith("Divide")){
      if(challenge)return lead("Work back from the final box to find t.",chain(["t","÷ "+a[0],"− "+a[1],a[2]],s)).replace(question,"");
      return slot>8?html:insert(html,strip(a[0],s,"?","t split into "+a[0]+" equal shares"));
    }
    if(s.startsWith("A score")){
      if(slot>8)return html;
      const view=chain(["t","× "+a[0],"− "+a[1],"P"],"Multiply the session count by "+a[0]+" then subtract "+a[1]+".");
      return challenge?lead("The machine turns sessions t into a score P.",view):insert(html,view);
    }
    assert.match(s,/whole-number age/);
    return insert(html,interval(a[0],a[1],false,s.includes("\\le "),!slot||slot>8));
  }
  if(s.startsWith("Row ")){
    const diagram=tiles(a[0],a[1]);
    if(slot===4)return lead("Each new row adds one more group. Use the picture to identify the part that stays the same.",diagram);
    if(slot===7)return lead("A pupil multiplies the number of tiles in row 1 by the row number. Use row 2 to show why this fails. Then correct the method.",diagram);
    if(slot===10)return lead("Cover the picture. Use the changes in the table to predict a later row. Check by counting groups of "+a[0]+" and "+a[1]+" extra tiles.",diagram);
    return insert(html,diagram);
  }
  if(s.startsWith("A gardener")){
    const diagram=garden(a[0],a.slice(1));
    if(slot===5)return lead("A pupil subtracts the two widths from the perimeter and calls the result the length. What have they actually found?",diagram);
    if(slot===8)return lead("Copy the plan and label all four sides. The gardener has exactly enough fencing for the whole boundary.",diagram);
    if(slot===11)return lead("Use half the perimeter to find the missing side. Check by adding all four sides.",diagram);
    return insert(html,diagram);
  }
  if(s.startsWith("Ravi"))return insert(html,chain(["Start","+"+a[0]+"%","−"+a[1]+"%","?"],s));
  assert.match(s,/machine setting/);
  const focus={6:"Predict whether the setting will return to its starting value. ",9:"Write the two multipliers first. ",12:"Estimate the final value before calculating. "};
  return lead((focus[slot]??"")+"Start at "+a[0]+" units. Increase the setting by "+a[1]+"%. Then reduce the new setting by "+a[2]+"%.",
    chain([a[0],"+"+a[1]+"%","−"+a[2]+"%","?"],"Each change uses the current amount."));
}
const practice={};
for(const key of ["0862-s8-expressions-equations","0862-s8-mathematical-thinking"]){
  for(const q of contentPackage(key,"1.1.0").questions){
    const view=practiceView(q);
    assert(!/undefined|NaN|Infinity/.test(view),q.id);
    if(view!==q.prompt_html)practice[q.id]=view;
  }
}
const models={
  boundary:interval(-3,2,true,false),
  pieces:image(canvas(box(82,55,97,97)+label(130,43,"x cm",18)+label(52,110,"x cm",18)+
    box(275,55,97,32,sand)+label(324,43,"x cm",18)+label(403,78,"1 cm",17)+
    label(130,179,"Square",17)+label(324,114,"Strip",17),
    "One square with side x cm and one strip measuring x cm by 1 cm.",{height:211,schematic:true}))
};
mkdirSync("public"+path,{recursive:true});
for(const [name,svg] of files)writeFileSync("public"+path+name,svg);
writeFileSync(root+"stage8-finish.json",JSON.stringify({examples,practice,models},null,2)+"\n");
console.log({worked:Object.values(examples).flat().filter(Boolean).length,practice:Object.keys(practice).length,files:files.size});
