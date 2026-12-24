import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-transformations",shapes="lower-0862-s7-shapes-lines";

section("One factor for every length",reader,9,[1,2,4,5,6],"Identify a positive integer scale factor from corresponding lengths. Check a second length before deciding.",
  ["A larger frame","A frame 5 cm wide and 3 cm high becomes 15 cm wide and 9 cm high. Both dimensions are multiplied by 3. Each corner is still 90°. The frames are similar. Their different side lengths show that they are not congruent."]);
ask("Double a frame","A rectangle 6 cm across and 4 cm high is enlarged by factor 2. Give the new width and height in cm and the new corner angle in degrees.","s7FrameCheck",[6,4,2,0,0],[12,8,90],
  "Scale each length. Think about what happens to the right angle.","Multiply 6 and 4 by two to obtain 12 and 8 cm.","The angle stays 90°. Angles do not double.","ordered");
ask("Find the multiplier","A 4 by 7 rectangle becomes 20 by 35. Give the scale factor from the widths, the factor from the heights and the image length of a 3-unit mark on the original.","s7FrameCheck",[4,7,5,0,0],[5,5,15],
  "Divide each image length by its matching original length.","Both ~20\\div4~ and ~35\\div7~ give 5.","A 3-unit mark becomes 15 units long.","ordered");
ask("Factor one","An 8 by 5 card is enlarged by scale factor 1. Give the image dimensions in order, then the difference between the original and image perimeters.","s7FrameCheck",[8,5,1,0,0],[8,5,0],
  "Multiplying by one keeps each length unchanged.","The image still measures 8 by 5. The shapes are congruent.","Each perimeter is 26, so their difference is zero.","ordered");
ask("Missing short side","A 3 by 8 notice becomes a similar notice whose longer side is 32 cm. The original dimensions were in cm. Give the scale factor, the new shorter length and the increase in shorter length.","s7FrameCheck",[3,8,4,0,0],[4,12,9],
  "Match the two long sides.","The factor is ~32\\div8=4~. The short length becomes 12 cm.","The increase is ~12-3=9~ cm.","ordered");
ask("From the origin","Enlarge the point ~A=(2,3)~ from the origin by scale factor 3. Give the image coordinates and the horizontal distance between the two positions.","s7FromCentre",[2,3,0,0,3,0,0],[6,9,4],
  "Triple the two steps from the centre.","The move from the origin changes from two right and three up to six right and nine up.","The two horizontal coordinates differ by four. This is the horizontal distance only.","ordered");
ask("Left of the vertical axis","Use the origin as centre and factor 4 to enlarge ~P=(-3,1)~. Give the signed horizontal and vertical steps from the centre to the image, then the new horizontal distance from the y-axis.","s7FromCentre",[-3,1,0,0,4,0,0],[-12,4,12],
  "The point stays on the same side of the centre.","The image is twelve left and four up at ~(-12,4)~.","Its horizontal distance from the y-axis is twelve units.","ordered");

section("Start at the centre",reader,12,[7,8,9,10,11,12],"Use matching rays for whole shapes. Check the effect of changing the centre and recognise a faulty enlargement.",
  ["Centre away from zero","From centre ~(1,2)~ to ~(4,3)~ the steps are 3 right and 1 up. With factor 2 go 6 right and 2 up from the same centre. The answer is ~(7,4)~. Doubling the original coordinates directly would use the wrong centre."]);
ask("Centre on a corner","A triangle has corners ~(1,2)~, ~(4,2)~ and ~(1,4)~. Enlarge it by factor 2 about ~(1,2)~. Enter the three image coordinates in order.","s7FromCentre",[1,2,1,2,2,1,0],[1,2,7,2,1,6],
  "The centre is the first vertex.","The first point stays put. Three right becomes six right, giving ~(7,2)~.","Two up becomes four up, giving ~(1,6)~.","ordered");
ask("A pin outside","Use centre ~(-2,1)~ and factor 3 to enlarge ~(1,-1)~. Give the signed steps from the centre to the original and the coordinates of the image.","s7FromCentre",[1,-1,-2,1,3,0,1],[3,-2,7,-5],
  "Find the steps before applying the factor.","From the centre go three right and two down. Triple the steps to nine right and six down.","Starting at ~(-2,1)~ gives ~(7,-5)~.","ordered");
