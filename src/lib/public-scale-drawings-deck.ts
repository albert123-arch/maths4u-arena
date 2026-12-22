import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ScaleDrawingsModel} from "./public-scale-drawings-tools";

const {groups,cards,examples,section,ask}=lessonCards<ScaleDrawingsModel>();
const plan="geometry-scale-and-bearings",ratio="ratio-scale";

section("Orient the paper",plan,6,[1,3],"Put north at the top, measure a clockwise turn and read lengths from marked endpoints.",
  ["A park sign","An arrow points straight west, 270° clockwise from north. On a 1 : 400 plan its shaft measures 35 mm. Each millimetre represents 400 mm. The real distance is 35 × 400 ÷ 1000 = 14 m."]);
ask("The footbridge","Put north at the top of a sheet. A footbridge runs 30 m due east from the gate. Draw it at 1 : 500. Enter the clockwise turn from north in degrees and then the length on paper in mm.",
  "sdCompass",[90,40,500,0],[90,60],"A quarter turn leads east. Use the same unit on both sides of the ratio.","From north to east is 360° ÷ 4 = 90°. Convert 30 m to 30 000 mm.","The drawing length is 30 000 ÷ 500 = 60 mm. Draw 6 cm horizontally to the right.","ordered");
ask("Return from the lookout","A straight trail points south-west at 225° clockwise from north. Its length on a 1 : 2000 plan is 45 mm. Find the clockwise turn from north in degrees for the return journey, then its real length in metres.",
  "sdCompass",[225,45,2000,0],[45,90],"Turn through half a circle to face back.","225° − 180° = 45°. On a compass this direction is written 045°.","The trail is 45 × 2000 = 90 000 mm = 90 m long in either direction.","ordered");
ask("A chipped ruler","On a drawing, a wall starts at the 13 mm mark of a ruler and ends at the 81 mm mark. The scale is 1 : 250. Find the drawn length in mm and then the real length in metres.",
  "sdRuler",[13,68,250,0],[68,17],"The left end is not at zero.","The drawing shows 81 − 13 = 68 mm.","The real length is 68 × 250 = 17 000 mm = 17 m.","ordered");

section("Decode the scale",ratio,5,[4,5],"Recover a missing denominator and use it in the opposite direction.",
  ["One unit to many","A model beam is 8 cm long. The beam it represents is 12 m long. Use centimetres for both. Divide 8 : 1200 by 8 to obtain 1 : 150. A 3 m beam would measure 300 ÷ 150 = 2 cm."]);
ask("The faded key","A railway line 1.35 km long occupies 54 mm on a map. The key reads 1 : n. Find n.",
  "sdRuler",[6,54,10000,0],25000,"Express one kilometre as a number of millimetres.","1.35 km = 1350 m = 1 350 000 mm.","Divide both terms of 54 : 1 350 000 by 54. The scale is 1 : 25 000.");
ask("Draw the spur","At 1 : 25 000, a spur runs 1.85 km in a straight line. Draw the segment on paper. Give its length in mm, then the end mark if the segment starts at 9 mm on your ruler.",
  "sdRuler",[9,50,25000,0],[74,83],"Find the actual length represented by 1 mm.","1 mm stands for 25 000 mm = 25 m. The spur is 1850 m, giving 1850 ÷ 25 = 74 mm.","Starting at 9 mm puts the end at 9 + 74 = 83 mm. Check by subtraction.","ordered");

section("Plan a studio floor",plan,7,[6,8],"Draw a rectangle to scale, measure it and use its real dimensions to order flooring.",
  ["A classroom plan","A 12 m by 7.5 m room drawn at 1 : 150 measures 80 mm by 50 mm. Each 1 cm square on the drawing represents 1.5 m × 1.5 m. The 40 squares represent 40 × 2.25 = 90 m²."]);
ask("Fit the studio on paper","A studio is 7.2 m wide and 4.8 m deep. Make a 1 : 120 plan with a ruler and set square. Give its width and depth on paper in mm, in that order.",
  "sdRoom",[50,35,120,0],[60,40],"Convert both measurements to millimetres before dividing by 120.","7200 ÷ 120 = 60 and 4800 ÷ 120 = 40.","Draw a 60 mm base. Construct 40 mm perpendiculars at its ends and join the far endpoints. Check the opposite sides.","ordered");
