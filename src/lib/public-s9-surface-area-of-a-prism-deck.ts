import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-surface-symmetry";

const space="lower-0862-s9-units-volume",right="lower-0862-s9-pythagoras";
const skin="s9CylinderSkin",tent="s9Shelter",pair="s9CylinderPair";
const exact=" Give the coefficient of π in the area in cm².";
section("Unroll, sketch and reconstruct",reader,17,[1,2,3,5],
  "Cut a right cylinder from rim to rim and roll the curved sheet open. The width is one circumference and the height stays the same. The curved area is ~2\\pi rh~. Add ~\\pi r^2~ per circular face. For a right prism, every edge around its end produces a rectangle along its length.",
  ["A pencil pot","A cylindrical pot is 11 cm high with radius 2 cm. On a sketch, draw a rectangle of width ~4\\pi~ cm and height 11 cm. Attach just one disc. The outside area is ~44\\pi+4\\pi=48\\pi~ cm². Ignore thickness."]);
ask("Find the seam","Cut a closed cylinder of radius 4 cm and height 9 cm along the vertical seam. Fully unroll its net and face it towards you. What are the width of the strip in cm, as a multiple of π, and the number of discs? Enter the coefficient first.",skin,[4,9,2,0,30,0],[8,2],
  "Track the edge that touched a circular rim.","The rim goes once round the circle, so the width is ~2\\pi\\times4=8\\pi~ cm.","There is a disc at each end. Neither disc changes the strip width.","ordered");
ask("Wrap and seal","A closed metal cylinder has diameter 14 cm and height 8 cm. Find the curved area followed by the total outside area. Give both coefficients of π in cm².",skin,[7,8,2,45,18,0],[112,210],
  "Which number is the radius?","The rectangle measures ~14\\pi~ cm by 8 cm, giving ~112\\pi~ cm².","Both discs together add ~2\\times49\\pi~ cm². The total is ~210\\pi~ cm².","ordered");
ask("Roof panels only","An A-frame shelter is 7 m long. Its isosceles end is 6 m across and 4 m high. Find the fabric area in m² for the two sloping rectangles alone. Explain why using 4 m as their width would leave a gap.",tent,[6,4,7,0,0,0,35,0],70,
  "Look straight at the triangular end. Drop a perpendicular from the top to the midpoint.","Each slope measures ~\\sqrt{3^2+4^2}=5~ m. The vertical rise would fall short by 1 m on each panel.","The two panels use ~2\\times5\\times7=70~ m².");
ask("Storm panels","An 8 m long shelter has an isosceles end 10 m wide with rise 12 m. Cover both slopes, the floor and just the back end. Find the area in m². Turn it to check the entrance stays open.",tent,[10,12,8,1,1,0,30,0],348,
  "List the four covered faces.","Each slope is ~\\sqrt{5^2+12^2}=13~ m. Roof and floor use ~2\\times13\\times8+10\\times8=288~ m².","The single triangular back adds ~10\\times12/2=60~ m². The total is 348 m².");
ask("Height from a cutting plan","A cylinder closed at both ends needs ~168\\pi~ cm² of sheet. Its radius is 6 cm. How tall is it in cm? Set the height to verify your result.",skin,[6,5,2,100,0,0],8,
  "Remove both discs from the allowance.","The discs need ~72\\pi~ cm², leaving ~96\\pi~ cm² for a strip of width ~12\\pi~ cm.","Divide the area by the width to recover the height of 8 cm.");

section("Which faces receive paint?",space,16,[6,8,9,11],
  "Shade only the faces that can be reached. A face glued to a support contributes nothing. Count the outside of each sheet once. Keep π in the calculation until you need to quote a cost or buy a whole number of tins.",
  ["An upright post","A cylindrical post, radius 0.2 m and height 2 m, stands on concrete. Paint the side and top. The area is ~2\\pi(0.2)(2)+\\pi(0.2)^2=0.84\\pi~ m², about 2.64 m². The bottom stays bare."]);
