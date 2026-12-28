import {advancedLessons} from "./public-advanced-lessons";
import type {P1RevolutionModel} from "./public-p1-revolution-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1RevolutionModel>();
const disc="p1DiscSweep",distance="p1AxisDistance",vertical="p1YRevolution",ring="p1HollowRings",target="p1VolumeTarget";
const start=(slice:number,k:number,turn=0,style=0)=>[slice,k,turn,style,0];


section("Build a solid from circular sections",undefined,10,[1,2,4],
  "Rotate a region through one complete turn about the x-axis. A vertical strip reaching the axis sweeps out a disc of radius ~R=|y|~. The section area is ~\\pi R^2~. Add these areas along the axis using ~V=\\pi\\int_a^b y^2\\,dx~. If lengths are in centimetres, section areas are in cm² and the volume is in cm³.",
  ["A ramp becomes a cone","Rotate the region under ~y=2x~ from 0 to 3 about the x-axis. A section has area ~4\\pi x^2~. Hence ~V=4\\pi[x^3/3]_0^3=36\\pi~. The cone check gives ~\\pi(6^2)(3)/3=36\\pi~ cubic units."]);
ask("Identify a constant radius","The rectangle ~0\\le x\\le3~, ~0\\le y\\le2~ is rotated about the x-axis. Give the section area divided by ~\\pi~ and then the volume divided by ~\\pi~.",
  disc,start(6,1),[4,12],"Rotate a vertical segment of length 2. Its length is the radius.",
  "Every slice is a disc with area ~\\pi(2)^2=4\\pi~ square units.",
  "The length along the axis is 3, so ~V=4\\pi(3)=12\\pi~ cubic units. The two coefficients are 4 and 12.","ordered");
ask("A changing radius","The region between ~y=x~ and the x-axis from 0 to 3 makes one turn about that axis. Find k for ~V=k\\pi~.",
  disc,start(8,2),9,"Use the square of the radius as the integrand after removing the factor π.",
  "At x the radius is x, so the section area is ~\\pi x^2~.",
  "Now ~V=\\pi[x^3/3]_0^3=9\\pi~ cubic units. Hence ~k=9~.");
ask("Square the whole root expression","The region under ~y=2\\sqrt{x}~ on ~0\\le x\\le4~ rotates about the x-axis. Its volume is ~k\\pi~. Find k.",
  disc,start(6,3),32,"Square the factor 2 as well as the square root.",
  "The squared radius is ~(2\\sqrt{x})^2=4x~.",
  "Thus ~V=\\pi[2x^2]_0^4=32\\pi~ cubic units, so ~k=32~.");
ask("A curved side","The area under ~y=x^2~ between 0 and 2 is rotated about the x-axis. Find the coefficient of ~\\pi~ in the exact volume.",
  disc,start(9,4),"32/5","The section is circular. Square the function that gives its radius.",
  "The radius is ~x^2~ and the area is ~\\pi x^4~.",
  "The volume is ~\\pi[x^5/5]_0^2=32\\pi/5~ cubic units, with coefficient ~32/5~.");
ask("A tapering profile","Rotate ~0\\le y\\le3-x~ for ~0\\le x\\le3~ about the x-axis. Select every correct statement.",
  disc,start(4,5,0,1),"The radius at x = 1 is 2.|The section area at x = 1 is ~4\\pi~.|The volume is ~9\\pi~.",
  "Read the radius as a distance from the axis.",
  "At ~x=1~, ~R=3-1=2~, giving area ~4\\pi~.",
  "The volume is ~\\pi[-(3-x)^3/3]_0^3=9\\pi~. The radius shrinks to zero at 3.",
  ["The radius at x = 1 is 2.","The section area at x = 1 is ~4\\pi~.","The volume is ~9\\pi~.","The radius at x = 3 is 3."]);

section("Measure distance, including across the axis",undefined,10,[6,7,9],
  "A radius is a nonnegative distance. For a strip on one side of the axis, the farther edge gives the outer radius. If the strip crosses the axis, its rotation fills a disc. Use the larger of the two endpoint distances, counting the shared part once.",
  ["One strip crosses the axis","A vertical strip runs from ~y=-5~ to ~y=2~. Rotating about the x-axis fills a disc of radius 5. The segment above the axis traces a smaller disc already contained in the larger one. The area is ~25\\pi~ square units."]);
