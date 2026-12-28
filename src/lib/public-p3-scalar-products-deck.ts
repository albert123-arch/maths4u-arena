import {advancedLessons} from "./public-advanced-lessons";
import type {P3ScalarProductsModel} from "./public-p3-scalar-products-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ScalarProductsModel>();
const pairs="p3ComponentPairs",arrows="p3ArrowAngle",lines="p3SmallerAngle",normal="p3NormalCheck",axis="p3SignedComponent";
const start=(...v:number[])=>[...v,0];

section("Multiply matching components",undefined,9,[1,3,5],
  "The scalar product ~\\mathbf a\\cdot\\mathbf b~ is a number. Multiply the two x components, then the two y components and then the two z components. Add these three products with their signs. For vectors in a plane there are just two products. In the diagrams ~\\mathbf a~ is the first arrow and ~\\mathbf b~ is the second.",
  ["Two negative entries","For ~\\mathbf a=3\\mathbf i-2\\mathbf j+\\mathbf k~ and ~\\mathbf b=-\\mathbf i-4\\mathbf j+5\\mathbf k~, calculate ~3(-1)+(-2)(-4)+1(5)=-3+8+5=10~."]);
ask("Match all three directions","Find ~\\mathbf a\\cdot\\mathbf b~ for ~\\mathbf a=2\\mathbf i-\\mathbf j+3\\mathbf k~ and ~\\mathbf b=\\mathbf i+4\\mathbf j+2\\mathbf k~.",
  pairs,start(2,0,0),4,"The coefficient of the middle basis vector in the first arrow is −1.",
  "The component products are ~2(1)=2~, ~(-1)(4)=-4~ and ~3(2)=6~.",
  "Their sum is ~2-4+6=4~. The answer has no direction.");
ask("Fill a zero first","Find the scalar product of ~4\\mathbf i-3\\mathbf k~ and ~2\\mathbf j+5\\mathbf k~.",
  pairs,start(1,1,0),-15,"Only one axis has a non-zero entry in both vectors.",
  "Writing all components gives ~4(0)+0(2)+(-3)(5)~.",
  "Only the last term survives, giving ~-15~.");
ask("Reverse and double","If ~\\mathbf a\\cdot\\mathbf b=4~, find ~\\mathbf a\\cdot(-2\\mathbf b)~.",
  pairs,start(3,1,1),-8,"Every component of the second vector receives the same multiplier.",
  "The scalar can be taken outside the dot product. Thus ~\\mathbf a\\cdot(-2\\mathbf b)=-2(\\mathbf a\\cdot\\mathbf b)~.",
  "This equals ~-2(4)=-8~.");
ask("A vector with itself","For ~\\mathbf p=2\\mathbf i-3\\mathbf j+6\\mathbf k~, find ~\\mathbf p\\cdot\\mathbf p~ then ~|\\mathbf p|~.",
  pairs,start(2,0,1),[49,7],"The dot product of a vector with itself is its squared length.",
  "The sum of squares is ~4+9+36=49~.",
  "Its positive square root is 7. The two requested numbers are 49 and 7.","ordered");
ask("Determine a coefficient","Let ~\\mathbf u=\\mathbf i+2\\mathbf j-\\mathbf k~ and ~\\mathbf v=p\\mathbf i-3\\mathbf j+4\\mathbf k~. Find p if ~\\mathbf u\\cdot\\mathbf v=-3~.",
  pairs,start(3,1,0),7,"Write one linear equation from the three products.",
  "The scalar product is ~p+2(-3)+(-1)(4)=p-10~.",
  "Solve ~p-10=-3~ to obtain ~p=7~.");

section("Find the angle between arrows",undefined,11,[6,7,9,10],
  "For two non-zero vectors drawn from a common point, ~\\cos\\theta=\\tfrac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf a||\\mathbf b|}~. The angle is between 0° and 180°. Keep the sign of the numerator. Measure using the calculation because a flat view of a 3D drawing can distort the angle.",
  ["A negative cosine","Suppose ~|\\mathbf a|=3~, ~|\\mathbf b|=4~ and ~\\mathbf a\\cdot\\mathbf b=-6~. Then ~\\cos\\theta=-\\tfrac6{12}=-\\tfrac12~ and ~\\theta=120^\\circ~. Reversing one arrow gives the supplement, ~60^\\circ~."]);
