import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-circles-compound";

const tray="s9DiscArray",coil="s9GrowingArcs",ring="paRing",arc="s9ArcSpan";
section("A circle in a square",reader,10,[1,2],
  "A disc touching all four sides of a square has diameter equal to the side of the square. Subtract the area of the disc from the area of the square to find the uncovered corners.",
  ["Waste from a cut","A disc cut from a 10 cm square has radius 5 cm. Its area is ~25\\pi~ cm². The offcuts together cover ~100-25\\pi~ cm²."]);
ask("A square frame","A circular photograph exactly fits inside a square of side 18 cm. Write the uncovered area in cm² as ~a-b\\pi~. Enter a then b.",tray,[18,1,1,0,0],[324,81],
  "The circular photograph touches all four sides.","The radius is 9 cm, giving area ~81\\pi~ cm².","Subtract from ~18^2~ to obtain ~324-81\\pi~ cm².","ordered");
ask("One corner","A circle of diameter 20 cm is centred in a square of side 20 cm. Find the area in one uncovered corner in cm² to one decimal place.",tray,[20,1,1,0,0],"21.5",
  "Use symmetry. There are four identical corners.","One corner has area ~(400-100\\pi)/4=100-25\\pi~ cm².","The result is approximately 21.5 cm².","precision");
section("Rows and square arrangements",reader,17,[3,4,5,6,7],
  "Fit one disc in each square cell of a rectangular tray. If a cell has side d then its disc has radius ~d/2~. Compare the covered fraction in one cell with the fraction for the whole tray.",
  ["A row of three","A 24 cm by 8 cm tray holds three discs of radius 4 cm. The covered fraction is ~48\\pi/192=\\pi/4~. Both the covered and total areas contain the same factor of three."]);
ask("A ribbon of discs","Four equal discs fit side by side in a 40 cm by 10 cm rectangle. They touch their neighbours and the top and bottom edges. Find the coefficient of π in the combined area in cm².",tray,[40,4,1,0,0],100,
  "Divide 40 cm between four diameters.","Each disc has radius 5 cm and area ~25\\pi~ cm².","The combined area is ~100\\pi~ cm².");
ask("An uncovered percentage","A 36 cm by 6 cm tray is divided into six identical square cells, each containing a disc of diameter 6 cm. What percentage is uncovered, to one decimal place?",tray,[36,6,1,1,0],"21.5",
  "Use just one repeating cell.","The fraction uncovered is ~(36-9\\pi)/36=1-\\pi/4~.","Multiply by 100 to obtain about 21.5%.","precision");
ask("A three by three pattern","A 24 cm square contains nine equal discs, each exactly fitting one cell of a three by three grid. Enter the disc radius in cm, then the coefficient of π in the combined area in cm².",tray,[24,3,3,1,0],[4,144],
  "There are three diameters across the width.","Each diameter is 8 cm, so the radius is 4 cm.","Nine areas of ~16\\pi~ give ~144\\pi~ cm².","ordered");
ask("Change the number of discs","A square tray is filled with one inscribed disc per equal square cell. Change from two by two cells to five by five. What happens to the uncovered area?",tray,[20,2,2,1,1],"It stays the same.",
  "Vary both the row and column count. Keep the outside square fixed.","In every cell the area fraction covered is ~\\pi/4~.","The entire tray keeps the same uncovered fraction and the same total area.",["It increases.","It decreases.","It stays the same."]);
ask("An invariant with a limit","Compare a single inscribed disc in a 30 cm square with 25 discs, each inscribed in a cell of a five by five grid in that same square. How many times as great is the total rim length for 25 discs?",tray,[30,5,5,1,0],5,
  "Circumference scales with diameter, not diameter squared.","The one large rim measures ~30\\pi~ cm. Each small rim measures ~6\\pi~ cm.","The ratio is ~25\\times6/30=5~. Equal coverage does not imply equal boundary length.");
section("Follow a spiral",reader,9,[8,9],
  "Join successive semicircles end to end on alternate sides of a straight line. A semicircle of radius r adds ~\\pi r~ to the path. Its straight diameter is a construction line.",
  ["Two curved steps","A semicircle of radius 3 followed by one of radius 6 gives length ~3\\pi+6\\pi=9\\pi~. Each step turns through 180°."]);
