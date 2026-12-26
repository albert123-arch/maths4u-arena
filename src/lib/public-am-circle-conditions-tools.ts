import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmCircleConditionsModel="amPinAndPoint"|"amDiameterEnds"|"amBisectPair"|"amPossibleCentres"|"amCircumcircle";
type Point=[number,number];
export const anchors:Point[]=[[2,-3],[-4,1],[0,-2],[3,4],[-2,-1],[1,1],[0,0]];
export const chords:[Point,Point][]=[
  [[-3,1],[3,1]],[[-2,-3],[-2,5]],[[-3,-1],[1,3]],[[0,-2],[4,0]],
  [[-1,3],[5,-3]],[[-4,2],[2,2]],[[-3,-4],[3,4]],[[1,2],[7,2]]
];
export const triples:[Point,Point,number][]=[
  [[-3,0],[3,0],0],[[-2,1],[4,1],2],[[1,-3],[1,5],5],
  [[-4,0],[0,4],4],[[-2,-1],[2,1],0],[[0,0],[4,2],2]
];
const field=(s:string,lo:number,hi:number):Limit=>[s,lo,hi,1];
const view=field("View",0,2),base=field("First point",1,anchors.length),pair=field("Chord card",1,chords.length);
const move=[field("Moving point x",-6,6),field("Moving point y",-6,6),view];
const sq=([x,y]:Point)=>x*x+y*y;
const diff=([x,y]:Point,[a,b]:Point):Point=>[x-a,y-b];
const mid=([x,y]:Point,[a,b]:Point):Point=>[(x+a)/2,(y+b)/2];
const coord=([x,y]:Point)=>"("+x+", "+y+")";
const gcd=(a:number,b:number):number=>b===0?a:gcd(b,a%b);
const label=(num:number,den:number)=>ratioLabel(den<0?-num:num,Math.abs(den));

// Twice the dot product of the centre with B−A equals |B|²−|A|².
export function centreLine(A:Point,B:Point):[number,number,number]{
  const [dx,dy]=diff(B,A);
  return [2*dx,2*dy,sq(B)-sq(A)];
}
export function throughThree(A:Point,B:Point,C:Point){
  const [u,v,w]=centreLine(A,B),[m,n,k]=centreLine(A,C),den=u*n-v*m;
  if(!den)return null;
  const ax=w*n-k*v,by=u*k-m*w;
  const centre:Point=[ax/den,by/den],num=sq([ax-A[0]*den,by-A[1]*den]);
  return {centre,r2:num/(den*den),centreText:"("+label(ax,den)+", "+label(by,den)+")",squareText:label(num,den*den)};
}
export function conditionTrial(model:AmCircleConditionsModel,values:number[]){
  const pin=model==="amPinAndPoint",diameter=model==="amDiameterEnds",slide=model==="amBisectPair";
  const possible=model==="amPossibleCentres",three=model==="amCircumcircle";
  const [index,t,h]=values,mode=values.at(-1)!;
  const [A,B]=pin||diameter?[anchors[index-1],[t,h] as Point]:three?triples[index-1]:chords[index-1];
  const C:Point=three?[triples[index-1][2],t]:[0,0];
  const midpoint=mid(A,B),[dx,dy]=diff(B,A),length2=dx*dx+dy*dy;
  const factor=gcd(Math.abs(dx),Math.abs(dy))||1;
  const offset=(k:number):Point=>[midpoint[0]-dy*k,midpoint[1]+dx*k];
  const through=three?throughThree(A,B,C):null;
  const gap=t*t-length2/4;
  let centres:Point[]=[],r2=0,note="",prompt="";
  const reason:string[]=[];
  if(pin||diameter){
    if(length2)centres=[pin?A:midpoint];
    r2=pin?length2:length2/4;
    note=pin?"O fixed · drag P horizontally":"AB is a diameter · drag B";
    prompt=pin?"What is the squared radius?":"Find the midpoint and half-length";
    if(pin)reason.push("r^2=(x_P-a)^2+(y_P-b)^2");
    else reason.push("O=\\left(\\frac{x_A+x_B}{2},\\frac{y_A+y_B}{2}\\right)","r^2=AB^2/4");
    reason.push((pin?"OP":"AB")+"^2=("+dx+")^2+("+dy+")^2");
  }else if(slide){
    centres=[offset(t/factor)];
    r2=sq(diff(A,centres[0]));
    note="Midpoint "+coord(midpoint)+" · step "+t;
    prompt="Does OA still equal OB?";
    reason.push("OA^2=OB^2","O=M+"+ (t===0?"0":"("+t+")")+"\\left("+(-dy/factor)+","+dx/factor+"\\right)");
  }else if(possible){
    const k=Math.sqrt(Math.max(0,gap)/length2);
    centres=gap>0?[offset(k),offset(-k)]:gap===0?[midpoint]:[];
    r2=t*t;
    note="Required radius "+t+" · AB is a chord";
    prompt="How many centres are possible?";
    reason.push("AM^2=AB^2/4="+length2/4,"OM^2=r^2-AM^2="+gap);
  }else{
    if(through){centres=[through.centre];r2=through.r2}
    note="C "+coord(C)+" · move C vertically";
    prompt="Do the two bisectors meet?";
    for(const P of [B,C]){
      const [u,v,w]=centreLine(A,P);
      reason.push("("+u+")a+("+v+")b="+w);
    }
  }
  const header=(pin?"O ":"A ")+coord(A)+(pin?" · P ":" · B ")+coord(B);
  const centreText=through?.centreText??(centres.length&&!possible?coord(centres[0]):"");
  const squareText=through?.squareText??String(r2);
  const summary=possible?["No centre","One centre","Two centres"][centres.length]:
    centres.length?"O "+centreText+" · r² = "+squareText:three?"Collinear points":"Coincident points";
  const report=possible?summary+". Midpoint "+coord(midpoint)+". "+(gap<0?"The chord exceeds the diameter.":
    "Squared offset from the midpoint = "+gap+"."):
    centres.length?"Centre "+centreText+". Squared radius = "+squareText+".":
    three?"The three points are collinear. No circle passes through them.":"The two points coincide. The required radius would be zero.";
  return {pin,diameter,slide,possible,three,mode,A,B,C,t,length2,midpoint,centres,r2,gap,header,note,prompt,summary,report,reason};
}

