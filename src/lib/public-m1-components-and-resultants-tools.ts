import type {Activity} from "./public-activities";

export type M1ForceComponentsModel="m1Reference"|"m1Signs"|"m1Net"|"m1Triangle"|"m1Equilibrant";
const deg=Math.PI/180,N="\\,\\mathrm N";
const clean=(v:number)=>Math.abs(v)<1e-9?0:v;
const show=(v:number)=>Number(v.toFixed(2));
export function componentTrial(model:M1ForceComponentsModel,values:number[]){
  const [probe,i,j,view]=values,ref=model==="m1Reference",signs=model==="m1Signs",
    net=model==="m1Net",triangle=model==="m1Triangle",restore=model==="m1Equilibrant";
  const a=probe*(triangle?20:10),angle=triangle?(j?-a:a):ref?(i?90-a:a):(i?180-a:a)*(j?-1:1);
  const P=triangle?30:signs?40:j?50:25,Q=i?30:20;
  const horiz=net||restore,force=triangle?Q:P;
  const x=clean(horiz?(probe-4)*10:(triangle?P:0)+force*Math.cos(angle*deg));
  const y=clean(horiz?(net&&j?0:i?-30:30):force*Math.sin(angle*deg));
  const magnitude=Math.hypot(x,y),direction=magnitude?((Math.atan2(y,x)/deg+360)%360):null;
  const bx=restore&&j?-x:0,by=restore&&j?-y:0;
  const title=ref?"Change the reference axis":signs?"Keep the correct signs":net?"Combine two components":
    triangle?"Place the arrows head to tail":"Cancel both components";
  const formula=horiz?"H="+x+N+",\\quad V="+y+N:triangle?
    "P=30"+N+",\\quad Q="+Q+N+",\\quad\\theta="+angle+"^\\circ":
    "P="+P+N+",\\quad\\theta="+a+"^\\circ";
  const components="H = "+show(x)+" N, V = "+show(y)+" N";
  const bearing=direction===null?"No direction":show(direction)+"°";
  const caption=restore&&j?"Balance H = "+bx+" N, V = "+by+" N":horiz||triangle?
    "Resultant "+show(magnitude)+" N · "+bearing:components;
  const report=components+". Magnitude = "+show(magnitude)+" N. "+(direction===null?"No direction.":
    "Direction = "+bearing+" anticlockwise from the right.")+
    (restore&&j?" Balance H = "+bx+" N, V = "+by+" N. Total = 0 N.":"");
  const hint=ref?"The projection on the reference axis uses cosine. At the same stated angle, changing the reference interchanges the two components.":
    signs?"Choose left or right and up or down before using the acute angle. A component on an axis can become zero.":
    net?"Use the signs for the quadrant. If both totals vanish there is no unique direction.":
    triangle?"The arrow from the first tail to the final tip is the resultant. For parallel forces the arrows are separated vertically for clarity.":
    "The balancing force must cancel the horizontal and vertical totals separately. Its direction differs from that of a non-zero resultant by a half turn.";
  const guide=ref?"Measure the angle from the "+(i?"vertical":"horizontal")+". Drag to see the horizontal (H) and vertical (V) projections.":
    signs?"Vary the angle to the horizontal. Reflect the force in either axis.":
    net?"Drag to change H in newtons. Vary V and check the direction of the resultant R.":
    triangle?"P points right. Turn Q about the tip of P. R joins the start and finish. Collinear arrows are offset for clarity.":
    "Drag to change H in newtons. Add the balancing force B to the original resultant R.";
  return {probe,i,j,view,ref,signs,net,triangle,restore,horiz,P,Q,a,angle,x,y,bx,by,magnitude,direction,
    title,formula,caption,report,hint,guide};
}
function lab(model:M1ForceComponentsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  const horiz=model==="m1Net"||model==="m1Equilibrant";
  return {title,fields:[[horiz?"Horizontal step":"Angle step",0,horiz?8:9,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>componentTrial(model,v).report};
}
export const m1ForceComponentsLabs:Record<M1ForceComponentsModel,Activity>={
  m1Reference:lab("m1Reference","Choose the reference axis","From vertical","Double force",[
    "Choose an angle from the horizontal.","Use the same angle from the vertical.","Double the force and compare both projections."
  ]),
  m1Signs:lab("m1Signs","Assign signs to components","Left","Down",[
    "Reflect the force left.","Send it downwards.","Move the angle to a right angle and check the horizontal part."
  ]),
  m1Net:lab("m1Net","Reconstruct the resultant","Down","Zero vertical",[
    "Move through positive and negative H.","Set V to zero.","Cancel H as well and test the resulting direction."
  ]),
  m1Triangle:lab("m1Triangle","Combine two pulls","Equal pulls","Clockwise",[
    "Choose the angle between the pulls.","Compare clockwise and anticlockwise turns.","Try two equal pulls in opposite directions."
  ]),
  m1Equilibrant:lab("m1Equilibrant","Balance a resultant","Down","Add balance",[
    "Predict the two opposite components.","Add the balancing force.","Reflect the original force and check both sums."
  ])
};
export const isM1ForceComponentsModel=(key:string):key is M1ForceComponentsModel=>Object.hasOwn(m1ForceComponentsLabs,key);