ask("Two corners of a rectangle","Opposite corners of a rectangle are ~(-1,1)~ and ~(3,3)~. Enlarge by factor 2 with centre ~(1,1)~. Find both new corner coordinates in order.","s7FromCentre",[-1,1,1,1,2,2,1],[-3,1,5,5],
  "Measure both displacements from the same centre.","The first is two left of the centre, so its image is four left at ~(-3,1)~.","The second is two right and two up. Its image is four right and four up at ~(5,5)~.","ordered");
ask("Similar or congruent?","A 4 by 2 rectangle is enlarged by factor 3. Select every true claim.","s7FrameCheck",[4,2,3,0,0],"The image measures 12 by 6|Corresponding angles stay equal|The two rectangles are similar",
  "Look at both widths, heights and corner angles.","Each length triples to give 12 by 6. The angles remain right angles.","The shapes are similar but different in size, so they are not congruent.",
  ["The image measures 12 by 6","Corresponding angles stay equal","A rotation could make them fit exactly","The two rectangles are similar"]);
ask("The wrong repair","A frame 5 units wide and 3 high should be enlarged by factor 2. A partner draws it 10 wide and 8 high. Choose every true response.","s7FrameCheck",[5,3,2,2,0],"The width is correct|The height should be 6|The trial is two units too tall",
  "Use the factor on each original length.","The width doubles to 10. The height should double to 6.","The trial is two units too tall. Right angles alone do not establish similarity.",
  ["The width is correct","The height should be 6","The trial is two units too tall","Every rectangle with right angles is similar to this one"]);
ask("Try factor one","Choose every correct statement about an enlargement by factor 1 about a fixed centre.","s7FromCentre",[2,1,-1,0,1,1,1],"Every vertex stays in place|The image is congruent to the object|Changing the centre still gives the same image",
  "Scale each displacement by one.","The steps from the chosen centre to every original corner remain unchanged.","Every corner returns to its starting point. This holds for any centre with factor one.",
  ["Every vertex stays in place","The image is congruent to the object","The image must be larger","Changing the centre still gives the same image"]);

section("Check a sloping edge",reader,10,[13,14,16,18,20,21],"Compare both the horizontal and vertical changes along a sloping side. Explain how to check a drawing with no ruler.",
  ["A sloping side","A line from ~(1,2)~ to ~(4,4)~ travels three right and two up. After enlargement by factor 3 it travels nine right and six up. The direction stays the same because both steps have the same multiplier."]);
ask("The diagonal side","A triangular tile has vertices ~(0,0)~, ~(3,0)~ and ~(0,2)~. Enlarge about the origin by factor 4. Give the image of the second and third points, then the signed steps from the second image to the third.","s7FromCentre",[0,0,0,0,4,1,1],[12,0,0,8,-12,8],
  "The second and third points lie on different axes.","The images are ~(12,0)~ and ~(0,8)~.","The sloping edge goes twelve left and eight up, four times the original changes.","ordered");
ask("Keep the slope","A line moves 4 right and 3 down from one endpoint to the other. Under factor 3 give the new signed horizontal and vertical steps. If the new start is ~(2,5)~, give the new end.","s7FromCentre",[4,-3,0,0,3,0,1],[12,-9,14,-4],
  "Use negative steps for down.","Multiply the steps by three to get 12 right and 9 down.","From ~(2,5)~ that reaches ~(14,-4)~.","ordered");
ask("A larger triangle","With centre at the origin and factor 3, enlarge the triangle at ~(-2,1)~, ~(1,1)~ and ~(-2,3)~. Give the three image coordinates in order.","s7FromCentre",[-2,1,0,0,3,1,0],[-6,3,3,3,-6,9],
  "The origin is the centre so each coordinate triples.","The base has endpoints ~(-6,3)~ and ~(3,3)~.","The top vertex becomes ~(-6,9)~. The height has tripled from 2 to 6.","ordered");
ask("Recover the corner","A point is enlarged from ~(2,-1)~ by factor 3 to give ~(11,5)~. Give the signed steps from the centre to the image, then the coordinates of the original.","s7FromCentre",[5,1,2,-1,3,0,1],[9,6,5,1],
  "Divide the steps from the centre by three.","The image is nine right and six up. The original was three right and two up.","From ~(2,-1)~ the original is ~(5,1)~.","ordered");
