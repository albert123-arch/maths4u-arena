import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-solids";

const net="s8TriangleNet",pyramid="s8PyramidNet",box="s7FacePairs";
section("Count once around the solid",reader,9,[1,2,3,4],
  "The surface area of a closed solid is the sum of all its face areas. Turn the solid, then match each face to a piece of the net. Imagine folding the net to check that no face is missing.",
  ["Start with a cuboid","A closed 5 cm by 4 cm by 3 cm carton has pairs of faces of areas 20, 15 and 12 cm². Double their sum to obtain 94 cm². The same method of counting faces works for other solids."]);
ask("Trace the net","A triangular prism has two triangular ends. How many rectangles connect their edges?",net,[1,9,1,40,0,0],3,
  "Follow one end all the way round.","A triangle has three sides.","Each side starts a rectangle, so the net needs three rectangles.");
ask("Both triangular ends","A 9 cm long prism has right-angled triangular ends with sides 3, 4 and 5 cm. Find their combined area in cm².",net,[1,9,1,28,0,0],12,
  "The 3 cm and 4 cm sides meet at a right angle.","Each triangle has area ~3\\times4/2=6~ cm².","Both ends cover 12 cm².");
ask("The wrapping strip","A 9 cm long prism has triangular ends with sides 3, 4 and 5 cm. Find the combined area of the three rectangles in cm².",net,[1,9,1,40,1,0],108,
  "Open the three rectangles into one long strip.","The strip has width ~3+4+5=12~ cm and length 9 cm.","Multiply to obtain 108 cm².");
ask("Close the package","A 9 cm long triangular prism has right-angled ends with sides 3, 4 and 5 cm. Find the surface area of the closed package in cm².",net,[1,9,1,32,2,0],120,
  "Combine the wrap with both triangular ends.","The rectangles cover 108 cm² and the two ends 12 cm².","A closed package requires 120 cm².");
ask("No end covers","An open sleeve has a triangular opening with sides 5, 12 and 13 cm. Its length is 11 cm. How many cm² of card make the three rectangular faces without overlap?",net,[2,11,1,16,3,0],330,
  "There are no triangular panels to attach.","The perimeter of the opening is 30 cm.","The wrap covers ~30\\times11=330~ cm².");
section("Compare four designs",reader,12,[6,7,10,11,13],
  "For each prism, first find the area of a pair of ends. Then add a strip as long as the prism and as wide as the perimeter of one end. Distinguish an edge of a triangle from its perpendicular height.",
  ["A tent with a floor","An isosceles end has base 12 m, height 8 m and two 10 m sides. For length 7 m, both ends cover 96 m² and the rectangular faces cover ~32\\times7=224~ m². The closed surface is 320 m²."]);
function pair(title:string,description:string,shape:number,l:number,b:number,h:number,a:number,c:number,ends:number,area:number){
  const prompt="The prism is "+l+" cm long. Each triangular end "+description+". ";
  ask(title+" · ends",prompt+"Find the area of both ends together in cm².",net,[shape,l,1,30,0,0],ends,
    "Use the end base and perpendicular height twice, halving for each triangle.",
    "One triangle has area ~"+b+"\\times"+h+"/2="+ends/2+"~ cm².","The two ends cover "+ends+" cm².");
  ask(title+" · all faces",prompt+"Find the total surface area in cm².",net,[shape,l,1,58,2,0],area,
    "Multiply the end perimeter by the prism length and add the two ends.",
    "The three rectangles cover ~("+b+"+"+a+"+"+c+")\\times"+l+"="+(a+b+c)*l+"~ cm².",
    "The pair of triangles covers ~"+b+"\\times"+h+"="+ends+"~ cm². The total is "+area+" cm².");
}
pair("A paperweight","is a right triangle with perpendicular sides 5 and 12 cm and third side 13 cm",2,7,5,12,13,12,60,270);
pair("A display stand","is a right triangle with perpendicular sides 8 and 15 cm and third side 17 cm",3,6,8,15,17,15,120,360);
pair("A pencil case","has base 6 cm, height 4 cm and two sides of 5 cm",4,15,6,4,5,5,24,264);
pair("A gift carton","has base 10 cm, height 12 cm and two sides of 13 cm",6,8,10,12,13,13,120,408);
section("What changes when you join faces?",reader,9,[14,15,16],
  "When two solids are glued together, their common face is hidden on both solids. When one prism gets longer the end areas stay fixed and the rectangular areas change.",
  ["Attach a lid","A triangular box has two ends of area 15 cm² each. Place two identical boxes end to end. A total of 30 cm² disappears from the exposed surface."]);
