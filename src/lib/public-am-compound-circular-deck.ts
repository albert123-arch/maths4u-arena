import {additionalLessons} from "./public-additional-lessons";
import type {AmCompoundCircularModel} from "./public-am-compound-circular-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCompoundCircularModel>();
const ring="amAnnulusBuild",cap="amRoundEnd",plate="amAperture",gap="amTangentPocket",join="amJoinedFans";
const start=(...v:number[])=>[...v,0];

section("Two radii, one angle",undefined,9,[1,2,4],
  "For area, split the shape into regions that do not overlap, or subtract a cutout. For perimeter, trace every exposed edge once. A ring sector lies between two arcs with the same centre. Write R and r for the outer and inner radii. For angle ~\\theta~ in radians, subtract the sector areas but add the two arcs and both ends of length ~R-r~.",
  ["A curved nameplate","A ring sector has radii 3 cm and 8 cm and angle 2 rad. Its area is ~\\tfrac12(8^2-3^2)(2)=55~ cm². The two arcs measure 16 cm and 6 cm. Each end measures 5 cm, so the perimeter is ~16+6+10=32~ cm."]);
ask("Paint and edging","A curved panel is a ring sector with inner radius 4 cm, outer radius 9 cm and angle 2 rad. Enter the area in cm², then the total perimeter in cm.",ring,start(4,5,20),[65,36],
  "Subtract the areas. Trace both arcs and the two short straight ends.","The area is ~\\tfrac12(9^2-4^2)(2)=65~ cm². The two arcs have lengths 18 cm and 8 cm.",
  "Each end measures ~9-4=5~ cm. Hence the perimeter is ~18+8+2(5)=36~ cm.","ordered");
ask("Which expression covers the strip?","A ring sector has width 2 cm, inner radius 6 cm and angle 1.5 rad. Choose the expression for its area in cm².",ring,start(6,2,15),"~0.75(8^2-6^2)~",
  "Use the distance from the centre to each arc.","The outer radius is ~6+2=8~ cm. The two sectors share the factor ~1.5/2=0.75~.",
  "The difference is ~0.75(8^2-6^2)=21~ cm². Squaring the width would give only ~0.75(2^2)=3~ cm².",
  ["~0.75(8-6)^2~","~1.5(8^2-6^2)~","~0.75(8^2-6^2)~","~0.75(8^2+6^2)~"]);
ask("A band with a reflex angle","A ring sector has radii 3 cm and 7 cm and angle 4.5 rad. Find its area in cm² and then its perimeter in cm.",ring,start(3,4,45),[90,53],
  "The angle is greater than a half turn. The two ends are still exposed.","The area is ~\\tfrac12(49-9)(4.5)=90~ cm². The two arcs contribute ~(7+3)(4.5)=45~ cm.",
  "The two straight ends add ~2(7-3)=8~ cm. The total perimeter is 53 cm.","ordered");
ask("Recover the angle from area","A ring sector of radii 5 cm and 8 cm has area 48.75 cm². Give the angle in radians, then the total perimeter in cm.",ring,start(5,3,20),[2.5,38.5],
  "Change the trial angle until the area matches. Confirm it algebraically.","The area equation is ~48.75=\\tfrac12(64-25)\\theta~. Therefore ~\\theta=97.5/39=2.5~ rad.",
  "The perimeter is ~(8+5)(2.5)+2(8-5)=38.5~ cm.","ordered");
ask("Move both arcs outwards","A ring sector of angle 2 rad has radii 3 cm and 7 cm. Both radii increase by 2 cm. Give the increase in area in cm² and then the increase in perimeter in cm.",ring,start(3,4,20),[16,8],
  "The width stays at 4 cm. Compare the two shapes.","The areas are ~7^2-3^2=40~ cm² and ~9^2-5^2=56~ cm². The increase is 16 cm².",
  "Each arc gains ~2(2)=4~ cm. Neither end changes, so the total increase is 8 cm.","ordered");

section("Flip the curved end",undefined,10,[6,7,8,10],
  "Replace one side of a rectangle with a semicircle having that side as its diameter. The old side becomes a construction line. A semicircular cap adds area and an inward semicircular notch removes area. In either case the new boundary includes the semicircular arc of length ~\\pi r~.",
  ["A handle with a rounded end","A 15 cm by 8 cm rectangle has a semicircular cap on an 8 cm end. The area is ~15(8)+\\tfrac12\\pi(4^2)=120+8\\pi~ cm². The exposed straight edges total ~15+15+8=38~ cm. The perimeter is ~38+4\\pi~ cm."]);