ask("Displacement check","Centre ~(-1,-2)~ sends ~(1,1)~ to ~(5,7)~ by enlargement. Give the factor from the horizontal steps and from the vertical steps. Then give the image of ~(0,0)~.","s7FromCentre",[1,1,-1,-2,3,0,1],[3,3,2,4],
  "The original and image steps are measured from the same centre.","The steps 2 and 3 become 6 and 9, so both give factor three.","The origin is one right and two up from the centre. Its image is three right and six up at ~(2,4)~.","ordered");
ask("Check the corner list","A triangle with corners ~(0,0)~, ~(3,0)~ and ~(0,2)~ is enlarged by factor 3 about the origin. Choose all vertices of the image.","s7FromCentre",[0,0,0,0,3,1,0],"(0, 0)|(9, 0)|(0, 6)",
  "Scale each step from the fixed corner.","The origin is fixed. The horizontal edge becomes nine units long.","The vertical edge becomes six units long. The other points do not lie at the required endpoints.",
  ["(0, 0)","(6, 0)","(9, 0)","(0, 6)","(0, 5)"]);
ask("Point out the fault","An edge originally goes 2 right and 3 up. A trial edge goes 6 right and 8 up. The requested factor is 3. Choose every true comment.","s7FromCentre",[2,3,0,0,3,0,1],"The horizontal step is correct|The vertical step must increase by one|The two edges have different directions",
  "Compare the two step ratios.","Six is three times two, but eight is less than three times three.","The vertical step should be nine. The attempted edge has the wrong direction.",
  ["The horizontal step is correct","The vertical step must increase by one","The two edges have different directions","The trial works because both steps increased"]);
ask("Which properties prove it?","A student enlarges a right triangle by a claimed factor 4. Select all checks that the true image must pass.","s7FromCentre",[1,1,0,0,4,1,0],"Each corresponding length is four times as long|Each corresponding angle stays equal|Every vertex lies on its ray from the centre",
  "Check directions, lengths and placement.","All distances from the centre and all side lengths multiply by four. Each ray keeps its direction.","Corresponding angles are equal. Multiplying an angle by four is incorrect.",
  ["Each corresponding length is four times as long","Each corresponding angle stays equal","Every angle is four times as large","Every vertex lies on its ray from the centre"]);
ask("Finish the design","A triangle has corners ~(1,0)~, ~(4,0)~ and ~(1,2)~. The centre is ~(1,0)~. The image base is 15 units long. Give the factor and the coordinates of the top image vertex.","s7FromCentre",[1,0,1,0,5,1,1],[5,1,10],
  "The original base is three units long.","The factor is ~15\\div3=5~. The top starts two above the centre.","It ends ten above the centre at ~(1,10)~.","ordered");

section("Flags and borders",shapes,13,[22,23,24,26,28,30],"Measure a matching edge or a whole border. Check that both comparisons give the same scale factor.",
  ["A ribbon around the edge","A triangle has sides 4, 5 and 7 cm. Enlarge by factor 3. Its perimeter changes from ~4+5+7=16~ cm to ~12+15+21=48~ cm. Every length uses the same factor, so the whole sum does too."]);
ask("A pointed flag","A flag has vertices ~(0,0)~, ~(4,0)~, ~(7,4)~, ~(4,8)~ and ~(0,8)~. Enlarge by factor 2 about the origin. Give the image coordinates of the tip at ~(7,4)~, then the new overall width and height.","s7FromCentre",[0,0,0,0,2,3,1],[14,8,14,16],
  "Measure the full span to the tip.","The tip moves to ~(14,8)~. The original width is seven units and the height eight.","The overall dimensions become fourteen by sixteen.","ordered");
ask("Follow the point","An identical flag outline starts at ~(1,-2)~ and has tip ~(8,2)~. Enlarge by factor 3 about ~(1,-2)~. Give the original steps from the centre to the tip and then the coordinates of its image.","s7FromCentre",[1,-2,1,-2,3,3,0],[7,4,22,10],
  "Use the tip’s distance across and up from the lower corner.","The steps are seven right and four up. Triple these to 21 and 12.","Add them to the centre coordinates to reach ~(22,10)~.","ordered");
