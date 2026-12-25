import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-circles-compound";

const cut="s9Slices",grid="s9DiscGrid",badge="s9Badge",sector="paArc",join="paJoin";
section("See where the formula comes from",reader,11,[1,2,3,4,5],
  "Cut a circle into equal sectors. Alternate them in a row. The finer the pieces, the closer the row comes to a rectangle of height r and base half the circumference. The area is ~\\pi r\\times r=\\pi r^2~.",
  ["From length to area","For radius 7 cm the circumference is ~14\\pi~ cm. Half of that gives a base approaching ~7\\pi~ cm. Multiply by the radius to get ~49\\pi~ cm²."]);
ask("A long edge","A disc of radius 8 cm is divided into an even number of equal sectors. After rearranging alternately, what is the total length of the arcs along the upper edge as a multiple of π? Enter the coefficient.",cut,[8,4,0],8,
  "Exactly half of the curved lengths are at the top.","Half of ~16\\pi~ cm is ~8\\pi~ cm.","The coefficient is 8, regardless of how many pairs there are.");
ask("Improve the approximation","What happens when 8 equal sectors are replaced by 64 equal sectors of the same disc?",cut,[5,4,1],"The edges become less wavy and the area stays the same.",
  "Changing the cuts does not remove any material.","Each arc becomes shorter and the row approaches a rectangle.","The area is unchanged.",["The area becomes eight times as large.","The edges become less wavy and the area stays the same.","The height approaches the diameter."]);
ask("Estimate by counting","On centimetre paper a disc of radius 4 cm covers 32 full cells and parts of 28 others. Count each part as half a cell. Estimate the area in cm².",grid,[4,0,0],46,
  "Count two partial cells as one.","Add 14 to the 32 whole cells.","The estimate is 46 cm². The calculated area ~16\\pi~ cm² is a little larger.");
ask("Double the radius","Two discs have radii 3 cm and 6 cm. How many times as large is the area of the second?",cut,[3,8,1],4,
  "Compare the squares of the radii.","The areas are ~9\\pi~ and ~36\\pi~ cm².","The area factor is 4.");
ask("Two small or one large?","Two discs each have radius 5 cm. One other disc has radius 10 cm. Find the coefficient of π in the amount by which the large area exceeds the combined small areas, in cm².",cut,[5,8,0],50,
  "Add the two small areas, not their radii.","The combined area is ~2\\times25\\pi=50\\pi~ cm².","The difference from ~100\\pi~ cm² is ~50\\pi~ cm².");
section("Choose the radius",reader,11,[6,7,8,10,11],
  "Halve a diameter before squaring. Use square units. When the area is known, divide by π before taking the positive square root.",
  ["Work backwards","A disc covers ~121\\pi~ cm². Then ~r^2=121~ and ~r=11~ cm. The diameter is 22 cm."]);
ask("Give an exact area","A disc has radius 9 mm. Enter the coefficient of π in its area in mm².",cut,[9,6,0],81,
  "Use the radius directly.","~A=\\pi\\times9^2~.","The coefficient is 81.");
ask("A diameter on the label","A round mirror has diameter 26 cm. Give the coefficient of π in its area in cm².",cut,[13,6,1],169,
  "Divide the diameter by two.","The radius is 13 cm.","Squaring gives ~169\\pi~ cm².");
ask("Decimal dimensions","A badge is a disc of radius 4.5 cm. Find its area in cm² to two decimal places.",cut,[4.5,12,1],"63.62",
  "Square the decimal without rounding.","~4.5^2=20.25~. Multiply by calculator π.","The area is ~63.6172\\ldots~ cm², or 63.62 cm².","precision");
ask("A stated approximation","Use 3.14 for π. Estimate the area in m² of a circular lawn of radius 5 m.",grid,[5,1,1],78.5,
  "Use the stated approximation after squaring.","Multiply 25 by 3.14.","The estimate is 78.5 m².");
ask("Reverse the formula","A disc has area ~144\\pi~ cm². Find its diameter in centimetres.",cut,[12,4,0],24,
  "First find the radius.","The squared radius is 144, so the radius is 12 cm.","The diameter is 24 cm.");
ask("A change of units","A circular mat has diameter 1.6 m. Enter the coefficient of π in the area in square centimetres.",cut,[8,8,1],6400,
  "Use a radius of 8 decimetres in the model. Express that length in centimetres.","The radius is 80 cm.","Its square gives ~6400\\pi~ cm².");