ask("Extend a rectangle","A semicircle is attached outside a 14 cm by 8 cm rectangle along one 8 cm side. The total area is ~(a+b\\pi)~ cm² for integers a and b. Give a, then b.",cap,start(4,14,0),[112,8],
  "The shared side is a diameter.","The rectangle area is ~14(8)=112~ cm². The radius of the cap is 4 cm.",
  "The cap adds ~\\tfrac12\\pi(4^2)=8\\pi~ cm², so ~a=112~ and ~b=8~.","ordered");
ask("A notch for a cable","A semicircular notch is cut into a 16 cm by 6 cm rectangle with diameter the full 6 cm right-hand edge. Its new perimeter is ~(a+b\\pi)~ cm. Enter the integers a and b in order.",cap,start(3,16,1),[38,3],
  "Trace the three remaining straight sides before the curved part.","Their combined length is ~16+6+16=38~ cm. The notch has radius 3 cm.",
  "The inward arc contributes ~3\\pi~ cm. The 6 cm diameter across the opening is absent from the finished edge.","ordered");
ask("Same stock, different ends","Two designs use a 12 cm by 10 cm rectangle. One adds a semicircle on a 10 cm side, the other removes that semicircle as an inward notch. Choose both true statements.",cap,start(5,12,0),"The perimeters are equal.|The areas differ by ~25\\pi~ cm².",
  "Flip the arc in the model. Keep its endpoints fixed.","The same three straight sides and same length of arc occur in each design, so both perimeters are ~34+5\\pi~ cm.",
  "The areas are ~120+25\\pi/2~ and ~120-25\\pi/2~ cm². Their difference is one whole disc of area ~25\\pi~ cm².",
  ["The cap has a longer perimeter.","The perimeters are equal.","The areas differ by ~25\\pi/2~ cm².","The areas differ by ~25\\pi~ cm²."]);
ask("How much card remains?","A 20 cm by 12 cm card loses a semicircular notch whose diameter is one 12 cm edge. Find the remaining area in cm² to 2 decimal places.",cap,start(6,20,1),183.45,
  "Find half the area of a disc of radius 6 cm.","The card starts with 240 cm². The lost area is ~\\tfrac12\\pi(6^2)=18\\pi~ cm².",
  "The remaining area is ~240-18\\pi=183.4513\\ldots~ cm², or 183.45 cm².");
ask("Work back from the edging","A rectangle of width 8 cm has one 8 cm end replaced by a semicircular arc. Its finished perimeter is ~42+4\\pi~ cm. What is the original rectangle length in cm?",cap,start(4,15,0),17,
  "Remove the curved part to leave the three straight sides.","The radius is 4 cm, so the arc contributes ~4\\pi~ cm. If the missing length is L, then ~2L+8=42~.",
  "Thus ~L=34/2=17~ cm. Try this length in the model to verify the result.");
ask("A difference of two areas","One semicircular end is flipped from a cap to an inward notch. The area falls by ~49\\pi~ cm². Find the radius in cm and then the original diameter in cm.",cap,start(5,16,0),[7,14],
  "The loss equals two identical semicircles.","For radius r, the total loss is ~\\pi r^2~. Hence ~r^2=49~.",
  "The positive radius is 7 cm, giving diameter 14 cm.","ordered");

section("Trace the edges of a hole",undefined,9,[12,14,16],
  "A hole completely inside a plate creates another closed boundary. Measure every rim when a question asks for all edges. For the outside perimeter alone, follow only the outer outline. Each circular hole of radius r removes area ~\\pi r^2~ and introduces a rim of length ~2\\pi r~.",
  ["A drilled cover","A rectangular cover is 24 cm by 12 cm. Two separate holes of radius 2 cm remove ~8\\pi~ cm². The material left has area ~288-8\\pi~ cm². The outer perimeter is 72 cm and the two rims add ~8\\pi~ cm to the length of all edges."]);
ask("Outer edge or all edges?","A 20 cm by 12 cm plate has one internal circular hole of radius 3 cm. Give its outside perimeter in cm, then k if the total length of all edges is ~64+k\\pi~ cm.",plate,start(3,20,1),[64,6],
  "The outer rectangle keeps all four sides.","The outside perimeter is ~2(20+12)=64~ cm. The circular rim measures ~2\\pi(3)=6\\pi~ cm.",
  "Together these give ~64+6\\pi~ cm, so the second answer is 6.","ordered");
ask("The metal left behind","A 26 cm by 12 cm plate has two non-overlapping internal holes of radius 3 cm. Express the remaining area as ~(a-b\\pi)~ cm². Give the integers a, then b.",plate,start(3,26,2),[312,18],
  "Calculate both circular areas.","The original area is ~26(12)=312~ cm². The holes have total area ~2\\pi(3^2)=18\\pi~ cm².",
  "The metal covers ~312-18\\pi~ cm².","ordered");
