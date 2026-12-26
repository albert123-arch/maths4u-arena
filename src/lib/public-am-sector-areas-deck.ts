import {additionalLessons} from "./public-additional-lessons";
import type {AmSectorAreasModel} from "./public-am-sector-areas-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSectorAreasModel>();
const disc="amDiscShare",scale="amSectorScale",inverse="amSectorInverse",slices="amSectorSlices",design="amSectorDesign";
const start=(...values:number[])=>[...values,0];

section("Take a share of the disc",undefined,8,[1,2,4],
  "Imagine cutting a disc into equal sectors. A turn of ~\\theta~ radians occupies the fraction ~\\theta/(2\\pi)~ of a full turn. Multiply the area of the disc by this fraction. The factors of ~\\pi~ cancel, so ~A=\\tfrac12 r^2\\theta~. Here r is the radius and the angle must be in radians. Area is measured in square units.",
  ["A sixth of a disc","A sector has radius 9 cm and angle ~\\pi/3~ rad. Its fraction of a turn is ~1/6~, so the area is ~81\\pi/6=27\\pi/2~ cm². The formula gives the same result, ~\\tfrac12(9^2)(\\pi/3)~."]);
ask("Six shaded wedges","Six of the 24 equal wedges in a disc of radius 8 cm are shaded. Give the shaded fraction, then k if the shaded area is ~k\\pi~ cm².",disc,start(8,90),["1/4",16],
  "Use the fraction of the whole disc.","The fraction is ~6/24=1/4~. The whole area is ~\\pi(8^2)=64\\pi~ cm².",
  "The shaded area is a quarter of this, ~16\\pi~ cm². Hence ~k=16~.","ordered");
ask("Reconstruct the formula","A sector has area A, radius r and angle ~\\theta~ radians. Choose the two statements that hold for every such sector.",disc,start(10,120),"~A/(\\pi r^2)=\\theta/(2\\pi)~|~2A=r^2\\theta~",
  "Use the area of the circle and the angle in a full turn.","The fraction of the area is the fraction of a turn, giving ~A/(\\pi r^2)=\\theta/(2\\pi)~.",
  "Multiplication by ~2\\pi r^2~ gives ~2A=r^2\\theta~. A radius squared is needed for square units.",
  ["~A/(\\pi r^2)=\\theta/(2\\pi)~","~2A=r\\theta~","~A=r^2\\theta~","~2A=r^2\\theta~"]);
ask("An angle marked in degrees","A disc of radius 6 cm has a coloured sector of angle ~75^\\circ~. Express its area as ~k\\pi~ cm². Enter k exactly.",disc,start(6,75),"15/2",
  "Write the angle in radians first.","The angle is ~75\\pi/180=5\\pi/12~ rad.",
  "The area is ~\\tfrac12(6^2)(5\\pi/12)=15\\pi/2~ cm². This is less than a quarter of the disc.");
ask("The larger piece","A sector with angle ~\\pi/4~ rad is removed from a circular sheet of radius 12 cm. The remaining area is ~k\\pi~ cm². Find k.",disc,start(12,315),126,
  "Choose the angle of the part that remains.","The remaining angle is ~2\\pi-\\pi/4=7\\pi/4~ rad. It accounts for seven eighths of the disc.",
  "Its area is ~\\tfrac12(12^2)(7\\pi/4)=126\\pi~ cm². The removed area is ~18\\pi~ cm².");
ask("Turn and area share","A sector with angle ~5\\pi/6~ rad is shaded in a disc of radius 10 cm. Enter the shaded fraction, then the coefficient of ~\\pi~ in its area in cm².",disc,start(10,150),["5/12","125/3"],
  "Compare the given angle with two pi radians.","The shaded fraction is ~(5\\pi/6)/(2\\pi)=5/12~.",
  "Thus ~A=(5/12)(100\\pi)=125\\pi/3~ cm². The coefficient is ~125/3~.","ordered");

