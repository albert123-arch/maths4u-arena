import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioSides} from "./public-am-unit-circle-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {waveAngle,waveNumber} from "./public-am-amplitude-period-tools";
import {hits,trigNames} from "./public-trig-graphs-tools";
import {toRadians} from "./public-am-radians-tools";

export type AmTrigIdentitiesModel="amSquareBalance"|"amDivideSquares"|"amTrigReduction"|"amSquareIntersections"|"amZeroFactor";
const field=(title:string,lo:number,hi:number,step=1):Limit=>[title,lo,hi,step];
const view=field("View",0,2),fn=field("Sine or cosine",0,1),unit=field("Radian display",0,1);
export const squareLevels=[0,.25,.36,.5,.64,.75,1];
export const identityPairs=[["sin","cos"],["sec","tan"],["cosec","cot"]];
const symbol=(s:string)=>s==="cosec"?"\\operatorname{cosec}":"\\"+s;
export function exactOrRounded(x:number,rad:boolean){
  if(Math.abs(x/15-Math.round(x/15))<1e-8)return waveAngle(Math.round(x),rad);
  return "≈"+(rad?toRadians(x).toPrecision(3):Number(x.toFixed(2))+"°");
}

export function balanceTrial(a:number){
  const x=a===90||a===270?0:Math.cos(toRadians(a)),y=a%180===0?0:Math.sin(toRadians(a));
  const sin2=y*y,cos2=x*x;
  const header="Unit circle · "+a+"°";
  const note="x ≈ "+waveNumber(x)+" · y ≈ "+waveNumber(y);
  const summary="sin² + cos² = 1";
  return {a,x,y,sin2,cos2,header,note,summary,prompt:"What survives a reflection?",
    reason:["x^2+y^2=1","\\sin^2 A+\\cos^2 A=1"],
    report:header+". "+note+". Sine squared ≈ "+waveNumber(sin2)+". Cosine squared ≈ "+waveNumber(cos2)+". Sum = 1."};
}
export function divideTrial(card:number,swap:number,vertical:number){
  const [u,v,r]=ratioSides[card-1],x=swap?v:u,y=swap?u:v;
  const base=vertical?y:x,other=vertical?x:y;
  const main=vertical?"cosec":"sec",mate=vertical?"cot":"tan",div=vertical?"sin":"cos";
  const big=base?ratioLabel(r*r,base*base):null,small=base?ratioLabel(other*other,base*base):null;
  const header="Divide by "+div+"² A";
  const note="x = "+x+" · y = "+y+" · r = "+r;
  const summary=base?main+"² = 1 + "+mate+"²":"Cannot divide by zero";
  const reason=base?["\\frac{"+other**2+"}{"+base**2+"}+1=\\frac{"+r**2+"}{"+base**2+"}",
    symbol(main)+"^2 A=1+"+symbol(mate)+"^2 A"]:[symbol(div)+" A=0","\\text{Division is not possible}"];
  return {x,y,r,base,other,main,mate,div,big,small,header,note,summary,prompt:"Is this division allowed?",reason,
    report:header+". "+note+". "+(base?main+"² = "+big+". "+mate+"² = "+small+".":"Cannot divide by zero.")};
}

export function reduceTrial(pair:number,p:number,q:number,keep:number){
  const [f,g]=identityPairs[pair],s=pair===0?-1:1;
  const a=keep?p*s+q:p+s*q,b=keep?p:-s*q;
  const chosen=keep?g:f,replace=keep?f:g;
  const condition=["All real angles","cos A ≠ 0","sin A ≠ 0"][pair];
  const rule=replace+"² = "+(pair===0?"1 − "+chosen+"²":keep?"1 + "+g+"²":f+"² − 1");
  const header="Keep "+chosen+"² A";
  const input=p+" × "+f+"² + ("+q+") × "+g+"²";
  const summary=(!a?String(b):(a===-1?"−":a===1?"":waveNumber(a))+chosen+"²"+(b===0?"":b<0?" − "+(-b):" + "+b));
  const reason=["("+p+")"+symbol(f)+"^2 A+("+q+")"+symbol(g)+"^2 A",
    "=("+a+")"+symbol(chosen)+"^2 A+("+b+")"];
  return {a,b,f,g,p,q,chosen,replace,rule,input,header,note:condition,prompt:"Predict the two coefficients",summary,reason,
    report:header+". Coefficient "+a+". Constant "+b+". "+condition+"."};
}