ask("Music room · edges","A different studio has a 1 : 80 plan measuring 75 mm by 55 mm. Give its actual width and depth in metres, in that order.",
  "sdRoom",[75,55,80,0],[6,4.4],"Here you have the drawing. Multiply by the denominator.","The width is 75 × 80 = 6000 mm, which is 6 m.","The depth is 55 × 80 = 4400 mm, which is 4.4 m.","ordered");
ask("Music room · a flooring order","A floor measures 75 mm by 55 mm on a 1 : 80 drawing. Find the real area in m² and then the minimum number of 2 m² packs needed, assuming no waste.",
  "sdRoom",[75,55,80,1],[26.4,14],"Each centimetre on paper represents 0.8 m. Find both actual lengths first.","The real dimensions are 6 m by 4.4 m, so the floor covers 26.4 m².","The quotient 26.4 ÷ 2 = 13.2 means 13 packs fall short. Order 14 whole packs.","ordered");

section("From a plan to a side view",plan,8,[9,10,11],"Keep vertical and horizontal lengths on the same scale. Distinguish the rise from a sloping distance.",
  ["A lifting cable","A 1 : 200 side view shows an 80 mm horizontal offset and a 60 mm rise. Draw a right angle between these lengths. The diagonal measures 100 mm and represents 20 m. The vertical change is only 12 m."]);
ask("Garden lift · construct","A lift moves 12 m horizontally and rises 9 m. Use 1 : 200 to construct a side view. Give the run and the rise on your drawing in mm, in that order.",
  "sdSight",[50,35,200,0],[60,45],"On this scale 1 cm stands for 2 m.","Draw 6 cm horizontally. At the right end, draw 4.5 cm vertically upwards.","Join the start to the top. The two perpendicular lengths are 60 mm and 45 mm.","ordered");
ask("Garden lift · measure","On a 1 : 200 diagram a right triangle has a 60 mm run and 45 mm rise. Draw the triangle. Measure the diagonal to the nearest mm, then give the corresponding real distance in metres.",
  "sdSight",[60,45,200,0],[75,15],"A ruler can check the drawing. Pythagoras gives an independent check.","The diagonal is ~\\sqrt{60^2+45^2}=75~ mm.","It represents 75 × 200 = 15 000 mm = 15 m. The 9 m rise alone is too short.","ordered");
ask("Extended · test a protractor reading","A surveyor draws two level lines through the ends of a cable with a 60 mm run and a 45 mm rise. Measure its angle above the lower horizontal. Check using tangent and give the angle of depression from the top to one decimal place in degrees.",
  "sdSight",[60,45,200,0],"36.9","The two horizontal lines are parallel. Compare the alternate angles.","~\\tan\\theta=45/60~ gives ~\\theta=\\tan^{-1}(0.75)=36.8698\\ldots^\\circ~.","The angle below the upper horizontal is equal to the angle above the lower horizontal, so both are 36.9° to one decimal place.","precision");

section("Build the field with arcs",plan,12,[12,13,14,15],"Draw a base and intersect two compass arcs. Use a perpendicular height to find the area.",
  ["A location from two distances","Two gates are 24 m apart. A tree is 20 m from the first and 16 m from the second. At 1 : 400 draw a 60 mm base. The arcs have radii 50 mm and 40 mm. The instruction ‘north of the base’ selects just one intersection."]);
ask("Can the arcs meet?","A draughtsperson wants a genuine triangular plot with an 80 mm base on the plan. Select all pairs of compass radii in mm that allow a vertex off the base line.",
  "sdField",[80,50,30,500,2,0],"45 and 45|60 and 30","Try the extreme case when the arcs just touch.","All pairs here have a difference smaller than 80. Their sums must also exceed 80. The sums are 70, 80, 90 and 90.","The first pair leaves a gap and the second lies flat. Both 45 and 45, and 60 and 30, give two possible vertices.",["40 and 30","50 and 30","45 and 45","60 and 30"]);
