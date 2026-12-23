import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-signed-integers",powers="lower-0862-s7-powers-order",factors="lower-0862-s7-factors-multiples";

section("Read the signs",reader,6,[1,2],"Try the calculation before using the model. Sketch the start and finish and label the direction of the change. Use a second example to test a rule.",
  ["A useful check","From −8 to 3 the change is ~3-(-8)=11~. Adding that change to the start gives ~-8+11=3~. Reversing the direction changes the sign."]);
ask("Start below zero","A sensor reads −63 °C. Its reading increases by 38 °C. Estimate the new reading by rounding both numbers to the nearest ten, then give the exact reading in °C.",
  "s7Move",[-63,38,0,0],[-20,-25],"The increase is positive. Compare its size with the distance to zero.",
  "Rounding gives ~-60+40=-20~.","The exact reading is ~-63+38=-25~ °C. It stays below zero as expected.","ordered");
ask("Run a change backwards","A score moves from −11 to 6. Give the signed change and then the change for the reverse journey. Test a new pair of scores and describe what always happens.",
  "s7Temp",[-11,6,0],[17,-17],"Use the temperature readings in the model as scores. Switch their order.",
  "The forward change is ~6-(-11)=17~ and the return is ~-11-6=-17~.","Any return covers the same gap in the opposite direction. The two changes add to zero, even if both are zero.","ordered");

section("What is repeated?",reader,7,[3,4],"Compare the two orders of calculation. Circle the repeated part in each expression and justify the sign of each product or quotient.",
  ["Describe the brackets","~8-2\\times5~ means start at 8 and take away five twos, giving −2. In ~(8-2)\\times5~ repeat the whole difference five times to get 30."]);
ask("Three downhill stages","A walker begins 7 m above a marker. Each of three stages takes the walker down 6 m. Give the final signed height in metres. Then evaluate ~(7-6)\\times3~ and explain why it describes a different journey.",
  "priority",[7,6,3,1],[-11,3],"Which expression uses the starting height only once?",
  "The walker finishes at ~7-6\\times3=7-18=-11~ m.","The bracket gives ~1\\times3=3~ m. It counts a new rise of 7 m in every stage.","ordered");
ask("Estimate and undo","A change of −234 units is shared equally between six sensors. Estimate the change per sensor using −240. Give that estimate, the exact change per sensor and the combined change of four sensors.",
  "ipFacts",[-40,6,1],[-40,-39,-156],"The true loss is 6 smaller in size than the estimated loss.",
  "The estimate is ~-240\\div6=-40~. Increase each share by 1 to obtain ~-234\\div6=-39~.","Four shares give ~4\\times(-39)=-156~. Check that six shares recover −234.","ordered");

section("Find all the possibilities",reader,8,[5,6,7,8],"Use products and differences to find every allowed outcome. Keep signed changes separate from positive counts. Check your set against the original conditions.",
  ["Two ways to finish","A player starts on 4 and can take either 2 or 3 losses of 5. Subtract 10 or 15 from 4. The set of possible finishes is −6 and −11."]);
ask("Three choices of route","From a score of 5 a team loses 4 points at every checkpoint. Its route can have two, four or five checkpoints. Give the set of possible final scores.",
  "rate",[5,-4,2],[-15,-11,-3],"Let each hour on the clock stand for one checkpoint.",
  "The possible changes are −8, −16 and −20. Add each change separately to 5.","The finishes are −3, −11 and −15. No other route lengths are allowed.");
ask("Share the penalty","A penalty of −24 points is split equally among 3 to 8 players inclusive. Each share must be a whole number. Give every possible signed share.",
  "s7Pairs",[24,24,1],[-8,-6,-4,-3],"Find allowed player counts among the factors of 24. The answers are the shares.",
  "The allowed counts are 3, 4, 6 and 8. The other counts leave a remainder.","Dividing −24 by those counts gives −8, −6, −4 and −3.");
ask("Return a penalty","A player starts on −5. A referee removes a recorded penalty of −9. The player then loses 3 points twice. Give the score just after the correction and at the end.",
  "s7Move",[-5,-9,1,0],[4,-2],"Removing a negative change moves the score up.",
  "The correction gives ~-5-(-9)=4~.","Two losses give ~4+2\\times(-3)=4-6=-2~.","ordered");
ask("Work back to the start","A marker makes four identical moves of −7 and then moves 9 units right. It finishes at −13. Give the position just before the rightward move and then the original start.",
  "s7Move",[-13,9,1,0],[-22,6],"Undo the final move first.",
  "Before moving right the position was ~-13-9=-22~.","Four moves of −7 total −28. Undo them to get ~-22-(-28)=6~. Check that ~6-28+9=-13~.","ordered");