export const amCircleConditionsLabs:Record<AmCircleConditionsModel,Activity>={
  amPinAndPoint:{
    title:"A pin and a point on the rim",fields:[base,...move],
    guide:["The dark pin is the centre O. Move P horizontally or use both coordinate sliders. Follow the grid scale under the diagram.",
      "Predict the squared radius before moving P one unit. Check both coordinate differences.",
      "If the pin and point coincide, can the radius still be positive?"],
    result:v=>conditionTrial("amPinAndPoint",v).report
  },
  amDiameterEnds:{
    title:"Build a diameter",fields:[base,...move],
    guide:["The fixed dot A and the moving square B are opposite ends of a diameter. Find their midpoint O.",
      "Slide B horizontally. Compare the motion of the midpoint with that of B.",
      "How does AB squared compare with the squared radius?"],
    result:v=>conditionTrial("amDiameterEnds",v).report
  },
  amBisectPair:{
    title:"Slide the centre along a bisector",fields:[field("Chord card",1,6),field("Steps from midpoint",-4,4),view],
    guide:["The dashed line cuts chord AB at right angles through its midpoint M. The dark centre O moves along this line.",
      "Compare equal steps on opposite sides of M. Watch the radius while both points stay on the circle.",
      "Why does the smallest radius occur at the midpoint?"],
    result:v=>conditionTrial("amBisectPair",v).report
  },
  amPossibleCentres:{
    title:"Count centres for a fixed radius",fields:[pair,field("Radius",1,8),view],
    guide:["Each dotted circle shows possible centres at the required distance from one end of AB. Their intersections satisfy both conditions.",
      "Increase the radius from 1. Watch for a first meeting, then two possible circles.",
      "What must be true about AB if there is exactly one centre?"],
    result:v=>conditionTrial("amPossibleCentres",v).report
  },
  amCircumcircle:{
    title:"Meet two perpendicular bisectors",fields:[field("Triangle card",1,triples.length),field("Height coordinate of C",-5,6),view],
    guide:["A and B stay fixed. The triangular marker C moves up or down. The dashed lines bisect AB and AC at right angles.",
      "The centre O has coordinates (a, b). Compare the equal-distance equations for AB and AC.",
      "Test card 6 at height 1. Why can no finite radius work?"],
    result:v=>conditionTrial("amCircumcircle",v).report
  }
};
export const isAmCircleConditionsModel=(key:string):key is AmCircleConditionsModel=>Object.hasOwn(amCircleConditionsLabs,key);