section("Scale the radius or the angle",undefined,10,[6,7,9,11],
  "Keep the angle fixed and increase the radius. Both dimensions of the sector grow together. The area changes with the square of the radius while the arc length changes in direct proportion to the radius. At a fixed radius the area is proportional to the angle.",
  ["A projector enlarges a sector","A sector has radius 4 cm and angle 1.5 rad. Its area is ~\\tfrac12(4^2)(1.5)=12~ cm². Enlarging it to radius 12 cm multiplies all lengths by 3, so the new area is ~9(12)=108~ cm²."]);
ask("A sector on squared paper","A sector has radius 6 cm and central angle 1.4 rad. How many square centimetres does it cover?",scale,start(6,14),25.2,
  "Square the radius before taking half.","Use ~A=\\tfrac12(6^2)(1.4)~.",
  "This is ~18(1.4)=25.2~ cm². Counting grid squares gives an estimate.");
ask("A diameter in millimetres","A disc has diameter 180 mm. A sector in it subtends 0.8 rad at the centre. Find the sector area in cm².",scale,start(9,8),32.4,
  "Convert the radius into centimetres before squaring.","The radius is 90 mm or 9 cm. Substitute to get ~A=\\tfrac12(9^2)(0.8)~.",
  "This gives ~40.5(0.8)=32.4~ cm². In mm² the same area would be 3240.");
ask("A reflex sweep","An ink roller extends 5 cm from a fixed pivot and sweeps through 4.6 rad. What area in cm² does it cover in one sweep?",scale,start(5,46),57.5,
  "Use the full swept angle, even though it is reflex.","The formula applies up to a full turn. Here ~\\pi<4.6<2\\pi~.",
  "The roller covers ~\\tfrac12(5^2)(4.6)=57.5~ cm², between half and all of the disc.");
ask("Double the radius","A 1.2 rad sector of radius 7 cm is enlarged to radius 14 cm at the same angle. Choose both correct changes.",scale,start(7,12),"The arc doubles.|The area quadruples.",
  "Test the enlargement on the grid. Compare the powers of r.","The arc changes from ~7(1.2)=8.4~ cm to ~14(1.2)=16.8~ cm.",
  "The area changes from ~29.4~ cm² to ~117.6~ cm². The factors are 2 for the arc and ~2^2=4~ for the area.",
  ["The area doubles.","The arc doubles.","The arc quadruples.","The area quadruples."]);
ask("Compensate for a wider turn","Two sectors have the same area. The first has radius 12 cm and angle 0.6 rad. The second has radius 6 cm. Find the second angle in radians.",scale,start(12,6),2.4,
  "Halving the radius divides its square by four.","Equate the areas and cancel the halves to obtain ~12^2(0.6)=6^2\\theta~.",
  "The required angle is ~\\theta=4(0.6)=2.4~ rad. Both areas are 43.2 cm².");
ask("Paint between two arcs","A painted band lies between two concentric arcs of radii 4 cm and 10 cm. They span the same angle of 1.6 rad. Find the area of the band in cm².",scale,start(10,16),67.2,
  "Compare the outer sector with the smaller sector cut away.","The areas are ~\\tfrac12(10^2)(1.6)=80~ cm² and ~\\tfrac12(4^2)(1.6)=12.8~ cm².",
  "The painted area is ~80-12.8=67.2~ cm². The difference of the squares is ~100-16~, distinct from the square of the width.");

section("Read a sector backwards",undefined,9,[12,13,15],
  "With a known area, write ~2A=r^2\\theta~. For an angle, divide by the square of the radius. For a radius, divide by the angle and take the positive square root. Substitute the result to check both the area and the size of the turn.",
  ["A missing radius","A 2.2 rad sector has area 110 cm². Therefore ~r^2=220/2.2=100~. A length must be positive, so ~r=10~ cm. The arc then measures ~10(2.2)=22~ cm."]);
ask("Recover a central angle","An 8 cm radius sector covers 48 cm². What angle in radians does it subtend at the centre?",inverse,start(1,0),1.5,
  "Make the angle the subject.","The equation is ~2(48)=8^2\\theta~.",
  "Thus ~\\theta=96/64=1.5~ rad, just under a right angle.");