ask("A line below the axis","Rotate the region between ~y=-2x~ and the x-axis on ~0\\le x\\le2~ about that axis. Give the radius at ~x=1~ and then the coefficient of ~\\pi~ in the volume.",
  distance,start(6,1),[2,"32/3"],"Use the distance from the line to the axis.",
  "The radius is ~|-2x|=2x~ on this interval. At 1 it is 2.",
  "The volume is ~\\pi\\int_0^2 4x^2\\,dx=32\\pi/3~ cubic units.","ordered");
ask("A line changes sign","For ~0\\le x\\le3~, the region between ~y=x-1~ and the horizontal axis rotates about that axis. Find k for ~V=k\\pi~.",
  distance,start(4,2),3,"The line crosses the axis at 1. Squaring the distance works on both sides.",
  "Here ~R=|x-1|~. The squared radius is ~(x-1)^2~ throughout.",
  "Thus ~k=[(x-1)^3/3]_0^3=8/3-(-1/3)=3~.");
ask("A lower branch","Rotate the region from ~y=-\\sqrt{3x+1}~ up to the x-axis for ~0\\le x\\le1~ about that axis. Give the coefficient of ~\\pi~ in the volume.",
  distance,start(8,3,0,1),"5/2","Squaring the radius removes the negative sign and the square root.",
  "The radius is ~\\sqrt{3x+1}~ and the area of a section is ~\\pi(3x+1)~.",
  "Integration gives ~V=\\pi[3x^2/2+x]_0^1=5\\pi/2~ cubic units.");
ask("The farther edge changes","The region ~x-2\\le y\\le1~, ~0\\le x\\le2~ rotates about the x-axis. Give the input where the farther edge changes and then the coefficient of ~\\pi~ in the volume.",
  distance,start(3,4),[1,"10/3"],"Every strip reaches the axis. Compare 2 minus x with 1.",
  "The two distances are equal at ~2-x=1~, so ~x=1~. The radius is ~2-x~ up to 1 and then 1.",
  "The coefficient is ~\\int_0^1(2-x)^2\\,dx+\\int_1^2 1\\,dx=7/3+1=10/3~.","ordered");
ask("A gap below the axis","The rectangle ~0\\le x\\le2~, ~-3\\le y\\le-1~ rotates about the x-axis. Which volume results?",
  distance,start(6,5,0,2),"~16\\pi~","The strip never reaches the axis, so it leaves a hole.",
  "Distances from the axis are 3 and 1. Each circular ring has area ~\\pi(3^2-1^2)=8\\pi~.",
  "The length is 2, giving ~V=16\\pi~ cubic units.",
  ["~8\\pi~","~12\\pi~","~16\\pi~","~18\\pi~"]);

section("Change the axis and the variable",undefined,11,[11,12,14,15],
  "About the y-axis use horizontal strips of thickness ~dy~. Express the horizontal distance from the axis in terms of y. For a region touching the axis, use ~V=\\pi\\int_c^d x^2\\,dy~ with y limits. Check the branch of x and the boundary values.",
  ["Convert both endpoints","For ~y=3x+1~, ~0\\le x\\le2~, rotate the region from the y-axis to the line between ~y=1~ and ~y=7~. The radius is ~x=(y-1)/3~. Then ~V=\\pi[(y-1)^3/27]_1^7=8\\pi~ cubic units."]);
ask("Choose the horizontal radius","The region between the y-axis and the positive branch of ~y=x^2~ for ~0\\le y\\le4~ rotates about the y-axis. Give the radius at ~y=1~ and then the coefficient of ~\\pi~ in its volume.",
  vertical,start(3,1),[1,8],"Solve for the nonnegative x-coordinate at each y.",
  "The radius is ~x=\\sqrt y~, giving 1 at ~y=1~. The squared radius is y.",
  "Hence ~V=\\pi[y^2/2]_0^4=8\\pi~ cubic units.","ordered");
ask("A vertical cone","For ~0\\le y\\le2~, the region ~0\\le x\\le2y~ rotates about the y-axis. Find k for ~V=k\\pi~.",
  vertical,start(6,2),"32/3","Use y as the variable of integration.",
  "The radius is ~2y~, so ~x^2=4y^2~.",
  "The coefficient is ~[4y^3/3]_0^2=32/3~. A cone of height 2 and radius 4 gives the same volume.");