ask("A simple cosine","For ~\\mathbf a=\\mathbf i+\\mathbf j~ and ~\\mathbf b=\\mathbf i+\\mathbf k~, find ~\\cos\\theta~ where ~\\theta~ is the angle between them.",
  arrows,start(4,0,0),"1/2","Find the two lengths as well as the dot product.",
  "The scalar product is 1. Each vector has length ~\\sqrt2~.",
  "Divide by the product of lengths to obtain ~\\tfrac1{\\sqrt2\\sqrt2}=\\tfrac12~.");
ask("An obtuse angle","Give the angle in degrees between ~\\mathbf i+\\mathbf j~ and ~-\\mathbf i-\\mathbf k~.",
  arrows,start(4,1,0),120,"Do not discard a negative scalar product for directed vectors.",
  "The dot product is ~-1~ and the two magnitudes are ~\\sqrt2~.",
  "Thus ~\\cos\\theta=-\\tfrac12~ and the angle is ~120^\\circ~.");
ask("Stretch one arrow","Find the angle in degrees between ~\\mathbf i+\\mathbf j~ and ~2\\mathbf i+2\\mathbf k~.",
  arrows,start(3,0,1),60,"Doubling an arrow does not rotate it.",
  "The numerator is 2. The denominator is ~\\sqrt2\\times2\\sqrt2=4~.",
  "The cosine is ~\\tfrac12~. The angle is ~60^\\circ~.");
ask("An angle at a vertex","Take ~A(2,0,1)~, ~B(1,0,1)~ and ~C(0,1,1)~. Find ~\\angle ABC~ in degrees.",
  arrows,start(5,1,0),135,"The middle letter is the common starting point.",
  "Use ~\\overrightarrow{BA}=\\mathbf i~ and ~\\overrightarrow{BC}=-\\mathbf i+\\mathbf j~.",
  "The cosine is ~-\\tfrac1{\\sqrt2}~, so ~\\angle ABC=135^\\circ~. Using AB instead would reverse one arrow.");
ask("Keep the calculator precision","Find the angle between ~2\\mathbf i-\\mathbf j+3\\mathbf k~ and ~\\mathbf i+4\\mathbf j+2\\mathbf k~ in degrees to one decimal place.",
  pairs,start(2,0,0),"76.5","Use degree mode and keep the square roots in the denominator.",
  "The product is 4 and the lengths are ~\\sqrt{14}~ and ~\\sqrt{21}~.",
  "Hence ~\\theta=\\cos^{-1}\\left(\\tfrac4{\\sqrt{294}}\\right)\\approx76.5095^\\circ~. Give ~76.5^\\circ~.","precision");

section("Use the smaller line angle",undefined,10,[11,12,14,15],
  "A whole line can be followed in either direction. For the smaller angle between two lines, use ~\\cos\\phi=\\tfrac{|\\mathbf a\\cdot\\mathbf b|}{|\\mathbf a||\\mathbf b|}~ where the vectors are their directions. This gives an angle from 0° to 90°. The position vectors do not enter the calculation.",
  ["Separate the two angles","Directions ~\\mathbf i~ and ~-\\mathbf i+\\mathbf j~ give a negative scalar product. The arrow angle is ~135^\\circ~. Extend both rays to lines. The smaller line angle is ~180^\\circ-135^\\circ=45^\\circ~."]);
ask("Extend the rays","Two lines have directions ~\\mathbf i+\\mathbf j~ and ~-\\mathbf i-\\mathbf k~. Find their smaller angle in degrees.",
  lines,start(4,1,0),60,"Reverse one direction if the dot product is negative.",
  "The dot product is ~-1~ and the denominator is 2.",
  "For the lines use ~\\cos\\phi=\\tfrac{|-1|}2=\\tfrac12~. The answer is ~60^\\circ~.");
ask("Report both interpretations","Two direction vectors of lengths 2 and 5 have dot product ~-5~. Enter their vector angle and then the smaller line angle, both in degrees.",
  lines,start(3,1,1),[120,60],"Use the original sign first and the absolute value second.",
  "The directed vectors give ~\\cos\\theta=-\\tfrac5{10}=-\\tfrac12~, so ~\\theta=120^\\circ~.",
  "The smaller line angle has cosine ~\\tfrac12~ and equals ~60^\\circ~.","ordered");
