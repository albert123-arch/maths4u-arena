import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-number-types";

const band="s9RootBands",solid="s9RootCube",diagonal="s9SquareAreas";
const sq=(n:number,d=0)=>[n,2,d,0,0],cu=(n:number,d=0)=>[n,3,d,0,0],cube=(n:number)=>[n,0,30,24,0];
const bounds=" Give the two consecutive whole numbers in increasing order.";
section("Which roots are surds?",reader,13,[1,3,4,5,6,7],
  "A surd is an irrational root of a rational number. The square root of a positive integer is a surd unless that integer is a perfect square. For a cube root, compare with perfect cubes instead. A decimal estimate is different from an exact radical.",
  ["A square benchmark","For ~\\sqrt{41}~, use ~6^2=36~ and ~7^2=49~. The root lies strictly between 6 and 7. The midpoint 6.5 squares to 42.25, so the root is closer to 6."]);
ask("Classify an exact root","Which of these square roots is irrational?",band,sq(52),"√52",
  "Look for a number between consecutive squares.","49 and 64 are squares, while 52 lies strictly between them.","√52 is a surd. The other roots are 7 and 8.",["√49","√52","√64"]);
ask("Compare cubes","Which quantity is a whole number?",band,cu(125),"∛125",
  "Check perfect cubes as well as perfect squares.","5³ = 125 and 121 < 125 < 144.","∛125 equals 5. Neither 125 nor 126 is a square.",["√125","∛125","√126"]);
ask("A first bound","Between which consecutive integers is ~\\sqrt{74}~?"+bounds,band,sq(74),[8,9],
  "Compare 74 to square numbers.","8² = 64 and 9² = 81.","64 < 74 < 81 gives 8 < √74 < 9.","ordered");
ask("An exact expression","A student writes ~\\sqrt{50}=5\\sqrt{2}~. Does this remove the surd?",band,sq(50),"No, the factor √2 is still irrational",
  "Identify the square factor in 50.","50 = 25 × 2. Taking out √25 leaves √2.","Multiplying √2 by non-zero rational 5 preserves irrationality.",["Yes, because 5 is an integer","No, the factor √2 is still irrational","Yes, because 50 is even"]);
ask("One number, two powers","Find the positive integer between 20 and 100 which is both a square and a cube.",band,cu(60),64,
  "List the cubes in that interval.","They are 27 and 64.","64 = 4³ = 8². The number 27 is not square.");
ask("A square sheet","The area of a square is 115 cm². Find its side in cm to the nearest whole number.",band,sq(115),11,
  "Compare with the square of 10.5.","The side lies between 10 and 11. Halfway gives 10.5² = 110.25.","The area is greater than 110.25, so the side is nearer to 11.");
ask("Reject a shortcut","To round ~\\sqrt{38}~ to a whole number, which comparison decides whether 6 or 7 is closer?",band,sq(38),"Compare 38 with 6.5²",
  "The halfway point must be on the length scale.","6.5 lies exactly halfway between 6 and 7.","Since 38 < 42.25, √38 < 6.5. The nearer integer is 6.",["Compare 38 with 6.5","Compare 38 with 6.5²","Compare 38 with 7 − 6"]);

section("Challenge an estimate",reader,12,[8,9,10,11,13,14],
  "Bracket the number with powers of known values. To choose the nearer endpoint, test the power of the midpoint. Move to tenths or hundredths when the question asks for a narrower interval.",
  ["Test tenths","For ~\\sqrt{31}~, 5.5² = 30.25 and 5.6² = 31.36. Compare 31 with 5.55² = 30.8025. The root is larger than 5.55, so it rounds to 5.6."]);
ask("A perfect square test","Which number must be added to 137 to reach the next perfect square?",band,sq(137),7,
  "Use 11 and 12 as root benchmarks.","121 < 137 < 144.","The required increase is 144 − 137 = 7.");
ask("A perfect cube test","Which number must be subtracted from 249 to reach the nearest smaller perfect cube?",band,cu(249),33,
  "Compare 6³ and 7³.","216 < 249 < 343.","The lower cube is 216, so subtract 33.");
ask("Close to the lower end","Find ~\\sqrt{83}~ to the nearest whole number.",band,sq(83),9,
  "The root lies between 9 and 10.","9.5² = 90.25 is greater than 83.","The root is nearer 9 than 10.");