ask("Ribbon for a sign","A sign is 7 cm by 4 cm. Its image uses factor 3. Give the original perimeter, the image perimeter and the extra length of ribbon in cm needed for the new border.","s7FrameCheck",[7,4,3,0,0],[22,66,44],
  "A border follows all four sides.","The original perimeter is ~2(7+4)=22~ cm.","The new perimeter is 66 cm, an increase of 44 cm.","ordered");
ask("A flag with sloping edges","A five-sided flag has side lengths 4, 5, 5, 4 and 8 cm in order. Enlarge by factor 4. Give its original perimeter in cm, the new sloping edge length for a 5 cm edge and the new perimeter in cm.","s7FromCentre",[0,0,0,0,4,3,0],[26,20,104],
  "All five edges count, including both slopes.","The sum is 26 cm. Each 5 cm edge becomes 20 cm.","Multiply the whole perimeter by four to get 104 cm.","ordered");
ask("Recover a rectangle","A 6 by 3 rectangle is enlarged to give a perimeter of 90 units. Give the original perimeter, the enlargement factor and the new width and height.","s7FrameCheck",[6,3,5,0,0],[18,5,30,15],
  "Compare perimeter with perimeter.","The original perimeter is 18. The factor is ~90\\div18=5~.","The new sides are 30 and 15 units. Twice their sum is 90.","ordered");
ask("A border budget","A 9 cm by 5 cm rectangle is enlarged by factor 4. A roll holds 120 cm of ribbon. Give the original perimeter, the length needed for the image and the ribbon left, all in cm.","s7FrameCheck",[9,5,4,0,0],[28,112,8],
  "Assume no overlap in the ribbon.","The original border needs 28 cm. The new border takes four times that length.","The roll has ~120-112=8~ cm left.","ordered");
ask("Two enlargements","A rectangle 3 units across and 2 units high is enlarged by factor 2 and then again by factor 3. Give the overall factor, final width and height, and final perimeter.","s7FrameCheck",[3,2,6,0,0],[6,18,12,60],
  "Triple the doubled lengths.","Two lots of three give a combined factor of six.","The sides are 18 and 12 units. The perimeter is 60 units.","ordered");
ask("A small square","A square has perimeter 28 cm. It is enlarged by factor 3. Give the original side, the image side and the image perimeter in cm.","s7FrameCheck",[7,7,3,0,0],[7,21,84],
  "Use four equal sides.","The original side is ~28\\div4=7~ cm. A new side is 21 cm.","Four such sides have total length 84 cm.","ordered");
ask("Find the longest border","A 4 cm by 3 cm frame must be enlarged using a positive whole-number factor. The new perimeter must not exceed 75 cm. Give the greatest factor possible, the perimeter used and the spare allowance in cm.","s7FrameCheck",[4,3,5,0,0],[5,70,5],
  "Check successive multiples of the original perimeter.","The original perimeter is 14 cm. Five times 14 is 70 and six times 14 is 84.","The greatest factor is 5, leaving 5 cm of allowance.","ordered");
ask("A faulty border","A 6 cm by 5 cm frame is copied as 18 cm by 17 cm. Use the factor implied by the width. Give the correct height, the correct perimeter and the amount by which the attempted perimeter is too long, all in cm.","s7FrameCheck",[6,5,3,2,0],[15,66,4],
  "The height error affects two opposite sides.","The factor is three. The height should be 15 cm and the perimeter ~2(18+15)=66~ cm.","The trial perimeter is 70 cm. It exceeds the correct one by 4 cm.","ordered");

section("Prove or disprove",reader,10,[32,33,34],"Test claims with a second side, a corner angle, a ray or an example that fails.",
  ["A perimeter alone","A 2 by 4 rectangle has perimeter 12. A 5 by 7 rectangle has perimeter 24. The perimeter has doubled, but doubling both original side lengths would have produced a 4 by 8 rectangle. The two factors disagree."]);