section("Choose a factor or a multiple",factors,12,[9,10,11,12,13],"When the required number divides each supply, look for factors. When each interval must fit into the required time, look for multiples. Explain why your largest or smallest choice works.",
  ["Read the units","For 10 and 25 counters, the greatest identical group count is 5. For 10 and 25 minute cycles, the first shared positive time is 50 minutes."]);
ask("Red and blue markers","A class shares 30 red markers and 45 blue markers among identical boxes. Every box must have the same mix of colours, with no markers left over. List all possible box counts greater than 1.",
  "s7Pairs",[30,45,1],[3,5,15],"List the numbers which divide both 30 and 45.",
  "The common factors are 1, 3, 5 and 15.","The question excludes 1. The allowed counts are 3, 5 and 15.");
ask("Lantern flashes","Two lanterns flash at time zero, then every 6 and 8 seconds. List every positive time in seconds up to and including 80 when they flash together.",
  "cycles",[6,8,0],[24,48,72],"Find the first matching time and repeat the gap.",
  "The eights are 8, 16 and 24 before the first match with the sixes at 24.","The matching times are 24, 48 and 72 seconds. The next is 96, outside the interval.");
ask("A third signal joins","Two signals repeat every 5 and 8 seconds. They start together with a third repeating every 6 seconds. Give the first positive meeting time of the original pair and then of all three, in seconds.",
  "s7Beats",[5,8,6,0],[40,120],"After matching the pair, check successive multiples of that meeting time.",
  "The first multiple of 8 ending in 0 or 5 is 40, giving the first pair's meeting time.","40 and 80 are not multiples of 6. The first match for all three is 120.","ordered");
ask("Trim the rails","Rails of length 56 cm and 84 cm are cut into equal pieces with no waste. Give the longest possible piece length in cm, then the total number of pieces.",
  "cuts",[56,84,14],[28,5],"Check whether the difference divides both rail lengths.",
  "Every common factor must divide ~84-56=28~. Since 28 divides both, it is the HCF.","The rails give 2 and 3 pieces, making 5 in total.","ordered");
ask("Repair a grouping","A club makes 6 identical packs using all 42 badges and 63 stickers, or so it claims. Give the greatest possible pack count and then the badges and stickers in each of those packs.",
  "kits",[42,63,6],[21,2,3],"Check the proposed six packs against both totals. Then find the HCF.",
  "63 is odd, so it cannot split equally into 6 whole shares. The HCF is 21 because 21 divides both totals and is their difference.","Make 21 packs with 2 badges and 3 stickers each.","ordered");

section("Explain a root",powers,7,[14,15],"Convince someone by drawing rows, building layers or multiplying equal factors. Give the units of each measurement. Then try a second check.",
  ["An edge or a layer?","A cube with volume 8 cm³ has edge 2 cm, because ~2^3=8~. The face area is ~2^2=4~ cm². These answers describe different things."]);
ask("Judge a cube argument","A cube of volume 343 cm³ has edge 7 cm. Which explanation proves both the edge and the number of unit cubes in each layer?",
  "stack",[7,1,37],"Seven layers of 49 give 343","Look for the square of the proposed edge in every horizontal layer.",
  "One layer is ~7\\times7=49~ unit cubes. There must also be seven layers to make a cube.","The volume is ~49\\times7=343~ cm³. Rotate the full model and explain where the hidden blocks belong.",["Seven layers of 7 give 343","Seven layers of 49 give 343","Seven faces of 49 give 343"]);
ask("Two builds from the same stock","From 16, 27, 64, 81, 100 and 729, give every block count that can form either a single square layer or a solid cube, with both arrangements possible using all blocks.",
  "machine",[8,2],[64,729],"List the cubes first. Then check which also have a whole square root.",
  "The cubes are 27, 64 and 729. Since 27 is between 25 and 36, it is not a square.","The matches are ~64=8^2=4^3~ and ~729=27^2=9^3~. Each can be built in both ways.");

section("Test a method",factors,9,[16,17,18],"Reject an unreliable test with a counterexample and replace it with an efficient one. Explain which digits carry the information you need.",
  ["Why an ending works","A multiple of 4 can end in 2, for example 312. Test the last two digits, since hundreds are complete groups of 4. The ending 12 passes."]);
ask("Repair the check for six","Isha knows that 532 is even and concludes that it is divisible by 6. What should she check as well?",
  "s7Compare",[532,2,3,0],"Whether the digit sum is divisible by 3","Being even shows only that 2 is a factor.",
  "The digit sum is ~5+3+2=10~, which is not a multiple of 3.","The original argument fails. The improved rule requires both an even ending and a digit sum divisible by 3.",["Whether the last digit is even again","Whether the digit sum is divisible by 3","Whether the first digit is odd"]);
