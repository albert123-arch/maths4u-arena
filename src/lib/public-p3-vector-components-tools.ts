import type {Activity} from "./public-activities";
import {col,from,length3,midpoint,origin as O,plus,point,times,type Scene,type V} from "./public-p3-space";

export type P3ComponentsModel="p3BasisSteps"|"p3PositionDifference"|"p3SideSum"|"p3DirectionLength"|"p3HalfSegment";

export function componentTrial(model:P3ComponentsModel,values:number[]){
  const [turn,i,j,view]=values;
  let scene:Scene,formula:string,title:string,hint:string,report:string,caption:string,answer:V;
  if(model==="p3BasisSteps"){
    const a:V=[3,0,0],b:V=[3,i?-2:2,0],p:V=[3,b[1],j?-4:4];
    answer=p;
    scene={points:[["O",O],["P",p]],segments:[[O,a,"second"],[a,b,"second"],[b,p,"second"],[O,p,"arrow"],[O,b,"guide"]]};
    formula="\\overrightarrow{OP}=3\\mathbf i"+(i?"-":"+")+"2\\mathbf j"+(j?"-":"+")+"4\\mathbf k";
    title="Move along the axes";hint="The three shorter moves follow x, then y, then z. Read their signs from the axis directions. The single arrow reaches the same point.";
    caption="P = "+point(p);report="Position vector OP has components "+point(p)+".";
  }else if(model==="p3PositionDifference"){
    const a:V=i?[2,2,1]:[1,-2,1],b:V=plus(a,[3,2,-2]);
    const start=j?b:a,end=j?a:b;
    answer=from(start,end);
    scene={points:[["O",O],["A",a],["B",b]],segments:[[O,a,"guide"],[O,b,"guide"],[start,end,"arrow"]]};
    formula="A"+point(a)+",\\quad B"+point(b);
    title="Slide a displacement";hint="Add the same translation to both position vectors. Their difference stays fixed. Reversing the order negates every component.";
    caption=(j?"B to A":"A to B")+" · "+point(answer);report="Displacement "+caption+".";
  }else if(model==="p3SideSum"){
    const a:V=[3,0,1],c:V=[0,i?-3:3,2],b=plus(a,c);
    answer=j?from(a,c):b;
    scene={points:[["O",O],["A",a],["B",b],["C",c]],faces:[[O,a,b,c]],segments:[
      [O,a,"second"],[O,c,"second"],[c,b,"guide"],[a,b,"guide"],[j?a:O,j?c:b,"arrow"]]};
    formula="\\mathbf a="+col(a)+",\\quad\\mathbf c="+col(c);
    title="Compare the diagonals";hint="A route from O to B uses both adjacent sides. From A to C go back to O and then along OC. These routes give a sum and a difference.";
    caption=(j?"A to C":"O to B")+" · "+point(answer);report="Diagonal "+caption+".";
  }else if(model==="p3DirectionLength"){
    const d:V=i?[2,3,-6]:[2,-1,2],size=Math.round(length3(d));
    answer=times((j?-1:1)/size,d);
    scene={points:[["O",O],["D",d],["U",answer]],segments:[[O,d,"arrow"],[O,answer,"second"]]};
    formula="\\overrightarrow{OD}="+col(d)+",\\quad\\overrightarrow{OU}="+(j?"-":"")+"\\frac1{"+size+"}"+col(d);
    title="Make a vector of length one";hint="Divide every component by the same positive length. Reversing the unit arrow changes its signs and preserves its length.";
    caption="OD = "+size+" units, OU = 1 unit";report="Original length "+size+". Unit vector "+point(answer)+" to at most four decimal places.";
  }else{
    const a:V=i?[2,1,-2]:[-2,1,0],b:V=j?[3,-2,5]:[4,3,4];
    answer=midpoint(a,b);
    scene={points:[["O",O],["A",a],["M",answer],["B",b]],segments:[
      [O,a,"guide"],[O,b,"guide"],[O,answer,"guide"],[a,answer,"arrow"],[answer,b,"second"]]};
    formula="A"+point(a)+",\\quad B"+point(b);
    title="Meet halfway in space";hint="Average corresponding coordinates. The two arrows along the segment have the same direction and length, even if the view is tilted.";
    caption="M = "+point(answer);report="Midpoint "+caption+". AM and MB both have components "+point(from(a,answer))+".";
  }
  return {turn,i,j,view,scene,formula,title,hint,caption,answer,report};
}
function lab(model:P3ComponentsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>componentTrial(model,v).report};
}
export const p3ComponentsLabs:Record<P3ComponentsModel,Activity>={
  p3BasisSteps:lab("p3BasisSteps","Build a position vector","Reverse y","Reverse z",[
    "Follow three axis steps.","Reverse a component.","Turn the drawing and compare the endpoint with the column."
  ]),
  p3PositionDifference:lab("p3PositionDifference","Move both ends","Translate pair","Reverse arrow",[
    "Compute finish minus start.","Translate both points.","Reverse the arrow and predict all three signs."
  ]),
  p3SideSum:lab("p3SideSum","Trace a parallelogram","Reverse y","Use AC",[
    "Read the two side vectors from O.","Predict the position of B.","Switch diagonals and describe a route through O."
  ]),
  p3DirectionLength:lab("p3DirectionLength","Normalise a direction","Longer vector","Opposite unit",[
    "Find the length of OD.","Compare the short arrow with OD.","Reverse the unit vector and verify its length."
  ]),
  p3HalfSegment:lab("p3HalfSegment","Find the midpoint in space","Move A","Move B",[
    "Predict M from A and B.","Move just one endpoint.","Check how far M moves in each direction."
  ])
};
export const isP3ComponentsModel=(key:string):key is P3ComponentsModel=>Object.hasOwn(p3ComponentsLabs,key);
