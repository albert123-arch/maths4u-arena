import type {Activity} from "./public-activities";

export function toolDistance([p,h,f]:number[]){
  const offset=p-f;
  return {offset,reading:Math.round(Math.hypot(offset,h))};
}
export function fourSides([ab,ad,bc]:number[]){
  const measure=(h:number)=>Math.round(Math.hypot(ab,h));
  return {dc:measure(ad-bc),ac:measure(bc),bd:measure(ad),rectangle:ad===bc};
}
export type DrawingQuadrilateralsModel="s7SetSquare"|"s7FourSteps";
export const drawingQuadrilateralsLabs:Record<DrawingQuadrilateralsModel,Activity>={
  s7SetSquare:{title:"Slide a set square along a ruler",
    fields:[["Position below P (mm)",10,90,1],["Height of P (mm)",10,50,1],["Foot F on AB (mm)",10,90,1],["Turn the drawing",-15,15,1],["Draw parallel",0,1,1]],
    guide:["The baseline AB measures 100 mm. Slide the right angle at F until the upright edge passes through P.","Compare PF with the perpendicular distance. Turn the drawing and try again. Draw a line through P parallel to AB.","Why can two ruler readings rounded to whole millimetres agree even when one segment is slightly longer?"],
    result:v=>{
      const {offset,reading}=toolDistance(v);
      return "PF about "+reading+" mm · "+(offset?"move F "+Math.abs(offset)+" mm towards "+(offset>0?"B":"A"):"perpendicular at F");
    }},
  s7FourSteps:{title:"Build ABCD in four steps",
    fields:[["AB (mm)",25,95,1],["AD (mm)",15,65,1],["BC (mm)",15,65,1],["Step",1,4,1],["Show diagonals",0,1,1]],
    guide:["Draw AB. Construct AD at right angles to AB. Construct BC on the same side, also at right angles. Join D to C.","Predict which sides must be parallel. Make AD and BC equal, then move just one endpoint. Compare the diagonal lengths.","Could two shapes have equal angles but different side lengths? Give dimensions that demonstrate your answer."],
    result:v=>{
      const {dc,ac,bd,rectangle}=fourSides(v);
      return (rectangle?"Four right angles":"Two right angles")+" · nearest mm · DC "+dc+" · AC "+ac+" · BD "+bd;
    }}
};
export const isDrawingQuadrilateralsModel=(m:string):m is DrawingQuadrilateralsModel=>Object.hasOwn(drawingQuadrilateralsLabs,m);