ask("Joined end to end","Two identical 8 cm long prisms with right-angled 3, 4, 5 cm ends are glued along one complete triangular end each. Find the exposed area in cm².",net,[1,16,1,39,0,0],204,
  "Treat the result as one longer triangular prism.","The three rectangles cover ~16\\times12=192~ cm². Only two triangular ends are exposed.","Add ~2\\times6=12~ cm² to get 204 cm².");
ask("Extend a prism","A prism has triangular ends with sides 8, 5 and 5 cm. The length grows from 6 cm to 10 cm. How much does the surface area increase in cm²?",net,[5,6,1,37,3,0],72,
  "The two triangular areas stay fixed.","The extra strip is 4 cm long and 18 cm round.","The extra area is ~4\\times18=72~ cm².");

ask("Make a rectangular box","Two identical right triangular prisms 8 cm long, with end sides 3, 4 and 5 cm, meet along their 5 by 8 faces to make a cuboid. Find its surface area in cm².",box,[3,4,8,1,0,28],136,
  "Match opposite faces of the new cuboid.","The three face areas are ~3\\times4=12~, ~3\\times8=24~ and ~4\\times8=32~ cm².","Double their sum to get ~2(12+24+32)=136~ cm².");
section("Open a square pyramid",reader,12,[17,18,20,21],
  "A square-based pyramid with its apex directly above the centre has four congruent triangular faces. The slant height runs down one face at right angles to the base edge. Unfold the face to see why this is the height needed for its area.",
  ["A display model","For a square of side 12 cm and four faces with slant height 10 cm, the square covers 144 cm². Each triangle covers 60 cm². All five faces cover ~144+4\\times60=384~ cm²."]);
ask("Identify the height","A pyramid has a 6 cm square base. Its vertical height is 4 cm and its triangular faces have slant height 5 cm. Which height in cm belongs in the area calculation for a triangular face?",pyramid,[1,1,34,0,0],5,
  "Look at the triangle after it is folded flat.","The vertical height through the centre is inside the solid.","The perpendicular distance on the face is 5 cm.");
ask("One face of the pyramid","A face has base 6 cm and slant height 5 cm. Find the area of this triangle in cm².",pyramid,[1,1,12,0,0],15,
  "Check the base edge of the unfolded triangle.","A rectangle with these measurements has area 30 cm².","Half the rectangle is 15 cm².");
ask("No square panel","A canopy is shaped like a square pyramid without its base. The four triangles each have base 8 m and slant height 5 m. What area in m² needs fabric?",pyramid,[2,1,32,0,0],80,
  "The open square needs no fabric.","A face covers ~8\\times5/2=20~ m².","Four faces cover 80 m².");
ask("A closed ornament","A square pyramid has base side 10 cm. The slant height of each face is 13 cm. Find the area of all five faces in cm².",pyramid,[3,1,36,1,1],360,
  "Find the square area separately from the equal faces.","The base covers 100 cm². Each triangle covers 65 cm².","The total is ~100+4\\times65=360~ cm².");
ask("Missing slant height","A closed square pyramid has surface area 896 cm². Its square base has side 14 cm. All triangular faces are congruent. Find their slant height in cm.",pyramid,[4,1,35,0,0],25,
  "Remove the area of the square. Test a different design in the model to check your result.","Each triangle covers ~(896-196)/4=175~ cm².","The slant height is ~2\\times175/14=25~ cm.");
section("Use the area to recover a length",reader,12,[22,23,24,25],
  "Identify fixed faces and subtract their area. If the remaining faces form a strip, divide its area by its width. Reassemble the net to test your answer.",
  ["A missing length","A prism has end perimeter 16 cm and two ends of area 12 cm² each. A total area of 216 cm² leaves 192 cm² for the wrap. The length is ~192/16=12~ cm."]);