ask("Find a radius from a reflex angle","A 4 rad sector has area 72 cm². Find its radius in cm.",inverse,start(3,1),6,
  "The equation first gives the square of the radius.","Solve ~144=4r^2~ to get ~r^2=36~.",
  "Take the positive square root, ~r=6~ cm. An angle of 4 rad is possible since it is less than ~2\\pi~.");
ask("Complete the measurements","A sector has area 48.6 cm² and radius 9 cm. Find its angle in radians, then its curved length in cm.",inverse,start(4,0),[1.2,10.8],
  "Find the angle before using the arc formula.","The angle is ~2(48.6)/9^2=97.2/81=1.2~ rad.",
  "The curved length is ~9(1.2)=10.8~ cm. Its unit is a length.","ordered");
ask("From area to diameter","A sector of area 57.6 cm² subtends 0.8 rad. Give its radius in cm and then the diameter of its circle in mm.",inverse,start(5,1),[12,240],
  "Recover the radius in the original length unit.","The square of the radius is ~2(57.6)/0.8=144~. This gives radius 12 cm.",
  "The diameter is ~2(12)=24~ cm, or 240 mm.","ordered");
ask("Reject an impossible sector","A designer wants to widen a sector of radius 5 cm from 70 cm² to 80 cm², keeping the radius fixed. The arc must cover less than a full turn. Which conclusion is correct?",inverse,start(7,0),"Impossible, since the angle would exceed a full turn.",
  "The card gives a nearby area of 70 cm². Compare a proposed area of 80 cm² with the whole disc.","The equation requires ~\\theta=160/25=6.4~ rad. This exceeds ~2\\pi~.",
  "The full disc has area ~25\\pi\\approx78.54~ cm², so a single sector cannot cover 80 cm².",
  ["Possible, with angle 3.2 rad.","Possible, with angle 6.4 rad.","Impossible, since all sectors must be smaller than a semicircle.","Impossible, since the angle would exceed a full turn."]);

section("Unfold the curved edge",undefined,10,[17,18,19,21],
  "Cut the sector into an even number of equal wedges. Turn every other wedge over and fit them together. As the wedges get narrower, the shape approaches a rectangle of height r and length half the arc. The exact algebra is ~A=\\tfrac12 r^2\\theta=\\tfrac12 r(r\\theta)=\\tfrac12 rs~, where s is the length along the arc.",
  ["Area and arc together","A sector has area 54 cm² and arc length 12 cm. From ~2A=rs~, the radius is ~108/12=9~ cm. The angle is ~12/9=4/3~ rad. The limiting rectangle has sides 9 cm and 6 cm, giving area 54 cm²."]);
ask("Rearrange the wedges","A sector of radius 8 cm has arc length 10 cm. Its wedges are rearranged alternately. Enter the limiting length along the split arc in cm, then the area in cm².",slices,start(8,10,1),[5,40],
  "Half of the curved pieces run along each horizontal edge of the arrangement.","Each row receives half the arc, a total of ~10/2=5~ cm.",
  "The limiting height is 8 cm, so ~A=8(5)=40~ cm². No area was lost in the rearrangement.","ordered");
ask("Why half the arc?","A 16 cm arc bounds a sector of radius 6 cm. Which two claims about cutting and rearranging its equal wedges are correct?",slices,start(6,16,2),"The area stays 48 cm².|Each row of curved edges totals 8 cm.",
  "Count the curved edges on each side before imagining a rectangle.","The wedges together have area ~rs/2=6(16)/2=48~ cm² at every stage.",
  "Each side contains half the original arc, or 8 cm. The finite arrangement still has curved edges. Its dashed rectangle only estimates the area.",
  ["The area stays 48 cm².","Four wedges already form an exact rectangle.","Each row of curved edges totals 8 cm.","The area halves each time the number of pieces doubles."]);
ask("Two unknowns from a curved edge","A sector has arc length 15 cm and area 37.5 cm². Give the radius in cm and then the angle in radians.",slices,start(4,15,3),[5,3],
  "Use the two measured quantities together. Adjust the trial radius in the model to check.","Since ~rs=2A~, the radius is ~2(37.5)/15=5~ cm.",
  "The angle is ~s/r=15/5=3~ rad. Substitution in the sector area formula gives 37.5 cm².","ordered");