section("Combine sectors and straight edges",reader,14,[12,13,14,15,16,17,18],
  "For a sector use the fraction of a full turn. Add areas of non-overlapping pieces or subtract removed pieces. Mark the diameter when a semicircle meets a straight edge.",
  ["One third of a disc","For a 120° sector of radius 6 cm use ~120/360=1/3~. Its area is ~36\\pi/3=12\\pi~ cm²."]);
ask("Half a circle","A semicircle has radius 8 cm. Enter the coefficient of π in its area in cm².",sector,[8,180],32,
  "Halve the whole area.","The whole area is ~64\\pi~ cm².","Half is ~32\\pi~ cm².");
ask("A corner sector","Find the area of a quarter disc of radius 10 m in m² to one decimal place.",sector,[10,90],"78.5",
  "A right angle is one quarter of a full turn.","The area is ~100\\pi/4=25\\pi~ m².","To one decimal place this gives 78.5 m².","precision");
ask("A larger sector","A sector has angle 270° and radius 12 cm. Enter the coefficient of π in its area in cm².",sector,[12,270],108,
  "Simplify the fraction ~270/360~.","Take three quarters of ~144\\pi~ cm².","The coefficient is 108.");
ask("Add a semicircle","A rectangle 16 cm by 8 cm has a semicircle added outside an 8 cm edge as diameter. Give the total area in cm² as ~a+b\\pi~. Enter a then b.",join,[4,12,0],[128,8],
  "The curved part has radius 4 cm.","The rectangle contributes 128 cm² and the half disc contributes ~8\\pi~ cm².","The area is ~128+8\\pi~ cm².","ordered");
ask("Remove a semicircle","A 15 cm by 12 cm card loses a semicircle of diameter 12 cm cut inward from a short edge. Give the remaining area in cm² as ~a-b\\pi~. Enter a then b.",join,[6,9,1],[180,18],
  "The cut has radius 6 cm.","The half disc has area ~36\\pi/2=18\\pi~ cm².","Subtract it from 180 cm² to get ~180-18\\pi~ cm².","ordered");
ask("Compare two cuts","Two cards are 20 cm by 10 cm. One has a semicircle added to a 10 cm edge. The other has the same semicircle removed. Give the coefficient of π in the area difference in cm².",join,[5,15,0],25,
  "The common rectangles cancel.","The gain on one and loss on the other add to a complete disc of radius 5 cm.","The difference is ~25\\pi~ cm².");
ask("Round just once","Four non-overlapping semicircles each have diameter 5 cm. Find their combined area in cm² to the nearest whole number.",cut,[2.5,4,0],39,
  "Pair them into two complete discs.","The exact area is ~2\\times2.5^2\\pi=12.5\\pi~ cm².","This is about 39.27 cm², which rounds to 39 cm². Rounding each half disc to 10 first gives 40.");

section("Design a logo",reader,18,[19,20,21,22,23,24,25,26],
  "Place an 8 cm square centrally in a 16 cm square frame. On each central side you may put a triangle or rectangle with base 8 cm and height 4 cm, a semicircle of diameter 8 cm, or nothing. Estimate with a sketch first. Count the central square once.",
  ["Trial design","Put two triangles and one rectangle around the centre. They add ~2\\times16+32=64~ cm². Including the central square gives 128 cm², exactly half the frame."]);
ask("Compare formulae","A pupil uses ~2\\pi r~ to find the area of a circular logo of radius 4 cm. What coefficient of π belongs in the corrected area in cm²?",cut,[4,8,0],16,
  "A circumference is a length. An area uses the square of a length.","Replace ~2\\pi r~ by ~\\pi r^2~.","The area is ~16\\pi~ cm².");
ask("Start in the middle","A logo has an 8 cm central square in a 16 cm square frame. What percentage of the frame is covered before adding shapes?",badge,[8,4,4,4,4,0],25,
  "Compare square areas.","The ratio is ~64/256=1/4~.","The centre covers 25%.");
ask("Four points","Four triangles, each of base 8 cm and perpendicular height 4 cm, surround the 8 cm central square. Find the total coloured area in cm².",badge,[8,1,1,1,1,0],128,
  "The pieces touch along edges only.","Each triangle adds 16 cm². The central square covers 64 cm².","The total is ~64+4\\times16=128~ cm².");
