import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {polyText} from "./public-completing-tools";
import {waveAngle} from "./public-am-amplitude-period-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {toRadians} from "./public-am-radians-tools";

export type AmInverseGraphsModel="amMirrorPair"|"amMirrorSegment"|"amMirrorArc"|"amMirrorWave"|"amFixedLine";
export type MirrorPoint=[number,number];
const num=(x:number)=>String(x).replace("-","−");
const text=(x:number,y:number)=>"("+num(x)+", "+num(y)+")";
const shift=(n:number)=>n?(n>0?" + ":" − ")+Math.abs(n):"";
const segments=[[-2,-3,2,5],[-3,4,1,0],[-4,-1,4,3],[-2,3,2,-5]];
const waves=[[-90,90],[0,180],[90,270],[-180,0]];
const snapped=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,Math.round(v)));
const gridPoint=(n:number):MirrorPoint=>[n%9-4,Math.floor(n/9)-4];
export const mirrorGrid=(x:number,y:number)=>snapped(x,-4,4)+4+9*(snapped(y,-4,4)+4);
const ordinate=(y:number)=>{
  if(Math.abs(y)<1e-8)return "0";
  return (y<0?"−":"")+(Math.abs(y)>.95?"1":Math.abs(y)>.8?"√3/2":"1/2");
};

