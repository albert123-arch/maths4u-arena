import type {Activity} from "./public-activities";

export type P1TransformationsModel="p1GraphShift"|"p1GraphFlip"|"p1GraphBounds"|"p1GraphScale"|"p1GraphOrder"|"p1MapMix"|"p1TrigWave";
const factors=[.5,1,2,3];
const shift=(s:number)=>s<0?String(s):s>0?"+"+s:"";
const mult=(s:number)=>s===1?"":s===-1?"-":s===.5?"\\tfrac12 ":s===-.5?"-\\tfrac12 ":String(s);
const pair=(x:number,y:number)=>"("+x+", "+y+")";
const tidy=(n:number)=>Number(n.toFixed(7));

function settings(model:P1TransformationsModel,i:number,j:number){
  if(model==="p1GraphShift")return {a:1,b:1,h:i,k:j,title:"Translate the parabola",
    hint:"Keep the original input inside f. Check where the vertex moves before testing another point."};
  if(model==="p1GraphFlip"||model==="p1GraphBounds")return {a:j?-1:1,b:i?-1:1,h:0,k:0,title:"Reflect a broken line",
    hint:"Negate the coordinate perpendicular to the mirror axis. A point on the axis stays put."};
  if(model==="p1GraphScale")return {a:factors[j-1],b:1/factors[i-1],h:0,k:0,title:"Stretch from each axis",
    hint:"To double horizontal distances use half the input inside f. A vertical stretch multiplies each output directly."};
  if(model==="p1GraphOrder")return {a:i===1?1:2,b:i===2?1:.5,h:i===2?0:j?4:2,k:i===1?0:j?-2:-1,
    title:j?"Translate, then stretch":"Stretch, then translate",
    hint:"The translation is 2 right for a horizontal change and 1 down for a vertical change. Each chosen stretch has factor 2. Swap the order and track the peak."};
  if(model==="p1MapMix"){
    const [a,b,h,k]=[[-2,2,1,1],[1,-1,3,-2],[.5,-.5,0,2],[-1,.5,-1,0]][i-1];
    return {a,b,h:j?h:0,k:j?k:0,title:j?"Include the translation":"Before translation",
      hint:"First divide each input by the inner coefficient and multiply each output by the outer coefficient. Add the shifts last."};
  }
  return {a:j%2?2:-2,b:factors[i-1],h:j>=3?30:0,k:1,title:"Angle in degrees",
    hint:"One complete turn inside the function is 360°. Solve for the change in x that makes the angle advance by this much."};
}

export const brokenLine=(x:number)=>x<=-1?3*x+5:x<=1?1-x:x-1;
export function transformTrial(model:P1TransformationsModel,[step,i,j,view]:number[]){
  const {a,b,h,k,title,hint}=settings(model,i,j);
  const wave=model==="p1TrigWave",parabola=model==="p1GraphShift",cosine=wave&&j>=3;
  const f=wave?(x:number)=>(cosine?Math.cos:Math.sin)(x*Math.PI/180):parabola?(x:number)=>(x-1)**2-2:brokenLine;
  const x=wave?step*90:step,y=tidy(f(x)),X=tidy(h+x/b),Y=tidy(a*y+k);
  const g=(z:number)=>a*f(b*(z-h))+k;
  const coefficient=b===1/3?"\\tfrac13 ":mult(b);
  const inner=h&&b!==1?"(x"+shift(-h)+")":"x"+shift(-h);
  const name=wave?cosine?"\\cos":"\\sin":"f";
  const tex="g(x)="+mult(a)+name+"("+coefficient+inner+")"+shift(k);
  const caption=pair(x,y)+" → "+pair(X,Y);
  const restricted=model==="p1GraphBounds";
  const domain=[h-2/b,h+(restricted?1:2)/b].sort((u,v)=>u-v);
  const range=[k-a,k+2*a].sort((u,v)=>u-v);
  const period=360/Math.abs(b);
  const bounds=(s:number[],flip:boolean,v:string)=>s[0]+(flip?" ≤ ":" < ")+v+(flip?" < ":" ≤ ")+s[1];
  const details=restricted?"Domain: "+bounds(domain,b<0,"x")+". Range: "+bounds(range,a<0,"y")+".":wave?"Amplitude "+Math.abs(a)+". Period "+period+"°. Midline y = "+k+".":
    parabola?"Vertex: "+pair(1+h,-2+k)+".":
    "Domain: "+domain[0]+" ≤ x ≤ "+domain[1]+". Range: "+range[0]+" ≤ y ≤ "+range[1]+".";
  const report=caption+". "+(restricted&&x===-2?"Open endpoint. ":"")+details;
  return {step,i,j,view,a,b,h,k,title,hint,wave,parabola,cosine,restricted,x,y,X,Y,f,g,tex,caption,domain,range,period,report};
}

function lab(model:P1TransformationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>transformTrial(model,v).report};
}
export const p1TransformationsLabs:Record<P1TransformationsModel,Activity>={
  p1GraphShift:lab("p1GraphShift","Translate a turning point",[["Input",-1,3,1],["Right",-3,3,1],["Up",-3,3,1]],[
    "Start at the minimum.","Move the whole graph and watch the signs in the rule.","Predict the image of a second point."
  ]),
  p1GraphFlip:lab("p1GraphFlip","Test two mirror axes",[["Input",-2,2,1],["In y-axis",0,1,1],["In x-axis",0,1,1]],[
    "Choose a point away from the axes.","Try each mirror on its own and then both.","Identify which coordinate stays fixed in each single reflection."
  ]),
  p1GraphBounds:lab("p1GraphBounds","Reflect a half-open interval",[["Input",-2,1,1],["In y-axis",0,1,1],["In x-axis",0,1,1]],[
    "The original domain is −2 < x ≤ 1.","Track the hollow marker as you reflect in the y-axis.","Explain why the order changes while each marker keeps its meaning."
  ]),
  p1GraphScale:lab("p1GraphScale","Stretch distances from the axes",[["Input",-2,2,1],["Horizontal setting",1,4,1],["Vertical setting",1,4,1]],[
    "Start at a peak or an endpoint.","Cycle through scale factors ½, 1, 2 and 3 in each direction.","Compare the horizontal scale with the coefficient inside f."
  ]),
  p1GraphOrder:lab("p1GraphOrder","Change the order of two moves",[["Input",-2,2,1],["Direction",1,3,1],["Shift first",0,1,1]],[
    "Track the peak with a stretch first.","Swap the order while keeping the same two moves.","Try horizontal, vertical and combined changes."
  ]),
  p1MapMix:lab("p1MapMix","Assemble a combined rule",[["Input",-2,2,1],["Rule",1,4,1],["Translate",0,1,1]],[
    "Inspect the signed scale factors.","Add the translation to the scaled graph.","Check the new domain using both original ends."
  ]),
  p1TrigWave:lab("p1TrigWave","Measure a wave in degrees",[["Quarter turns",-2,2,1],["Frequency setting",1,4,1],["Wave",1,4,1]],[
    "Locate two successive peaks on the new graph.","Change the inner coefficient or try the reflected wave.","Distinguish amplitude, period, phase shift and midline."
  ])
};
export const isP1TransformationsModel=(key:string):key is P1TransformationsModel=>Object.hasOwn(p1TransformationsLabs,key);
