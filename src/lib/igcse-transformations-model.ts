import type { DrawingGrid, GridPoint } from "./transformation-drawing";

type Operation =
  | {kind:"translate"; vector:GridPoint}
  | {kind:"reflect"; line:[number,number,number]}
  | {kind:"rotate"; centre:GridPoint; turns:number}
  | {kind:"enlarge"; centre:GridPoint; factor:number};

export function transformPoint([x,y]:GridPoint, operation:Operation):GridPoint {
  switch(operation.kind) {
    case "translate": return [x+operation.vector[0],y+operation.vector[1]];
    case "reflect": {
      const [a,b,c]=operation.line;
      const distance=2*(a*x+b*y-c)/(a*a+b*b);
      return [x-a*distance,y-b*distance];
    }
    case "rotate": {
      const [u,v]=operation.centre, a=x-u,b=y-v;
      switch((operation.turns%4+4)%4) {
        case 1:return [u-b,v+a];
        case 2:return [u-a,v-b];
        case 3:return [u+b,v-a];
        default:return [x,y];
      }
    }
    case "enlarge": {
      const [u,v]=operation.centre;
      return [u+operation.factor*(x-u),v+operation.factor*(y-v)];
    }
  }
}

export const addVector=([x,y]:GridPoint,[u,v]:GridPoint):GridPoint=>[x+u,y+v];
export const scaleVector=([x,y]:GridPoint,k:number):GridPoint=>[k*x,k*y];

export const demoTriangle:GridPoint[]=[[-3,-1],[1,-1],[-1,2]];
type Control={key:string;label:string;initial:number} &
 ({min:number;max:number;step:number}|{options:readonly (readonly [number,string])[]});
const range=(key:string,label:string,min:number,max:number,initial:number,step=1):Control=>({key,label,min,max,initial,step});
const options=(key:string,label:string,choices:readonly (readonly [number,string])[],initial:number):Control=>({key,label,options:choices,initial});
const turns=options("turn","Turn",[[1,"90° anticlockwise"],[2,"180°"],[3,"90° clockwise"]],1);
const centres=[range("x","Centre x",-3,3,0),range("y","Centre y",-3,3,0)];
const movement=[range("u","Horizontal movement",-5,5,3),range("v","Vertical movement",-5,5,-2)];
const parts=[range("m","First part",1,6,2),range("n","Second part",1,6,3)];
const extendedMode=options("mode","Transformation",[[0,"Negative enlargement"],[1,"Diagonal reflection"],[2,"Rotation about another centre"]],0);
const extendedFactor=options("factor","Negative scale factor",[[-2,"−2"],[-1.5,"−3/2"],[-1,"−1"],[-.5,"−1/2"]],-1.5);
const extendedMirror=[options("slope","Mirror slope",[[1,"Rising"],[-1,"Falling"]],1),range("offset","Mirror intercept",-3,3,0)];
const vectorOperation=options("mode","Operation",[[0,"Addition"],[1,"Subtraction"],[2,"Scalar multiplication"]],0);
const proofMode=options("mode","Reasoning",[[0,"Parallelism and similarity"],[1,"Collinearity"]],0);
const commonVector=[range("x","Horizontal component",-5,5,3),range("y","Vertical component",-5,5,2)];

