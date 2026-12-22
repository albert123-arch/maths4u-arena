import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const quad="equations-quadratic",prob="prob-trees-with-replacement",indices="indices-ii-common-base-equations";
const prism="mensuration-prisms",factors="number-factors",sets="sets-two-regions",pie="statistics-pie-charts";
const draws="drawPairs",delay="pulseDelay";
const plate="A square metal plate has side x cm. A square of side 5 cm is cut from one corner. ";
const bag="A bag holds three red and two blue counters. Each draw is random. ";

section("A plate with a corner removed",quad,7,[1,3],
  "Start with a labelled area. Equate two descriptions of the same region, solve and reject any value that makes a length impossible. The model shows a trial size.",
  ["A rectangular poster","A poster of width y cm and height y + 2 cm has area 48 cm². The equation is ~y^2+2y-48=0~. Its factors give y = 6 or y = −8. Only 6 cm works, and 6 × 8 = 48."]);
ask("Identify the remaining area",plate+"Select both expressions for the remaining area in square centimetres.","qaSplit",[13,5,0],"~x^2-25~|~(x-5)(x+5)~",
  "Compare the original square and the missing square.","The original area is ~x^2~ and the cut removes 25.","Rearranging the two remaining strips gives sides x − 5 and x + 5.",["~(x-5)^2~","~x^2-25~","~x^2-5~","~(x-5)(x+5)~"]);
ask("Rearrange the pieces",plate+"For a trial side of 13 cm, rearrange the pieces into a rectangle with sides x − 5 and x + 5. Give its shorter then longer dimension, in cm.","qaSplit",[13,5,1],[8,18],
  "One side shrinks by 5 and the other grows by 5.","The sides are 13 − 5 = 8 and 13 + 5 = 18.","Their product 144 equals 169 − 25.","ordered");
ask("Recover the plate",plate+"The remaining area is 119 cm². Find x.","qaSplit",[11,5,0],12,
  "Add back the missing square before taking the root.","The area equation is ~x^2-25=119~, so ~x^2=144~.","The two algebraic possibilities are 12 and −12. A side must exceed 5 cm, leaving 12 cm.");
ask("Trace the outline",plate+"If x = 12, find the perimeter of the remaining L-shape in centimetres.","qaSplit",[12,5,0],48,
  "Trace the two edges lost and the two edges exposed.","Two lengths of 5 cm on the outside are replaced by two new lengths of 5 cm.","The perimeter remains 4 × 12 = 48 cm.");
ask("A second design","A rectangular panel has sides x − 2 and x + 3 in cm. Its area is 24 cm². Find the positive value of x.","qaZero",[-5,6,0],5,
  "Expand and move 24 to the left.","The equation is ~x^2+x-30=0~, so ~(x-5)(x+6)=0~.","The roots are 5 and −6. Taking x = 5 gives lengths 3 and 8 and area 24.");

section("Does the counter go back?",prob,7,[6,8],
  "Label the counters so each ordered pair has equal probability. With replacement all pairs are possible. Without replacement remove the pairs in which the same object appears twice.",
  ["Four labelled discs","Two of four discs are green. For two green draws the chance is ~\\frac24\\times\\frac24=\\frac14~ with replacement and ~\\frac24\\times\\frac13=\\frac16~ without it."]);
ask("Return the first counter",bag+"Draw twice with replacement. Find the probability of two reds.",draws,[3,2,1,1],"9/25",
  "Both red probabilities are the same.","Each of the five labelled counters is available twice. There are 25 equally likely ordered pairs.","Nine pairs are red twice, giving 9/25.");
ask("A missing diagonal",bag+"Draw twice without replacement. How many ordered pairs of individual counters are possible?",draws,[3,2,0,1],20,
  "Select one of five, then choose a different counter.","Five diagonal cells would require the same counter twice.","Removing them leaves 5 × 4 = 20 ordered pairs.");
ask("Two reds without replacement",bag+"Keep the first counter out. Find the probability that both draws are red.",draws,[3,2,0,1],"3/10",
  "After a red draw, two of the four remaining counters are red.","The six ordered red pairs are equally likely among twenty outcomes.","The probability is ~\\frac35\\times\\frac24=\\frac3{10}~.");