ask("Change the limits","The segment of ~y=2x+1~ from ~x=0~ to ~x=2~ is rotated about the y-axis together with the region between the segment and the axis over its y range. Give the lower and upper y limits and then the coefficient of ~\\pi~ in the volume.",
  vertical,start(9,3,0,1),[1,5,"16/3"],"Convert each endpoint before writing the integral.",
  "The endpoint heights are 1 and 5. A horizontal radius is ~x=(y-1)/2~.",
  "Therefore ~V/\\pi=[(y-1)^3/12]_1^5=64/12=16/3~.","ordered");
ask("A sideways parabola","Rotate ~0\\le x\\le y^2~, ~0\\le y\\le2~ about the y-axis. Which integral gives the volume?",
  vertical,start(6,4),"~\\pi\\int_0^2 y^4\\,dy~","The boundary already gives x as a function of y.",
  "The horizontal radius is ~y^2~, giving circular area ~\\pi y^4~.",
  "Use y limits 0 and 2 to obtain ~\\pi\\int_0^2 y^4\\,dy~.",
  ["~\\pi\\int_0^2 y^2\\,dy~","~\\pi\\int_0^2 y^4\\,dy~","~\\pi\\int_0^4 y^4\\,dy~","~\\int_0^2 y^4\\,dy~"]);
ask("Build a hemisphere","The first-quadrant region ~x^2+y^2\\le9~ is rotated about the y-axis. Give the coefficient of ~\\pi~ in the volume.",
  vertical,start(6,5),18,"Find the squared horizontal distance directly from the circle equation.",
  "At height y the squared radius is ~9-y^2~ for ~0\\le y\\le3~.",
  "The coefficient is ~[9y-y^3/3]_0^3=27-9=18~.");

section("Remove the missing centre",undefined,12,[16,17,19,20],
  "A washer is a circular section with a circular hole. Measure outer radius R and inner radius r from the same axis. The material has area ~\\pi(R^2-r^2)~. Squaring the thickness ~R-r~ gives the area of a different disc. Keep the same limits for both radii.",
  ["A hollow sleeve","For ~1\\le x\\le4~, rotate the band ~2\\le y\\le5~ about the x-axis. The section area is ~\\pi(25-4)=21\\pi~. The length is 3, so the volume is ~63\\pi~ cubic units. A disc of radius 3 would fill only ~9\\pi~ square units per section."]);
ask("Constant thickness, changing area","Rotate ~x\\le y\\le x+1~, ~0\\le x\\le3~ about the x-axis. Give the coefficient of ~\\pi~ in the section area at ~x=2~ and then in the volume.",
  ring,start(8,1),[5,12],"At the same x, subtract the squares of the two distances.",
  "The squared-radius difference is ~(x+1)^2-x^2=2x+1~, equal to 5 at 2.",
  "The volume is ~\\pi[x^2+x]_0^3=12\\pi~ cubic units.","ordered");
ask("A hollow curved band","The bounded region between ~y=4-x^2~ and ~y=3~ is revolved about the x-axis. Find k for ~V=k\\pi~.",
  ring,start(6,2),"136/15","Find the intersections and square the whole upper expression.",
  "The limits are ~-1,1~. Subtract the inner square to obtain ~(4-x^2)^2-9=7-8x^2+x^4~.",
  "By symmetry ~k=2[7x-8x^3/3+x^5/5]_0^1=2(7-8/3+1/5)=136/15~.");
ask("Line outside parabola","Rotate the bounded region between ~y=2x~ and ~y=x^2~ about the x-axis. Give the coefficient of ~\\pi~ in the volume.",
  ring,start(6,3),"64/15","Find where the two curves meet. Use the higher curve as the outer radius on this interval.",
  "The intersections have inputs 0 and 2. Since ~2x\\ge x^2\\ge0~ there, the squared-radius difference is ~4x^2-x^4~.",
  "Use ~[4x^3/3-x^5/5]_0^2=32/3-32/5=64/15~.");
