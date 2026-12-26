import {additionalLessons} from "./public-additional-lessons";
import type {AmPolygonsModel} from "./public-am-polygons-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmPolygonsModel>();
const axes="amAxisTriangle",quad="amDiagonalTest",slide="amSlidingSide",plot="amCornerPlot";
const shapes=["Square","Rectangle","Rhombus","Parallelogram"];

section("From intercepts to area",undefined,9,[1,2,4,5],
  "To meet the x-axis put ~y=0~. To meet the y-axis put ~x=0~. If the line cuts both axes away from the origin, the two intercepts give signed coordinates. Use their absolute values for the perpendicular lengths of the triangle.",
  ["A line in the second quadrant","The line ~-3x+2y=12~ cuts the axes at ~(-4,0)~ and ~(0,6)~. Its triangle with the axes has base 4 and height 6, so the area is ~\\frac12\\times4\\times6=12~ square units. Reflect the triangle across the y-axis. Which coordinate changes sign?"]);
ask("Two cuts","The line ~3x+2y=18~ meets the axes at ~(a,0)~ and ~(0,b)~. Find a, then b.",axes,[3,2,18],[6,9],
  "At a point on an axis the other coordinate is zero.","Set ~y=0~ to get ~3a=18~, so ~a=6~.",
  "Set ~x=0~ to get ~2b=18~, so ~b=9~. The two intercept points are ~(6,0)~ and ~(0,9)~.","ordered");
ask("A negative intercept","Find the area enclosed by ~2x-3y=12~ and the two coordinate axes.",axes,[2,-3,12],12,
  "Calculate both signed intercepts first. Decide which lengths to use.","At ~y=0~ we get ~x=6~. At ~x=0~ we have ~-3y=12~, giving ~y=-4~.",
  "The triangle lies below the x-axis. Its perpendicular sides have lengths 6 and 4, so its area is ~6\\times4/2=12~.");
ask("Keep the fraction","Find the exact area of the triangle formed by ~4x+5y=10~ and the axes.",axes,[4,5,10],"5/2",
  "Keep the x-intercept as a fraction until you have used the height.","The intercepts are ~10/4=5/2~ and ~10/5=2~.",
  "Both are positive. The area is ~\\frac12\\times\\frac52\\times2=\\frac52~ square units.");
ask("Design a triangle","For ~k>0~, the line ~2x+y=k~ encloses an area of 36 square units with the axes. Find k.",axes,[2,1,6],12,
  "Write both intercepts in terms of k. The area contains two factors involving k.","The intercepts are ~k/2~ and k. Thus ~\\frac12\\times\\frac{k}{2}\\times k=36~, giving ~k^2=144~.",
  "Only the positive root ~k=12~ is allowed. The resulting base 6 and height 12 give area 36.");
ask("A parallel line farther away","Replace ~3x+4y=6~ by ~3x+4y=12~. By what factor does the area of the triangle with the axes increase?",axes,[3,4,6],4,
  "Compare corresponding intercepts. Both perpendicular lengths enter the product.","The intercepts change from 2 and ~3/2~ to 4 and 3. Each length doubles.",
  "The area is multiplied by ~2\\times2=4~. As a check, it increases from ~3/2~ to 6.");

section("Prove a parallelogram",undefined,10,[6,7,9,10],
  "Label the corners in order around the boundary. In a parallelogram both pairs of opposite sides are parallel. Another test for a genuine quadrilateral is that the diagonals bisect each other. Calculate both midpoints and compare both coordinates.",
  ["Finish a frame","Three consecutive corners are ~A=(-1,1)~, ~B=(3,2)~ and ~C=(2,5)~. The midpoint of AC is ~(1/2,3)~. For BD to have this midpoint, ~3+x_D=1~ and ~2+y_D=6~. Hence ~D=(-2,4)~. The changes from A to D are the same as from B to C, namely −1 and 3."]);
ask("One centre for two diagonals","Let ~A=(-4,-2)~, ~B=(2,-1)~, ~C=(5,4)~ and ~D=(-1,3)~. Find the common midpoint of AC and BD, x first.",quad,[-4,-2,2,-1,5,4,-1,3,1],["1/2",1],
  "Average the coordinates of opposite corners, then check the other pair.","For AC the midpoint is ~((-4+5)/2,(-2+4)/2)=(1/2,1)~.",
  "For BD we get ~((2-1)/2,(-1+3)/2)=(1/2,1)~ too. Thus the diagonals bisect each other.","ordered");