ask("Close to the upper end","Find ~\\sqrt[3]{190}~ to the nearest whole number.",band,cu(190),6,
  "Bracket between 5³ and 6³.","The midpoint test gives 5.5³ = 166.375.","190 is larger, so the root lies nearer 6.");
ask("Narrow a square-root interval","Find the consecutive tenths that enclose ~\\sqrt{67}~. Give the lower then upper value.",band,sq(67,1),[8.1,8.2],
  "Square candidate tenths between 8 and 9.","8.1² = 65.61 and 8.2² = 67.24.","The required bounds are 8.1 and 8.2.","ordered");
ask("Round a cube root","Estimate ~\\sqrt[3]{99}~ to one decimal place.",band,cu(99,1),4.6,
  "Compare 4.6³, 4.7³ and 4.65³.","4.6³ = 97.336 and 4.7³ = 103.823. The midpoint cube is 100.544625.","99 is below the midpoint cube. Round down to 4.6.");
ask("Reject the guess","A partner estimates ~\\sqrt{156}~ as 13 to the nearest whole number. Which fact shows this is too high?",band,sq(156),"12.5² is 156.25",
  "The rounding boundary is 12.5.","156 is slightly less than 156.25.","The exact root is just below 12.5. It rounds to 12, despite being very close to the boundary.",["12.5² is 156.25","13² is greater than 156","156 is even"]);

section("From powers to lengths",reader,13,[15,16,17,18,19,20],
  "An area gives a square root for a square side. A volume gives a cube root for a cube edge. For a right triangle, find the square of the unknown side first. Compare quantities in matching units.",
  ["A model cube","A cube of volume 70 cm³ has edge between 4 and 5 cm. Since ~4.5^3=91.125~ exceeds 70, the edge is closer to 4 cm."]);
ask("A cube edge","Rotate a cube of volume 380 cm³. Which consecutive integers bound its edge in cm?"+bounds,solid,cube(380),[7,8],
  "Find the cubes on either side of 380.","7³ = 343 and 8³ = 512.","The length lies between 7 cm and 8 cm.","ordered");
ask("Choose the closer length","A cube has volume 380 cm³. Find the edge to the nearest cm.",band,cu(380),7,
  "Test 7.5 cm as a candidate.","7.5³ = 421.875, which exceeds 380.","The edge lies between 7 and 7.5 cm and rounds to 7 cm.");
ask("Diagonal of a card","A rectangular card measures 7 cm by 9 cm. Find the square of its diagonal length in cm².",diagonal,[7,9,0,0],130,
  "The diagonal is the hypotenuse.","Add the squares of the side lengths.","7² + 9² = 49 + 81 = 130 cm².");
ask("Estimate the diagonal","A card measures 7 cm by 9 cm. Find the diagonal to the nearest whole centimetre.",band,sq(130),11,
  "The length is √130 cm.","11² < 130 < 12² and 11.5² = 132.25.","The diagonal is less than 11.5 cm, so it rounds to 11 cm.");
ask("Narrow a length","A square tile of area 152 cm² has a side between two consecutive tenths of a centimetre. Give these tenths in order.",band,sq(152,1),[12.3,12.4],
  "Start just above 12.","12.3² = 151.29 and 12.4² = 153.76.","The edge lies strictly between 12.3 and 12.4 cm.","ordered");
ask("A corresponding perimeter","Use only ~12.3<s<12.4~ for the side of a square in cm. Give the resulting lower and upper bounds for its perimeter in order.",band,sq(152,1),[49.2,49.6],
  "All four sides have the same length.","Multiply every part by positive 4.","49.2 < 4s < 49.6, with lengths in cm.","ordered");

section("Transfer bounds to an area",reader,16,[21,22,23,24,25,26],
  "When all lengths are positive, multiplication by a positive number and squaring both preserve order. A bound may be strong enough to decide a claim without calculating an exact root. Refine it when the first interval is too wide.",
  ["From edge to face","If a cube edge e satisfies ~2<e<3~, one face has area between 4 and 9. Its six faces together have area strictly between 24 and 54 square units."]);
