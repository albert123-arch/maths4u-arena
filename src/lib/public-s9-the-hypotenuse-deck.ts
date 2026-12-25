import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-pythagoras";

const squares="s9SquareAreas",turn="pyTurn",route="pyRoute",test="pyTest",search="s9TripleSearch",field="s9FieldFence",arc="s9ArcSpan";
section("Find a direct length",reader,13,[1,2,4,5,6],
  "Check the right angle first. Square the two sides that meet there. Their sum is the square of the hypotenuse. Take the positive square root and round only at the end.",
  ["A tablet screen","A rectangular screen is 12 cm by 16 cm. Its diagonal has length ~\\sqrt{12^2+16^2}=\\sqrt{400}=20~ cm. Check that 20 is longer than either edge."]);
ask("Opposite the right angle","In triangle ABC, angle A is 90°, AB is 6 cm and AC is 8 cm. Find BC in centimetres.",turn,[6,8,17],10,
  "The two given sides meet at the right angle.","~BC^2=36+64=100~.","The length BC is 10 cm.");
ask("A tilted brace","A right-angled support has perpendicular arms of 7 cm and 24 cm. Find the length in cm of the straight brace joining the tips.",squares,[7,24,0,1],25,
  "Ignore the tilt of the support.","The square on the brace has area ~49+576=625~ cm².","The brace measures 25 cm.");
ask("Same legs","A square patch has side 9 m. Choose its exact diagonal length in metres.",route,[9,9,1],"~\\sqrt{162}~",
  "A diagonal divides the square into two equal right triangles.","Each triangle has two sides of length 9 m meeting at a right angle.","The diagonal is ~\\sqrt{81+81}=\\sqrt{162}~ m.",["18","~\\sqrt{18}~","~\\sqrt{162}~","162"]);
ask("Between whole numbers","A right triangle has legs 5 cm and 8 cm. Between which two consecutive whole numbers in cm is the hypotenuse? Give the smaller number first.",turn,[5,8,230],[9,10],
  "Bracket the sum of the two squares by square numbers.","The sum is 89, between 81 and 100.","The hypotenuse is between 9 cm and 10 cm.","ordered");
ask("One decimal place","Find the diagonal of a 13 m by 16 m rectangular stage to one decimal place in metres.",route,[13,16,0],"20.6",
  "Keep the root exact until the final line.","The squared diagonal is ~169+256=425~ m².","~\\sqrt{425}=20.6155\\ldots~ m, giving 20.6 m.","precision");
ask("Unify units","Two perpendicular arms measure 0.9 m and 40 cm. How far apart are the tips in cm, to one decimal place?",route,[9,4,0],"98.5",
  "Use 90 cm and 40 cm, or use decimetres in the model.","The squared distance in cm² is ~90^2+40^2=9700~.","The length is ~98.4885\\ldots~ cm, which rounds to 98.5 cm.","precision");
section("Compare routes",reader,7,[7,8],
  "A direct displacement is the straight line from start to finish. Two perpendicular journeys form the legs of a right triangle. Add the leg lengths for the route actually travelled.",
  ["A robot turns","A robot goes 15 m east and 8 m north. It travels 23 m, yet finishes ~\\sqrt{225+64}=17~ m from its start."]);
ask("Cross the courtyard","A courtyard is 20 m long and 21 m wide. Find the distance in metres between opposite corners.",route,[20,21,1],29,
  "The two edges are perpendicular.","The sum of their squares is ~400+441=841~.","The direct distance is 29 m.");
ask("Time saved","A walker takes two perpendicular paths of 16 m and 30 m. A new straight path joins the same endpoints. At 1.5 m per second, how many seconds does the new path save?",route,[16,30,0],8,
  "Find the distance saved before using the speed.","The original length is 46 m. The new path is ~\\sqrt{256+900}=34~ m.","The 12 m saving takes ~12/1.5=8~ seconds.");
section("Check before naming the angle",reader,9,[9,10,11],
  "For three lengths, check that the two shorter sides add to more than the longest. Then test whether their squares sum exactly to the square of the longest. Equality proves the triangle is right-angled.",
  ["Test shuffled lengths","For 11, 9, 6 the longest is 11. Although ~9+6>11~, the sum ~9^2+6^2=117~ differs from 121. The triangle exists but has no right angle."]);
const verdict=["Right-angled","A triangle without a right angle","No triangle"];
ask("The first side is longest","Classify the lengths 41 cm, 9 cm and 40 cm.",test,[41,9,40],"Right-angled",
  "Put 41 alone on one side of the comparison.","The shorter sides reach beyond 41 and ~9^2+40^2=1681~.","Since ~41^2=1681~, the angle between the shorter sides is right.",verdict);
ask("A near match","Classify a proposed triangle with sides 10 m, 17 m and 14 m.",test,[10,17,14],"A triangle without a right angle",
  "Test the longest side, 17 m.","The other sides add to 24. The square sum is ~100+196=296~.","Since ~17^2=289~ differs from 296, the triangle has no right angle.",verdict);
ask("A straight line instead","Classify lengths 6 cm, 15 cm and 9 cm.",test,[6,15,9],"No triangle",
  "Check the sum of lengths first.","The shorter lengths give ~6+9=15~.","They can only meet along a straight line. No triangle is possible.",verdict);
section("Search for integer triples",reader,13,[12,13,14,15],
  "A Pythagorean triple consists of positive integers a, b and c with ~a^2+b^2=c^2~. Test examples and vary one condition at a time. Use reasoning beyond the search limit for claims about all integers.",
  ["Scale a known triple","Multiplying each length of (3, 4, 5) by 5 gives (15, 20, 25). Both sides of the square equation have been multiplied by 25."]);