ask("Replace two small holes","A technician replaces two internal holes of radius 2 cm by one internal hole of radius 4 cm in a new copy of the same plate. Which two comparisons are correct?",plate,start(2,24,2),"The total rim length stays the same.|The area removed doubles.",
  "Compare the sum of the radii and then the sum of their squares.","The two small rims total ~2(4\\pi)=8\\pi~ cm. The large rim also measures ~8\\pi~ cm.",
  "The removed areas are ~2(4\\pi)=8\\pi~ cm² and ~16\\pi~ cm². The second area is twice the first.",
  ["The total rim length stays the same.","The total rim length doubles.","The area removed stays the same.","The area removed doubles."]);
ask("Determine the drill size","A 28 cm by 12 cm plate has two separate holes of equal radius. The total boundary length including the rims is ~80+12\\pi~ cm. Find the radius of each hole in cm.",plate,start(1,28,2),3,
  "Subtract the outside boundary and share the rest between the holes.","The outer perimeter is ~2(28+12)=80~ cm. Two circles together add ~4\\pi r~ cm.",
  "Thus ~4\\pi r=12\\pi~ and ~r=3~ cm.");
ask("A coating estimate","A plate measures 30 cm by 12 cm. Two internal holes of radius 4 cm are drilled. Find the area of one flat face in cm², then the total length of all its edges in cm. Round each to 2 decimal places.",plate,start(4,30,2),[259.47,134.27],
  "Use one calculation for the surface and a separate calculation for the boundary.","The face area is ~360-2\\pi(4^2)=360-32\\pi\\approx259.47~ cm².",
  "The outer edge measures 84 cm. The rims add ~16\\pi~ cm, giving ~84+16\\pi\\approx134.27~ cm.","ordered");

section("Find a gap between tangents",undefined,12,[17,18,19,21],
  "Two tangents from P meet a circle of centre O at A and B. The radii OA and OB meet the tangents at right angles. The two right triangles share hypotenuse OP and have equal radii, so they are congruent. If angle AOB is ~\\theta~ radians, then ~PA=PB=r\\tan(\\theta/2)~. The curved gap is what remains of the two triangles after the sector is removed.",
  ["A right angle at the centre","Let ~r=6~ cm and ~\\theta=\\pi/2~ rad. Then ~PA=6\\tan(\\pi/4)=6~ cm. The two triangles have combined area ~6(6)=36~ cm². Remove the sector of area ~9\\pi~ cm² to leave ~36-9\\pi~ cm². The gap perimeter is ~12+3\\pi~ cm."]);
ask("Choose the correct triangle","Tangents PA and PB meet a circle of radius 9 cm. Angle AOB is 1.2 rad, where O is the centre. Which expression gives PA in cm?",gap,start(9,3,1),"~9\\tan(0.6)~",
  "Triangle OAP is right-angled at A. OP bisects the angle at O.","In this triangle, ~\\angle AOP=0.6~ rad, PA is opposite that angle and OA is adjacent.",
  "Therefore ~\\tan(0.6)=PA/9~, giving ~PA=9\\tan(0.6)~ cm.",
  ["~9\\tan(1.2)~","~9\\tan(0.6)~","~9/\\tan(0.6)~","~9\\sin(0.6)~"]);
ask("Two equal tangent lengths","Tangents from P touch a circle of radius 8 cm at A and B. The angle AOB at the centre is 1.4 rad. Find PA, then the perimeter of the gap bounded by PA, PB and the minor arc AB. Give cm to 2 decimal places.",gap,start(8,4,0),[6.74,24.68],
  "Find a single tangent and keep its unrounded length.","The tangent length is ~8\\tan(0.7)=6.738307\\ldots~ cm. The arc measures ~8(1.4)=11.2~ cm.",
  "The perimeter is ~16\\tan(0.7)+11.2\\approx24.68~ cm. PA rounds to 6.74 cm.","ordered");
ask("Remove the enclosed sector","Two tangents from P touch a circle of radius 6 cm and enclose a minor arc of angle 2 rad at the centre. Find the area of the curved gap between the tangents and the minor arc in cm² to 2 decimal places.",gap,start(6,7,0),20.07,
  "Switch between Two triangles and Sector. The gap lies outside the disc.","Each tangent has length ~6\\tan(1)~ cm. The two triangles together have area ~2(\\tfrac12)(6)(6\\tan(1))=36\\tan(1)~ cm².",
  "Subtract the sector area ~\\tfrac12(6^2)(2)=36~ cm². The result is ~36\\tan(1)-36\\approx20.07~ cm².");