ask("Sleeve for a print roller","A roller has radius 3.5 cm. Its cylindrical side is 20 cm long. A rubber sleeve fits round it exactly. Find the area of one face of the sleeve before fitting."+exact,skin,[3.5,20,0,100,0,0],140,
  "Look for circular pieces in the sleeve.","The sleeve has two open rims. Only the rectangle is required.","Its area is ~7\\pi\\times20=140\\pi~ cm².");
ask("Add a safety cap","The same 3.5 cm radius, 20 cm long roller now needs one circular rubber patch over a single end as well as the sleeve. Find the combined area."+exact,skin,[3.5,20,1,55,20,0],152.25,
  "One patch is enough.","The sleeve needs ~2\\pi(3.5)(20)=140\\pi~ cm².","The patch adds ~3.5^2\\pi=12.25\\pi~ cm², giving ~152.25\\pi~ cm² altogether.");
ask("A painted column","A cylinder with diameter 3 m and height 7 m stands on a base. Paint its curved surface and its top. Find the area in m² to the nearest tenth.",skin,[1.5,7,1,0,45,0],73,
  "Calculate with a radius of 1.5 m.","The side has area ~21\\pi~ m². The top adds ~2.25\\pi~ m².","Together this gives ~23.25\\pi=73.042\\ldots~ m², or 73.0 m² to one decimal place.");
ask("Allow for two coats","For six columns each needing ~23.25\\pi~ m² per coat, buy enough paint for two coats. A tin covers 40 m² once and costs $18. Find the number of tins and then the total cost in dollars.",skin,[1.5,7,1,100,0,0],[22,396],
  "Combine the areas before rounding the tin count.","The paint covers ~12\\times23.25\\pi=279\\pi~ m². Dividing by 40 gives about 21.91 tins.","Buy 22 whole tins at $18 each. That costs $396.","ordered");
ask("A roof against the wall","A right triangular prism forms an attic. Its isosceles ends are 16 m wide and 6 m high. It is 11 m long. The floor and one end touch the building. Paint the remaining outside surfaces. What area in m² receives paint?",tent,[16,6,11,0,1,0,64,0],268,
  "Sketch the part seen above the building and mark the hidden triangle.","The slope is ~\\sqrt{8^2+6^2}=10~ m. Two rectangles cover ~2\\times10\\times11=220~ m².","Only one triangle is exposed. Add ~16\\times6/2=48~ m² to get 268 m².");
ask("Challenge a shortcut","A pupil treats a closed cylinder as three equal pieces because the net has three parts. For radius 4 cm and height 10 cm, divide the area of the strip by the area of ONE disc. Which ratio disproves the claim?",skin,[4,10,2,100,0,0],5,
  "Compare a rectangle and a circle in the same units.","The curved sheet has area ~80\\pi~ cm². Each disc has area ~16\\pi~ cm².","The quotient is 5. Counting parts alone tells us little about area.");

section("Test designs under a constraint",right,18,[12,13,14,15],
  "Compare like with like. If the height stays fixed, doubling the radius doubles the circumference but multiplies disc area by four. If volume stays fixed, the height must change as well. For an equilateral end you know each slant and can derive the rise using Pythagoras.",
  ["Height of an equilateral triangle","Bisect a 6 cm side. The right triangle has hypotenuse 6 cm and short side 3 cm. Its perpendicular height is ~\\sqrt{6^2-3^2}=3\\sqrt3~ cm. Both triangular ends together have area ~18\\sqrt3~ cm²."]);
ask("Double the radius","Two closed cylinders are 12 cm tall. A has radius 2 cm and B has radius 4 cm. Divide B’s curved area by A’s, then divide B’s volume by A’s. Predict the factors before testing.",pair,[2,12,4,0,12,32,0],[2,4],
  "Compare the powers of r in the two formulas.","The strip height stays 12. Its width doubles, so curved area doubles.","Circular base area quadruples. The common height makes the volume factor 4 too.","ordered");