ask("Select all valid labels","Which numbers from 306, 414, 520, 648, 703 and 810 are divisible by 9? Give the full set.",
  "divisibility",[648,9],[306,414,648,810],"The digit sum may be 9 or another multiple of 9.",
  "The digit sums in order are 9, 9, 7, 18, 10 and 9.","The first, second, fourth and sixth labels pass. These are 306, 414, 648 and 810.");
ask("Complete the labels","In ~3\\Box6~, the square is a missing tens digit. Find the smallest and largest complete numbers of this form divisible by 12.",
  "s7Slot",[3,0,6,1,12],[336,396],"Check the digit sum for 3 and the final two digits for 4.",
  "The fixed digits add to 9. A multiple of 3 needs a tens digit of 0, 3, 6 or 9.","The endings 06, 36, 66, 96 give just two successes for 4, namely 36 and 96. The numbers are 336 and 396.","ordered");

section("Combine the ideas",powers,4,[19],"When an expression contains a power, mark its base. A square root over a number and a square on a bracket act on different parts of a calculation.",
  ["Do the root first","~\\sqrt{36}+2^2=6+4=10~. In ~(\\sqrt{36}+2)^2~ the whole sum is squared, giving 64."]);
ask("One base or a whole bracket?","Evaluate ~\\sqrt{49}+2^2\\times3~ and ~(\\sqrt{49}+2)^2\\times3~ in order. Explain the first point at which the calculations differ.",
  "order",[7,2,3],[19,243],"Replace the root by 7 and compare the base of each power.",
  "The first base is 2, so the first answer is ~7+4\\times3=19~.","In the second calculation the base is ~7+2=9~. This gives ~81\\times3=243~.","ordered");

section("Exit check",reader,7,[20,21,22],"Check each answer by reversing an operation, trying a factor or rebuilding a power. Use your results to decide which chapter skill to revisit.");
ask("Exit · repair a score","Four equal losses of 6 are followed by a gain of 5. The final score is −10. Find the starting score.",
  "s7Move",[-10,5,1,0],9,"Undo the gain before you undo the losses.",
  "Before the gain the score was ~-10-5=-15~.","Restore 24 to get ~-15+24=9~. Check that ~9-24+5=-10~.");
ask("Exit · choose the right operation","For groups of 12 and 20, give the greatest shared factor, then the first positive common multiple.",
  "s7Pairs",[12,20,2],[4,60],"One answer must divide both numbers. Both numbers must divide the other answer.",
  "The common factors are 1, 2 and 4. The largest is 4.","The twenties are 20, 40, 60. The first multiple of 12 among them is 60.","ordered");
ask("Exit · volume to test","A cube of volume 512 cm³ has edge e cm. Find e. Then give the remainder when 512 is divided by 9.",
  "stack",[8,8,28],[8,8],"Cube a trial edge. Then test the digit sum.",
  "The cube root is 8, since ~8\\times8\\times8=512~.","The sum is ~5+1+2=8~, so the remainder for 9 is 8. It matches the edge by coincidence.","ordered");

export const integersReviewDeck=assemble(lowerLessons[6],groups,cards,{model:"s7Move",seed:[-8,3,1,0]},{
  hook:"When would you multiply, divide, or look for a shared factor? Choose a method before each check. Write down one example where a tempting method gives the wrong answer.",
  objective:"Review signed changes and products, operation order, common factors and multiples, divisibility, squares, cubes and inverse roots.",
  success:"I can explain my choice, check my answer a different way and improve a method that fails.",
  codes:"7Ni.01 · 7Ni.02 · 7Ni.03 · 7Ni.04 · 7Ni.05 · 7Ni.06 · TWM.01 · TWM.02 · TWM.04 · TWM.07 · TWM.08",
  homework:"Choose the least secure skill from your review. Make one new question, give a plausible wrong answer, and explain how to catch the mistake. Solve it correctly and check by a different method.",
  examples,notes:[
    ["Signed change","Use finish minus start. Reversing the journey reverses the change. Removing a negative penalty increases the score."],
    ["Signs and order","One negative factor with a positive one gives a negative product. Evaluate brackets, powers, multiplication and division, then addition and subtraction. Work left to right within each pair."],
    ["Factors and multiples","Use the HCF to split two totals into the most identical groups. Use the LCM to find the first positive meeting after a shared start."],
    ["Quick tests","Use the last digit for 2, 5 or 10, the last two for 4 and the digit sum for 3 or 9. For 6 test both 2 and 3. For 12 test both 3 and 4."],
    ["Roots","A square root recovers a side from a square area. A cube root recovers an edge from a cube volume. Multiply the length by itself the right number of times to check."],
    ["Review a method","Try a different example. Explain what stays the same, seek a counterexample, and refine any rule that fails."]
  ]
});
