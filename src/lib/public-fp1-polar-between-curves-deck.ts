import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarBetweenModel} from "./public-fp1-polar-between-curves-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarBetweenModel>();
const a="fp1PolarRing",b="fp1PolarCrescent",c="fp1PolarLens",d="fp1PolarChord",e="fp1PolarEnvelope";
const start=(...v:number[])=>[...v,0];

section("Subtract two sectors",undefined,10,[1,2,4],
  "On a fixed ray let R be the outer radius and r the inner radius. The strip has area ~\\tfrac12(R^2-r^2)\\,d\\theta~. The difference of squares retains the distance of the strip from O.",
  ["A curved track","A track between radii 3 and 7 turns from ~\\pi/9~ to ~4\\pi/9~. Its area is ~\\tfrac12(49-9)(\\pi/3)=20\\pi/3~. A track of the same width between radii 1 and 5 would cover only ~4\\pi~ through this angle."]);
ask("Cut a quarter ring","The region ~1\\le r\\le4~ lies between the rays zero and ~\\pi/2~. Find its area as a multiple of π.",
  a,start(3,0),"15/4","Subtract the smaller quarter disc.",
  "The two contributions are ~16\\pi/4~ and ~\\pi/4~.",
  "Their difference is ~15\\pi/4~.");
ask("Slide the inner boundary","For ~3\\le r\\le4~ and ~0\\le\\theta\\le\\pi~, calculate the area divided by π.",
  a,start(6,1),"7/2","The outer and inner radii have the same limits.",
  "The squared radii differ by ~16-9=7~.",
  "Half this difference times π gives ~7\\pi/2~.");
ask("Diagnose a missing factor","A student uses ~\\tfrac12(4-3)^2h~ for the area between radii 3 and 4 through an angle ~h>0~ of less than one turn. By what factor should this result be multiplied?",
  a,start(2,1),7,"Factorise the difference of squares.",
  "The correct expression is ~\\tfrac12(4-3)(4+3)h~.",
  "Dividing it by the proposed answer gives ~7/1=7~.");
ask("A widening gap","For ~0\\le\\theta\\le1~, find the area between ~r=3+\\theta~ and ~r=1+\\theta~.",
  a,start(4,0),5,"The radial gap is constant but the sum is changing.",
  "The area integrand is ~\\tfrac12(2)(4+2\\theta)=4+2\\theta~.",
  "Hence ~A=[4\\theta+\\theta^2]_0^1=5~.");
ask("Unknown inner radius","A ring sector of outer radius 5 and angle ~4\\pi/3~ has area ~6\\pi~. Find its inner radius.",
  a,start(8,1),4,"Set up an equation for the squared radius.",
  "Solve ~\\tfrac12(25-r^2)(4\\pi/3)=6\\pi~.",
  "This gives ~25-r^2=9~, hence ~r=4~ since a radius is non-negative.");

section("Inside one and outside another",undefined,10,[6,7,9,10],
  "Solve for the intersections, then test a ray in the proposed range. The radius on the outer boundary must be at least as large as the inner one throughout.",
  ["Two crossing circles","Inside ~r=6\\cos\\theta~ and outside ~r=3~, the crossings satisfy ~\\cos\\theta=1/2~. At zero the first radius is larger. Reflection gives ~A=\\int_0^{\\pi/3}(36\\cos^2\\theta-9)\\,d\\theta~. Thus ~A=[9\\theta+9\\sin2\\theta]_0^{\\pi/3}=3\\pi+9\\sqrt3/2~."]);
ask("Locate a crescent","Inside ~r=4\\cos\\theta~ and outside ~r=2~, find the angular width of the region as a multiple of π.",
  b,start(6,0),"2/3","Both crossings matter.",
  "The requirement ~4\\cos\\theta\\ge2~ gives ~-\\pi/3\\le\\theta\\le\\pi/3~ near the positive axis.",
  "Subtracting the limits gives ~2\\pi/3~.");
ask("Account for reflection","For the complete region inside ~r=4\\cos\\theta~ and outside ~r=2~, what constant k is needed in ~A=k\\int_0^{\\pi/3}(16\\cos^2\\theta-4)\\,d\\theta~?",
  b,start(3,0),1,"The integral shown covers positive angles only.",
  "The half in the area formula gives the upper area.",
  "Reflection doubles it, so ~k=2(1/2)=1~.");