ask("Choose the correct data","To find the smaller angle between ~\\mathbf r=\\mathbf a+s\\mathbf b~ and ~\\mathbf r=\\mathbf c+t\\mathbf d~, which vectors should be used?",
  lines,start(4,0,0),"b and d","Look for the coefficients of the two parameters.",
  "The fixed vectors ~\\mathbf a~ and ~\\mathbf c~ locate points on the lines.",
  "The step vectors ~\\mathbf b~ and ~\\mathbf d~ give the directions, so use these in the angle formula.",["a and c","b and d","a and d"]);
ask("An axis and a sloping line","A line has direction ~-3\\mathbf i+4\\mathbf j~. Find its smaller angle to the x-axis in degrees to one decimal place.",
  lines,start(5,0,1),"53.1","Use a unit vector along the axis.",
  "With ~\\mathbf i~ the dot product is ~-3~. The length of the direction is 5.",
  "Thus ~\\cos\\phi=\\tfrac35~. Taking the inverse cosine gives ~53.1301\\ldots^\\circ~, which rounds to ~53.1^\\circ~.","precision");
ask("Opposite directions on parallel lines","Two distinct parallel lines have direction vectors ~\\mathbf d~ and ~-3\\mathbf d~, where ~\\mathbf d\\ne\\mathbf0~. Give the vector angle and then the smaller line angle in degrees.",
  lines,start(4,1,1),[180,0],"The second arrow points exactly backwards.",
  "The dot product is ~-3|\\mathbf d|^2~, giving a vector cosine of ~-1~ and angle ~180^\\circ~.",
  "Using the absolute value gives a line cosine of 1 and a line angle of ~0^\\circ~.","ordered");

section("Test perpendicularity",undefined,10,[16,18,20],
  "Two non-zero vectors are perpendicular when their scalar product is zero. To show two lines meet at a right angle, also exhibit a common point. Lines in different horizontal planes can have perpendicular directions without meeting.",
  ["Choose a perpendicular direction","For ~\\mathbf a=2\\mathbf i+3\\mathbf j-\\mathbf k~ and ~\\mathbf b=\\mathbf i+p\\mathbf j+5\\mathbf k~, require ~2+3p-5=0~. This gives ~p=1~. Both vectors are non-zero, so their angle is 90°."]);
ask("Check the two arrows","Find the angle in degrees between ~2\\mathbf i+\\mathbf j~ and ~\\mathbf i-2\\mathbf j~.",
  normal,start(3,0,0),90,"Evaluate the dot product before finding any lengths.",
  "The dot product is ~2(1)+1(-2)=0~.",
  "Both vectors have positive length. Their cosine is zero and the angle is ~90^\\circ~.");
ask("Recover an unknown component","For what value of p is ~2\\mathbf i+\\mathbf j+3\\mathbf k~ perpendicular to ~\\mathbf i+p\\mathbf j-2\\mathbf k~?",
  normal,start(1,1,0),4,"Set the sum of the three component products equal to zero.",
  "The product is ~2+p-6=p-4~.",
  "Perpendicularity requires ~p-4=0~, so the number is 4.");
ask("Raise the second line","One line goes through O with direction ~2\\mathbf i+\\mathbf j~. Another goes through ~S(0,0,2)~ with direction ~\\mathbf i-2\\mathbf j~. Which statement is correct?",
  normal,start(6,0,1),"Perpendicular directions, no intersection","First compute the product. Then compare the two z-coordinates.",
  "The dot product of the directions is ~2-2=0~.",
  "Every point on the first line has height 0 and every point on the second has height 2. Their directions are perpendicular but the lines cannot meet.",["They intersect at a right angle","They are parallel","Perpendicular directions, no intersection"]);
ask("Check a right angle at B","Let ~A(3,2,0)~, ~B(1,1,0)~ and ~C(2,p,0)~. Find p so that ~\\angle ABC=90^\\circ~.",
  normal,start(9,0,0),-1,"Use both arrows starting at B.",
  "The two vectors are ~2\\mathbf i+\\mathbf j~ and ~\\mathbf i+(p-1)\\mathbf j~.",
  "Their product vanishes when ~2+p-1=0~, giving ~p=-1~.");
