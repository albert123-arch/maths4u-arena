import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {angleFromDrag,exactMarks,exactUnitValues,positiveTurn} from "./public-am-unit-circle-tools";
import {toDegrees,toRadians} from "./public-am-radians-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmReciprocalTrigModel="amReciprocalPairs"|"amTangentProjection"|"amInverseKeys"|"amRadianDial"|"amSignedQuadrants";
const field=(label:string,lo:number,hi:number,step=1):Limit=>[label,lo,hi,step];
const view=field("View",0,2),kind=field("Function",0,2),card=field("Ratio card",1,16);
export const regular=["cos","sin","tan"],reciprocals=["sec","cosec","cot"];
const names=[...regular,...reciprocals],keys=["cos⁻¹","sin⁻¹","tan⁻¹"];
const ratioCards=[[5,4],[5,3],[13,12],[13,5],[25,7],[25,24],[7,4],[9,5],[11,8],[3,2],[8,3],[2,1],[4,3],[17,8],[17,15],[6,5]];
const cotCards=[[3,4],[4,3],[5,12],[12,5],[7,24],[24,7],[8,15],[15,8],[1,1],[2,1],[1,2],[5,7],[7,5],[11,8],[7,3],[4,9]];
const quadrants=["I","II","III","IV"];
const radians=(x:number)=>x.toFixed(3)+" rad";
const degrees=(x:number)=>toDegrees(x).toFixed(1)+"°";
const trig=(i:number)=>i===4?"\\operatorname{cosec}":"\\"+names[i];
export function switchRatio(i:number,p:number,q:number){
  const mate=(i+3)%6;
  const valid=i<2?Math.abs(p)<=q:i===3||i===4?Math.abs(p)>=q:true;
  const from=ratioLabel(p,q),to=!valid?"no angle":p?ratioLabel(q,p):"not defined";
  const reason=valid?p?[trig(mate)+"\\,\\theta=\\frac{1}{"+trig(i)+"\\,\\theta}",trig(i)+"\\,\\theta\\times"+trig(mate)+"\\,\\theta=1"]:
    [trig(i)+"\\,\\theta=0","\\text{Cannot divide by zero}"]:
    [i<2?"|"+trig(i)+"\\,\\theta|\\le1":"|"+trig(i)+"\\,\\theta|\\ge1"];
  const header=names[i]+" θ = "+from,summary=names[mate]+" θ · "+to;
  return {from,to,valid,mate,header,summary,reason,report:header+". "+summary+"."};
}

export function projectRatio(a:number,axis:number){
  const vertical=axis===0;
  const x=a===90||a===270?0:Math.cos(toRadians(a));
  const y=a%180===0?0:Math.sin(toRadians(a));
  const divisor=vertical?x:y;
  const k=divisor?1/divisor:null;
  const u=k===null?null:vertical?1:x*k,v=k===null?null:vertical?y*k:1;
  const side=vertical?v:u;
  const exact=exactMarks.includes(a)?exactUnitValues(a):null;
  const display=(value:number|null,i:number)=>value===null?"not defined":exact?exact[i]:value.toFixed(3);
  const label=display(k,vertical?4:3),offset=display(side,vertical?2:5);
  const header=a+"° · line "+(vertical?"x = 1":"y = 1");
  const note=k===null?"Parallel to the tangent line":k<0?"Meet on the opposite ray":"Meet on the forward ray";
  const summary=reciprocals[vertical?0:1]+" "+label+" · "+(vertical?"tan ":"cot ")+offset;
  const reason=k===null?[trig(axis)+"\\theta=0","\\text{No intersection}"]:
    [vertical?"T=(1,\\tan\\theta)":"T=(\\cot\\theta,1)","OT=|"+trig(3+axis)+"\\,\\theta|"];
  return {x,y,k,u,v,side,vertical,label,offset,header,note,summary,reason,report:header+". "+note+". "+summary+"."};
}