ask("A label with one curved side","A sector label has area 58.8 cm². Its curved edge is 16.8 cm long. Find its radius in cm, then its entire perimeter in cm.",inverse,start(6,2),[7,30.8],
  "The given length is the arc alone.","From ~r=2A/s~ we get ~r=117.6/16.8=7~ cm.",
  "The complete outline measures ~16.8+2(7)=30.8~ cm.","ordered");
ask("One curve, two sectors","Two sectors each have arc length 18 cm. Their areas are 54 cm² and 81 cm². Find the smaller radius in cm and then the angle in radians of the sector of larger area.",slices,start(6,18,1),[6,2],
  "Recover both radii before selecting the requested angle. Change the radius in the model.","The radii are ~2(54)/18=6~ cm and ~2(81)/18=9~ cm. For a fixed arc the larger area goes with the larger radius.",
  "The smaller radius is 6 cm. The angle of the larger sector is ~18/9=2~ rad.","ordered");

section("Can two sectors fit?",undefined,15,[22,23,25,27],
  "Suppose we know the area A and the entire perimeter P. For a trial radius r the arc must be ~s=P-2r~. Substitute this into ~2A=rs~ to get ~r^2-(P/2)r+A=0~. Find all real roots. Keep only positive radii with ~0<(P-2r)/r<2\\pi~. A complete disc would have no exposed straight sides.",
  ["Two designs from one border","A border of 30 cm encloses a sector of area 54 cm². Then ~r(15-r)=54~, so ~(r-6)(r-9)=0~. With ~r=6~ the arc is 18 cm and the angle is 3 rad. With ~r=9~ the arc is 12 cm and the angle is ~4/3~ rad. Both angles lie below a full turn, so both designs work."]);
ask("Set up the equation","A sector has perimeter 26 cm and area 40 cm². Which equation gives its radius r in cm?",design,start(1,4),"~r^2-13r+40=0~",
  "Express the arc in terms of r first.","The arc must have length ~26-2r~ cm. Using ~2A=rs~ gives ~80=r(26-2r)~.",
  "Divide by 2 and collect terms to obtain ~r^2-13r+40=0~.",
  ["~r^2-26r+40=0~","~r^2-13r+80=0~","~r^2-13r+40=0~","~r^2+13r-40=0~"]);
ask("Find both radii","A sector with two straight edges has perimeter 28 cm and area 48 cm². Find both possible radii in cm, smaller first.",design,start(2,5),[6,8],
  "Use a factor pair of 48 whose sum is half the perimeter.","We have ~r^2-14r+48=0~, or ~(r-6)(r-8)=0~. The candidate radii are 6 cm and 8 cm.",
  "The angles are ~16/6=8/3~ and ~12/8=3/2~ rad. Both are between 0 and ~2\\pi~, so both radii work.","ordered");
ask("One meeting point","A sector of perimeter 28 cm must have area 49 cm². Give its only possible radius in cm and its angle in radians.",design,start(3,5),[7,2],
  "The graph just touches the line of target area.","The area equation is ~r^2-14r+49=0~, which gives ~(r-7)^2=0~. The root 7 occurs twice.",
  "The arc measures ~28-14=14~ cm, giving ~\\theta=14/7=2~ rad. There is one distinct design.","ordered");
ask("Test the smaller root","A sector has area 30 cm² and perimeter 26 cm. Its possible radii from the quadratic are 3 cm and 10 cm. Give the only geometrically valid radius in cm and the corresponding angle in radians.",design,start(4,3),[10,0.6],
  "Check both angles against a full turn.","For radius 3 cm the arc would be 20 cm, so ~\\theta=20/3>2\\pi~. The arc would overlap itself.",
  "For radius 10 cm the arc is 6 cm. The angle is ~6/10=0.6~ rad and ~10(6)/2=30~ cm².","ordered");