ask("Prove a right-angle intersection","For ~\\mathbf r=s(2\\mathbf i+\\mathbf j)~ and ~\\mathbf r=5\\mathbf i+t(\\mathbf i-2\\mathbf j)~, find s then t at their intersection and check the angle.",
  normal,start(3,0,0),[2,-1],"The y equation gives s in terms of t. Use the x equation next.",
  "Equating coordinates gives ~s=-2t~ and ~2s=5+t~. Thus ~-4t=5+t~, so ~t=-1~ and ~s=2~.",
  "Both lines reach ~(4,2,0)~. Their directions have dot product ~2-2=0~, confirming a right angle.","ordered");

section("Resolve along a direction",undefined,12,[21,23,25,27],
  "For a non-zero ~\\mathbf b~, the signed scalar component of ~\\mathbf a~ along ~\\mathbf b~ is ~\\tfrac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf b|}~. Multiply this number by the unit vector along ~\\mathbf b~ to obtain the vector projection. Reversing the reference direction reverses the signed number but preserves the projected point.",
  ["A component and its projection","Resolve ~\\mathbf a=4\\mathbf i-2\\mathbf j~ along ~\\mathbf b=3\\mathbf i+4\\mathbf j~. The scalar product is ~12-8=4~ and ~|\\mathbf b|=5~. The signed component is ~\\tfrac45~. The projection is ~\\tfrac45(\\tfrac35\\mathbf i+\\tfrac45\\mathbf j)=\\tfrac{12}{25}\\mathbf i+\\tfrac{16}{25}\\mathbf j~."]);
ask("A signed component","Find the signed component of ~2\\mathbf i+\\mathbf j+3\\mathbf k~ along ~3\\mathbf i+4\\mathbf j~.",
  axis,start(4,0,0),2,"Use the length of the reference vector only.",
  "The dot product is ~6+4+0=10~. The reference vector has length ~\\sqrt{9+16}=5~.",
  "Dividing gives the component ~\\tfrac{10}5=2~.");
ask("Reverse the reference","Find the signed component of ~2\\mathbf i+\\mathbf j+3\\mathbf k~ along ~-3\\mathbf i-4\\mathbf j~.",
  axis,start(4,1,0),-2,"The reference length stays positive even when the arrow reverses.",
  "The scalar product becomes ~-6-4=-10~. The direction length is 5.",
  "The signed component is ~-\\tfrac{10}5=-2~. The projection lies opposite the chosen direction.");
ask("Double the reference","Find the signed component of ~2\\mathbf i+\\mathbf j+3\\mathbf k~ along ~6\\mathbf i+8\\mathbf j~.",
  axis,start(3,0,1),2,"Both the dot product and the reference length double.",
  "The numerator is ~12+8=20~ and the denominator is ~\\sqrt{36+64}=10~.",
  "The quotient is 2, unchanged by positive rescaling.");
ask("Coordinates of the projected point","For ~A(2,1,3)~, let H be the perpendicular projection of A onto the line through O along ~3\\mathbf i+4\\mathbf j~. Enter the coordinates of H.",
  axis,start(4,0,0),["6/5","8/5",0],"Multiply the signed component by a unit direction.",
  "The component is ~\\tfrac{2(3)+1(4)}5=2~. A unit vector is ~\\tfrac35\\mathbf i+\\tfrac45\\mathbf j~.",
  "Hence ~\\overrightarrow{OH}=\\tfrac65\\mathbf i+\\tfrac85\\mathbf j~ and the last coordinate is zero.","ordered");
ask("A residual is perpendicular","For ~A(2,1,3)~ and ~H(1.2,1.6,0)~, calculate ~\\overrightarrow{HA}\\cdot(3\\mathbf i+4\\mathbf j)~.",
  axis,start(5,0,0),0,"Find the vector left over after removing the projection.",
  "Subtract H from A to get ~0.8\\mathbf i-0.6\\mathbf j+3\\mathbf k~.",
  "The product is ~0.8(3)-0.6(4)=2.4-2.4=0~, confirming the perpendicular direction.");