ask("Five arcs","A spiral consists of five semicircular arcs of radii 2, 4, 6, 8 and 10 cm. Give the coefficient of π in its total length in cm.",coil,[2,5,0,0],30,
  "Only the arcs count towards the length.","Add the five radii to find the coefficient.","The total is ~30\\pi~ cm.");
ask("Stop at a target","A spiral starts with radius 3 cm and increases the radius by 3 cm on each successive semicircle. After how many arcs is its length exactly ~63\\pi~ cm?",coil,[3,2,1,1],6,
  "Accumulate the radii and look for a total of 63.","The first five radii add to 45 cm. The next radius is 18 cm.","Six arcs give ~63\\pi~ cm.");
section("Rings and semicircles",reader,18,[10,11,12],
  "An annulus is the region between two circles with the same centre. Subtract their areas using ~\\pi(R^2-r^2)~. To compare semicircles, use half the area of a disc with the same diameter.",
  ["Avoid the width trap","For radii 9 cm and 5 cm, the ring has area ~\\pi(81-25)=56\\pi~ cm². Squaring the width 4 instead would give the area of a different disc."]);
ask("Inspect a washer","A washer has outer diameter 28 mm and hole diameter 16 mm. Enter the coefficient of π in its area in mm².",ring,[8,6],132,
  "Halve both diameters.","The radii are 14 mm and 8 mm.","Subtract their squares to get ~196-64=132~.");
ask("Target bands","A target has concentric circles of radii 3, 6 and 9 cm. How many times as large as the central disc is the outermost band?",ring,[6,3],5,
  "The outer band lies between the two largest circles.","The outer band and centre have areas ~45\\pi~ and ~9\\pi~ cm².","Their ratio is 5 to 1.");
ask("Semicircles on a triangle","A right triangle has legs 6 cm and 8 cm. On each side draw a semicircle using that side as diameter. Which statement compares the area on the hypotenuse with the total on the legs?",arc,[6,8,1],"They are equal.",
  "A semicircle on diameter d has area ~\\pi d^2/8~.","The two smaller semicircles have total area ~\\pi(36+64)/8~ cm².",
  "The hypotenuse has square 100. Its semicircle has exactly the same area. Pythagoras’ theorem explains why the comparison holds for any right triangle.",["The hypotenuse semicircle is larger.","The two leg semicircles together are larger.","They are equal."]);
section("Exit check",reader,6,[13,14,15],"Distinguish area from length and find the relevant radius before using π.");
ask("Exit · Remaining area","A 14 cm square contains a circle touching all four edges. Give the outside area in cm² to one decimal place.",tray,[14,1,1,0,0],"42.1",
  "The radius is 7 cm.","Subtract ~49\\pi~ from 196.","This gives approximately 42.1 cm².","precision");
ask("Exit · A border","A circular pool of radius 10 m has a 2 m path around it. Enter the coefficient of π in the path area in m².",ring,[10,2],44,
  "Increase the radius by the path width.","The outer radius is 12 m.","The difference of the two squares is ~144-100=44~.");
ask("Exit · A fourth turn","A spiral uses successive semicircles of radii 4, 8, 12 and 16 cm. Give the coefficient of π in the length of the fourth arc alone in cm.",coil,[4,4,0,0],16,
  "Ignore the preceding three arc lengths.","A semicircle contributes π times its radius.","The final arc is ~16\\pi~ cm.");
export const discsFrames9Deck=assemble(lowerLessons[182],groups,cards,{model:tray,seed:[24,2,2,0,0]},{
  hook:"Would cutting a square sheet into many equal discs instead of one large disc save material? Would it save cutting time?",
  objective:"Compare areas and lengths in repeated disc patterns, circular frames, spirals and rings.",
  success:"I can justify an unchanged area fraction, distinguish it from total boundary length and correct a ring calculation.",
  codes:"9Gg.01 · 9Gg.03 · TWM.07 · TWM.08",
  homework:"Compare a 36 cm square sheet cut into four and sixteen equal discs in square grids. Predict, then calculate, the waste and the total cut length in each case. Write a rule for an n by n grid.",
  examples,notes:[
    ["Tray","A disc inscribed in a square covers the fraction ~\\pi/4~."],
    ["Repeat","Equal-cell repetition preserves the covered fraction."],
    ["Ring","Subtract squared radii before multiplying by π."],
    ["Semicircle","Arc length is ~\\pi r~ and area is ~\\pi d^2/8~."],
    ["Spiral","Sum the curved steps only."]
  ]
});