ask("The last cube face","A closed cube has a total surface area of 294 cm². What is the length of an edge in cm?",box,[5,5,5,0,0,25],7,
  "Six equal squares make the net. Change all three dimensions together to test a new cube.","Each square has area ~294/6=49~ cm².","A square of side 7 cm has this area.");
ask("A triangular carton","A closed carton has right-angled triangular ends with sides 5 cm, 12 cm and 13 cm. The surface area is 480 cm². Find the length of the carton in cm.",net,[2,10,1,35,1,0],14,
  "Calculate the two ends before finding the wrap area.","The ends cover 60 cm². The wrap has area 420 cm² and width 30 cm.","The length is ~420/30=14~ cm.");
ask("Two estimates","Two students find the surface area of a prism 12 cm long. Its end is a triangle of base 8 cm, height 3 cm and two equal sides of 5 cm. One says 192 cm², the other 240 cm². Which is correct?",net,[5,12,1,37,2,0],"240 cm²",
  "Check whether the widths of the rectangles are actual triangle sides.",
  "The rectangles cover ~(8+5+5)\\times12=216~ cm². The two ends cover 24 cm².","The total is 240 cm². A height of 3 cm cannot replace either 5 cm side.",["192 cm²","240 cm²","Neither"]);
ask("Waterproof a roof","A roof is a triangular prism 18 m long. The end base is 12 m, height 8 m and both slopes 10 m. Include both ends, both slopes and the rectangular underside. One tin treats 70 m². How many whole tins are needed?",net,[7,18,1,32,0,0],10,
  "Find the total area before dividing by the coverage of one tin.","The surface covers ~12\\times8+(12+10+10)\\times18=672~ m².","Nine tins cover only 630 m², so 10 tins are needed.");
section("Exit check",reader,6,[26,27,28],"Name every face that counts and give the answer in the requested units.");
ask("Exit · Wrap and ends","A prism of length 11 cm has triangular ends with base 6 cm, height 4 cm and two sides of 5 cm. Find its closed surface area in cm².",net,[4,11,1,28,0,0],200,
  "Count three rectangles and two triangles.","The wrap covers ~16\\times11=176~ cm² and the triangles 24 cm².","The total is 200 cm².");
ask("Exit · Pyramid","A closed square pyramid has base side 16 m and each triangular face has slant height 10 m. Give the total area in m².",pyramid,[6,1,36,0,0],576,
  "Include the underside of the model.","The base covers 256 m². The four faces cover ~4\\times80=320~ m².","The five faces cover 576 m².");
ask("Exit · Find the length","The two triangular ends of a prism together cover 12 cm² and their individual perimeters are 12 cm. The total surface area is 144 cm². Find the length in cm.",net,[1,6,1,33,1,0],11,
  "The rectangle strip starts after the two triangles have been removed.","The strip covers ~144-12=132~ cm².","Its length is ~132/12=11~ cm.");

export const prismSurfaces8Deck=assemble(lowerLessons[161],groups,cards,{model:net,seed:[4,9,1,32,0,0]},{
  hook:"A triangular carton is twice as long as another with the same ends. Does it take twice as much card?",
  objective:"Use nets to explain and calculate the surface areas of cuboids, triangular prisms and pyramids and to find missing measurements.",
  success:"I can distinguish a face height from a sloping edge, count only exposed faces and check a result with a net.",
  codes:"8Gg.08 · TWM.02",
  homework:"Draw a net for a prism 7 cm long with right-angled ends of sides 3, 4 and 5 cm. Mark how it changes when the length doubles. Find the area in each case, then explain why the total has not doubled.",
  examples,notes:[
    ["Cuboid","Opposite faces match. Use ~2(lw+lh+wh)~."],
    ["Prism","For end area A, end perimeter P and length L, ~S=2A+PL~."],
    ["Pyramid","For square base side b and common face height s, ~S=b^2+2bs~."],
    ["Open or joined","Subtract each missing or hidden face separately."],
    ["Units","Use square units for covering and linear units for an unknown length."]
  ]
});