ask("A reflex design is allowed","A sector has perimeter 32 cm and area 48 cm². Give the angle in radians for the smaller valid radius and then the angle for the larger valid radius.",design,start(5,7),[6,"2/3"],
  "A reflex angle below a full turn is allowed.","Factor ~r^2-16r+48=(r-4)(r-12)~. At radius 4 cm the arc measures 24 cm, giving 6 rad.",
  "At radius 12 cm the arc measures 8 cm, giving ~2/3~ rad. Even 6 rad is below ~2\\pi~.","ordered");
ask("An area beyond the maximum","A 26 cm wire is bent to form the entire boundary of a sector. A designer wants area 43 cm². What is the maximum possible area in cm², and how far short of the request is it in cm²?",design,start(12,6),[42.25,0.75],
  "Use the curve for perimeter 26 cm. Its peak can be between two integer trials. Complete the square for the exact value.","Write ~A=r(13-r)=42.25-(r-6.5)^2~. The peak is 42.25 cm² at radius 6.5 cm, with angle ~13/6.5=2~ rad.",
  "The target exceeds this maximum by ~43-42.25=0.75~ cm². No valid sector can reach it.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Decide which pair of measurements is given. Draw a small sketch and mark the arc and the radii. Keep exact values until the end and check every possible radius against its angle.",
  ["Recover the area from a perimeter","A sector with perimeter 34 cm has radius 7 cm. The arc is ~34-14=20~ cm and the angle is ~20/7~ rad. Therefore ~A=7(20)/2=70~ cm². Using the perimeter in place of the arc would overestimate the area."]);
ask("Exit · area without a decimal","A circular window of radius 10 cm has a shaded sector of angle ~225^\\circ~. Write its area as ~k\\pi~ cm². Enter k exactly.",disc,start(10,225),"125/2",
  "Express the reflex angle as a fraction of a turn.","The angle is ~5\\pi/4~ rad and the sector occupies ~5/8~ of a disc.",
  "Its area is ~100\\pi(5/8)=125\\pi/2~ cm². This is greater than a semicircle.");
ask("Exit · known arc and area","A sector has arc length 24 cm and area 96 cm². Enter the radius in cm, then the central angle in radians.",inverse,start(10,2),[8,3],
  "Use the arc to avoid a second unknown in the area formula.","Use ~96=24r/2~ to find ~r=8~ cm.",
  "The angle is ~24/8=3~ rad. Check with ~\\tfrac12(8^2)(3)=96~ cm².","ordered");
ask("Exit · two valid designs","A sector has perimeter 30 cm and area 50 cm². Find the two possible arc lengths in cm. Give the shorter first.",design,start(8,7),[10,20],
  "Solve for both radii and then convert each to an arc length.","The radius satisfies ~r^2-15r+50=0~, so ~(r-5)(r-10)=0~. The radii 5 cm and 10 cm give arcs 20 cm and 10 cm respectively.",
  "The angles are 4 rad and 1 rad, both valid. In ascending order the arc lengths are 10 cm and 20 cm.","ordered");

export const amSectorAreasDeck=assemble(additionalLessons[52],groups,cards,{model:disc,seed:start(9,60)},{
  hook:"A designer has one length of wire and one target area. Could two different sectors meet both requirements?",
  objective:"Derive the sector area formula, connect it to arc length and find every feasible sector from a given area and perimeter.",
  success:"I can choose a formula from the given measurements and check whether each solution describes a possible sector.",
  codes:"0606 · 9.1 · Sector area",
  homework:"A sector of radius 9 cm subtends ~4\\pi/3~ rad. Find its area and arc length exactly. A different sector has area 63 cm² and arc length 14 cm. Find its radius and angle. Finally, find every possible radius and angle for a sector of area 36 cm² and perimeter 26 cm. Explain how you checked each answer.",
  examples,notes:[
    ["Fraction of the disc","~A/(\\pi r^2)=\\theta/(2\\pi)~."],
    ["Measure in radians","~A=\\tfrac12 r^2\\theta~. Use square units."],
    ["Arc known","~2A=rs~. The length s follows only the curved edge."],
    ["Perimeter known","~s=P-2r~ gives ~r^2-(P/2)r+A=0~."],
    ["Check the geometry","For a sector with two straight edges, require ~r>0~ and ~0<s/r<2\\pi~."]
  ]
});