export const snapProjection=(x:number,y:number)=>positiveTurn(15*Math.round(angleFromDrag(x,y)/15));
export const snapRadians=(x:number,y:number)=>Math.round(100*Math.atan2(Math.max(0,y),Math.max(0,x)));
export function angleCard(kind:number,card:number){
  const [p,q]=(kind===2?cotCards:ratioCards)[card-1];
  const alpha=[Math.acos,Math.asin,Math.atan][kind](q/p);
  return {p,q,alpha,ratio:ratioLabel(p,q),input:ratioLabel(q,p),kind,card};
}
export function angleIn(alpha:number,q:number){
  return [alpha,Math.PI-alpha,Math.PI+alpha,2*Math.PI-alpha][q-1];
}
export function inverseTrial(model:"amInverseKeys"|"amRadianDial"|"amSignedQuadrants",v:number[]){
  const [i,j,h]=v,{p,q,alpha,ratio,input}=angleCard(i,j);
  const key=model==="amInverseKeys",dial=model==="amRadianDial",signed=model==="amSignedQuadrants";
  const negative=signed&&h===1,quadrant=signed?v[3]:1;
  const possibilities=[1,2,3,4].filter(n=>{
    const neg=i===0?n===2||n===3:i===1?n>=3:n===2||n===4;
    return neg===negative;
  });
  const theta=angleIn(alpha,quadrant),accepted=possibilities.includes(quadrant);
  const trial=dial?h/100:0,nearest=Math.round(100*alpha);
  const response=key&&h!==2&&q>p?null:key?[Math.acos,Math.asin,Math.atan][h](q/p):null;
  const header=reciprocals[i]+" θ = "+(negative?"−":"")+ratio;
  const note=key?"DEG · "+keys[h]+"("+input+")":
    dial?"RAD · trial "+trial.toFixed(2):"Test quadrant "+quadrants[quadrant-1];
  const summary=key?h===i?"Correct key · "+degrees(alpha):response===null?"Input outside [−1, 1]":"Try "+keys[i]+" instead":
    dial?h===nearest?"Nearest 0.01 rad":h<nearest?"Turn further":"Turn back":
    accepted?degrees(theta)+" · "+radians(theta):"Wrong sign here";
  const report=header+". "+note+". "+summary+". "+(key?"Acute angle "+degrees(alpha)+".":
    dial?"Angle "+radians(alpha)+" ≈ "+degrees(alpha)+".":
    "Possible quadrants "+possibilities.map(n=>quadrants[n-1]).join(" and ")+".");
  const reason=["|"+trig(i)+"\\,\\theta|=\\frac{"+q+"}{"+p+"}",
    "\\alpha="+trig(i)+"^{-1}\\!\\left(\\frac{"+q+"}{"+p+"}\\right)"];
  if(signed&&accepted)reason.push("\\theta="+["\\alpha","\\pi-\\alpha","\\pi+\\alpha","2\\pi-\\alpha"][quadrant-1]);
  return {key,dial,signed,alpha,theta,quadrant,possibilities,trial,response,nearest,accepted,header,note,summary,reason,report};
}

export const amReciprocalTrigLabs:Record<AmReciprocalTrigModel,Activity>={
  amReciprocalPairs:{
    title:"Flip the ratio",fields:[field("Given function",0,5),field("Numerator",-8,8),field("Denominator",1,8),view],
    guide:["Choose a given function and adjust the fraction. Decide whether an angle with that value exists before flipping it.",
      "Keep the sign. Try a negative fraction and check the product of the two readings.",
      "Compare a sine of 0 with a cosecant of 0. Why does only one give a possible starting value?"],
    result:v=>switchRatio(v[0],v[1],v[2]).report
  },
  amTangentProjection:{
    title:"Where does the line meet?",fields:[field("Angle in degrees",0,345,15),field("Horizontal tangent",0,1),view],
    guide:["Drag the point around the unit circle. The line through the centre meets a tangent at x = 1 or y = 1.",
      "The distance to the meeting point is the magnitude of secant or cosecant. An intersection behind the centre means the ratio is negative.",
      "Switch lines. What happens when the two lines are parallel? Values away from the standard angles are rounded to three decimal places."],
    result:v=>projectRatio(v[0],v[1]).report
  },
  amInverseKeys:{
    title:"Choose the inverse key",fields:[kind,card,field("Key",0,2),view],
    guide:["For an acute angle, reverse the given fraction first. Select the inverse key that takes this new input back to an angle.",
      "Read the calculator screen in degree mode. Compare its angle with the target ray.",
      "If an input exceeds one, which two keys cannot accept it? Can an incorrect key still give a plausible angle?"],
    result:v=>inverseTrial("amInverseKeys",v).report
  },
  amRadianDial:{
    title:"Match the radian dial",fields:[kind,card,field("Hundredths of a radian",0,157),view],
    guide:["Rotate the trial ray in the first quadrant to meet the target ring. The dial moves in hundredths of a radian.",
      "Compare the trial with the calculator reading rounded to three decimal places. Switch the function while keeping the card number.",
      "Use the two scales to estimate the answer in degrees. Why does changing calculator mode change the number displayed?"],
    result:v=>inverseTrial("amRadianDial",v).report
  },
  amSignedQuadrants:{
    title:"Restore the quadrant",fields:[kind,card,field("Negative value",0,1),field("Quadrant",1,4),view],
    guide:["Recover an acute reference angle from the magnitude. Select a quadrant where the given function has the required sign.",
      "Change the sign and see which directions now fit. Test the two possible quadrants separately.",
      "Use the unrounded reference angle to find the direction, then round once. Do the degree and radian readings agree?"],
    result:v=>inverseTrial("amSignedQuadrants",v).report
  }
};
export const isAmReciprocalTrigModel=(key:string):key is AmReciprocalTrigModel=>Object.hasOwn(amReciprocalTrigLabs,key);