ask("Rebuild the missing corner","A parallelogram has consecutive vertices ~A=(-3,1)~, ~B=(2,3)~, ~C=(5,-2)~. Find D, x then y.",quad,[-3,1,2,3,5,-2,-2,1,1],[0,-4],
  "A and C are opposite. The sums of their coordinates must match those for B and D.","Equate twice the midpoint coordinates to obtain ~2+x_D=-3+5=2~ and ~3+y_D=1-2=-1~.",
  "So ~D=(0,-4)~. From A to D and from B to C the changes are 3 and −5.","ordered");
ask("Check the corner angle","For ~A=(-2,-3)~, ~B=(4,-1)~ and ~C=(3,2)~, find the product of the gradients of AB and BC.",quad,[-2,-3,4,-1,3,2,-3,0,0],-1,
  "Keep the signs of the changes when moving from B to C.","The gradients are ~2/6=1/3~ for AB and ~3/(-1)=-3~ for BC.",
  "The product is ~\\frac13(-3)=-1~, so the corner at B is a right angle.");
ask("Both pairs of opposite sides","For ~A=(-3,-1)~, ~B=(1,1)~, ~C=(4,6)~ and ~D=(0,4)~, find the common gradient of AB and DC, then that of AD and BC.",quad,[-3,-1,1,1,4,6,0,4,0],["1/2","5/3"],
  "Use change in y divided by change in x on each of the four sides.","On AB and DC the changes are 4 across and 2 up, giving ~m=2/4=1/2~.",
  "On AD and BC the changes are 3 across and 5 up, giving ~m=5/3~. Both pairs are parallel, so ABCD is a parallelogram.","ordered");
ask("Test a claim","For ~A=(-4,0)~, ~B=(4,0)~, ~C=(2,4)~ and ~D=(-1,4)~, a pupil claims that ABCD is a parallelogram because AB and CD are horizontal. Which observation disproves this?",quad,[-4,0,4,0,2,4,-1,4,0],"The diagonals have different midpoints.",
  "A single parallel pair is insufficient. Compare the midpoint coordinates.","AC has midpoint ~(-1,2)~. BD has midpoint ~(3/2,2)~.",
  "Their heights agree but their x-coordinates differ. The diagonals do not bisect each other, so the claim fails.",
  ["AB has gradient zero.","The diagonals have different midpoints.","The diagonals cross.","Two vertices lie on the x-axis."]);

section("Use angles and exact lengths",undefined,11,[11,13,14],
  "Once a parallelogram is proved, a right angle makes it a rectangle, equal adjacent lengths make it a rhombus, and both properties together make it a square. Use squared lengths to compare sides. For a perimeter, add the actual lengths.",
  ["Two independent tests","A parallelogram has consecutive vertices ~(0,0)~, ~(3,1)~ and ~(2,4)~. The adjacent sides have squared lengths ~3^2+1^2=10~ and ~(-1)^2+3^2=10~. Their gradients are ~1/3~ and −3, whose product is −1. This is a square of side ~\\sqrt{10}~ and area 10."]);
ask("A tilted frame","For ~A=(-4,-2)~, ~B=(2,1)~, ~C=(1,3)~ and ~D=(-5,0)~, choose the most specific name for ABCD.",quad,[-4,-2,2,1,1,3,-5,0,0],"Rectangle",
  "Verify a common diagonal midpoint. Then compare the gradients and squared lengths of AB and BC.","Both diagonal midpoints are ~(-3/2,1/2)~. The gradients of AB and BC are ~3/6=1/2~ and ~2/(-1)=-2~, so this parallelogram has a right angle.",
  "Since ~AB^2=6^2+3^2=45~ and ~BC^2=1^2+2^2=5~, the adjacent sides have different lengths. The most specific name is rectangle.",shapes);
ask("An area without a decimal length","A square has consecutive vertices ~A=(-2,-3)~, ~B=(2,-1)~, ~C=(0,3)~ and ~D=(-4,1)~. Find its area.",quad,[-2,-3,2,-1,0,3,-4,1,0],20,
  "What is the relationship between a square's area and its squared side length?","The changes along AB are 4 and 2. Therefore ~AB^2=4^2+2^2=20~.",
  "The area of the square is ~AB^2=20~ square units. Taking the square root would give the side instead.");