ask("Different colours",bag+"Draw twice without replacement. Find the probability of one counter of each colour.",draws,[3,2,0,3],"3/5",
  "Include both possible orders.","There are 3 × 2 red-blue and 2 × 3 blue-red pairs.","These disjoint routes give 12/20 = 3/5.");
ask("A choice of rules",bag+"A player wins by drawing different colours. Which rule gives the higher chance?",draws,[3,2,1,3],"Without replacement",
  "The twelve favourable ordered pairs are unchanged.","With replacement the chance is 12/25. Without replacement it is 12/20.","The same positive numerator over a smaller denominator gives the larger chance.",["With replacement","Without replacement","Equal chances"]);

section("Match the bases",indices,4,[11,13],
  "Rewrite both sides as powers of a single positive base greater than 1. Equate the exponents and check the result in the original equation.",
  ["Powers of four","For ~4^{x+1}=2^8~, use ~4=2^2~. Thus 2(x + 1) = 8, so x = 3. A check gives 256 on both sides."]);
ask("A bank of switches","Solve ~2^{3x-1}=32~.","sameBase",[2,3,-1,0,5,0],2,
  "Write 32 as a power of 2.","Since ~32=2^5~, equate exponents to get 3x − 1 = 5.","Then 3x = 6 and x = 2.");
ask("Changing the base","Solve ~9^{x+1}=3^{x+6}~.","sameBase",[3,2,2,1,6,1],4,
  "Every power of 9 is also a power of 3.","Using ~9=3^2~ gives 2x + 2 = x + 6.","Subtract x and 2 to get x = 4. The common exponent is 10.");
ask("An impossible reading","How many real solutions does ~5^{2x+3}=25^x~ have?","sameBase",[5,2,3,2,0,0],0,
  "Compare exponents after replacing 25.","The right side is ~5^{2x}~. Equality would require 2x + 3 = 2x.","This would imply 3 = 0, so there are no solutions.");

const tin="A closed rectangular tin measures 12 cm by 8 cm by 5 cm. ";
const roof="A straight prism has a right-angled triangular end with perpendicular sides 6 cm and 8 cm. The prism is 15 cm long. ";
section("An open container",prism,6,[14,16],
  "Rotate the container and identify opposite faces. For volume use the cross-section perpendicular to the length. For surface area list the faces that are present.",
  ["A small tray","A 7 cm by 4 cm base has area 28 cm². At height 3 cm the tray holds 84 cm³. With no lid it uses 28 + 2 × 7 × 3 + 2 × 4 × 3 = 94 cm² of material."]);
ask("Volume of the tin",tin+"Find its volume in cubic centimetres.","svBox",[12,8,5,0,18],480,
  "Multiply base area by perpendicular height.","The base covers 12 × 8 = 96 cm².","Five such unit layers fill 96 × 5 = 480 cm³.");
ask("Wrap every face",tin+"Find the total outside area in square centimetres.","svBox",[12,8,5,0,58],392,
  "Pair the six faces.","One face from each pair has area 96, 60 or 40 cm².","Double their sum to obtain 2 × 196 = 392 cm².");
ask("Lift the lid off",tin+"Remove the 12 cm by 8 cm lid. What area of metal remains, in square centimetres? Ignore seams.","svBox",[12,8,5,1,70],296,
  "One large face remains with four sides.","The base area is 96. The four sides have area 2 × 5 × (12 + 8) = 200.","The open tin uses 296 cm².");
ask("Raise the rim","A container has a rectangular base 12 cm by 8 cm. Find the height in cm for a capacity of 768 cm³.","svBox",[12,8,5,1,135],8,
  "Leave h as the unknown perpendicular height.","The volume equation is 96h = 768.","Divide by 96 to get h = 8 cm.");
ask("A surface constraint","An open container has base 12 cm by 8 cm and vertical sides of height h cm. It uses 336 cm² of material with no overlaps. Find h.","svBox",[12,8,4,1,120],6,
  "Subtract the base before solving for the height.","The four vertical sides have total area 336 − 96 = 240 cm².","Their combined width is 40 cm. Thus 40h = 240 and h = 6.");