ask("Orchard · place the third post","AB is 40 m long, with B due east of A. Post C is 25 m from each end, north of AB. Construct ABC at 1 : 500 using a ruler and compasses. Enter the base length and the common arc radius on paper, both in mm.",
  "sdField",[80,50,50,500,0,0],[80,50],"A centimetre represents 5 m. Mark the centres before opening the compasses.","AB measures 40 ÷ 5 = 8 cm. Draw an arc of radius 25 ÷ 5 = 5 cm about A and then B.","Draw AB as 80 mm and use 50 mm for both radii. Join the upper intersection to A and B.","ordered");
ask("Orchard · drop the perpendicular","Draw a triangle with base 80 mm and equal sides 50 mm. Drop the perpendicular from the top to the base. Give its length in mm, then the real height in metres at 1 : 500.",
  "sdField",[80,50,50,500,2,0],[30,15],"The height of an isosceles triangle bisects its base.","Measure from C to the midpoint. The check is ~\\sqrt{50^2-40^2}=30~ mm.","The height is 30 × 500 = 15 000 mm = 15 m. The 50 mm sloping side is not the height.","ordered");
ask("Orchard · area and reflection","On a 1 : 500 plan, AB is 80 mm and the perpendicular from C is 30 mm. Reflect C across AB. Enter the actual area in m² before reflection, then the change in area in m².",
  "sdField",[80,50,50,500,3,0],[300,0],"The two possible positions of C are mirror images.","The real base is 40 m and the perpendicular height is 15 m. The area is 40 × 15 ÷ 2 = 300 m².","Reflection preserves the base and the perpendicular distance, so the area changes by 0 m².","ordered");

section("Choose the correct baseline",plan,5,[17],"Draw from the observation point. Account for its height above the ground.",
  ["An eye-level sketch","An observer’s eye is 1.4 m above level ground. From eye level a tower top is 32 mm higher on a 1 : 250 drawing. The rise is 8 m, so the tower is 9.4 m tall."]);
ask("A mast · the view from a platform","A telescope is 2.5 m above level ground. The foot of a mast is 18 m away horizontally. Draw the horizontal from the telescope at 1 : 250. Give its length and the telescope height above ground on the drawing, both in mm.",
  "sdSight",[72,24,250,0],[72,10],"Draw a horizontal ground line first. The model starts at the telescope.","Each metre is 1000 ÷ 250 = 4 mm on the plan.","The horizontal is 18 × 4 = 72 mm. The telescope is 2.5 × 4 = 10 mm above the ground line.","ordered");
ask("A mast · restore the height","A telescope stands 2.5 m above level ground. In a 1 : 250 side view the top of a mast is 24 mm above the telescope’s horizontal. Find the actual rise from the telescope and the total mast height, both in metres.",
  "sdSight",[72,24,250,1],[6,8.5],"Separate the rise from the total height.","24 × 250 = 6000 mm, so the top is 6 m above the instrument.","The mast starts at ground level. Add the instrument height to obtain 6 + 2.5 = 8.5 m.","ordered");

section("Check a rescue diagram",plan,7,[18,20],"Use a side view to separate horizontal separation, vertical drop and the rope length.",
  ["A downhill path","A side view has a 48 mm horizontal run and a 14 mm drop. A straight path measures 50 mm by Pythagoras. At 1 : 300 these lengths mean 14.4 m across, 4.2 m down and 15 m along the slope."]);
ask("Rescue · set the scale","A rescue platform is 6 m above a landing point. The horizontal gap is 14.4 m. On the plan the gap is 72 mm. Find the scale denominator and then the vertical gap on the plan in mm.",
  "sdSight",[72,20,100,0],[200,30],"Compare the two horizontal lengths in millimetres.","14 400 ÷ 72 = 200, giving 1 : 200.","The vertical gap on paper is 6000 ÷ 200 = 30 mm.","ordered");
ask("Rescue · read a slope","Draw a 72 mm horizontal run and a 30 mm rise on the same scale. Join the endpoints. Give the diagonal in mm and its real length in metres at 1 : 200.",
  "sdSight",[72,30,200,0],[78,15.6],"Measure the sloping line. Check with its two perpendicular components.","~72^2+30^2=6084=78^2~, so the line measures 78 mm.","Its real length is 78 × 200 = 15 600 mm, or 15.6 m.","ordered");
