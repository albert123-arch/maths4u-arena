import type {Activity} from "./public-activities";
import {ratio,type Coordinate} from "./public-p1-straights-tools";

export type P1DistancesModel="p1LengthSquare"|"p1BisectPoint"|"p1RecoverEnd"|"p1FixedLength"|"p1EqualPath"|"p1DiameterCheck";
type Segment=[Coordinate,Coordinate];
const anchors:Coordinate[]=[[-3,1],[1,-2],[0,0],[2,3],[1,4]];
const sites:Segment[]=[[[-4,2],[2,2]],[[-3,1],[1,3]],[[-1,-2],[3,2]],[[2,-3],[2,5]]];
const diameters:Segment[]=[[[-3,-1],[3,5]],[[-4,1],[4,1]],[[0,0],[5,3]],[[1,-2],[5,4]]];
export const length2=([x,y]:Coordinate,[u,v]:Coordinate)=>(x-u)**2+(y-v)**2;
export const between=([x,y]:Coordinate,[u,v]:Coordinate):Coordinate=>[(x+u)/2,(y+v)/2];
const show=(p:Coordinate)=>"("+p.join(", ")+")";
export function rootForm(n:number){
  if(n===0)return "0";
  let a=1;
  for(let k=2;k*k<=n;k++)if(n%(k*k)===0)a=k;
  return n===a*a?String(a):(a===1?"":String(a))+"\\sqrt{"+n/(a*a)+"}";
}

export function distanceTrial(model:P1DistancesModel,[step,i,j,view]:number[]){
  const input:Coordinate=[step,j];
  const fixed=model==="p1FixedLength",equal=model==="p1EqualPath",circle=model==="p1DiameterCheck";
  const reverse=model==="p1RecoverEnd",mid=model==="p1BisectPoint";
  const a=fixed?[1,-1] as Coordinate:equal?sites[i-1][0]:circle?diameters[i-1][0]:anchors[i-1];
  const b:Coordinate=equal?sites[i-1][1]:circle?diameters[i-1][1]:reverse?[2*step-a[0],2*j-a[1]]:input;
  const m=between(a,b),dx=b[0]-a[0],dy=b[1]-a[1],square=length2(a,b);
  const pa=length2(input,a),pb=length2(input,b),pm=length2(input,m);
  const rad2=circle?square/4:fixed?i*i:0;
  const centre=circle?m:a;
  const span=Math.max(6,...[...a,...b].map(Math.abs),Math.ceil(Math.max(...centre.map(Math.abs))+Math.sqrt(rad2)));
  const left=i*i-(j+1)**2;
  const targets=fixed&&left>=0?(left===0?[1]:[1-Math.sqrt(left),1+Math.sqrt(left)]):[];
  const pos=pm===rad2?"On the circle":pm<rad2?"Inside":"Outside";
  const right=circle&&pm===rad2&&pa>0&&pb>0;
  const names="A "+show(a)+" · B "+show(b);
  let title=names,caption="",tex="",report="",hint="";
  if(fixed){
    title="A "+show(a)+" · distance "+i;
    caption="Trial point B "+show(b);
    tex="(x-1)^2="+left;
    report=targets.length+" possible "+(targets.length===1?"point":"points")+". Trial distance squared: "+square+". "+(square===i*i?"Exact match.":"Try a different point.");
    hint="The vertical gap uses part of the squared distance. The sign of the remainder decides how many points exist on this horizontal line.";
  }else if(equal){
    caption="Test P "+show(input);
    tex="PA^2="+pa+",\\quad PB^2="+pb;
    report=pa===pb?"Equal distances. P is on the perpendicular bisector.":(pa<pb?"A":"B")+" is nearer. Squared distances differ by "+Math.abs(pa-pb)+".";
    hint="Compare the two squared distances. Follow the dashed line through the midpoint and check a second point.";
  }else if(circle){
    caption="Test P "+show(input);
    tex="MP^2="+ratio(4*pm,4)+",\\quad r^2="+ratio(square,4);
    report="Centre "+show(m)+". "+pos+". "+(right?"Angle APB is 90°.":!pa||!pb?"P is an endpoint.":"Compare MP with the radius.");
    hint="The centre M bisects AB. A different point P on this circle gives a right angle at P.";
  }else if(reverse){
    title="A "+show(a)+" · M "+show(m);caption="Recovered B "+show(b);
    tex="B=("+b[0]+","+b[1]+")";
    report="B "+show(b)+". Each half has squared length "+length2(a,m)+".";
    hint="Travel from A to M. Make exactly the same horizontal and vertical changes again to reach B.";
  }else if(mid){
    caption="Midpoint M "+show(m);
    tex="AM^2=MB^2="+ratio(square,4);
    report="Midpoint "+show(m)+". Equal halves, each with squared length "+ratio(square,4)+".";
    hint="Average the two x-coordinates and then the two y-coordinates. Check the two displacements from A to M and M to B.";
  }else{
    caption="Run "+dx+" · rise "+dy;
    tex="AB^2="+square+",\\quad AB="+rootForm(square);
    report="Squared length "+square+". "+(dx?"Gradient "+ratio(dy,dx)+".":dy?"Vertical segment.":"Coincident endpoints.");
    hint="The signs matter for direction. Squaring each change gives the same distance whichever way you travel.";
  }
  return {a,b,m,input,dx,dy,square,pa,pb,pm,rad2,span,targets,centre,right,step,i,j,view,fixed,mid,reverse,equal,circle,title,caption,tex,hint,report};
}
function lab(model:P1DistancesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>distanceTrial(model,v).report};
}
export const p1DistancesLabs:Record<P1DistancesModel,Activity>={
  p1LengthSquare:lab("p1LengthSquare","Measure a directed move",[["B x",-5,5,1],["Anchor",1,4,1],["B y",-5,5,1]],[
    "Predict the run, rise and gradient.","Move B across the vertical through A.","Explain why crossing this line changes a sign but keeps a non-negative distance."
  ]),
  p1BisectPoint:lab("p1BisectPoint","Track a midpoint",[["B x",-5,5,1],["Anchor",1,4,1],["B y",-5,5,1]],[
    "Predict the midpoint before moving B.","Slide B by two units and follow M.","Compare the two squared half-lengths."
  ]),
  p1RecoverEnd:lab("p1RecoverEnd","Reflect an endpoint in a midpoint",[["M x",-3,3,1],["Anchor",1,5,1],["M y",-3,3,1]],[
    "Keep A fixed and set the desired midpoint.","Move M one unit and track the recovered endpoint.","Explain the factor of two."
  ]),
  p1FixedLength:lab("p1FixedLength","Fix the distance and one coordinate",[["B x",-5,6,1],["Radius",1,5,1],["B y",-5,4,1]],[
    "The dotted horizontal line fixes the height of B.","Change its height to find zero, one or two intersections.","Check whether a whole-number trial point can reach each intersection."
  ]),
  p1EqualPath:lab("p1EqualPath","Compare distances to two sites",[["P x",-5,5,1],["Sites",1,4,1],["P y",-5,5,1]],[
    "Predict which site is closer to P.","Compare squared distances, then place P on the dashed line.","Find two different points that are equally far from A and B."
  ]),
  p1DiameterCheck:lab("p1DiameterCheck","Test a point against a diameter",[["P x",-5,5,1],["Diameter",1,4,1],["P y",-5,5,1]],[
    "Locate the centre from the endpoints.","Move P onto the circle and check its squared distance from M.","Compare the angle at P with the case when P coincides with A."
  ])
};
export const isP1DistancesModel=(key:string):key is P1DistancesModel=>Object.hasOwn(p1DistancesLabs,key);
