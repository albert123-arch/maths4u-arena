import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-scale-and-area";

const tile="s9ScaleCard",rays="s9EnlargeRays",test="s9TestCentre";
const scaled=(w:number,h:number,k:number,plot=0)=>[w,h,k,1,1,plot,0];
section("Length, boundary and area",reader,16,[1,2,3,4,5,6],
  "A positive integer scale factor k multiplies every corresponding length by k. Perimeter adds lengths. Area uses both dimensions. Predict how often the original rectangle fits along and across its image, then use the plot to explain the two growth rates.",
  ["An array proof","A 4 cm by 3 cm card enlarged by 2 measures 8 cm by 6 cm. Its perimeter rises from 14 cm to 28 cm. Two cards fit across and two down, so its area rises from 12 cm² to 48 cm²."]);
ask("Corresponding lengths","An 8 cm by 5 cm rectangle is enlarged with length factor 3. Give the image width and height in cm in the original order.",tile,scaled(8,5,3),[24,15],
  "Use the same multiplier in both directions.","8 × 3 = 24 and 5 × 3 = 15.","The corresponding dimensions are 24 cm by 15 cm.","ordered");
ask("Walk the outline","The original rectangle measures 8 cm by 5 cm. Calculate its perimeter in cm after an enlargement of factor 3.",tile,scaled(8,5,3),78,
  "Find the original perimeter first.","2(8 + 5) = 26 cm.","Every side triples, so the perimeter is 3 × 26 = 78 cm.");
ask("Cover the image","A rectangle of area 40 cm² is enlarged by length factor 3. Give the image area in cm².",tile,scaled(8,5,3),360,
  "Count copies along two directions.","Three copies across and three down give nine copies.","9 × 40 = 360 cm².");
ask("Read the rising curve","Switch to the factor plot. At length factor 6, give the perimeter factor and the area factor, in that order.",tile,scaled(4,3,6,1),[6,36],
  "The horizontal input is a length multiplier.","Each side grows sixfold, so the perimeter factor is 6.","The area factor is 6 × 6 = 36.","ordered");
ask("Explain the two graphs","A rectangle has sides a and b. Which pair gives the perimeter and area after enlargement by k?",tile,scaled(6,5,4,1),"2k(a + b) and k²ab",
  "First replace a and b by ka and kb.","The new perimeter is 2(ka + kb).","The area is (ka)(kb) = k²ab. Only the area factor grows quadratically.",["2k(a + b) and kab","2k(a + b) and k²ab","2k²(a + b) and k²ab"]);
ask("Rebuild a mosaic","A 3 cm by 5 cm tile is the plan for a larger rectangular mosaic. The mosaic is a factor 4 enlargement. How many original tiles can cover it without gaps or overlaps?",tile,scaled(3,5,4),16,
  "Lay the tiles in the same orientation as the plan.","The new lengths are 12 cm and 20 cm.","Four fit each way, giving 4 × 4 = 16 tiles.");

section("Work back from an area",reader,18,[7,8,9,10,11,12,13],
  "Divide image area by original area to find the area factor. Take its positive square root to find the length factor for similar shapes. Check the direction of the comparison and do not assume an area ratio alone guarantees similarity.",
  ["Read the arrows","A square of area 9 cm² becomes a square of area 225 cm². The area ratio is 25, so the side ratio is ~\\sqrt{25}=5~. In reverse the sides are divided by 5."]);
ask("A · Area comparison","A rectangular panel of area 18 cm² is enlarged to 882 cm². What is the area factor?",tile,scaled(6,3,7),49,
  "Put the larger area in the numerator.","Compute 882 ÷ 18.","The area factor is 49.");
ask("B · Recover the side ratio","A rectangle of area 18 cm² becomes a similar rectangle of area 882 cm². Give the positive length factor.",tile,scaled(6,3,2,1),7,
  "The quotient of the areas is 49.","Take the positive square root.","7² = 49. Each length was multiplied by 7.");
ask("A square border","A square card of side 6 cm is enlarged to a square of area 900 cm². Find the new perimeter in cm.",tile,scaled(6,6,3),120,
  "Find the image side using its area.","The new side is 30 cm because 30² = 900.","Four sides give 120 cm. This is five times the original perimeter.");
ask("Two arrows","An arrow-shaped logo has area 10 cm². Every length of the enlarged logo is four times the original length. Find the new area in cm².",rays,[-2,-1,0,0,3,4,0,0],160,
  "Partition the logo into a rectangle and a triangular head.","The base and perpendicular height of each part both quadruple.","Each part has area factor 16. The whole arrow has area 10 × 16 = 160 cm².");
ask("Detect a faulty label","An arrow has shaft length 5 cm and full width 3 cm. A diagram claims an enlargement has corresponding lengths 15 cm and 12 cm. What is wrong?",tile,[5,3,3,4,0,0,0],"The two length ratios disagree",
  "Compare like measurements.","The shaft has factor 15/5 = 3 and the width has factor 12/3 = 4.","A single enlargement cannot use both factors. The tile view shows the effect of unequal stretches.",["All areas must be equal","The two length ratios disagree","The ratios should be added"]);