const labs = {
  translations:{controls:movement,description:"Change the displacement and compare the movement of corresponding vertices."},
  reflections:{controls:[options("axis","Mirror direction",[[0,"Vertical"],[1,"Horizontal"]],0),range("offset","Mirror position",-3,3,1)],
    description:"Compare the perpendicular distances from each vertex and its image to the mirror."},
  "symmetry-overlap":{controls:[
    options("shape","Shape",[[0,"Non-square rectangle"],[1,"Square"]],0),
    options("axis","Line to test",[[0,"Vertical"],[1,"Horizontal"],[2,"Rising diagonal"],[3,"Falling diagonal"]],2),
  ],description:"Choose a line and predict whether reflecting the whole shape will make its outline coincide."},
  rotations:{controls:[turns,options("mode","Centre",[[0,"Origin"],[1,"First vertex"],[2,"Midpoint of the first edge"]],0)],
    description:"The pivot stays fixed. Compare the angle and distance of each vertex relative to the pivot."},
  "positive-enlargements":{controls:[...centres,options("factor","Positive scale factor",[[.5,"1/2"],[1,"1"],[1.5,"3/2"],[2,"2"]],1.5)],
    description:"Follow the ray from the centre to a corresponding vertex. Compare the distances along that ray."},
  "extended-constructions":{controls:[extendedMode,extendedFactor,...centres,...extendedMirror,turns],
    description:"Explore a negative scale factor, a diagonal mirror, or a rotation around an external centre."},
  "combined-transformations":{controls:[...movement,options("mode","Order",[[0,"Translate, then reflect"],[1,"Reflect, then translate"]],0)],
    description:"The mirror is x = 0. Reverse the order to compare the intermediate and final images."},
  "vector-arithmetic":{controls:[...commonVector,range("u","Second horizontal component",-5,5,-1),range("v","Second vertical component",-5,5,4),
    vectorOperation,range("factor","Scalar",-3,3,2,.5)],description:"Follow the vectors head to tail. Subtraction reverses the second directed segment."},
  "vector-magnitude":{controls:[range("x","Horizontal component",-8,8,3),range("y","Vertical component",-8,8,4),range("factor","Scalar",-2,2,1,.5)],
    description:"The sign of the scalar changes direction when negative, and its absolute value scales the length."},
  "vector-routes":{controls:parts,description:"Change the ratio to move the point dividing the segment. Start at A and measure the fraction of AB."},
  "vector-proofs":{controls:[proofMode,...parts,range("factor","Scalar",-2,3,1.5,.5)],
    description:"Use one common non-zero multiplier to justify parallel directions. In collinearity, check the shared point and whether all three points are distinct."},
} satisfies Record<string,{controls:Control[];description:string}>;

export type TransformationsModel=keyof typeof labs;
export type TransformationValues=Record<string,number>;
export const transformationLab=(model:TransformationsModel)=>labs[model];

export function symmetryReflection(square: boolean, axis: number) {
  const height = square ? 3 : 2;
  const outline: GridPoint[] = [[-3,-height],[3,-height],[3,height],[-3,height]];
  const mirrors: Array<[number, number, number]> = [[1,0,0],[0,1,0],[1,-1,0],[1,1,0]];
  const mirror = mirrors[axis] ?? mirrors[0];
  const image = outline.map(point => transformPoint(point, {kind:"reflect", line:mirror}));
  const matches = image.every(([x,y]) => outline.some(([a,b]) => a === x && b === y));
  return { outline, image, mirror, matches };
}

export function visibleTransformationControls(model:TransformationsModel, values:TransformationValues) {
  if(model==="extended-constructions"){
    const extra=values.mode===0?[extendedFactor,...centres]:values.mode===1?extendedMirror:[turns,...centres];
    return [extendedMode,...extra];
  }
  if(model==="vector-arithmetic")return labs[model].controls.filter(c=>values.mode===2 ? !["u","v"].includes(c.key) : c.key!=="factor");
  if(model==="vector-proofs")return labs[model].controls.filter(c=>values.mode===0?c.key!=="factor":c.key==="mode"||c.key==="factor");
  return labs[model].controls;
}

export function exampleOperations(model:TransformationsModel,v:TransformationValues):Operation[] {
  const centre:GridPoint=[v.x,v.y], vector:GridPoint=[v.u,v.v];
  switch(model){
    case "translations":return [{kind:"translate",vector}];
    case "reflections":return [{kind:"reflect",line:[v.axis===0?1:0,v.axis===1?1:0,v.offset]}];
    case "rotations":return [{kind:"rotate",turns:v.turn,centre:v.mode===1?demoTriangle[0]:v.mode===2?[-1,-1]:[0,0]}];
    case "positive-enlargements":return [{kind:"enlarge",centre,factor:v.factor}];
    case "extended-constructions":return [v.mode===0?{kind:"enlarge",centre,factor:v.factor}
      :v.mode===1?{kind:"reflect",line:[-v.slope,1,v.offset]}:{kind:"rotate",centre,turns:v.turn}];
    case "combined-transformations":{
      const list:Operation[]=[{kind:"translate",vector},{kind:"reflect",line:[1,0,0]}];
      return v.mode===0?list:list.reverse();
    }
    default:return [];
  }
}

export function transformationStages(ops:Operation[], source=demoTriangle) {
  const stages:GridPoint[][]=[];
  const references:DrawingGrid["references"]=[];
  let image=source;
  for(const operation of ops){
    image=image.map(p=>transformPoint(p,operation));
    stages.push(image);
    if(operation.kind==="reflect")references.push({kind:"mirror",line:operation.line});
    if(operation.kind==="rotate"||operation.kind==="enlarge")references.push({kind:"centre",point:operation.centre});
  }
  return {image,stages,references};
}