ask("Keep the sine contribution","The area inside ~r=4\\cos\\theta~ and outside ~r=2~ is ~a\\pi+b\\sqrt3~ for rational a and b. Enter ~a,b~.",
  b,start(6,0),["4/3",2],"Simplify the doubled integrand.",
  "With symmetry, integrate ~4+8\\cos2\\theta~ from zero to ~\\pi/3~.",
  "The result is ~[4\\theta+4\\sin2\\theta]_0^{\\pi/3}=4\\pi/3+2\\sqrt3~.","ordered");
ask("A special fixed radius","Find the entire area inside ~r=4\\cos\\theta~ and outside ~r=2\\sqrt2~.",
  b,start(6,1),4,"The constant terms cancel.",
  "The upper crossing is at ~\\pi/4~. With reflection the integrand is ~16\\cos^2\\theta-8=8\\cos2\\theta~.",
  "This gives ~[4\\sin2\\theta]_0^{\\pi/4}=4~.");
ask("Change the orientation","Find the area inside ~r=8\\sin\\theta~ and outside ~r=4\\sqrt2~.",
  b,start(4,1),16,"Reflect about the upward ray.",
  "The limits are ~\\pi/4~ and ~3\\pi/4~. The area integrand simplifies to ~-16\\cos2\\theta~.",
  "Evaluating ~[-8\\sin2\\theta]_{\\pi/4}^{3\\pi/4}~ gives 16.");

section("Inside both curves",undefined,11,[11,12,14,15],
  "For two discs containing O on their boundaries, the common region runs from O to the nearer arc wherever both radii are positive. Split at rays where this arc changes.",
  ["A diagonal mirror","For ~r=6\\cos\\theta~ and ~r=6\\sin\\theta~ the shared lens lies in the first quadrant. The sine arc is nearer up to ~\\pi/4~. Reflection in ~y=x~ gives ~A=36\\int_0^{\\pi/4}\\sin^2\\theta\\,d\\theta=9\\pi/2-9~. The arcs also share O."]);
ask("Pick the correct arc","For the common interior of ~r=4\\cos\\theta~ and ~r=4\\sin\\theta~, which is the outer radius of the shading at ~\\theta=\\pi/6~?",
  c,start(2,0),"~2~","A point must lie inside both discs.",
  "The radii are ~2\\sqrt3~ and 2.",
  "A radius greater than two would leave the sine disc. The correct bound is 2.",["~2\\sqrt3~","~2~","~4~","~2\\sqrt3-2~"]);
ask("Find the change of boundary","The common part of ~r=4\\cos\\theta~ and ~r=4\\sin\\theta~ switches arc at ~k\\pi~ inside the first quadrant. Give k.",
  c,start(3,0),"1/4","Use a shared positive radius.",
  "Equating gives ~\\tan\\theta=1~.",
  "The only solution in the quadrant is ~\\theta=\\pi/4~.");
ask("Half a small lens","For ~r=2\\cos\\theta~ and ~r=2\\sin\\theta~, the overlap below ~y=x~ has area ~\\pi/4-b~ with b rational. Find b.",
  c,start(3,1),"1/2","Use the smaller radius until the diagonal.",
  "The integral is ~2\\int_0^{\\pi/4}\\sin^2\\theta\\,d\\theta~.",
  "This equals ~[\\theta-\\tfrac12\\sin2\\theta]_0^{\\pi/4}=\\pi/4-1/2~.");
ask("Complete the lens","The area common to ~r=4\\cos\\theta~ and ~r=4\\sin\\theta~ is ~a\\pi+b~ for integers a and b. Enter ~a,b~.",
  c,start(6,0),[2,-4],"The second piece is the reflection of the first.",
  "Double ~\\tfrac12\\int_0^{\\pi/4}16\\sin^2\\theta\\,d\\theta~.",
  "This gives ~[8\\theta-4\\sin2\\theta]_0^{\\pi/4}=2\\pi-4~.","ordered");
ask("Use the total disc areas","For ~r=2\\cos\\theta~ and ~r=2\\sin\\theta~, find the area inside at least one disc to three decimal places.",
  c,start(6,1),"5.712","Add the disc areas and subtract the shared part once.",
  "Each disc has radius one. The overlap is ~4\\int_0^{\\pi/4}\\sin^2\\theta\\,d\\theta=\\pi/2-1~.",
  "The union is ~2\\pi-(\\pi/2-1)=3\\pi/2+1=5.712388\\ldots~.","precision");