ask("From a boundary to an area","A rectangle has perimeter 28 cm and area 48 cm². The enlarged perimeter is 112 cm. Find the length factor.",tile,scaled(8,6,2),4,
  "The perimeter scales like a single side.","Divide 112 by 28.","The length factor is 4.");
ask("Apply the recovered scale","A rectangle of perimeter 28 cm and area 48 cm² is enlarged to perimeter 112 cm. Find the image area in cm².",tile,scaled(8,6,4),768,
  "Square the length factor.","112 ÷ 28 = 4, so the area factor is 16.","The area becomes 48 × 16 = 768 cm².");

section("Test the diagram",reader,19,[14,15,16,17,18],
  "Check both corresponding lengths before trusting a scale drawing. Find a missing dimension using area and a perpendicular height. A centre determines the location of the image, while the length factor controls its size.",
  ["Why area alone is insufficient","A 2 by 6 rectangle and a 4 by 12 rectangle use the same side factor 2. A 3 by 16 rectangle also has area 48, but its corresponding lengths have different ratios."]);
ask("Recover a height","A rectangular banner is 9 cm wide and 4 cm high. Its enlarged copy has area 576 cm². Find the enlarged height in cm.",tile,scaled(9,4,2),16,
  "Recover the length ratio from the areas.","The area factor is 576/36 = 16. The length factor is 4.","The new height is 4 × 4 = 16 cm. The width 36 cm confirms the area.");
ask("Which copy is similar?","A landscape rectangle measures 7 cm by 4 cm. Which proposed copy is an enlargement with the same orientation?",tile,[7,4,3,2,0,0,0],"21 cm by 12 cm",
  "Check both ratios in the stated order.","21/7 = 3 and 12/4 = 3.","The other proposals stretch the two lengths by unequal factors.",["14 cm by 12 cm","21 cm by 12 cm","21 cm by 8 cm"]);
ask("Reconstruct the plan","A rectangular platform is an enlargement by factor 5. It measures 45 m by 30 m. Find the area in m² of the original design.",tile,scaled(9,6,5),54,
  "Reverse the enlargement on each length.","The original lengths are 45 ÷ 5 = 9 m and 30 ÷ 5 = 6 m.","The area is 54 m². Dividing the enlarged area by 25 gives the same result.");
ask("Locate the centre","In drawing 2 the rectangle with opposite corners (−2, 0) and (1, 2) maps to a rectangle with corresponding corners (−8, 2) and (1, 8). Extend the joins. Give the centre coordinates in order.",test,[2,0,0,3,0,0],[1,-1],
  "Compare widths to obtain factor 3. One join is vertical.","The join from (1, 2) to (1, 8) lies on x = 1. The other has slope −1/3.","Moving right from (−2, 0) by 3 lowers y by 1, giving (1, −1). Test every corner.","ordered");
ask("Move the centre","A rectangle measures 3 units by 2 units. Enlarge it by 3, once about (0, 0) and once about (1, −1). What is the area in square units of each image?",rays,[-2,0,1,-1,2,3,1,0],54,
  "Try both centres and compare the dimensions.","Both images are 9 units by 6 units.","Each area is 54 square units. Changing the centre only shifts the image here.");

section("Exit check",reader,7,[19,20,21],
  "Justify the factor by deciding whether you are comparing lengths, boundaries or surfaces.");
ask("Exit · Recover a factor","Two similar squares have areas 11 cm² and 704 cm². Find the enlargement factor from the smaller to the larger.",tile,scaled(4,4,2,1),8,
  "The area factor is a square.","704 ÷ 11 = 64.","The positive square root of 64 is 8.");
ask("Exit · Find a perimeter","A rectangle has perimeter 36 cm. It is enlarged to give an area 25 times as large. Find its new perimeter in cm.",tile,scaled(11,7,3),180,
  "First recover the length factor.","The factor is the positive square root of 25, which is 5.","Multiply 36 cm by 5 to get 180 cm.");
ask("Exit · Reject a stretch","A 4 cm by 6 cm rectangle is stretched to 8 cm by 18 cm. What factor multiplies its area, even though this is not an enlargement with one scale factor?",tile,[4,6,2,3,0,0,0],6,
  "Multiply the two independent side ratios.","The horizontal ratio is 2 and the vertical ratio is 3.","The area factor is 2 × 3 = 6. Check 144/24 = 6.");

export const scaleArea9Deck=assemble(lowerLessons[227],groups,cards,{model:tile,seed:scaled(4,3,2)},{
  hook:"A designer triples the border length of a poster. Is three times as much paper enough?",
  objective:"Justify perimeter and area factors for squares and rectangles enlarged by a positive integer, and use them in both directions.",
  success:"I can distinguish length and area factors, test measurements for consistency and explain what happens when only the centre changes.",
  codes:"9Gp.07 · 9Gp.06",
  homework:"Choose a rectangular label. Tabulate perimeter and area factors for length factors 1 to 5. Draw a different rectangle with the same area as one image but incompatible side ratios, and explain how to detect the difference.",
  examples,notes:[
    ["Length","Every corresponding length is multiplied by k."],
    ["Perimeter","The sum of scaled lengths is k times the original sum."],
    ["Area","There are k rows of k original rectangles."],
    ["Reverse","Take the positive square root of an area ratio for similar shapes."],
    ["Check","Verify corresponding measurements, orientation and centre."]
  ]
});