ask("Four equal sides","Choose the most specific name for ABCD given ~A=(-5,0)~, ~B=(-1,3)~, ~C=(3,0)~ and ~D=(-1,-3)~.",quad,[-5,0,-1,3,3,0,-1,-3,0],"Rhombus",
  "If all four lengths are equal, check separately whether adjacent sides are perpendicular.","Each side has squared length ~4^2+3^2=25~. Both diagonals have midpoint ~(-1,0)~, so this is a rhombus.",
  "The adjacent gradients ~3/4~ and ~-3/4~ have product ~-9/16~, which rules out a right angle. It is not a square.",shapes);
ask("Order the boundary strips","A frame has corners ~A=(-4,-2)~, ~B=(-1,2)~, ~C=(5,2)~ and ~D=(2,-2)~ in order. Find the total strip length around its outside.",quad,[-4,-2,-1,2,5,2,2,-2,0],22,
  "Measure the two horizontal strips directly and use Pythagoras on the other two.","The horizontal lengths BC and DA are both 6. The two sloping strips each have length ~\\sqrt{3^2+4^2}=5~.",
  "The four lengths total ~6+5+6+5=22~ units. Neither diagonal is part of the boundary.");
ask("A perimeter in surd form","Find the exact perimeter of the quadrilateral with consecutive corners ~(-2,-3)~, ~(2,-1)~, ~(1,1)~ and ~(-3,-1)~.",quad,[-2,-3,2,-1,1,1,-3,-1,0],"~6\\sqrt5~",
  "Use the squared changes for each side, then simplify the two different square roots.","The first and third sides measure ~\\sqrt{4^2+2^2}=2\\sqrt5~. Each of the other two measures ~\\sqrt{1^2+2^2}=\\sqrt5~.",
  "The perimeter is ~2(2\\sqrt5+\\sqrt5)=6\\sqrt5~.",
  ["~3\\sqrt5~","~6\\sqrt5~","~10\\sqrt5~","~50~"]);

section("Move a side and track the height",undefined,11,[16,17,19,21],
  "A horizontal base needs a vertical height. A vertical base needs a horizontal height. For a trapezium with parallel lengths b and t, the area is ~\\frac12(b+t)h~, where h is the perpendicular separation. A triangle has the same rule with ~t=0~.",
  ["Slide a strip","Take a trapezium with horizontal sides from ~(0,1)~ to ~(8,1)~ and ~(1,6)~ to ~(5,6)~. Its area is ~\\frac12(8+4)(6-1)=30~. Move the upper side four units to the right. The height and the parallel lengths stay fixed. The area stays at 30 even though the sloping sides change."]);
ask("Use the level of the base","A triangular panel has corners ~(-3,-2)~, ~(5,-2)~ and ~(2,4)~. Find its area.",slide,[-3,-2,8,0,6,5,0],24,
  "The base lies two units below the x-axis. Measure the height from that level.","The base is ~5-(-3)=8~ units long. Its perpendicular distance from the apex is ~4-(-2)=6~.",
  "The area is ~\\frac12\\times8\\times6=24~ square units.");
ask("The foot is outside","A triangle has ~A=(-4,-3)~, ~B=(-4,3)~ and ~C=(1,6)~. Use AB as the base to find its area.",slide,[-3,-4,6,0,5,9,1],15,
  "Extend the vertical base upwards. Measure the horizontal gap from C to the extended line.","AB has length ~3-(-3)=6~. The foot of the perpendicular is ~(-4,6)~, outside AB, and the height is ~1-(-4)=5~.",
  "The area is ~\\frac12\\times6\\times5=15~ square units. A perpendicular to the extended base still gives the required height.");
ask("Read two parallel lengths","A trapezium has vertices ~(-4,-1)~, ~(6,-1)~, ~(4,3)~ and ~(-2,3)~ in order. Find the area.",slide,[-4,-1,10,6,4,2,0],32,
  "Group the points that share a y-coordinate. Average the two horizontal lengths.","The lower side has length ~6-(-4)=10~ and the upper side has length ~4-(-2)=6~. Their heights differ by 4.",
  "The area is ~\\frac{10+6}{2}\\times4=32~ square units.");
ask("A sliding roof panel","A panel has corners ~(-2,1)~, ~(4,1)~, ~(7,5)~ and ~(1,5)~. The top edge slides 3 units left while the bottom edge stays fixed. Find the new area, then the decrease in perimeter.",slide,[-2,1,6,6,4,3,0],[24,2],
  "Compare the original sloping edges with the upright sides after the slide.","In both positions the base is 6 and the height is 4. The area remains ~6\\times4=24~. Each original slope has length ~\\sqrt{3^2+4^2}=5~.",
  "After the slide the side lengths are 6 and 4. The perimeter falls from ~2(6+5)=22~ to ~2(6+4)=20~, a decrease of 2.","ordered");