ask("Rescue · allow for knots","The direct rope line on a 1 : 200 drawing is 78 mm long. Each of the two knots requires an extra 0.65 m. The rope is sold in whole metres. Give the exact length required in metres, then the least whole number of metres to buy.",
  "sdSight",[72,30,200,1],[16.9,17],"Use the real length before adding the spare rope.","The span is 78 × 200 ÷ 1000 = 15.6 m. Two knots need 1.3 m.","The requirement is 15.6 + 1.3 = 16.9 m. Round up to buy 17 m.","ordered");

section("Audit a resized plan",ratio,4,[21],"Distinguish an unchanged real length from the scale of a printed copy.",
  ["Photocopier check","An original 1 : 600 plan is enlarged to twice the length. Each new centimetre stands for half as much ground. The new ratio is 1 : 300. Recheck a known length before using a copied plan."]);
ask("A reduced poster","A 60 mm road on a 1 : 400 drawing is printed at 80% of its original length. Find the new length in mm and then the new scale denominator.",
  "sdRuler",[0,60,400,0],[48,500],"Keep the real road length fixed.","The copy measures 0.8 × 60 = 48 mm. The road is still 60 × 400 = 24 000 mm long.","24 000 ÷ 48 = 500, so the new scale is 1 : 500.","ordered");

section("Independent check",ratio,6,[22,23,24],"Check the scale in both directions and verify a plan area.");
ask("Exit · fence length","The ends of a fence align with the 7 mm and 63 mm marks on a 1 : 750 plan. How long is the real fence in metres?",
  "sdRuler",[7,56,750,0],42,"Subtract before scaling.","The fence is 63 − 7 = 56 mm long on paper.","56 × 750 = 42 000 mm, or 42 m.");
ask("Exit · a service path","A 105 m footpath must be represented at 1 : 1500. Find its length on the drawing in mm.",
  "sdRuler",[0,40,1500,0],70,"At this scale each millimetre stands for 1.5 m.","Use the same units to divide 105 000 mm by 1500.","The result is 70 mm. Check that 70 × 1.5 = 105 m.");
ask("Exit · shelter floor","A rectangular shelter is 45 mm by 30 mm on a 1 : 200 plan. Find its real floor area in m².",
  "sdRoom",[45,30,200,0],54,"Scale each length before multiplying.","The real sides are 45 × 200 ÷ 1000 = 9 m and 30 × 200 ÷ 1000 = 6 m.","The area is 9 × 6 = 54 m².");

export const scaleDrawingsDeck=assemble(course[83],groups,cards,{model:"sdField",seed:[60,50,40,400,0,0]},{
  hook:"Two distances locate a tree on either side of a path. What extra clue picks the right side?",
  objective:"Draw, measure and interpret plans and side views. Use a ruler, set square, protractor and compasses on paper.",
  success:"I can recover a scale, locate a point with arcs and check a measurement with a calculation.",
  codes:"C4.3 / E4.3 · C4.2 / E4.2 · C1.11 / E1.11 · C6.1 / E6.1 · E6.2",
  homework:"Draw a 1 : 100 plan of a 6 m by 4 m room. Add a 90 cm doorway and a 2 m by 1.5 m rug. Give the exposed floor area and explain how to check whether a printed copy kept its scale.",
  examples,notes:[
    ["Reading scales","At 1 : n, one drawing unit represents n real units. Convert to matching units first. Multiply a drawn distance by n or divide a real distance by n."],
    ["Measuring","Measure on your paper drawing. The screen adapts to your device. Use the labelled ruler and the model controls for on-screen lengths."],
    ["Drawing a triangle","Draw the base. Use compasses at each end to mark the two distances. Use the location clue to choose one intersection. Check all three lengths."],
    ["Height and area","A perpendicular height is the shortest distance to the baseline. Convert both lengths before finding a real area."],
    ["Extended check","For the angle above the horizontal, use tangent = rise ÷ run. Parallel horizontals make the angle of depression equal to the angle of elevation."]
  ]
});