ask("Remove a widening core","The region between ~y=3~ and ~y=\\sqrt x~ from ~x=0~ to their intersection is rotated about the x-axis. Find the upper limit and then the coefficient of ~\\pi~ in the volume.",
  ring,start(6,4),[9,"81/2"],"At the right endpoint the hole reaches the outside.",
  "From ~\\sqrt x=3~ find ~x=9~. The section area is ~\\pi(9-x)~.",
  "Its integral is ~\\pi[9x-x^2/2]_0^9=81\\pi/2~ cubic units.","ordered");
ask("A washer around the vertical axis","For ~0\\le y\\le2~, rotate ~y^2\\le x\\le4~ about the y-axis. Find k for ~V=k\\pi~.",
  ring,start(6,5),"128/5","Use horizontal distances to the y-axis.",
  "Outer radius 4 and inner radius ~y^2~ give section area ~\\pi(16-y^4)~.",
  "Integration gives ~k=[16y-y^5/5]_0^2=32-32/5=128/5~.");

section("Work backwards from a target volume",undefined,11,[21,22,24,27],
  "If an end plane is unknown, use it as a variable upper bound. Integrate the section area before setting the result equal to the given volume. Reject lengths outside the original interval. Check the units and substitute your result into the volume formula.",
  ["Set a filling level","A vessel has radius ~\\sqrt{3y}~ cm at height y cm. Up to height h its capacity is ~\\pi\\int_0^h 3y\\,dy=3\\pi h^2/2~ cm³. For a volume of ~24\\pi~ cm³ solve ~h^2=16~. The physical height is 4 cm."]);
ask("Choose the cut plane","The region under ~y=\\sqrt x~ from 0 to ~h>0~ is rotated about the x-axis. Its volume is ~8\\pi~. Find h.",
  target,start(6,1),4,"Integrate x up to the unknown positive endpoint.",
  "The volume is ~\\pi[x^2/2]_0^h=\\pi h^2/2~.",
  "Set ~h^2/2=8~ and take the positive root ~h=4~.");
ask("A prescribed cylinder volume","A rectangle from ~x=0~ to ~x=h~ and ~y=0~ to ~y=2~ is rotated about the x-axis. Its volume is ~10\\pi~ cm³, with all lengths in centimetres. Find h in cm.",
  target,start(10,2),"5/2","Compute the area of one section first.",
  "The constant radius is 2 cm, giving section area ~4\\pi~ cm².",
  "The equation ~4\\pi h=10\\pi~ gives ~h=5/2~ cm.");
ask("An end plane on a cone","Rotate the region under ~y=x~ from ~x=0~ to ~x=h~ about the x-axis. Its volume is ~9\\pi/8~. Find the positive value of h.",
  target,start(6,3),"3/2","The section area grows as the square of the distance from the tip.",
  "The volume is ~\\pi\\int_0^h x^2\\,dx=\\pi h^3/3~.",
  "From ~h^3/3=9/8~ obtain ~h^3=27/8~, so ~h=3/2~.");
ask("Find height and squared radius","For ~0\\le y\\le h~, a profile ~0\\le x\\le\\sqrt{2y}~ rotates about the y-axis. Its volume is ~25\\pi~. Give the positive height and then the squared radius at the top.",
  target,start(8,4),[5,10],"Write the integral in terms of y.",
  "The volume is ~\\pi\\int_0^h 2y\\,dy=\\pi h^2~. Hence ~h=5~.",
  "The top squared radius is ~2h=10~ square units.","ordered");
ask("A hollow spacer","Rotating ~1\\le y\\le3~ from ~x=0~ to ~x=h~ about the x-axis gives a hollow spacer of volume ~36\\pi~ mm³. All lengths are in mm. Find h.",
  target,start(9,5),"9/2","Subtract the hole from every full disc.",
  "One section has area ~\\pi(3^2-1^2)=8\\pi~ mm².",
  "The length satisfies ~8\\pi h=36\\pi~. Hence ~h=9/2~ mm.");
ask("Double the endpoint","A profile under ~y=\\sqrt x~ from 0 to ~h>0~ rotates about the x-axis. Select every true statement when h doubles.",
  target,start(6,1),"The volume is multiplied by 4.|The last disc area doubles.|The end radius is multiplied by ~\\sqrt2~.",
  "Write the radius, end area and volume separately as powers of h.",
  "The end radius is ~\\sqrt h~, its section area is ~\\pi h~ and the total volume is ~\\pi h^2/2~.",
  "Replacing h by ~2h~ multiplies these by ~\\sqrt2~, 2 and 4 respectively.",
  ["The volume is multiplied by 4.","The last disc area doubles.","The end radius is multiplied by ~\\sqrt2~.","The volume doubles."]);