ask("Both sides of a base","A triangle of area 28 has base endpoints ~(-4,2)~ and ~(4,2)~. Its third vertex is ~(1,y)~. Find both possible values of y.",slide,[-4,2,8,0,3,5,0],[-5,9],
  "Find the height from the area. The vertex may lie above or below the line of the base.","The base has length 8, so ~4|y-2|=28~. Thus ~|y-2|=7~.",
  "The two possibilities are ~y=2-7=-5~ and ~y=2+7=9~.");
ask("Walk the four edges","A path follows the outside of a trapezium with vertices ~(-5,-3)~, ~(7,-3)~, ~(4,1)~ and ~(-2,1)~. How long is one circuit?",slide,[-5,-3,12,6,4,3,0],28,
  "The height alone is too short for the sloping edges. Find each horizontal change as well.","The parallel sides have lengths 12 and 6. Each sloping edge has horizontal change of magnitude 3 and vertical change of magnitude 4.",
  "Each sloping length is ~\\sqrt{3^2+4^2}=5~, so the total is ~12+6+5+5=28~ units.");

section("Plan a fence and measure the land",undefined,12,[22,24,27],
  "Split a plot into a rectangle and a triangle. Add an outward peak or subtract an inward notch. Follow only the outer boundary for the fence. If one grid unit represents s metres, one grid square represents ~s^2~ square metres.",
  ["A sign with a notch","A rectangular sign 12 units wide and 8 high has a triangular notch cut 2 units down from the full top edge. Its area is ~12\\times8-\\frac12\\times12\\times2=84~. At 3 cm per unit the area is ~84\\times9=756~ square centimetres. The old top edge lies outside the new boundary."]);
ask("An outward peak","Find the area of the plot with corners ~(0,0)~, ~(8,0)~, ~(8,5)~, ~(4,8)~ and ~(0,5)~ in order.",plot,[4,4,5,3,1],52,
  "Join the two points at height 5. How high is the triangular part above the join?","The rectangle has area ~8\\times5=40~. The extra triangle has base 8 and height ~8-5=3~.",
  "Adding gives ~40+\\frac12\\times8\\times3=52~ square units.");
ask("An off-centre notch","A pentagon has vertices ~(0,0)~, ~(10,0)~, ~(10,7)~, ~(2,4)~ and ~(0,7)~. Find the area inside it.",plot,[2,8,7,-3,1],55,
  "The vertex at height 4 is below the join at height 7. Use the entire width as the triangle base.","Start with a rectangle of area ~10\\times7=70~. The removed triangle has height ~7-4=3~ and area ~10\\times3/2=15~.",
  "Subtract to obtain ~70-15=55~ square units. The horizontal position of the notch does not affect this area.");
ask("Leave out the internal join","A fence joins ~(0,0)~, ~(6,0)~, ~(6,4)~, ~(3,8)~ and ~(0,4)~ before returning to the start. Each unit is one metre. How many metres of fencing are needed?",plot,[3,3,4,4,1],24,
  "Trace the five sides. The horizontal join at height 4 only helps you split the region.","The base and two upright edges total ~6+4+4=14~. Each sloping edge has length ~\\sqrt{3^2+4^2}=5~.",
  "The total length is ~14+5+5=24~ metres. The join between the two uprights is internal.");
ask("Length and area at scale","A map shows corners ~(0,0)~, ~(8,0)~, ~(8,3)~, ~(4,6)~ and ~(0,3)~. Each unit represents 2 m. Find the actual area in square metres, then the perimeter in metres.",plot,[4,4,3,3,2],[144,48],
  "Calculate the two grid measures separately. A square two metres across covers four square metres.","The grid area is ~8\\times3+8\\times3/2=36~. The two sloping edges each measure ~\\sqrt{4^2+3^2}=5~, so the grid perimeter is ~8+6+10=24~.",
  "The actual area is ~36\\times2^2=144~ square metres. The actual perimeter is ~24\\times2=48~ metres.","ordered");
ask("Unequal roof edges","A building outline runs through ~(0,0)~, ~(9,0)~, ~(9,4)~, ~(4,7)~ and ~(0,4)~. Choose the exact perimeter.",plot,[4,5,4,3,1],"~22+\\sqrt{34}~",
  "The horizontal gaps to the high point are different. Compute the two sloping lengths separately.","The left slope is ~\\sqrt{4^2+3^2}=5~. The right slope is ~\\sqrt{5^2+3^2}=\\sqrt{34}~.",
  "The base and uprights total ~9+4+4=17~. Adding both slopes gives ~22+\\sqrt{34}~.",
  ["~17+2\\sqrt{34}~","~27~","~22+\\sqrt{34}~","~31+\\sqrt{34}~"]);