ask("Include both discs","For the same closed cylinders of height 12 cm and radii 2 cm and 4 cm, how much more material does B need than A? Use the exact total areas."+exact,pair,[2,12,4,0,12,34,0],72,
  "Subtract after counting the discs for each can.","For A the coefficient is ~2(2)(12+2)=56~. For B it is ~2(4)(12+4)=128~.","The difference is ~72\\pi~ cm². Total area has more than doubled.");
ask("A triangular gift box","A closed right prism is 15 cm long and has equilateral ends of side 8 cm. Find its total area in cm² to the nearest whole number. Check your slant and rise separately.",tent,[8,3,15,1,2,1,26,0],415,
  "The three rectangular panels are identical.","They cover ~3\\times8\\times15=360~ cm². The triangular rise is ~\\sqrt{8^2-4^2}=4\\sqrt3~ cm.","The ends add ~32\\sqrt3~ cm². The full area is about 415.43 cm², which rounds to 415 cm².");
ask("Lock the volume","Can A is closed, with radius 3 cm and height 24 cm. Can B is closed with radius 6 cm and the same volume. Find B’s height in cm and the saving in material from switching to B in cm² as a coefficient of π. Check by locking the volumes.",pair,[3,24,6,0,24,41,0],[6,18],
  "What change in height would cancel a fourfold change in base area?","The volume is ~216\\pi~ cm³. B needs height ~216/36=6~ cm.","The areas are ~162\\pi~ and ~144\\pi~ cm². The saving is ~18\\pi~ cm².","ordered");

section("Exit check",reader,9,[16,17,18],
  "Sketch the net before opening the model. State which areas count. Check any recovered length by rebuilding the total area.");
ask("Exit · An open drum","A cylindrical drum has radius 5 cm, height 14 cm and an open top. Find its outer area including the base."+exact,skin,[5,14,1,0,28,0],165,
  "Count the discs.","The strip contributes ~2(5)(14)\\pi=140\\pi~ cm².","One base adds ~25\\pi~ cm² for ~165\\pi~ cm² in total.");
ask("Exit · Both ends open","A tunnel has two sloping walls and no floor covering. Its isosceles end is 12 m wide and 8 m high. Find the fabric area in m² for the two walls of a 9 m tunnel.",tent,[12,8,9,0,0,0,32,0],180,
  "Halve the width before finding a slope.","One slant measures ~\\sqrt{6^2+8^2}=10~ m.","The two rectangles cover ~2\\times10\\times9=180~ m².");
ask("Exit · Recover the length","A sealed cylinder has radius 2.5 cm and total area ~72.5\\pi~ cm². Find the length of the cylinder in cm.",skin,[2.5,4,2,50,16,0],12,
  "Work in multiples of π throughout.","Subtract ~2(2.5)^2=12.5~ from 72.5, leaving a strip area of ~60\\pi~ cm².","Divide by the circumference ~5\\pi~ cm to get 12 cm. Adding the ends again gives ~72.5\\pi~ cm².");

export const prismArea9Deck=assemble(lowerLessons[192],groups,cards,{model:skin,seed:[4,9,2,0,30,0]},{
  hook:"Two tins hold the same amount. Could changing the shape save metal? Open each surface and count what you would have to cut.",
  objective:"Derive the area of a cylinder from its net, account for the exposed faces of right prisms and work backwards from a total.",
  success:"I can explain the dimensions of the curved sheet, use a slope for a roof panel and compare two designs fairly.",
  codes:"9Gg.04 · 9Gg.05",
  homework:"Design two closed cylindrical boxes with volume ~144\\pi~ cm³ and different whole-number radii. Sketch and label each net. Compare total areas and investigate whether removing both lids changes the winning design. Justify your verdict.",
  examples,notes:[
    ["Curved sheet","One circumference times the height gives ~2\\pi rh~ square units."],
    ["Circular ends","Add ~\\pi r^2~ for each included disc. Closed area is ~2\\pi r(h+r)~."],
    ["Right prism","The area of all side rectangles is the perimeter of the end times the prism length."],
    ["Sloping panel","Use its true width. Find a missing length on the triangular end by Pythagoras."],
    ["Fair comparison","Fix height or fix volume. Keep π exact until rounding the final result."]
  ]
});