section("Trace the triangular ends",prism,5,[19,21],
  "An end area is measured in square units. The three side lengths of the triangle determine three different rectangular faces.",
  ["A right triangular block","For a 5–12–13 end and length 4 cm, one end has area 30 cm². The sides have combined area 4 × (5 + 12 + 13) = 120 cm². Add both ends to obtain 180 cm²."]);
ask("One cross-section",roof+"Give the area of one triangular end in square centimetres and the volume in cubic centimetres.","svPrism",[6,8,15,25],[24,360],
  "Identify which two lengths are perpendicular in the triangle.","One end has area 6 × 8 ÷ 2 = 24 cm².","The volume is 24 × 15 = 360 cm³.","ordered");
ask("The sloping face",roof+"Find the area in square centimetres of the rectangle containing a hypotenuse of the end triangle.","svPrism",[6,8,15,105],150,
  "Use Pythagoras on the end face.","The third side is ~\\sqrt{6^2+8^2}=10~ cm.","The face measures 10 cm by 15 cm, giving 150 cm².");
ask("All five faces",roof+"Calculate the total surface area in square centimetres.","svPrism",[6,8,15,181],408,
  "Include both triangular ends and three rectangles.","The ends contribute 2 × 24 = 48 cm². The triangle has perimeter 6 + 8 + 10 = 24 cm.","The rectangles contribute 24 × 15 = 360 cm². The total is 408 cm².");
ask("An inverse measurement","A right triangular prism has perpendicular end edges of 6 and 8 cm. Its volume is 672 cm³. Find its length in centimetres.","svPrism",[6,8,20,292],28,
  "Find the fixed area of the triangular end.","The cross-section has area 24 cm², so the volume is 24 times the length.","The length is 672 ÷ 24 = 28 cm.");

const signal="A pulses every 4 seconds from time 0. B pulses every 6 seconds from time 2. ";
section("A shared period or a shared start?",factors,7,[23,24,27],
  "A common period describes the spacing between repeated alignments. Test the starting times separately. Trace one full repeat interval before declaring that pulses never meet.",
  ["A delayed bell","Bell A rings at 0, 3, 6, 9, … seconds. Bell B rings at 1, 5, 9, … seconds. The first match is at 9. The repeat interval is the LCM of 3 and 4, so the next is at 21."]);
ask("Synchronised circuits","Pulses start together at time 0. A repeats every 4 seconds and B every 6. After how many seconds do they next coincide?",delay,[4,6,0,0],12,
  "Find the first positive common multiple.","Multiples of 4 begin 4, 8, 12. Multiples of 6 begin 6, 12.","The first shared positive time is 12 seconds.");
ask("A two-second delay",signal+"Find the first time in seconds when they pulse together.",delay,[4,6,2,0],8,
  "Do not assume the first match is the LCM.","The first two times for B are 2 and 8. A pulses at 0, 4 and 8.","They first meet at 8 seconds.");
ask("Two more meetings",signal+"They first meet at time 8. Give their next two meeting times in chronological order.",delay,[4,6,2,1],[20,32],
  "Add a common repeat period to a known match.","The smallest repeat interval is 12 seconds.","Add 12 once to obtain 20, then again to obtain 32.","ordered");
ask("A longer recording",signal+"Count all simultaneous pulses from time 0 up to and including time 80 seconds.",delay,[4,6,2,1],7,
  "Extend the pattern beyond the screen.","The first match is at 8 seconds. Solving 8 + 12n ≤ 80 gives n ≤ 6.","The integers n from 0 to 6 give seven matches, including time 80.");
ask("Change just the start","A pulses every 4 s from 0. B now pulses every 6 s from 1. Which conclusion is correct?",delay,[4,6,1,0],"They never coincide",
  "Compare even and odd times.","Every A time is even. Each B time is 1 plus an even number and is odd.","The parity mismatch rules out all meetings, even beyond the displayed interval.",["They first meet at 12 s","They first meet at 13 s","They never coincide"]);

