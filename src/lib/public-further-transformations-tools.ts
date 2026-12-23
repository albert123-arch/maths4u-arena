import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {add,enlarge,reflect,shapeAt,showPoint,turn,type Point} from "./public-simple-plane-transformations-tools";

export type FurtherMovesModel="fmSigned"|"fmTwo"|"fmMirror";
export function mirrorFoot([x,y]:Point,m:number,c:number):Point{
  const step=(m*x-y+c)/(m*m+1);
  return [x-m*step,y+step];
}
export function mirrorImage(p:Point,m:number,c:number){
  const [x,y]=mirrorFoot(p,m,c);
  return [Number((2*x-p[0]).toFixed(6)),Number((2*y-p[1]).toFixed(6))] as Point;
}
type Move={label:string;apply:(p:Point)=>Point};
const line=(axis:number,k:number,label:string):Move=>({label:"Reflect in "+label,apply:p=>reflect(p,axis,k)});
const quarter:Move={label:"90° anticlockwise about O",apply:p=>turn(p,[0,0],1)};
const diagonal=line(2,0,"y = x");
const translation=(dx:number,dy:number):Move=>({label:"Shift "+dx+" across, "+dy+" vertically",apply:p=>add(p,[dx,dy])});
const xAxis=line(1,0,"y = 0");
export const pairs:[Move,Move][]=[
  [line(0,1,"x = 1"),line(0,4,"x = 4")],
  [xAxis,line(0,0,"x = 0")],
  [xAxis,diagonal],
  [translation(3,-2),quarter],
  [diagonal,translation(-1,4)],
  [line(3,0,"y = −x"),{label:"Scale by −2 from O",apply:p=>enlarge(p,[0,0],-2)}],
  [{label:"Half turn about (1, 2)",apply:p=>turn(p,[1,2],2)},line(1,1,"y = 1")],
  [translation(4,-1),translation(-6,5)],
  [quarter,line(0,0,"x = 0")]
];
export function follow([x,y,entry,swap,shape]:number[]){
  const [first,second]=swap?[...pairs[entry]].reverse():pairs[entry];
  const start=shapeAt(x,y,shape),middle=start.map(first.apply),finish=middle.map(second.apply);
  return {first,second,start,middle,finish};
}
export function signed([x,y,a,b,k,negative,shape]:number[]){
  const centre:Point=[a,b],factor=negative?-k:k;
  const start=shapeAt(x,y,shape),finish=start.map(p=>enlarge(p,centre,factor));
  return {start,finish,centre,factor};
}
const point:Limit[]=[["A horizontal",-10,10,1],["A vertical",-10,10,1]];
const shape:Limit=["Shape",0,3,1];
export const furtherMovesLabs:Record<FurtherMovesModel,Activity>={
  fmMirror:{title:"Perpendicular to a sloping line",fields:[...point,["Gradient",-2,2,1],["Intercept",-6,6,1],["Show join",0,1,1]],
    guide:["Predict the side of the line on which the image lies.","Move A along a row, then change the gradient. Follow the midpoint of the perpendicular segment.","How does changing the intercept move the fixed points?"],
    result:([x,y,m,c])=>"A′ "+showPoint(mirrorImage([x,y],m,c))},
  fmSigned:{title:"Same line, opposite rays",fields:[...point,["Centre x",-8,8,1],["Centre y",-8,8,1],["Magnitude",.25,4,.25],["Negative",0,1,1],shape,["Join rays",0,1,1]],
    guide:["Decide which side of the centre contains the image.","Keep the magnitude fixed. Switch signs and compare both length and orientation with a half turn.","What transformation has the same effect as factor −1?"],
    result:v=>{const {finish,factor}=signed(v);return "Factor "+factor+" · A′ "+showPoint(finish[0]);}},
  fmTwo:{title:"Pause between moves",fields:[...point,["Sequence",0,pairs.length-1,1],["Swap",0,1,1],shape,["Second image",0,1,1]],
    guide:["Read the two operations in order.","Pause at the first image before completing the second move. Reverse the order and test at least two points.","If one point has the same image both ways, must this hold for every point?"],
    result:v=>{const {middle,finish}=follow(v);return "A′ "+showPoint(middle[0])+" · A″ "+showPoint(finish[0]);}}
};
export const isFurtherMovesModel=(m:string):m is FurtherMovesModel=>Object.hasOwn(furtherMovesLabs,m);