section("When one boundary is a line",undefined,10,[16,17,19],
  "Replace a straight line by its radial distance on each ray. For ~x=d>0~, the radius is ~d\\sec\\theta~ on rays with positive cosine. Integrate its square using tangent.",
  ["A vertical cut","In the disc ~r\\le6~, take the part to the right of ~x=3~. The limits come from ~6\\cos\\theta=3~. Symmetry reduces the area to ~\\int_0^{\\pi/3}(36-9\\sec^2\\theta)\\,d\\theta~. The result ~12\\pi-9\\sqrt3~ is also sector minus triangle."]);
ask("Where the ray reaches the chord","The ray ~\\theta=\\pi/4~ enters the part ~x\\ge2~ of the disc ~r\\le4~ at radius p. Find ~p^2~.",
  d,start(3,0),8,"The horizontal component is 2 at entry.",
  "Use ~p\\cos(\\pi/4)=2~, so ~p=2\\sqrt2~.",
  "Squaring gives ~p^2=8~.");
ask("The complete segment","In ~r\\le4~ and ~x\\ge2~, the area is ~16\\pi/3-b\\sqrt3~ for rational b. Find b.",
  d,start(4,0),4,"The upper intersection satisfies ~4\\cos\\theta=2~.",
  "Integrate ~16-4\\sec^2\\theta~ from zero to ~\\pi/3~ after reflection.",
  "The result is ~[16\\theta-4\\tan\\theta]_0^{\\pi/3}=16\\pi/3-4\\sqrt3~.");
ask("Move the cut above O","Inside ~r\\le4~ and above ~y=2~, give the two bounding angles in ~[0,\\pi]~ in increasing order as multiples of π.",
  d,start(4,1),["1/6","5/6"],"At an endpoint the radius is four.",
  "The projection equation is ~4\\sin\\theta=2~.",
  "The angles are ~\\pi/6~ and ~5\\pi/6~.","ordered");
ask("A sector with the centre removed","Find the area inside ~r=4~, to the right of ~x=2~ and between ~-\\pi/4~ and ~\\pi/4~ to three decimal places.",
  d,start(3,0),"8.566","The given limits are inside the full segment.",
  "By symmetry evaluate ~[16\\theta-4\\tan\\theta]_0^{\\pi/4}=4\\pi-4~.",
  "This is ~8.566370\\ldots~, or 8.566.","precision");
ask("A different chord","The line ~x=3~ cuts ~r=5~. Its right-hand segment has area ~25\\cos^{-1}(3/5)-c~. Find the integer c.",
  d,start(4,0),12,"The right triangle has sides 3, 4, 5.",
  "At the upper endpoint ~\\tan\\theta=4/3~.",
  "The term to subtract from ~25\\theta~ is ~9\\tan\\theta=12~.");

section("Switch between overlap and union",undefined,12,[21,22,24,26],
  "When both regions start at O, use the smaller radial bound for their overlap and the larger one for their union. Decide this on each interval between crossings.",
  ["A quadrant shared by two cardioids","With ~r=1\\pm\\cos\\theta~ in the first quadrant, the minus curve is nearer. Its area there is ~\\tfrac12\\int_0^{\\pi/2}(1-\\cos\\theta)^2\\,d\\theta=3\\pi/8-1~. The plus curve gives the union there, with area ~3\\pi/8+1~. Adding the two areas recovers the two original sector areas."]);
ask("Follow the nearer boundary","For ~r=2(1\\pm\\cos\\theta)~, find the outer radius of their common interior at ~\\pi/3~.",
  e,start(2,0),1,"Evaluate both signs.",
  "The radii on this ray are 3 and 1.",
  "Both shapes contain the interval from zero to one.");
ask("Follow the farther boundary","For ~r=2(1\\pm\\cos\\theta)~, find the outer radius of the union at ~2\\pi/3~.",
  e,start(4,1),3,"At this angle cosine is negative.",
  "Substituting ~-1/2~ gives 1 for the plus curve and 3 for the minus curve.",
  "The union reaches radius 3.");
ask("Count the switches","For ~r=2(1\\pm\\cos\\theta)~, how many rays in one turn change which cardioid bounds the overlap?",
  e,start(3,0),2,"Check the sign of the difference of radii.",
  "Their difference is ~4\\cos\\theta~. Its sign changes at ~\\pi/2~ and ~3\\pi/2~.",
  "There are two changes. The shared pole gives no extra switching ray.");