ask("The same border total","A 5 by 3 rectangle should be enlarged by factor 2. Choose all true statements about a proposed 9 by 7 image.","s7FrameCheck",[5,3,2,0,1],"The required perimeter is 32|The proposed perimeter is 32|The corresponding sides use different factors",
  "The model shows the target. Compare the two proposed lengths on paper after checking their sum.","The correct sides are 10 and 6. The trial dimensions have the same sum, sixteen.","Both perimeters are 32, but neither trial dimension matches the required length. The copy is not a factor-two enlargement.",
  ["The required perimeter is 32","The proposed perimeter is 32","A matching perimeter proves the enlargement","The corresponding sides use different factors"]);
ask("Choose the possible copies","The width and height of a rectangle are 4 and 3. Select every width and height pair that is an enlargement with a positive integer factor, including factor 1.","s7FrameCheck",[4,3,3,0,0],"4 by 3|12 by 9|20 by 15",
  "Test a common whole-number multiplier.","The factors 1, 3 and 5 give 4 by 3, 12 by 9 and 20 by 15.","The 8 by 7 pair uses different factors. The 6 by 4.5 pair is similar but uses factor 1.5.",
  ["4 by 3","8 by 7","12 by 9","6 by 4.5","20 by 15"]);
ask("A convincing argument","A triangle is enlarged by factor 3 about one of its vertices. Choose every true conclusion.","s7FromCentre",[1,1,1,1,3,1,1],"The chosen vertex stays fixed|The perimeter triples|The angle at the chosen vertex stays the same",
  "Consider the two sides running out from the fixed point.","Both rays keep their directions and all sides triple. The angle stays fixed.","The perimeter triples too. Even with one vertex fixed, the larger triangle is not congruent to the original.",
  ["The chosen vertex stays fixed","The perimeter triples","The angle at the chosen vertex stays the same","The triangle must be congruent to its image"]);

section("Exit check",reader,6,[35,36,37],"Find a factor, enlarge from a marked centre and check a perimeter.");
ask("Exit · missing side","An 8 by 3 rectangle becomes 32 units wide. Give the scale factor, image height and image perimeter.","s7FrameCheck",[8,3,4,0,0],[4,12,88],
  "Match the widths.","The factor is ~32\\div8=4~. The image height is 12.","The perimeter is ~2(32+12)=88~ units.","ordered");
ask("Exit · two steps from a pin","A point ~(-2,4)~ is enlarged by factor 3 about ~(1,2)~. Give the signed steps from the centre to the original point, then the coordinates of the image.","s7FromCentre",[-2,4,1,2,3,0,0],[-3,2,-8,8],
  "Subtract the centre coordinates first.","The steps are three left and two up. Triple them to nine left and six up.","From the centre this reaches ~(-8,8)~.","ordered");
ask("Exit · check the perimeter","A rectangle 7 by 2 is enlarged to a similar rectangle with perimeter 108 units. Give the scale factor, both new side lengths in order and the angle at a corner in degrees.","s7FrameCheck",[7,2,6,0,0],[6,42,12,90],
  "The original perimeter is 18 units.","The factor is ~108\\div18=6~. The image sides are 42 and 12.","The corner remains a right angle of 90°.","ordered");

export const scaleShapesDeck=assemble(lowerLessons[72],groups,cards,{model:"s7FromCentre",seed:[0,0,0,0,2,1,1]},{
  hook:"The new border is exactly twice as long as the old one. Is that enough evidence that the whole frame was enlarged by factor two?",
  objective:"Identify and perform enlargements using positive integer factors, distinguish similarity from congruence and justify the perimeter rule.",
  success:"I can enlarge every corner from one centre, check matching sides and explain why angles stay equal while perimeter scales.",
  codes:"7Gp.06 · 7Gg.02",
  homework:"Draw a triangle and an enlargement using an integer factor you keep secret. Ask a partner to recover the factor from matching sides and to check the perimeter. Then draw a wrong copy with just one moved vertex and ask your partner to find the error.",
  examples,notes:[
    ["Factor","Divide an image length by the matching original length."],
    ["Centre","Multiply both signed steps from the centre by the factor. Start the new steps from that same centre."],
    ["Similar","All corresponding lengths have the same factor and all corresponding angles are equal."],
    ["Factor one","With factor one every point stays put. The image is congruent to the original."],
    ["Perimeter","Every edge is scaled, so their sum has the same factor. Compare individual lengths too."]
  ]
});
