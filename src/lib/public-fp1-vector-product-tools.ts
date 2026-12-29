import type {Activity} from "./public-activities";
import {cross} from "./public-fp1-space";
import {origin as O,plus,times,length3,point,display as f,type V,type Scene} from "./public-p3-space";

export type FP1VectorProductModel="fp1CrossOrder"|"fp1CrossComponents"|"fp1UnitNormal"|"fp1ShearArea"|"fp1VanishingArea";
export function productTrial(model:FP1VectorProductModel,values:number[]){
  const [,step,flag]=values,k=step-3,order=model==="fp1CrossOrder",parts=model==="fp1CrossComponents",
    unit=model==="fp1UnitNormal",area=model==="fp1ShearArea",collapse=model==="fp1VanishingArea";
  const p:V=unit?[1,-1,1]:O;
  const a:V=order?[1,0,0]:parts?[1,2,-1]:unit?[1,1,0]:area?[3,0,0]:[2,0,0];
  const b:V=order?[0,1,k]:parts?[2,k,flag?-1:1]:unit?[k,0,2]:area?[k,3,4]:[1,k,flag?k:0];
  const reverse=!!flag&&(unit||order),normal=reverse?cross(b,a):cross(a,b),size=length3(normal);
  const triangle=area&&!!flag,measure=triangle?size/2:size;
  const arrow=size?times(1/size,normal):O;
  const A=plus(p,a),B=plus(p,b),C=plus(A,b),N=plus(p,arrow);
  const scene:Scene={
    points:[[unit?"P":"O",p],["A",A],["B",B]],
    segments:[[p,A,"arrow"],[p,B,"arrow"]],
    faces:size?[triangle?[p,A,B]:[p,A,C,B]]:[]
  };
  if(size){
    if(triangle)scene.segments.push([A,B,"edge"]);
    else scene.segments.push([A,C,"edge"],[B,C,"edge"]);
    if(!area){
      scene.points.push(["N",N]);
      scene.segments.push([p,N,"second"]);
    }
  }
  const symbol=reverse?"\\mathbf b\\times\\mathbf a":"\\mathbf a\\times\\mathbf b";
  const title=order?"Order and direction":parts?"Components of a product":unit?"Unit normal at P":area?"Base and height":"The parallel case";
  const caption=area?"Shear = "+k+" · "+(triangle?"triangle":"parallelogram"):"k = "+k+" · b = "+point(b);
  const formula=area||collapse?"A="+(triangle?"\\tfrac12":"")+"|"+symbol+"|":
    unit?"\\widehat{\\mathbf n}=\\frac{"+symbol+"}{|"+symbol+"|}":"\\mathbf n="+symbol;
  const guide=(unit?"P = "+point(p)+". The vectors from P to A and B":"The vectors from O to A and B")+
    " are a = "+point(a)+" and b = "+point(b)+". "+
    (area?"The first component of b sets the shear. The other two fix the perpendicular height.":
      size?"The arrow to N shows one unit in the direction of "+(reverse?"b × a.":"a × b."):"The two vectors lie along a single line. Can the product give a direction?");
  const report=area?"Area = "+f(measure)+" square units. Height = 5.":
    unit?"Unit normal = "+point(arrow)+". Length of product = "+f(size)+".":
    "Product = "+point(normal)+". "+(collapse?"Area = "+f(size)+(size?".":". No unique normal."):"Magnitude = "+f(size)+".");
  const hint=order?"Curl the fingers of your right hand from the first vector towards the second. Your thumb points along their vector product.":
    parts?"The middle component is the third times the first minus the first times the third. Check both scalar products with the result.":
    unit?"Divide the product by its positive magnitude. Components are shown to at most four decimal places.":
    area?"The displacement of B along OA changes neither the base nor the height.":
    "A zero product gives zero area. Across the collapse the order of the two sides stays fixed while the normal reverses.";
  return {p,a,b,reverse,normal,size,arrow,measure,triangle,scene,title,formula,guide,caption,hint,report};
}
function lab(key:FP1VectorProductModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,0,6,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>productTrial(key,v).report};
}
export const fp1VectorProductLabs:Record<FP1VectorProductModel,Activity>={
  fp1CrossOrder:lab("fp1CrossOrder","Apply the right-hand rule","tilt","Reverse order",[
    "Start with the x and y unit vectors.","Predict the side of the plane for the product.","Reverse the order and compare the arrows."
  ]),
  fp1CrossComponents:lab("fp1CrossComponents","Build three components","parameter","Reverse z of B",[
    "Expand the vector product in order.","Change the second component of b.","Check which component of the product stays fixed."
  ]),
  fp1UnitNormal:lab("fp1UnitNormal","Choose a unit normal","offset","Choose other side",[
    "Form the two sides from P.","Predict a normal on the chosen side.","Turn the scene and verify its length."
  ]),
  fp1ShearArea:lab("fp1ShearArea","Slide the top edge","shear","Use triangle",[
    "Read the base length.","Slide B parallel to the base.","Compare the two shaded areas."
  ]),
  fp1VanishingArea:lab("fp1VanishingArea","Collapse a parallelogram","height","Tilt out of xy-plane",[
    "Pass through zero height.","Track the direction of the normal.","Tilt the family of shapes and compare areas."
  ])
};
export const isFP1VectorProductModel=(key:string):key is FP1VectorProductModel=>Object.hasOwn(fp1VectorProductLabs,key);