export function mirrorTrial(model:AmInverseGraphsModel,v:number[]){
  const [i,j]=v,view=v.at(-1)!;
  if(model==="amMirrorPair"){
    const [u,w]=gridPoint(v[2]),hit=u===j&&w===i;
    const header="Original point "+text(i,j),note="Trial image "+text(u,w);
    const mid=(i+j)/2;
    const detail=hit?"Reflection matched":"Move the trial point";
    const explain="The first coordinate becomes the second and the second becomes the first. The midpoint of the pair lies on the diagonal y = x.";
    const report=header+". "+note+". "+detail+". Image "+text(j,i)+". Midpoint "+text(mid,mid)+".";
    return {kind:"point" as const,view,lo:-5,hi:5,x:i,y:j,u,w,hit,mid,header,note,detail,explain,report};
  }
  const segment=model==="amMirrorSegment",arc=model==="amMirrorArc",wave=model==="amMirrorWave";
  const probe=v.at(-3)!,plot=v.at(-2)!;
  const openStart=segment&&j%2===1,openEnd=segment&&j>1;
  let lo=-5,hi=5,from=0,to=4,header:string,explain:string,detail:string;
  let point:(u:number)=>MirrorPoint;
  let fixed:number|null=null;
  if(segment){
    const [a,b,c,d]=segments[i];
    point=u=>[a+(c-a)*u/4,b+(d-b)*u/4];
    header="Segment "+text(a,b)+" to "+text(c,d);
    const lowOpen=d>b?openStart:openEnd,highOpen=d>b?openEnd:openStart;
    detail="Inverse inputs "+(lowOpen?"(":"[")+num(Math.min(b,d))+", "+num(Math.max(b,d))+(highOpen?")":"]");
    explain="A filled endpoint remains filled after reflection. An open endpoint stays open. Sort the former heights to read the inverse domain.";
  }else if(arc){
    const s=v[2]?-1:1,t=v[3]?-1:1;
    point=u=>[i+s*u/2,j+t*(u/2)**2];
    header="f(x) = "+(t<0?"−":"")+(i?"(x"+shift(-i)+")²":"x²")+shift(j);
    detail="Vertex image "+text(j,i);
    explain="Start with the vertex and the other endpoint of this two-unit branch. Reverse the coordinate pairs, then join the images with a smooth curve.";
  }else if(wave){
    const [a,b]=waves[i],cos=i%2===1;
    [lo,hi]=[[-2,2],[-2,4],[-2,5],[-4,2]][i];
    point=u=>{
      const x=toRadians(a+30*u);
      return [x,cos?Math.cos(x):Math.sin(x)];
    };
    to=6;
    header=(cos?"cos x":"sin x")+" · "+waveAngle(a,true)+" ≤ x ≤ "+waveAngle(b,true);
    detail="Inverse inputs [−1, 1]";
    explain="The angle is in radians. Restriction to a monotone half-turn lets each height return to one angle. Equal units on the two axes make the reflection accurate.";
  }else{
    const a=[2,-2,1,-1][i];
    lo=-6;hi=6;
    point=x=>[x,a*x+j];
    from=Math.max(lo,Math.min((lo-j)/a,(hi-j)/a));
    to=Math.min(hi,Math.max((lo-j)/a,(hi-j)/a));
    header="f(x) = "+polyText([0,a,j]);
    fixed=a===1?null:j/(1-a);
    detail=fixed===null?j===0?"All points fixed":"No fixed point":"Fixed input "+ratioLabel(j,1-a).replace("-","−");
    explain=a===-1?"This decreasing line is its own inverse. Its whole graph is shared. Only its meeting with y = x gives an unchanged point.":
      a===1?j?"A non-zero translation gives two distinct parallel lines. Neither meets y = x.":"This is the identity. Every point lies on the mirror line.":
      "Set f(x) equal to x. A point on the diagonal has identical coordinates, so reflection leaves it in place.";
  }
  const [x,y]=point(probe),excluded=openStart&&probe===0||openEnd&&probe===4;
  const a=wave?waveAngle(waves[i][0]+30*probe,true):num(x),b=wave?ordinate(y):num(y);
  const note=(excluded?"Open ":"")+"("+a+", "+b+") → ("+b+", "+a+")";
  const report=header+". "+note+". "+detail+".";
  return {kind:"graph" as const,segment,arc,wave,view,plot,lo,hi,from,to,point,probe,x,y,openStart,openEnd,excluded,fixed,header,note,detail,report,explain};
}
export function mirrorDrag(d:ReturnType<typeof mirrorTrial>,px:number,py:number){
  const scale=(d.hi-d.lo)/264,x=d.lo+(px-88)*scale,y=d.hi-(py-52)*scale;
  if(d.kind==="point")return mirrorGrid(x,y);
  const t=d.plot===2?y:x;
  if(d.wave||d.arc||d.segment){
    const a=d.point(0)[0],b=d.point(d.to)[0];
    const factor=d.segment?2:1;
    return snapped((t-a)*d.to*factor/(b-a),0,d.to*factor)/factor;
  }
  return snapped(t,-2,2);
}
const field=(title:string,lo:number,hi:number):Limit=>[title,lo,hi,1];
const view=field("View",0,2),controls=[field("Graph card",0,2),view],step=field("Point number",0,4);
export const amInverseGraphsLabs:Record<AmInverseGraphsModel,Activity>={
  amMirrorPair:{
    title:"Place the reflected point",fields:[field("Original x",-4,4),field("Original y",-4,4),field("Trial grid point",0,80),view],
    guide:["Tap a grid point or use the arrow buttons to place your prediction.",
      "Check the reflected point and its midpoint. Follow the guide from the original point across the diagonal.",
      "Try a point on y = x. What happens to it under reflection?"],
    result:v=>mirrorTrial("amMirrorPair",v).report
  },
  amMirrorSegment:{
    title:"Exchange a segment and its endpoints",fields:[field("Segment card",0,3),field("Endpoint card",0,3),["Point number",0,4,.5],...controls],
    guide:["Follow the solid segment from one endpoint to the other. The diagonal is the mirror.",
      "Show both graphs. Read the interval covered by the new inputs. Change the open endpoints.",
      "Drag horizontally on the original or vertically in the inverse-only view."],
    result:v=>mirrorTrial("amMirrorSegment",v).report
  },
  amMirrorArc:{
    title:"Fold the paper across the diagonal",fields:[field("Vertex x",-1,1),field("Vertex y",-1,1),field("Left branch",0,1),
      field("Open downwards",0,1),step,...controls],
    guide:["Predict the reflected vertex. Select two further points by dragging along the horizontal scale.",
      "Switch branches. Compare the two dashed inverse graphs as you change sides.",
      "In the inverse-only view drag vertically to follow the original inputs."],
    result:v=>mirrorTrial("amMirrorArc",v).report
  },
  amMirrorWave:{
    title:"Reverse a half-turn",fields:[field("Wave interval",0,3),field("Angle step",0,6),...controls],
    guide:["Each step changes the original angle by one sixth of a half-turn. Axis units are equal.",
      "Reflect a peak, a zero and a point at half height. Read the input range on the dashed curve.",
      "Try another interval and compare the returned angles. Drag vertically in the inverse-only view."],
    result:v=>mirrorTrial("amMirrorWave",v).report
  },
  amFixedLine:{
    title:"Find points that stay fixed",fields:[field("Slope card",0,3),field("Intercept",-2,2),field("Original input",-2,2),...controls],
    guide:["Find where the solid line meets the diagonal. A point with equal coordinates cannot move.",
      "Try a line parallel to the diagonal, then set its intercept to zero.",
      "Try gradient −1. Compare a point shared by both graphs with one that actually stays fixed."],
    result:v=>mirrorTrial("amFixedLine",v).report
  }
};
export const isAmInverseGraphsModel=(key:string):key is AmInverseGraphsModel=>Object.hasOwn(amInverseGraphsLabs,key);