ask("A given angle at P","The angle between two tangents PA and PB at P is ~2\\pi/3~ rad. The circle has centre O and radius 10 cm. Enter k for the smaller angle ~\\angle AOB=k\\pi~ rad, then the gap area in cm² to 2 decimal places.",gap,start(10,2,0),["1/3",5.38],
  "Angles at A and B in OAPB are right angles.","The remaining two angles total ~\\pi~ rad. Therefore ~\\angle AOB=\\pi/3~ rad, so ~k=1/3~.",
  "The two triangles have area ~100\\tan(\\pi/6)~ cm². The gap area is ~100\\tan(\\pi/6)-50\\pi/3\\approx5.38~ cm².","ordered");
ask("Given the distance to P","A point P is 10 cm from the centre O of a circle of radius 5 cm. The tangents from P touch the circle at A and B. Find k if the smaller angle AOB is ~k\\pi~ rad, then the gap perimeter in cm to 2 decimal places.",gap,start(5,8,1),["2/3",27.79],
  "Use OP as a hypotenuse, then double angle AOP.","In triangle OAP, ~\\cos(\\angle AOP)=5/10=1/2~, so the central angle is ~2\\pi/3~. Also ~PA=\\sqrt{100-25}=5\\sqrt3~ cm.",
  "The arc length is ~10\\pi/3~ cm. The perimeter is ~10\\sqrt3+10\\pi/3\\approx27.79~ cm.","ordered");

section("Join unequal sectors",undefined,12,[22,23,25,27],
  "Place two sectors on opposite sides of a common ray with the same centre. Their interiors do not overlap. If the radii are a and b, the common part of the ray is internal. Only a step of length ~|a-b|~ is exposed there. The outside boundary also includes the two other radii and both arcs. Add the two sector areas.",
  ["A stepped fan","A sector of radius 6 cm and angle 1.5 rad meets a sector of radius 4 cm and angle 2 rad along a common ray. The arcs total ~9+8=17~ cm. The straight edges total ~6+4+2=12~ cm. The perimeter is 29 cm and the area is ~27+16=43~ cm²."]);
ask("Find the shared length","Two sectors have the same centre, lie on opposite sides of a common ray and have radii 8 cm and 5 cm. Enter the length in cm hidden inside the join and then the length in cm exposed on that ray.",join,start(8,5,10,15),[5,3],
  "The shorter radius lies entirely on the longer one.","Both regions touch along the first 5 cm from the centre. This is a shared edge.",
  "The exposed step is ~8-5=3~ cm.","ordered");
ask("Follow five exposed pieces","Two adjacent sectors have a common centre. One has radius 7 cm and angle 1 rad. The other has radius 3 cm and angle 2.5 rad. They meet along one ray. Find the combined perimeter in cm.",join,start(7,3,10,25),28.5,
  "Count two arcs, two outside radii and a step.","The arc lengths are ~7(1)=7~ cm and ~3(2.5)=7.5~ cm. The straight parts measure ~7+3+(7-3)=14~ cm.",
  "The whole boundary measures ~7+7.5+14=28.5~ cm.");
ask("When the step disappears","Two adjacent sectors have radius 5 cm and angles 1.5 rad and 2 rad. They share a complete radius. Find their combined area in cm² and perimeter in cm, in that order.",join,start(5,5,15,20),[43.75,27.5],
  "The union is one sector of angle 3.5 rad.","Its area is ~\\tfrac12(5^2)(3.5)=43.75~ cm². The arc length is ~5(3.5)=17.5~ cm.",
  "Only the outside radii count, giving ~17.5+10=27.5~ cm.","ordered");
ask("Repair a perimeter argument","Two adjacent sectors of radii 9 cm and 6 cm meet along a common ray from their centre. A pupil adds their separate perimeters. How many cm must be subtracted from that sum to get the outside perimeter?",join,start(9,6,10,15),12,
  "Mark the part of each separate boundary that disappears.","The first 6 cm of the common ray belongs to both individual outlines. The final 3 cm of the longer radius stays exposed.",
  "Remove two copies of 6 cm, giving a correction of 12 cm.");
ask("Move the smaller edge","Two adjacent sectors have the same centre. The first has radius 8 cm and angle 1 rad. The second has angle 2 rad and its radius grows from 4 cm to 6 cm. Give the increase in area in cm² and then the increase in total perimeter in cm.",join,start(8,4,10,20),[20,4],
  "The second radius grows but the step shrinks. Drag the second radius to 6 cm.","Only the second area changes. Its increase is ~\\tfrac12(6^2-4^2)(2)=20~ cm².",
  "The step shortens by 2 cm and the outer straight radius grows by 2 cm. These cancel. The arc grows by ~(6-4)(2)=4~ cm.","ordered");