ask("Use a unit direction in space","Find the signed component of ~4\\mathbf i-2\\mathbf j+5\\mathbf k~ along ~2\\mathbf i+2\\mathbf j+\\mathbf k~.",
  axis,start(3,1,1),3,"The direction has length 3.",
  "The dot product is ~4(2)-2(2)+5(1)=9~.",
  "Divide by ~\\sqrt{4+4+1}=3~. The signed component is 3.");
ask("Recover the scalar product","A vector has signed component ~-2.5~ along a vector ~\\mathbf d~ of length 6. Find its dot product with ~\\mathbf d~.",
  axis,start(4,1,0),-15,"Reverse the division by the direction length.",
  "The component is the dot product divided by 6.",
  "Therefore the product is ~-2.5\\times6=-15~. Its sign reflects the direction chosen.");

section("Exit check",undefined,8,[28,29,30],
  "Check whether the question concerns arrows, full lines or a signed component. Use both magnitudes for an angle and one for a scalar component. Check the direction of each arrow and whether a common point has been established.",
  ["Read a right angle","The vectors ~\\mathbf i+2\\mathbf j+2\\mathbf k~ and ~2\\mathbf i-2\\mathbf j+\\mathbf k~ have product ~2-4+2=0~. From the same vertex they form a right angle. To claim a right-angle intersection of two lines, also give their common point."]);
ask("Exit · perpendicular directions","The direction ~\\mathbf i+p\\mathbf j+2\\mathbf k~ is perpendicular to ~3\\mathbf i-2\\mathbf j+4\\mathbf k~. Find p.",
  normal,start(9,0,1),"11/2","Translate perpendicularity into a scalar equation.",
  "The product is ~3-2p+8~. Set it equal to zero.",
  "Then ~2p=11~, so ~p=\\tfrac{11}2~.");
ask("Exit · a line angle","Two line directions are ~2\\mathbf i-\\mathbf j~ and ~-\\mathbf i+2\\mathbf j~. Find the smaller line angle in degrees to one decimal place.",
  lines,start(4,1,0),"36.9","Take the absolute value of the scalar product for the smaller angle.",
  "The dot product is ~-2-2=-4~. Each length is ~\\sqrt5~.",
  "The line angle is ~\\cos^{-1}(\\tfrac45)=36.8698\\ldots^\\circ~, giving ~36.9^\\circ~.","precision");
ask("Exit · signed resolution","Find the signed component of ~-5\\mathbf i+2\\mathbf j+\\mathbf k~ along ~2\\mathbf i+\\mathbf j+2\\mathbf k~.",
  axis,start(4,1,1),-2,"Find the length of the reference direction.",
  "The dot product is ~-10+2+2=-6~. The second vector has magnitude ~\\sqrt{4+1+4}=3~.",
  "The component is ~-6\\div3=-2~. Keep the negative sign.");

export const p3ScalarProductsDeck=assemble(advancedLessons.find(l=>l.id==="p3ScalarProducts")!,groups,cards,{model:lines,seed:start(4,1,0)},{
  hook:"Reverse one arrow while keeping both lines in place. Why can the angle between the arrows change from 120° to 60° while the smaller angle between the lines stays the same?",
  objective:"Use scalar products to distinguish vector and line angles, check perpendicularity and resolve a vector along a direction.",
  success:"I can choose when to keep a sign, prove a right-angle intersection and distinguish a scalar component from a vector projection.",
  codes:"9709 P3 · 3.7 Vectors · Scalar products and applications",
  homework:"Find the angle between ~\\mathbf i+\\mathbf j~ and ~-\\mathbf i+\\mathbf k~. Find the smaller angle of lines with these directions. Resolve ~4\\mathbf i-3\\mathbf j+2\\mathbf k~ along ~2\\mathbf i+\\mathbf j+2\\mathbf k~ and give the vector projection.",
  examples,notes:[
    ["Scalar product","Multiply corresponding entries and add."],
    ["Vector angle","Keep the sign of the cosine."],
    ["Line angle","Use the magnitude of the dot product for the smaller angle."],
    ["Perpendicularity","Check zero product and, for an intersection, a common point."],
    ["Component","Divide by the length of the reference direction."]
  ]
});
