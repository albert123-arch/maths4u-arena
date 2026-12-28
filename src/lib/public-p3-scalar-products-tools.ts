import type {Activity} from "./public-activities";
import {col,display,dot,length3,origin as O,plus,point,times,type Scene,type V} from "./public-p3-space";

export type P3ScalarProductsModel="p3ComponentPairs"|"p3ArrowAngle"|"p3SmallerAngle"|"p3NormalCheck"|"p3SignedComponent";

export function scalarTrial(model:P3ScalarProductsModel,values:number[]){
  const [turn,i,j,view]=values,pairs=model==="p3ComponentPairs",arrows=model==="p3ArrowAngle",
    lines=model==="p3SmallerAngle",normal=model==="p3NormalCheck",component=model==="p3SignedComponent";
  const a:V=pairs?[2,-1,3]:arrows||lines?[1,1,0]:normal?[2,1,0]:[2,1,3];
  const initial:V=pairs?[1,4,2]:arrows||lines?[1,0,1]:normal?[1,i?-1:-2,0]:[3,4,0];
  const b=normal?initial:times((i?-1:1)*(j?2:1),initial);
  const product=dot(a,b),la=length3(a),lb=length3(b),cos=product/(la*lb);
  const angle=Math.acos(cos)*180/Math.PI,acute=Math.acos(Math.abs(cos))*180/Math.PI;
  const signed=product/lb,h=times(product/dot(b,b),b);
  const start:V=normal&&j?[0,0,2]:O,tip=plus(start,b);
  const scene:Scene={points:[["O",O],["A",a],["B",tip]],segments:[]};
  if(lines||normal||component){
    if(!component)scene.segments.push([times(-1.3,a),times(1.3,a),"edge"]);
    scene.segments.push([plus(start,times(-1.2,b)),plus(start,times(1.2,b)),"edge"]);
  }
  if(normal&&j)scene.points.push(["S",start]);
  if(component){
    scene.points.push(["H",h]);
    scene.segments.push([a,h,"guide"]);
  }
  if(arrows||lines||normal&&!j){
    const rad=(lines?acute:angle)*Math.PI/180,r=.55*Math.min(la,lb);
    const sector=Array.from({length:21},(_,n)=>{
      const t=rad*n/20;
      return plus(times(r*Math.sin(rad-t)/(la*Math.sin(rad)),a),
        times((lines&&cos<0?-1:1)*r*Math.sin(t)/(lb*Math.sin(rad)),b));
    });
    scene.faces=[[O,...sector]];
    for(let k=1;k<sector.length;k++)scene.segments.push([sector[k-1],sector[k],"edge"]);
  }
  scene.segments.push([O,a,"arrow"],[start,tip,"second"]);
  const formula="\\mathbf a="+col(a)+",\\quad\\mathbf b="+col(b);
  const title=pairs?"Match the components":arrows?"Measure the arrow angle":lines?"Take the smaller line angle":
    normal?"Do the lines meet?":"Project onto a direction";
  const caption=pairs?"Scalar product = "+product:normal?j?"Different heights":product?"Oblique intersection":"Right angle":
    component?"Signed component = "+display(signed):(lines?"Line":"Vector")+" angle = "+display(lines?acute:angle)+"°";
  const hint=pairs?"Multiply corresponding coordinates and add. Reversing one arrow negates the product. Doubling one arrow doubles it.":
    arrows?"Both arrows start at O. Reversing one direction changes the sign of the cosine and exchanges the angle with its supplement.":
    lines?"The shaded angle uses the closer pair of rays. Reversing one direction changes the vector angle but leaves both full lines unchanged.":
    normal?"A zero scalar product makes the directions perpendicular. With different constant heights the lines have no common point. When raised, the second arrow starts at S.":
    "H is the perpendicular projection of A onto the line along b. Reversing b leaves H in place but changes the sign of the component.";
  const report="Dot product = "+product+". "+(normal?(product?"Directions are not perpendicular. ":"Perpendicular directions. ")+
    (j?"No common point.":"They meet at O."):component?caption+". H = "+point(h)+".":
    "Vector angle = "+display(angle)+"°. Smaller line angle = "+display(acute)+"°.");
  return {turn,i,j,view,a,b,product,angle,acute,signed,h,start,tip,title,hint,caption,report,scene,formula};
}
function lab(model:P3ScalarProductsModel,title:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[model==="p3NormalCheck"?"Change slope":"Reverse b",0,1,1],
    [model==="p3NormalCheck"?"Raise line":"Double b",0,1,1],["View",0,2,1]],guide,
    result:v=>scalarTrial(model,v).report};
}
export const p3ScalarProductsLabs:Record<P3ScalarProductsModel,Activity>={
  p3ComponentPairs:lab("p3ComponentPairs","Read a scalar product",[
    "Multiply the three pairs.","Reverse b and predict the sign.","Double b and recompute the sum."
  ]),
  p3ArrowAngle:lab("p3ArrowAngle","Compare the rays",[
    "Read the angle from the calculation.","Rotate to see why the picture can mislead.","Reverse b and compare the angles."
  ]),
  p3SmallerAngle:lab("p3SmallerAngle","Extend the arrows to lines",[
    "Read the shaded angle.","Reverse the second arrow.","Explain why the line angle stays fixed."
  ]),
  p3NormalCheck:lab("p3NormalCheck","Check a right-angle intersection",[
    "Compute the dot product.","Raise the second line.","Turn the drawing and compare heights before claiming an intersection."
  ]),
  p3SignedComponent:lab("p3SignedComponent","Use a unit direction",[
    "Locate H on the line through O and B.","Double b and compare OH.","Reverse b and check the signed component."
  ])
};
export const isP3ScalarProductsModel=(key:string):key is P3ScalarProductsModel=>Object.hasOwn(p3ScalarProductsLabs,key);