ask("A square garden","The side of a square garden is ~\\sqrt{205}~ m. Which consecutive whole metres bound the side?"+bounds,band,sq(205),[14,15],
  "Compare with neighbouring squares.","14² = 196 and 15² = 225.","The side lies between 14 m and 15 m.","ordered");
ask("Allow a path","The square garden has side ~\\sqrt{205}~ m. Add a 1 m path all the way around the outside. Use 14 and 15 as bounds for the inner side. Give the resulting lower and upper bounds for the total area in m².",band,sq(205),[256,289],
  "Include the path on both sides.","The outer side lies between 16 and 17 m.","Squaring the positive endpoints gives 256 and 289 m².","ordered");
ask("Package edge","A cube has volume 260 cm³. Give the two consecutive tenths of a centimetre enclosing its edge, in increasing order.",solid,[260,1,30,24,0],[6.3,6.4],
  "Try tenths above 6.","6.3³ = 250.047 and 6.4³ = 262.144.","The edge lies between 6.3 and 6.4 cm.","ordered");
ask("A single face","An edge e in cm is known to satisfy ~6.3<e<6.4~. Give the resulting bounds for one square face in cm², lower first.",solid,[260,1,30,24,0],[39.69,40.96],
  "Square each positive limit.","6.3² = 39.69.","6.4² = 40.96, giving 39.69 < e² < 40.96.","ordered");
ask("Cover all six faces","Use ~6.3<e<6.4~ cm for a cube. Give the resulting bounds for its total surface area in cm², lower first.",solid,[260,1,30,24,0],[238.14,245.76],
  "A cube has six congruent square faces.","One face has area between 39.69 and 40.96 cm².","Multiply by 6 to get 238.14 and 245.76 cm².","ordered");
ask("A claim about a sugar sample","A solid sugar cube has volume 30 cm³. A label claims that its six faces have total area less than 54 cm². Which argument settles the claim?",solid,cube(30),"False, each edge exceeds 3 cm",
  "Compare the volume with 3³.","30 > 27 so every edge is longer than 3 cm.","Each face exceeds 9 cm² and the total exceeds 54 cm².",["True, the volume is under 54","False, each edge exceeds 3 cm","Impossible to decide without a calculator"]);

section("Exit check",reader,6,[27,28,29],
  "Use neighbouring powers and test the correct halfway value. Explain which estimates represent lengths.");
ask("Exit · Choose the surd","Which of the following values is irrational?",band,cu(90),"∛90",
  "Check the relevant perfect powers.","169 = 13² and 216 = 6³.","90 is strictly between 4³ and 5³ and is not a perfect cube.",["√169","∛216","∛90"]);
ask("Exit · Near a half","Find ~\\sqrt{111}~ to the nearest whole number.",band,sq(111),11,
  "Compare with 10.5².","10.5² = 110.25, which is below 111.","The root lies between 10.5 and 11. Round to 11.");
ask("Exit · Choose the edge","A cube has volume 600 cm³. Find its edge to the nearest whole centimetre.",solid,cube(600),8,
  "Use 8³, 9³ and 8.5³.","512 < 600 < 729. The halfway test is 8.5³ = 614.125.","600 is less than 614.125, so the edge is closer to 8 cm.");

export const estimate9Deck=assemble(lowerLessons[231],groups,cards,{model:band,seed:sq(41)},{
  hook:"If a volume is closer to one cube number than the next, how can you be certain which edge length is nearer?",
  objective:"Recognise surds and bound or round square and cube roots using neighbouring powers and midpoint tests.",
  success:"I can distinguish a root from the number under it, justify the nearer endpoint and transfer positive bounds to perimeters and areas.",
  codes:"9Ni.04 · 9Ni.01",
  homework:"In pairs choose five non-square integers below 144 and five non-cubes below 125. Estimate their roots to the nearest whole number before checking. Score a point only if the midpoint test justifies the answer. Design a cube volume for which the edge rounds down.",
  examples,notes:[
    ["Surd","An irrational root cannot be replaced by an exact finite decimal."],
    ["Bracket","Compare like powers with the number under the root."],
    ["Round","Raise the midpoint of the possible lengths to the same power."],
    ["Units","A square area uses square units and a volume uses cubic units."],
    ["Transfer","Square only positive length bounds when estimating face area."]
  ]
});