ask("Design to a given area","Adjacent sectors meet along a ray from their common centre. The first has radius 6 cm and angle 2 rad. The second has radius 4 cm. Their total area is 48 cm². Find the second angle in radians, then the outside perimeter in cm.",join,start(6,4,20,10),[1.5,30],
  "Subtract the known sector area and use the remainder to find the angle.","The first area is 36 cm², leaving 12 cm². Solve ~\\tfrac12(4^2)\\theta=12~ to obtain ~\\theta=1.5~ rad.",
  "The arcs total ~6(2)+4(1.5)=18~ cm. The three exposed straight lengths total ~6+4+2=12~ cm, giving perimeter 30 cm.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Use one sketch for regions and a second trace for exposed edges. Show how you find each radius and angle. Keep the full calculator values until the final answer.",
  ["A quick check on units","A 10 cm by 6 cm rectangle with a semicircular notch across the 6 cm end has area ~60-9\\pi/2~ cm². Its perimeter is ~26+3\\pi~ cm. A copy at twice the scale has four times the area and twice the perimeter."]);
ask("Exit · ring sector","A ring sector has inner radius 6 cm, outer radius 10 cm and perimeter 32 cm. Enter the central angle in radians, then the area in cm².",ring,start(6,4,10),[1.5,48],
  "The two straight ends use 8 cm of the boundary.","Both arcs together measure ~32-8=24~ cm. Therefore ~16\\theta=24~ and ~\\theta=1.5~ rad.",
  "The area is ~\\tfrac12(100-36)(1.5)=48~ cm².","ordered");
ask("Exit · a panel with a hole","A 22 cm by 12 cm rectangle has one circular hole of radius 4 cm entirely inside it. Its remaining area is ~(264-a\\pi)~ cm² and its total boundary length is ~(68+b\\pi)~ cm. Give a, then b.",plate,start(4,22,1),[16,8],
  "Use the circle area for the loss of material and the circumference for the new edge.","The hole removes ~\\pi(4^2)=16\\pi~ cm².",
  "Its rim adds ~2\\pi(4)=8\\pi~ cm to the outside length. Thus ~a=16~ and ~b=8~.","ordered");
ask("Exit · between tangents","Tangents from P meet a circle of radius 7 cm at A and B. The smaller angle AOB at the centre is 1.8 rad. Find the area in cm² of the gap outside the circle and then its perimeter in cm. Round each to 2 decimal places.",gap,start(7,6,0),[17.65,30.24],
  "Use the half-angle for the tangent and the full angle for the arc and sector.","One tangent is ~7\\tan(0.9)~ cm. The gap area is ~49\\tan(0.9)-\\tfrac12(49)(1.8)\\approx17.65~ cm².",
  "The gap perimeter is ~14\\tan(0.9)+7(1.8)\\approx30.24~ cm.","ordered");

export const amCompoundCircularDeck=assemble(additionalLessons[54],groups,cards,{model:ring,seed:start(3,5,20)},{
  hook:"Cut a semicircle out of a rectangle or add it to the same edge. Which design needs more edging? Which needs more material?",
  objective:"Separate compound shapes into useful parts and calculate their areas and exposed boundaries using radians.",
  success:"I can identify a shared side, count an inner rim and use right triangles and a sector to find the gap between two tangents.",
  codes:"0606 · 9.1 · Compound circular shapes",
  homework:"Find the area and perimeter of a ring sector of radii 4 cm and 9 cm and angle 1.5 rad. A rectangle 18 cm by 10 cm has a semicircular notch on a 10 cm side. Give its area and perimeter exactly. Two tangents to a circle of radius 9 cm enclose a gap with a minor arc of angle 1.2 rad. Find the gap area and perimeter to 2 decimal places.",
  examples,notes:[
    ["Ring sector","~A=\\tfrac12(R^2-r^2)\\theta~ and ~P=(R+r)\\theta+2(R-r)~."],
    ["Added or removed","A semicircle on diameter ~2r~ has arc length ~\\pi r~ either way."],
    ["Holes","Subtract the area of each hole. Include its rim when measuring all edges."],
    ["Tangents","~PA=r\\tan(\\theta/2)~. Subtract the sector from the two right triangles."],
    ["Shared boundaries","Subtract twice the shared length from the sum of separate perimeters."]
  ]
});