ask("All even","The two legs are 14 and 48. Find the even hypotenuse to complete this whole-number triple.",search,[50,1,0],50,
  "Try doubling a smaller triple.","The square sum is ~196+2304=2500~.","The hypotenuse is 50. All three lengths are even.");
ask("All odd","Which argument rules out every all-odd Pythagorean triple?",search,[35,2,0],"Odd squares add in pairs to an even number.",
  "Compare the parity of each side of the equation.","The sum of two odd squares is even. The square of an odd hypotenuse is odd.",
  "An even number cannot equal an odd number. A finite search alone could not prove this.",["There are none up to 35.","Odd squares add in pairs to an even number.","Every square number is even."]);
ask("A gap of one","A right triangle has shorter leg 7 and longer leg b. Its hypotenuse is b + 1. Find b.",search,[30,3,0],24,
  "Compare the areas of two consecutive squares.","~49=(b+1)^2-b^2=2b+1~.","Thus ~2b=48~ and the longer leg is 24.");
ask("A gap of two","The shorter leg of a whole-number right triangle is 12 and the hypotenuse is 2 longer than the other leg. Find the hypotenuse.",search,[40,4,0],37,
  "Call the other leg b. Subtract its square from the hypotenuse square.","~144=(b+2)^2-b^2=4b+4~, so ~b=35~.","The hypotenuse is ~35+2=37~.");

section("Find the hidden triangle",reader,12,[16,17,18,19],
  "Draw a horizontal across a field to expose a height difference. For a point on a semicircle joined to both ends of its diameter, the angle at the point is 90°. The diameter is the hypotenuse.",
  ["A sloping roof","Vertical posts are 8 m apart. One is 11 m high, the other 5 m high. A horizontal through the lower top makes a triangle with legs 8 m and 6 m, so the roof edge is 10 m."]);
ask("The last fence","A field has a straight 24 m base. At its ends two fences run 18 m and 28 m on the same side, perpendicular to the base. Find the length of the straight fence joining their tips, in m.",field,[24,18,28,0],26,
  "Compare the heights of the two fences.","The height difference is 10 m and the horizontal separation is 24 m.","The final length is ~\\sqrt{10^2+24^2}=26~ m.");
ask("Order fencing","A plot has a base of 35 m and perpendicular fences of lengths 33 m and 21 m on the same side at its ends. The top is straight. Allowing a 4 m opening in the boundary, how many metres of fencing are needed?",field,[35,33,21,1],122,
  "Use the height difference of 12 m to find the missing edge.","The top measures ~\\sqrt{35^2+12^2}=37~ m. The perimeter is ~35+33+21+37=126~ m.","Leave out 4 m to obtain 122 m.");
ask("Across the semicircle","Two straight chords join a point on a semicircular arc to opposite ends of its diameter. They are 12 cm and 35 cm long. Find the diameter in cm.",arc,[12,35,0],37,
  "The chords meet at a right angle.","The square of the diameter is ~144+1225=1369~.","The diameter is 37 cm.");
ask("Find the radius","From a point on a semicircle the distances to the two ends of the diameter are 18 cm and 24 cm. How far in cm is the point from the centre?",arc,[18,24,0],15,
  "The required length is a radius.","The diameter is ~\\sqrt{18^2+24^2}=30~ cm.","Halve it to get 15 cm.");
section("Exit check",reader,6,[20,21,22],"Look for a right angle, check the longest side and explain which length is required.");
ask("Exit · A board","A board is 11 cm by 60 cm with square corners. Find its diagonal in cm.",route,[11,60,1],61,
  "Use 11 and 60 as the legs.","The square of the diagonal is ~121+3600=3721~.","The diagonal is 61 cm.");
ask("Exit · Verified triples","Select all triples that can be the side lengths of a right triangle.",test,[10,24,26],"10, 24, 26|12, 16, 20",
  "Compare each square sum with the square of the last number.","~100+576=676=26^2~ and ~144+256=400=20^2~.",
  "For 9, 15, 18 the square sum is 306, different from 324.",["10, 24, 26","9, 15, 18","12, 16, 20"]);
ask("Exit · Change in height","Two vertical supports 9 m apart stand on level ground. Their heights are 19 m and 7 m. How long in metres is the straight beam between the tops?",field,[9,19,7,0],15,
  "Use the difference in heights.","The vertical change is 12 m. The horizontal change is 9 m.","The beam measures ~\\sqrt{144+81}=15~ m.");
export const hypotenuse9Deck=assemble(lowerLessons[175],groups,cards,{model:arc,seed:[15,20,0]},{
  hook:"A straight shortcut crosses a field. How much time could it save, and how would you check the corner really is square?",
  objective:"Find hypotenuses in direct and hidden right triangles, test triples and justify a claim about whole numbers.",
  success:"I can find the right triangle, select its legs, check a proposed triple and use parity to explain an impossible case.",
  codes:"9Gg.10 · TWM.01 · TWM.02",
  homework:"Design a right-angled triangular path with integer lengths and a hypotenuse two metres longer than the longer leg. Give a different example from the lesson, verify it and calculate the saving in a direct journey.",
  examples,notes:[
    ["Direct length","For perpendicular legs a and b, ~c=\\sqrt{a^2+b^2}~."],
    ["Check a triangle","Sort the lengths first. The shorter two must add to more than the longest."],
    ["Converse","If the sum of the squares of the legs equals the square of the longest side, the angle opposite that side is right."],
    ["Odd squares","Two odd squares have an even sum. Three odd lengths cannot form a right triangle."],
    ["Semicircle","The angle subtended by a diameter at the circumference is a right angle."]
  ]
});