section("From a variable box to an equation",quad,6,[28,31],
  "Use the product of the dimensions to build a volume. Divide by a known height before expanding. A trial picture tests a possible value of x.",
  ["Area from volume","A cuboid of height 6 cm has volume 180 cm³. Its base area is 30 cm². If the base lengths are y and y + 1 cm, then ~y^2+y-30=0~. The positive solution is 5."]);
ask("A variable base","A cuboid has base sides x − 3 and x + 3 in cm. Which expression gives the base area in square centimetres?","qaBox",[-3,3,0,11,30],"~x^2-9~",
  "Multiply the base lengths only.","The cross terms 3x and −3x cancel.","The product is ~x^2-9~.",["~x^2-9~","~x^2+9~","~x^2-6x+9~"]);
ask("A cubic expression","A cuboid has dimensions x − 3, x + 3 and x in cm. For x = 11 find the volume in cubic centimetres.","qaBox",[-3,3,0,11,83],1232,
  "Treat x as the third length.","The dimensions are 8, 14 and 11 cm.","The volume is 8 × 14 × 11 = 1232 cm³.");
ask("Compare two volumes","A cuboid has dimensions x − 3, x + 3 and x cm where x > 3. A cube has side x cm. For x = 14 how much greater is the cube’s volume, in cubic centimetres?","qaBox",[-3,3,0,14,118],126,
  "Subtract the two expressions before substituting.","The cuboid has volume ~x(x^2-9)~. The cube has volume ~x^3~.","The difference is 9x, giving 9 × 14 = 126 cm³.");
ask("Reverse the comparison","For x > 3 a cube of side x cm has 153 cm³ more volume than a cuboid with sides x − 3, x + 3 and x cm. Find x.","qaBox",[-3,3,0,15,230],17,
  "Set the volume difference equal to 153.","The difference simplifies to ~x^3-x(x^2-9)=9x~.","Solving 9x = 153 gives x = 17. All three cuboid lengths are positive.");

const clubs="Of 48 pupils, 27 attend art (A), 22 attend band (B) and 9 attend both. ";
section("A survey of two clubs",sets,7,[32,34,36],
  "Begin with the intersection. Use the whole rectangle as the universe, including the region outside both circles. A complement depends on that choice.",
  ["Pool or track","Of 30 runners, 17 use a track and 12 swim. Five do both. At least one activity accounts for 17 + 12 − 5 = 24, leaving 6 outside both sets."]);
ask("Begin with the intersection",clubs+"Find the numbers attending only art and only band, in that order.","seCounts",[48,27,22,9],[18,13],
  "Take the shared pupils out of each individual total.","Only art accounts for 27 − 9 = 18.","Only band accounts for 22 − 9 = 13.","ordered");
ask("The whole union",clubs+"How many pupils belong to at least one club?","seShade2",[1,0],40,
  "Count the overlap once.","Adding the two circles gives 49, counting the nine shared pupils twice.","The union contains 49 − 9 = 40 pupils.");
ask("A complement",clubs+"Find ~n((A\\cup B)')~.","seShade2",[5,0],8,
  "Select the part of the universe outside the union.","The union contains 27 + 22 − 9 = 40 pupils.","Of all 48 pupils, 48 − 40 = 8 belong to neither club.");
ask("Only one club",clubs+"A pupil is chosen at random. Find the probability that they attend exactly one of these clubs.","seCounts",[48,27,22,9],"31/48",
  "Include the two non-overlapping regions only.","Only art has 18 pupils and only band has 13.","There are 31 suitable pupils in a universe of 48. The probability is 31/48.");
ask("Shade the expression","For sets A and B, select every region belonging to ~(A\\cap B)'~. The universe is the whole rectangle.","seShade2",[6,0],"A only|B only|Neither",
  "First locate the lens shared by A and B.","The intersection consists of the shared lens alone.","Its complement contains A only, B only and everything in neither circle.",["A only","Both","B only","Neither"]);

const journey="Out of 60 pupils, 25 walk, 20 cycle and 15 travel by bus. Each pupil selects one method. ";
section("Recover a sector scale",pie,6,[39],
  "A pie chart is suitable for categories that partition a total. The central angle is the category fraction multiplied by 360°. Recheck the sum of the angles.",
  ["A shift of three","With 90 responses, each represents 4°. Moving three responses from one category to another reduces one sector by 12° and increases the other by 12°."]);