ask("Set the peak height","A plot of area 70 has vertices ~(0,0)~, ~(10,0)~, ~(10,5)~, ~(4,k)~ and ~(0,5)~, where ~k>5~. Find k.",plot,[4,6,5,1,1],9,
  "Work backwards from the extra area. The triangle's height is the amount above the rectangle.","The rectangle contributes 50. The triangle must contribute 20, so ~\\frac12\\times10\\times(k-5)=20~.",
  "Thus ~k-5=4~ and ~k=9~. The height above the top edge is 4, measured from 5.");

section("Check your reasoning",undefined,7,[28,29,30],
  "Sketch the boundary before choosing a formula. Check whether you need a signed coordinate, a positive length or an area. Keep exact lengths until the final answer and state the units.",
  ["An independent check","A triangle with perpendicular sides 5 and 12 has area 30 and third side 13. Its perimeter is also 30. If every length triples, the perimeter becomes 90 while the area becomes 270. Equal numerical values in a drawing need not remain equal after scaling."]);
ask("Exit · signed cuts","Find the area of the triangle bounded by ~-2x+5y=10~ and the coordinate axes.",axes,[-2,5,10],5,
  "Find where the line crosses each axis. Use positive distances to the origin.","Putting ~y=0~ gives ~x=-5~. Putting ~x=0~ gives ~y=2~.",
  "The perpendicular lengths are 5 and 2. The area is ~\\frac12\\times5\\times2=5~ square units.");
ask("Exit · verify a square","A tile has consecutive corners ~(-2,-1)~, ~(1,3)~, ~(5,0)~ and ~(2,-4)~. Check that it is a square. Enter its perimeter, then its area.",quad,[-2,-1,1,3,5,0,2,-4,0],[20,25],
  "Compare all four squared lengths and check the product of two adjacent gradients.","Every side has squared length ~3^2+4^2=25~. The first two gradients are ~4/3~ and ~-3/4~, with product −1. The equal sides and right angle prove it is a square.",
  "The side length is 5. The perimeter is ~4\\times5=20~ units and the area is ~5^2=25~ square units.","ordered");
ask("Exit · a gate in the fence","A garden has map corners ~(0,0)~, ~(8,0)~, ~(8,6)~, ~(4,3)~ and ~(0,6)~. Each unit represents 3 m. Leave a 2.5 m gate in the fence. Find the fencing in metres, then the garden area in square metres.",plot,[4,4,6,-3,3],[87.5,324],
  "Find the full perimeter, apply the length scale and then deduct the gate. The notch removes land but the gate does not.","The sloping sides each measure ~\\sqrt{4^2+3^2}=5~ grid units. The boundary is ~8+12+10=30~ units, so fencing is ~30\\times3-2.5=87.5~ m.",
  "The grid area is ~8\\times6-8\\times3/2=36~. The actual area is ~36\\times3^2=324~ square metres.","ordered");

export const amPolygonsDeck=assemble(additionalLessons[15],groups,cards,{model:slide,seed:[0,1,8,4,5,1,0]},{
  hook:"A designer slides one edge of a panel sideways. Can the amount of material stay the same while the length of trim changes?",
  objective:"Use coordinates, gradients, midpoints and exact lengths to classify quadrilaterals and calculate areas and perimeters.",
  success:"I can justify a shape from its coordinates, identify a perpendicular height and apply the correct scale to an area or a length.",
  codes:"0606 · 7.3 · Coordinates, perimeter and area",
  homework:"Draw a rectangular plot with a triangular peak. Reflect the peak in the top edge to make a notch without reaching the base. Prove that the two perimeters agree. Calculate the difference in areas at a scale of 4 metres per grid unit.",
  examples,notes:[
    ["Axis triangle","Find the two non-zero intercepts. The area is half the product of their absolute values."],
    ["Diagonals","In a parallelogram the diagonal midpoints coincide. Equal diagonal lengths alone do not prove a parallelogram."],
    ["Classification","Check both length and angle conditions. A vertical line is perpendicular to a horizontal one. Otherwise perpendicular gradients multiply to −1."],
    ["Heights","Use the perpendicular separation between parallel lines. Extend a base if the foot lies beyond an endpoint."],
    ["Boundary and scale","Count only boundary edges. Apply the scale factor once to a distance and twice to an area."]
  ]
});
