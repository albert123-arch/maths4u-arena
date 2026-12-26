import type {Activity} from "./public-activities";
import {lengthTex} from "./public-am-midpoints-tools";
import {describeLine} from "./public-am-straight-lines-tools";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import {add,showPoint,subtract,times,type Point} from "./public-simple-plane-transformations-tools";

export type AmPolygonsModel="amAxisTriangle"|"amDiagonalTest"|"amSlidingSide"|"amCornerPlot";
const pointFields=(name:string):Limit[]=>[[name+" x",-7,7,1],[name+" y",-7,7,1]];
const origin:Point=[0,0];
const midpoint=(a:Point,b:Point)=>times(add(a,b),0.5);

export function axisTriangle([a,b,c]:number[]){
  const line=describeLine(a,b,c);
  const area=a&&b&&c?frac(c*c,2*Math.abs(a*b)):null;
  const points=[origin,...line.points];
  const report=!line.form?"The equation does not define a line.":!area?
    (c?"A line parallel to an axis cannot enclose a triangle with the axes.":"The line passes through the origin. No triangle."):
    "Intercepts "+line.ix+" and "+line.iy+". Area "+area+" square units.";
  return {line,area,points,report};
}

function measure(a:Point,b:Point){
  const [x,y]=subtract(b,a);
  return {m:x?frac(y,x):y?"Vertical":"Coincident",square:x*x+y*y};
}
function turn(a:Point,b:Point,c:Point){
  const [x,y]=subtract(b,a),[u,v]=subtract(c,a);
  return x*v-y*u;
}
function crosses(a:Point,b:Point,c:Point,d:Point){
  return turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0;
}
export function diagonalTest([x,y,u,v,h,k,r,s,mode]:number[]){
  const a:Point=[x,y],b:Point=[u,v],c:Point=[h,k];
  const d:Point=mode===2?subtract(add(a,c),b):[r,s];
  const points=[a,b,c,d],ac=midpoint(a,c),bd=midpoint(b,d);
  const sides=points.map((p,i)=>measure(p,points[(i+1)%4]));
  const diagonals=[measure(a,c),measure(b,d)];
  const degenerate=points.some((p,i)=>!turn(p,points[(i+1)%4],points[(i+2)%4]));
  const crossed=crosses(a,b,c,d)||crosses(b,c,d,a);
  const sameMid=ac[0]===bd[0]&&ac[1]===bd[1];
  const equal=sides[0].square===sides[1].square;
  const equalDiagonals=diagonals[0].square===diagonals[1].square;
  // Equal diagonals certify a right angle only after establishing a parallelogram.
  const shape=degenerate?"Repeated or collinear vertices":crossed?"Crossed sides":!sameMid?"Not a parallelogram":
    equal?(equalDiagonals?"Square":"Rhombus"):(equalDiagonals?"Rectangle":"Parallelogram");
  const report=shape+". "+(mode===2?"Constructed D "+showPoint(d)+". ":"")+"Midpoints AC "+showPoint(ac)+" and BD "+showPoint(bd)+".";
  return {points,ac,bd,sides,diagonals,mode,shape,report};
}

function boundary(base:number,l2:number,r2:number){
  const tex=base+"+"+lengthTex(l2)+"+"+lengthTex(r2);
  const length=base+Math.sqrt(l2)+Math.sqrt(r2);
  return {tex,length};
}

export function slidingSide([x,y,b,t,h,shift,vertical]:number[]){
  const place=(u:number,v:number):Point=>vertical?[v,u]:[u,v];
  const points=[place(x,y),place(x+b,y),place(x+shift+t,y+h)];
  if(t)points.push(place(x+shift,y+h));
  const foot=place(x+shift,y),height=Math.abs(h);
  const area=(b+t)*height/2;
  const edge=boundary(b+t,shift**2+h**2,(shift+t-b)**2+h**2);
  const report=!h?"Zero height. No enclosed region.":
    "Perpendicular height "+height+". Area "+area+". Perimeter "+displayLength(edge.length)+".";
  return {points,b,t,height,foot,vertical,area,edge,report};
}

function displayLength(value:number){
  return Number.isInteger(value)?String(value):"about "+value.toFixed(2);
}
export function cornerPlot([left,right,h,q,scale]:number[]){
  const w=left+right;
  const points:Point[]=[[0,0],[w,0],[w,h],[left,h+q],[0,h]];
  const valid=h+q>0,change=w*q/2;
  const area=w*h+change;
  const edge=boundary(w+2*h,left**2+q**2,right**2+q**2);
  const report=!valid?"The moving vertex reaches or crosses the base. Raise it to form a simple plot.":
    "Grid area "+area+". Actual area "+area*scale**2+" m². Full boundary "+displayLength(edge.length*scale)+" m.";
  return {points,w,h,q,scale,valid,change,area,edge,report};
}

export const amPolygonsLabs:Record<AmPolygonsModel,Activity>={
  amAxisTriangle:{
    title:"Cut a triangle from the axes",
    fields:[["Coefficient of x",-6,6,1],["Coefficient of y",-6,6,1],["Constant",-24,24,1]],
    guide:["Where will the line meet each axis? Predict the quadrant containing the triangle.",
      "Reflect one intercept. Double a non-zero constant within range. Set one coefficient to zero.",
      "When does a triangle disappear? Explain why changing a sign can preserve area but doubling both lengths cannot."],
    result:v=>axisTriangle(v).report
  },
  amDiagonalTest:{
    title:"Prove the shape from its coordinates",
    fields:[...pointFields("A"),...pointFields("B"),...pointFields("C"),...pointFields("Trial D"),["View",0,2,1]],
    guide:["Follow A, B, C and D in order. Predict whether opposite sides are parallel and adjacent sides have equal lengths.",
      "Compare the side table with the diagonal view. Move trial D. Choose Complete ABCD to replace it with the point that makes both midpoints coincide.",
      "Which evidence proves a parallelogram? For a parallelogram, what can equal diagonals or equal adjacent sides tell you?"],
    result:v=>diagonalTest(v).report
  },
  amSlidingSide:{
    title:"Slide the opposite side",
    fields:[["Start along base",-6,6,1],["Start across base",-6,6,1],["Base length",1,12,1],["Opposite length",0,12,1],["Signed height",-9,9,1],["Slide",-10,10,1],["Vertical bases",0,1,1]],
    guide:["Predict what happens to area and perimeter when the opposite side slides parallel to the base.",
      "Change the slide, keeping both lengths and the height fixed. Make a triangle by shrinking the opposite side to zero. Try vertical bases.",
      "How do you measure the perpendicular height when its foot lies beyond the base? Why is a sloping side usually longer?"],
    result:v=>slidingSide(v).report
  },
  amCornerPlot:{
    title:"Fence a plot with a peak or notch",
    fields:[["Left run",1,8,1],["Right run",1,8,1],["Wall height",1,10,1],["Peak or notch",-8,8,1],["Metres per unit",1,5,1]],
    guide:["The dashed join cuts off a triangle. Does it add land to the rectangle or remove it?",
      "Reflect the moving point across the join. Move it again, then change the map scale. Compare the boundary with the region inside.",
      "Why can two different areas have the same boundary length? Explain the different scale factors for fencing and land."],
    result:v=>cornerPlot(v).report
  }
};
export const isAmPolygonsModel=(key:string):key is AmPolygonsModel=>Object.hasOwn(amPolygonsLabs,key);
