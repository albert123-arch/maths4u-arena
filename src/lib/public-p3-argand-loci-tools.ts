import type {Activity} from "./public-activities";
import {cartesian,type Complex} from "./public-p3-complex";

export type P3ArgandLociModel="p3CXLocus"|"p3CXDisc"|"p3CXBisection"|"p3CXRay"|"p3CXRegion";

export function locusTrial(model:P3ArgandLociModel,values:number[]){
  const [probe,i,j,view]=values,circle=model==="p3CXLocus",disc=model==="p3CXDisc",
    bisect=model==="p3CXBisection",ray=model==="p3CXRay",region=model==="p3CXRegion";
  const x=probe-(ray?3:4),slope=i?-1:1;
  const y=circle?1:disc?-1:bisect?(i?-2:2):ray?1+slope*x-j:0;
  const centre:Complex=circle?[i?1:-1,1]:disc?[1,-1]:ray?[0,1]:[0,0];
  const radius=region?4:circle&&j?3:2;
  const d=(x-centre[0])**2+(y-centre[1])**2;
  const da=(x+2)**2+(y+1)**2,db=(x-2)**2+(y-1)**2;
  const onLine=y-1===slope*x;
  const distanceTest=i?d>radius**2:d<radius**2;
  const onCurve=i?d<16:d<=16,onSide=j?x>=0:x>0;
  const inside=circle?d===radius**2:disc?distanceTest||!!j&&d===radius**2:
    bisect?(j?da<db:da===db):ray?onLine&&x>0:onCurve&&onSide;
  const formula=circle?"|z-("+cartesian(centre,true)+")|="+radius:
    disc?"|z-(1-\\mathrm i)|"+(i?j?"\\ge":">":j?"\\le":"<")+"2":
    bisect?"|z+2+\\mathrm i|"+(j?"<":"=")+"|z-2-\\mathrm i|":
    ray?"\\arg(z-\\mathrm i)="+(i?"-":"")+"\\frac{\\pi}{4}":
    "|z|"+(i?"<":"\\le")+"4,\\quad\\operatorname{Re}z"+(j?"\\ge":">")+"0";
  const title=circle?"Distance from the centre":disc?"Inside or outside?":bisect?"Compare two distances":
    ray?"Test the direction":"Keep the overlap";
  const hint=circle?"A fixed positive distance gives just the circumference. Compare the squared distance with the square of the radius.":
    disc?"Use the centre to test which side is shaded. The equality sign decides whether the circumference belongs.":
    bisect?"The first fixed point is at the lower left. The dashed segments join the probe to both fixed points. Compare their squared lengths.":
    ray?"First check the line, then check its direction. The open ring has no direction from itself.":
    "Test the distance and the real part separately. At the ends of the diameter both boundary tests must pass.";
  const detail=bisect?"First distance² = "+da+", second distance² = "+db+".":
    ray?!onLine?"Off the line.":x===0?"No argument at the endpoint.":x<0?"Opposite direction.":"Correct direction.":
    region?"Modulus test "+(onCurve?"passes":"fails")+". Real part test "+(onSide?"passes":"fails")+".":
    "Distance² = "+d+". Radius² = "+radius**2+".";
  const caption="z = "+cartesian([x,y])+" · "+(inside?"Included":"Excluded");
  return {probe,i,j,view,circle,disc,bisect,ray,region,x,y,slope,centre,radius,d,da,db,inside,formula,
    title,hint,caption,report:caption+". "+detail};
}
function lab(model:P3ArgandLociModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Position",0,model==="p3CXRay"?6:8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>locusTrial(model,v).report};
}
export const p3ArgandLociLabs:Record<P3ArgandLociModel,Activity>={
  p3CXLocus:lab("p3CXLocus","Trace a circle","Move centre","Radius three",[
    "Locate the fixed point.","Drag to each end of a diameter.","Move the centre and compare the two end positions."
  ]),
  p3CXDisc:lab("p3CXDisc","Include or exclude a boundary","Exterior","Include circle",[
    "Park on the circumference.","Allow equality and watch the boundary.","Test the centre after switching to the exterior."
  ]),
  p3CXBisection:lab("p3CXBisection","Bisect a segment","Lower probe","Closer to first",[
    "Compare the two segments.","Find an equal pair at each height.","Choose the side closer to the first fixed point."
  ]),
  p3CXRay:lab("p3CXRay","Take one direction only","Downward ray","Shift probe down",[
    "Trace the line through the open ring.","Test the endpoint and the opposite direction.","Try a point just off the ray."
  ]),
  p3CXRegion:lab("p3CXRegion","Intersect two conditions","Open arc","Include axis",[
    "Place the probe at the origin.","Allow the imaginary axis.","Exclude the arc and test the rightmost point."
  ])
};
export const isP3ArgandLociModel=(key:string):key is P3ArgandLociModel=>Object.hasOwn(p3ArgandLociLabs,key);