export const snapSquareLevel=(y:number)=>{
  const heights=squareLevels.map(z=>Math.abs(y-(269-180*z)));
  return heights.indexOf(Math.min(...heights));
};
export function crossingTrial(model:"amSquareIntersections"|"amZeroFactor",v:number[]){
  const factor=model==="amZeroFactor";
  const [fn,j,k]=v,rad=v.at(-2)===1;
  const level=factor?j/2:squareLevels[j],hi=factor?360:[90,180,360][k];
  const closed=!factor||k===1,divide=factor&&v[3]===1;
  const f=trigNames[fn];
  const targets=factor?[0,level]:[Math.sqrt(level),-Math.sqrt(level)];
  const angles=hits(fn,targets).filter(a=>closed?a<=hi:a<hi);
  const zero=hits(fn,[0]);
  const lost=divide?angles.filter(x=>zero.includes(x)):[];
  const retained=angles.filter(x=>!lost.includes(x));
  const at=(x:number)=>{
    const u=(fn?Math.cos:Math.sin)(toRadians(x));
    return [factor?2*u*u:u*u,factor?j*u:level];
  };
  const name=(x:number)=>exactOrRounded(x,rad);
  const header=factor?"2"+f+"² x = "+(j===0?"0":(j===1?"":j===-1?"−":waveNumber(j))+f+" x"):
    f+"² x = "+level;
  const note="0 ≤ x "+(closed?"≤ ":"< ")+name(hi);
  const summary=divide?lost.length+" lost · "+retained.length+" left":
    angles.length+" solution"+(angles.length===1?"":"s");
  const reason=factor?[symbol(f)+" x\\left(2"+symbol(f)+" x-("+j+")\\right)=0",
    symbol(f)+" x=0\\quad\\text{or}\\quad "+symbol(f)+" x="+level]:
    [symbol(f)+"^2 x="+level,symbol(f)+" x=\\pm\\sqrt{"+level+"}"];
  const prompt=factor?"What would division lose?":"Count both signs of the root";
  const report=header+". "+note+". "+summary+". All solutions at "+angles.map(name).join(", ")+
    (divide?". Lost at "+lost.map(name).join(", "):"")+".";
  return {factor,fn,j,level,hi,rad,closed,divide,angles,zero,lost,retained,at,name,header,note,summary,prompt,reason,report};
}

export const amTrigIdentitiesLabs:Record<AmTrigIdentitiesModel,Activity>={
  amSquareBalance:{
    title:"Keep the sum fixed",fields:[field("Angle in degrees",0,355,5),view],
    guide:["Drag the point round a unit circle. The bar below splits one unit into the squared coordinates.",
      "Reflect the point. Compare the signs of the coordinates and the sizes of the two parts.",
      "Which sign information disappears when you square? Decimal readings are rounded to three places."],
    result:v=>balanceTrial(v[0]).report
  },
  amDivideSquares:{
    title:"Choose a divisor",fields:[field("Triangle",1,5),field("Swap legs",0,1),field("Divide by sine squared",0,1),view],
    guide:["The diagram shows positive lengths or a zero leg. Divide by the square of the orange leg, then use the quadrant to recover a sign.",
      "Swap the legs or choose the other divisor. Compare the two exact fractions.",
      "Use the fifth card for a point on an axis. Which identity survives, and which division fails?"],
    result:v=>divideTrial(v[0],v[1],v[2]).report
  },
  amTrigReduction:{
    title:"Keep one squared ratio",fields:[field("Identity",0,2),field("First coefficient",-5,5),field("Second coefficient",-5,5),field("Keep second",0,1),view],
    guide:["Choose an identity and two coefficients. All the functions have the same argument A.",
      "Select the squared ratio to keep. Predict the new coefficient and constant before checking.",
      "Change the retained ratio. Keep any restrictions from the pair, even if the terms cancel."],
    result:v=>reduceTrial(v[0],v[1],v[2],v[3]).report
  },
  amSquareIntersections:{
    title:"Take both square roots",fields:[fn,field("Level card",0,6),field("Interval card",0,2),unit,view],
    guide:["Move the horizontal line to one of seven levels. The curve is a squared ratio.",
      "Compare a quarter turn, a half-turn and a full turn. Count contacts and endpoints once.",
      "Try zero and one. Non-standard angles are shown to two decimal places in degrees or three significant figures in radians."],
    result:v=>crossingTrial("amSquareIntersections",v).report
  },
  amZeroFactor:{
    title:"What did division remove?",fields:[fn,field("Right coefficient",-2,2),field("Include right end",0,1),field("Try division",0,1),unit,view],
    guide:["Compare the solid left side with the dashed right side. Find their intersections before any division.",
      "Try dividing by the common trigonometric factor. A cross marks each original solution that would be lost.",
      "Restore the factor and check the endpoints. An open endpoint is excluded."],
    result:v=>crossingTrial("amZeroFactor",v).report
  }
};
export const isAmTrigIdentitiesModel=(key:string):key is AmTrigIdentitiesModel=>Object.hasOwn(amTrigIdentitiesLabs,key);