ask("A small shared region","For ~r=2(1\\pm\\cos\\theta)~, the full common area is ~a\\pi-b~ for positive integers a and b. Give ~a,b~.",
  e,start(12,0),[6,16],"Measure one quadrant and use both axes of symmetry of the overlap.",
  "In the first quadrant integrate ~3-4\\cos\\theta+\\cos2\\theta~ to get ~3\\pi/2-4~.",
  "The four pieces have equal area. Multiplication gives ~6\\pi-16~.","ordered");
ask("One combined shape","For ~r=2(1\\pm\\cos\\theta)~, the union has area ~6\\pi+b~ where b is rational. Find b.",
  e,start(12,1),16,"Use the plus curve in the first quadrant.",
  "Its area there is ~[3\\theta+4\\sin\\theta+\\tfrac12\\sin2\\theta]_0^{\\pi/2}=3\\pi/2+4~.",
  "Four congruent quadrants give ~6\\pi+16~.");
ask("Exactly one interior","For ~r=2(1\\pm\\cos\\theta)~, find the total area that is inside exactly one cardioid.",
  e,start(6,1),32,"Remove the common part from the union.",
  "In one quadrant the difference integrand is ~8\\cos\\theta~ on ~[0,\\pi/2]~.",
  "Its integral is 8. Four such quadrants give 32.");
ask("An independent check","For ~r=2(1\\pm\\cos\\theta)~, add the union area to the common area. Give the result as a multiple of π.",
  e,start(9,0),12,"Count how many times each original point occurs.",
  "The sum equals the sum of the original areas. Each full cardioid has area ~\\int_0^{2\\pi}(3\\pm4\\cos\\theta+\\cos2\\theta)\\,d\\theta=6\\pi~.",
  "The sum is ~12\\pi~.");

section("Exit check",undefined,7,[28,29,30],
  "Draw one ray, mark where it enters and leaves the target, then choose limits and test whether the boundaries switch.",
  ["A centred band","For ~2\\le r\\le5~ and ~-\\pi/3\\le\\theta\\le\\pi/3~, use ~\\tfrac12(25-4)(2\\pi/3)=7\\pi~. If only the upper half is used, its answer must be doubled."]);
ask("Exit · a changing width","Between ~r=2+\\theta~ and ~r=2-\\theta~ on ~[0,1]~, find the area.",
  a,start(2,0),2,"The outer radius is the one with the plus sign.",
  "The integrand is ~\\tfrac12(2\\theta)(4)=4\\theta~.",
  "Integrating gives ~[2\\theta^2]_0^1=2~.");
ask("Exit · a larger lens","For the common interior of ~r=8\\cos\\theta~ and ~r=8\\sin\\theta~, the area is ~a\\pi-b~ for integers a and b. Give ~a,b~.",
  c,start(6,0),[8,16],"Double the section below the diagonal.",
  "This gives ~64\\int_0^{\\pi/4}\\sin^2\\theta\\,d\\theta~.",
  "Evaluation gives ~[32\\theta-16\\sin2\\theta]_0^{\\pi/4}=8\\pi-16~.","ordered");
ask("Exit · a diagonal triangle","In the disc ~r\\le6~, the segment with ~x\\ge3\\sqrt2~ has area ~a\\pi-b~ for integers a and b. Give ~a,b~.",
  d,start(3,0),[9,18],"The upper crossing is at ~\\pi/4~.",
  "Symmetry gives ~[36\\theta-18\\tan\\theta]_0^{\\pi/4}~.",
  "The result is ~9\\pi-18~.","ordered");

export const fp1PolarBetweenDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarBetween")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Two tracks have the same width and turn through the same angle. Why does the one farther from the centre need more material?",
  objective:"Use entry and exit radii to find an area between curves, including common regions and straight cuts.",
  success:"I can identify the shaded radial interval, split it when the boundary changes and check the result by symmetry.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Areas between polar curves",
  homework:"Find the area inside ~r=6\\cos\\theta~ and outside ~r=3\\sqrt2~. Find the overlap of ~r=10\\sin\\theta~ and ~r=10\\cos\\theta~ by splitting at the diagonal and verify it using two circular segments. Calculate the area in ~r\\le8~ above ~y=4~.",
  examples,notes:[
    ["Strip","The integrand is ~\\tfrac12(R^2-r^2)~ for outer radius R and inner radius r."],
    ["Limits","Test a ray between consecutive intersections before choosing the bounds."],
    ["Common interior","From O, stop at the nearer curve wherever both regions are present."],
    ["Union","From O, reach the farther boundary if both regions fill their rays from the pole."],
    ["Straight line","For ~x=d>0~ measure ~r=d\\sec\\theta~ on rays with positive cosine."]
  ]
});
