import type {Activity} from "./public-activities";
import {lineForms,standardLine,type Coordinate} from "./public-p1-straights-tools";
import {length2} from "./public-p1-distances-tools";

export type P1CirclesModel="p1CircleShift"|"p1CircleProbe"|"p1CircleExpand"|"p1CircleRecover"|"p1CircleLocate"|"p1CircleTangent";
const probes:[Coordinate,number][]=[[[1,-1],25],[[-2,2],13],[[0,0],20],[[3,1],10]];
const chords:[Coordinate,Coordinate][]=[[[-3,1],[5,1]],[[-2,-1],[2,3]],[[1,-4],[1,2]]];
const origins:Coordinate[]=[[-2,1],[3,-2],[0,0],[1,2]];
const offsets:Coordinate[]=[[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]];
const signed=(n:number)=>n===0?"":n>0?"+"+n:String(n);
const shift=(v:string,n:number)=>n?"("+v+signed(-n)+")^2":v+"^2";
const linear=(n:number,v:string)=>!n?"":(n===1?"+":n===-1?"-":signed(n))+v;
const show=(p:Coordinate)=>"("+p.join(", ")+")";
export function circleForms([a,b]:Coordinate,r2:number){
  const c=a*a+b*b-r2;
  return {c,standard:shift("x",a)+"+"+shift("y",b)+"="+r2,
    expanded:"x^2+y^2"+linear(-2*a,"x")+linear(-2*b,"y")+signed(c)+"=0"};
}
const position=(distance:number,r2:number)=>distance===r2?"On the circle":distance<r2?"Inside":"Outside";

export function circleTrial(model:P1CirclesModel,[step,i,j,view]:number[]){
  const probe=model==="p1CircleProbe",expand=model==="p1CircleExpand",recover=model==="p1CircleRecover";
  const locate=model==="p1CircleLocate",touch=model==="p1CircleTangent";
  let centre:Coordinate=[step,i],r2=j*j,point:Coordinate=[step+j,i];
  let title="Translate a circle",hint="Move the centre. Read the signs inside both brackets and compare the radius with its square.";
  const chord=locate?chords[i-1]:null;
  if(probe){
    [centre,r2]=probes[i-1];point=[step,j];
    title="Test a point";hint="Compare the squared distance from the centre with the squared radius. On the circle, reflect the point in the centre to complete a diameter.";
  }else if(expand){
    point=[0,0];title="Expand both squares";
    hint="The constant on the left is the squared distance from the origin to the centre minus the squared radius. Try making the constant zero.";
  }else if(recover){
    centre=[-i||0,-j||0];r2=i*i+j*j-step;point=centre;
    title="Recover the circle";
    hint="Half each linear coefficient gives g or f. Complete both squares and check the sign of the right-hand side.";
  }else if(chord){
    centre=i===1?[1+j,step]:i===2?[step,1-step+j]:[step,-1+j];
    point=chord[1];r2=length2(centre,chord[0]);
    title="A "+show(chord[0])+" · B "+show(chord[1]);
    hint="The circle always passes through A. Set the offset to zero, move the centre along the bisector and compare the two radii. Then disturb the offset.";
  }else if(touch){
    centre=origins[i-1];
    const [u,v]=offsets[step];point=[centre[0]+u*j,centre[1]+v*j];r2=25*j*j;
    title="Turn the radius at T";hint="The tangent goes through the point of contact and is perpendicular to the radius. Try the four axis directions.";
  }
  const [a,b]=centre,[x,y]=point,dx=x-a,dy=y-b,distance=length2(centre,point);
  const opposite:Coordinate|null=probe&&distance===r2?[2*a-x,2*b-y]:null;
  const line=touch?standardLine(dx,dy,-dx*x-dy*y):null;
  const tangent=line?lineForms(line,point).general:"";
  const {standard,expanded,c}=circleForms(centre,r2);
  const kind=r2<0?"No real points":r2===0?"One point":"Circle";
  const caption=recover?"Constant = "+step:probe?"P "+show(point):touch?"T "+show(point):"C "+show(centre);
  const base=r2>0?"Centre "+show(centre)+". Squared radius "+r2+".":kind+". Minimum of left side: "+(-r2)+".";
  const report=probe?"CP² = "+distance+". "+position(distance,r2)+"."+(opposite?" Opposite point "+show(opposite)+".":""):
    locate?"CA² = "+r2+". CB² = "+distance+". "+(r2===distance?"Both points lie on the circle.":"B lies "+position(distance,r2).toLowerCase()+"."):
    touch?"Centre "+show(centre)+". Tangent: "+tangent+".":
    expand?"Constant "+c+". Origin: "+position(distance,r2)+".":
    recover?base:base+" Horizontal range "+(a-j)+" to "+(a+j)+".";
  const span=Math.max(6,Math.ceil(Math.max(Math.abs(a),Math.abs(b))+Math.sqrt(Math.max(0,r2))),Math.abs(x),Math.abs(y));
  return {step,i,j,view,probe,expand,recover,locate,touch,centre,point,opposite,chord,line,tangent,dx,dy,r2,distance,
    title,caption,hint,span,kind,standard,expanded,c,report};
}

function lab(model:P1CirclesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>circleTrial(model,v).report};
}
const dimensions:Activity["fields"]=[["Centre x",-4,4,1],["Centre y",-4,4,1],["Radius",1,5,1]];
export const p1CirclesLabs:Record<P1CirclesModel,Activity>={
  p1CircleShift:lab("p1CircleShift","Move the centre and change the radius",dimensions,[
    "Move the centre through the y-axis.","Track the sign in the x bracket.","Change the radius and predict both horizontal extremes."
  ]),
  p1CircleProbe:lab("p1CircleProbe","Find a diameter from one endpoint",[["P x",-6,6,1],["Circle",1,4,1],["P y",-6,6,1]],[
    "Move P along a horizontal line.","Find a position where the distance equals the radius.","Check the point opposite P using the midpoint."
  ]),
  p1CircleExpand:lab("p1CircleExpand","Track the expanded constant",dimensions,[
    "Predict the signs of the two linear coefficients.","Compare the distance to the origin with the radius.","Find a circle through the origin and check its constant."
  ]),
  p1CircleRecover:lab("p1CircleRecover","Complete both squares",[["Constant",-10,15,1],["g",-3,3,1],["f",-3,3,1]],[
    "Set g and f in the expanded equation.","Increase the constant by one at a time.","Find the boundary between a circle, one point and no real points."
  ]),
  p1CircleLocate:lab("p1CircleLocate","Locate the centre from a chord",[["Position",-4,4,1],["Chord",1,3,1],["Offset",-2,2,1]],[
    "Set the offset to zero.","Trace possible centres of circles through A and B.","Change the offset. Which distance is now greater?"
  ]),
  p1CircleTangent:lab("p1CircleTangent","Trace a tangent around a circle",[["Contact",0,11,1],["Centre",1,4,1],["Scale",1,2,1]],[
    "Move T around the circle.","Watch the right angle between radius and tangent.","Find a vertical tangent and check its equation."
  ])
};
export const isP1CirclesModel=(key:string):key is P1CirclesModel=>Object.hasOwn(p1CirclesLabs,key);