ask("Four rounded sides","Attach a semicircle of diameter 8 cm to each side of the 8 cm central square. Give the total area in cm² as ~a+b\\pi~. Enter a then b.",badge,[8,3,3,3,3,0],[64,32],
  "Pair four half discs into two whole discs.","Each disc has radius 4 cm. Together the discs cover ~32\\pi~ cm².","The complete design covers ~64+32\\pi~ cm².","ordered");
ask("Straight extensions","An 8 cm central square has four rectangles of size 8 cm by 4 cm attached, one per side. What percentage of the 16 cm square frame does this cover?",badge,[8,2,2,2,2,0],75,
  "You can subtract the four empty corner squares.","Each empty corner has area 16 cm². The coloured area is ~256-64=192~ cm².","The percentage is ~192/256\\times100=75~.");
ask("Mix the edges","Start with an 8 cm square. Add one 8 by 4 cm rectangle, one triangle of base 8 cm and height 4 cm and two semicircles of diameter 8 cm. Find the total area in cm² to one decimal place.",badge,[8,2,1,3,3,0],"162.3",
  "Combine the curved parts first.","The area is ~64+32+16+16\\pi=112+16\\pi~ cm².","The rounded result is 162.3 cm².","precision");
ask("Unprinted space","A 16 cm square sheet contains a logo made from an 8 cm central square and four outward semicircles of diameter 8 cm. Estimate the unprinted area in cm² to the nearest integer.",badge,[8,3,3,3,3,1],91,
  "Subtract the exact logo area, then round.","The difference is ~256-(64+32\\pi)=91.469\\ldots~ cm².","The nearest whole number is 91.");
ask("Meet a design brief","An 8 cm centre square must cover exactly half a 16 cm square frame after extensions. Which additions work? Each side piece has base 8 cm and height 4 cm. Select every solution.",badge,[8,4,4,4,4,0],"Two rectangles|Four triangles|One rectangle and two triangles",
  "Use the lab to build a design. The remaining target is ~128-64=64~ cm².","Each rectangle adds 32 cm² and each triangle adds 16 cm².",
  "Two rectangles, four triangles or one rectangle with two triangles each add 64. Draw a second arrangement of your favourite solution.",["Two rectangles","Four triangles","One rectangle and two triangles","Three rectangles"]);
section("Exit check",reader,6,[27,28,29],"Choose the area formula, identify each radius and check the units.");
ask("Exit · A circular face","A disc has diameter 14 m. Give the coefficient of π in the area in m².",cut,[7,6,0],49,
  "Halve the diameter.","A radius of 7 m gives ~7^2=49~.","The area is ~49\\pi~ m².");
ask("Exit · A third","A 120° sector has radius 9 cm. Find the coefficient of π in its area in cm².",sector,[9,120],27,
  "Use a third of the disc.","The complete area is ~81\\pi~ cm².","One third is ~27\\pi~ cm².");
ask("Exit · A new badge","A 10 cm central square has two outward semicircles of diameter 10 cm on opposite sides and no other extensions. Give the area in cm² as ~a+b\\pi~. Enter a then b.",badge,[10,3,4,3,4,0],[100,25],
  "The two semicircles form one disc in area.","Its radius is 5 cm. The square covers 100 cm².","The total is ~100+25\\pi~ cm².","ordered");
export const circleArea9Deck=assemble(lowerLessons[181],groups,cards,{model:badge,seed:[8,1,2,3,4,0]},{
  hook:"Can four pointed extensions and two flat extensions use exactly the same amount of ink?",
  objective:"Explain the area formula, estimate with a grid and calculate sectors and compound designs.",
  success:"I can justify an area, correct early rounding and adapt a design to meet a coverage target.",
  codes:"9Gg.01 · 9Gg.03 · TWM.07 · TWM.08",
  homework:"Make two badges in a 20 cm square with a 10 cm square centre, using at least one triangular and one circular piece. Estimate and calculate the ink area of each. Adapt one design to bring the area closer to 200 cm².",
  examples,notes:[
    ["Disc area","~A=\\pi r^2~. Square the radius only."],
    ["Estimate","Count complete grid cells and estimate the parts of cells."],
    ["Sector","Use the fraction of a turn times the whole area."],
    ["Compound area","Separate shapes with no overlap. Subtract holes."],
    ["Improve","Keep exact values and compare the result with an estimate."]
  ]
});