ask("Only the last part","The region between ~x=0~ and ~x=\\sqrt{2y}~ for ~2\\le y\\le5~ is rotated about the y-axis. Give the coefficient of ~\\pi~ in its volume.",
  target,start(10,4),21,"Subtract the volume accumulated up to 2 from the volume accumulated up to 5.",
  "The volume up to a positive height h is ~\\pi\\int_0^h 2y\\,dy=\\pi h^2~.",
  "The required difference is ~\\pi(25-4)=21\\pi~ cubic units.");

section("Exit check",undefined,6,[28,29,30],
  "Name the axis, select perpendicular strips and decide whether they leave a hole. Match the bounds to the variable and include the factor π in the volume.",
  ["Check a hollow section","At one height an annulus has outer radius 6 cm and inner radius 4 cm. Its area is ~\\pi(36-16)=20\\pi~ cm². If it stays constant over a height of 1.5 cm, the volume is ~30\\pi~ cm³."]);
ask("Detect double counting","A strip from ~y=-1.5~ to ~y=1~ at ~x=0.5~ rotates about the x-axis. Find the coefficient of ~\\pi~ in the cross-sectional area.",
  distance,start(3,4,0,2),"9/4","The strip contains the axis. Compare the two distances.",
  "The rotation fills a disc with radius ~\\max(1.5,1)=1.5~.",
  "The area is ~\\pi(1.5)^2=9\\pi/4~ square units. The smaller disc is already included.");
ask("Choose the correct washer","Rotate the region between ~y=2x~ and ~y=x^2~ for ~0\\le x\\le2~ about the x-axis. Which expression gives its volume?",
  ring,start(6,3,0,2),"~\\pi\\int_0^2(4x^2-x^4)\\,dx~","The two radii are measured from the same axis.",
  "The line is farther from the axis. A washer has area ~\\pi[(2x)^2-(x^2)^2]~.",
  "Integrate ~\\pi(4x^2-x^4)~ from 0 to 2. Squaring the difference would count a different region.",
  ["~\\pi\\int_0^2(2x-x^2)^2\\,dx~","~\\pi\\int_0^2(4x^2-x^4)\\,dx~","~\\pi\\int_0^2(x^4-4x^2)\\,dx~","~\\int_0^2(4x^2-x^4)\\,dx~"]);
ask("Use a new lower level","The region between ~x=0~ and ~x=\\sqrt y~ for ~1\\le y\\le4~ rotates about the y-axis. Give the coefficient of ~\\pi~ in the volume.",
  vertical,start(12,6),"15/2","Use the actual y limits rather than starting at the origin.",
  "The radius squared is y, so the section area is ~\\pi y~.",
  "The coefficient is ~[y^2/2]_1^4=8-1/2=15/2~.");

export const p1RevolutionDeck=assemble(advancedLessons.find(l=>l.id==="p1Revolution")!,groups,cards,{model:disc,seed:start(6,2)},{
  hook:"Turn a strip around an axis. When does it make a disc and when does it leave a hole?",
  objective:"Use discs and washers to find exact volumes about either coordinate axis and work back to a missing boundary.",
  success:"I can draw a perpendicular section, measure both radii and select bounds for the correct integration variable.",
  codes:"9709 P1 · 1.8 Integration · Volumes of revolution",
  homework:"Rotate the area under ~y=3x~ from 0 to 2 about the x-axis. Rotate ~1\\le x\\le y+1~ for ~0\\le y\\le3~ about the y-axis. Find the positive h if rotating ~0\\le y\\le\\sqrt x~ for ~0\\le x\\le h~ about the x-axis gives volume ~18\\pi~. Give both volumes exactly.",
  examples,notes:[
    ["Axis","Take sections perpendicular to the axis of rotation."],
    ["Discs","A strip reaching the axis gives area ~\\pi R^2~. R is a distance."],
    ["Washers","Remove the inner disc using ~\\pi(R^2-r^2)~."],
    ["Variable","About the x-axis integrate with respect to x. About the y-axis use y."],
    ["Checks","Keep the correct interval, factor π and cubic units. A shared volume must be counted once."]
  ]
});