ask("One pupil on the chart",journey+"How many degrees represent one pupil?","chartPie",[25,20,15],6,
  "Share the complete turn equally.","The 60 pupils account for a full turn of 360°.","One pupil is represented by 360 ÷ 60 = 6°.");
ask("Three central angles",journey+"Give the angles in degrees for walking, cycling and bus travel in that order.","chartPie",[25,20,15],[150,120,90],
  "Use six degrees for each pupil.","Walking gives 25 × 6 = 150°. Cycling gives 20 × 6 = 120°.","The bus sector is 15 × 6 = 90°. All three total 360°.","ordered");
ask("After the cycle lane opens",journey+"Five walkers change to cycling. Give the new walking and cycling angles in degrees, in that order.","chartPie",[25,20,15],[120,150],
  "Transfer the same angle from one sector to the other.","There are now 20 walkers and 25 cyclists. The total stays at 60.","The angles are 20 × 6 = 120° and 25 × 6 = 150°.","ordered");
ask("Missing sample size","A different pie chart shows 18 bus users in a sector of 72°. How many people are represented by the whole chart?","chartPie",[18,27,45],90,
  "Find what fraction of the circle represents the bus users.","The sector covers 72/360 = 1/5 of the total.","Five groups of 18 give 90 people.");

section("Exit · switch representations",quad,5,[41,42,43],
  "Identify the unknown and the rule for each experiment. Check your answers with an area, a count of outcomes and a repeated time pattern.");
ask("Exit · a square cut","A square has side x cm. A smaller square of side 4 cm is cut from a corner, leaving 153 cm². Find x.","qaSplit",[10,4,0],13,
  "Restore the missing corner.","The complete square has area 153 + 16 = 169 cm².","Its positive side is 13 cm.");
ask("Exit · blue twice","A bag holds two red and four blue counters. Draw two at random without replacement. Find the probability of two blue counters.",draws,[2,4,0,6],"2/5",
  "The bag contains five counters after the first draw.","A first blue has probability 4/6. After a blue, the second blue has probability 3/5.","The product is 12/30 = 2/5.");
ask("Exit · a shifted signal","A signal repeats every 5 seconds from time 0. Another repeats every 7 seconds from time 1. Find their first simultaneous time in seconds.",delay,[5,7,1,0],15,
  "List the second signal’s times and test multiples of 5.","The second signal occurs at 1, 8, 15, 22, … seconds.","The first of these divisible by 5 is 15 seconds.");

export const structuredReviewDeck=assemble(course[66],groups,cards,{model:delay,seed:[4,6,2,0]},{
  hook:"Two devices repeat every four and six seconds. If one starts late, will they still flash together every twelve seconds?",
  objective:"Build equations from measurements and diagrams, state the rules behind a probability and connect repeated patterns, sets and sectors.",
  success:"I can test a solution against physical dimensions, explain a sample space and justify which total or time interval to use.",
  codes:"C1.1–1.2 / E1.1–1.2 · C2.2 / E2.2 · E2.4 · C2.5 / E2.5 · C5.2 / E5.2 · C5.4 / E5.4 · C6.1 / E6.1 · E8.3 · C9.4 / E9.4",
  homework:"Design two repeating signals with periods 6 and 9 seconds. Find a delay giving a first match after time 0 and one giving no match. Then design a cuboid and a different prism with equal volumes. Compare their surface areas.",
  examples,
  notes:[
    ["Equations","Label each dimension before expanding. Solve, reject impossible values and check the original measurement."],
    ["Sampling","With replacement allow a repeated counter. Without replacement remove exactly those pairs that repeat the same individual counter."],
    ["Powers","Match exponents after writing both powers with a common base greater than 1."],
    ["Measurements","Use end area × length for prism volume. Add only the faces that exist for surface area."],
    ["Cycles","Check the first alignment. If there is a meeting, the LCM of the two periods gives the repeat interval."],
    ["Sets and sectors","Count each region once. For a pie chart split the universe into non-overlapping groups covering the total."]
  ]
});
