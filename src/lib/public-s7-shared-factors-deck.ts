import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-factors-multiples",fractions="lower-0862-s7-calculating-fractions";

section("Read both ends of a pair",reader,5,[1,3],"A positive factor divides a number exactly. One exact division usually gives two factors. Record each rectangle once with the shorter side first.",
  ["Turn a rectangle","18 counters make rows of lengths 1, 2, 3, 6, 9 or 18. Pair the ends of this list to get ~1\\times18~, ~2\\times9~ and ~3\\times6~. Turning the rectangle repeats a pair."]);
ask("Find the other side","Use all 28 tiles in a rectangle. Give the number of rows for row lengths 2, 4 and 7 in that order.",
  "array",[28,2],[14,7,4],"Divide the number of tiles by the row length.",
  "There are ~28\\div2=14~ rows of two and ~28\\div4=7~ rows of four.","Rows of seven make the same rectangle turned around, with four rows.","ordered");
ask("Closest sides","A rectangular tray has 30 equal spaces in rows. Which two whole numbers of rows and columns give the smallest difference? Give the shorter side first.",
  "array",[30,4],[5,6],"List the pairs, starting with 1 and 30.",
  "The pairs are 1 and 30, 2 and 15, 3 and 10, 5 and 6.","The last pair differs by just 1. Equal sides would require 30 to be a square.","ordered");
ask("The middle pair","Write the factor pairs of 49. Enter the number of different positive factors followed by the factor paired with itself.",
  "s7Pairs",[49,49,1],[3,7],"A square has one pair with equal entries.",
  "The pairs are ~1\\times49~ and ~7\\times7~.","The list 1, 7, 49 has three entries. Record 7 only once in the list of different factors.","ordered");
ask("An incomplete list","Jon lists 1, 2, 3, 5, 6, 10 as factors of 30. Which two factors are missing? Give them from smaller to larger.",
  "s7Pairs",[30,30,2],[15,30],"Find partners for the two smallest factors.",
  "The partners of 1 and 2 are 30 and 15. The pairs 3 with 10 and 5 with 6 are complete.","Fill the two gaps with 15 followed by 30.","ordered");

section("Make a complete list",reader,6,[5,8,9],"Test small factors in order. Stop when the new partner would be smaller than the number you are trying. Sort the list and remove repeated values.",
  ["No gaps","For 20, test 1, 2, 3 and 4. The pairs are 1 with 20, 2 with 10 and 4 with 5. The next test, 5, would repeat the last pair."]);
ask("Sixteen seats","A row can contain any positive number of seats if 16 seats make complete equal rows. Include the single-row arrangement. Give all possible row lengths.",
  "array",[16,3],[1,2,4,8,16],"Look for a square arrangement as well.",
  "The pairs for 16 are 1 with 16, 2 with 8 and 4 with 4.","The row lengths are 1, 2, 4, 8 and 16. Only one 4 is needed.");
ask("A strip of 21","A strip 21 cm long is cut into equal pieces of whole centimetres with no waste. Include leaving it whole. Give the set of possible lengths in centimetres.",
  "array",[21,5],[1,3,7,21],"Test the odd numbers up to 4 first.",
  "The pairs are ~1\\times21~ and ~3\\times7~. No even number can divide 21.","The lengths 1, 3, 7 and 21 all fit exactly.");
ask("Locker labels","A machine lights up every positive factor of 26. Which labels light up?",
  "s7Pairs",[26,26,1],[1,2,13,26],"Try both 1 and 2. Then test 3, 4 and 5.",
  "The pairs are 1 with 26 and 2 with 13. None of 3, 4 and 5 divides exactly.","Once the smaller factor reaches 6, the product would be at least 36. There are no more pairs.");
ask("A square of counters","Give all positive factors of 36 that are strictly less than 12.",
  "s7Pairs",[36,36,2],[1,2,3,4,6,9],"Read both ends of the pairs even though the answer has a limit.",
  "The pairs are 1 with 36, 2 with 18, 3 with 12, 4 with 9 and 6 with 6.","Remove 12 and everything larger. The remaining different factors are 1, 2, 3, 4, 6 and 9.");
ask("Which partners are odd?","Give all odd positive factors of 54.",
  "s7Pairs",[54,54,1],[1,3,9,27],"An odd factor can have an even partner.",
  "The pairs are 1 with 54, 2 with 27, 3 with 18 and 6 with 9.","Read both columns to collect 1, 3, 9 and 27.");

section("Compare two lists",reader,7,[10,12,14],"A common factor divides both numbers with no remainder. The highest common factor (HCF) is the greatest number in that shared list.",
  ["Circle the common factors","Factors of 12 are 1, 2, 3, 4, 6, 12. Factors of 18 are 1, 2, 3, 6, 9, 18. Both lists contain 1, 2, 3 and 6. The greatest of these is 6."]);
ask("Match two piles","Two piles hold 20 and 32 cubes. Give every possible number of identical groups using all the cubes, keeping equal shares from each pile in each group.",
  "s7Pairs",[20,32,2],[1,2,4],"Each group count must divide 20 and 32.",
  "The factors of 20 are 1, 2, 4, 5, 10, 20. Of these only 1, 2 and 4 divide 32.","Use 1, 2 or 4 groups. Eight groups would leave cubes from the first pile.");
ask("Common to 27 and 45","List all common positive factors of 27 and 45.",
  "common",[27,45,3],[1,3,9],"Start with the shorter list, for 27.",
  "The factors of 27 are 1, 3, 9 and 27.","The first three divide 45. The factor 27 does not, so the set is 1, 3, 9.");
ask("Shared row lengths","A teacher can place either 24 or 40 chairs in rows of the same length. Give all row lengths greater than 1 that work for both totals.",
  "s7Pairs",[24,40,1],[2,4,8],"First find all shared factors and then apply the restriction.",
  "The factors of 24 are 1, 2, 3, 4, 6, 8, 12 and 24. Of these, 1, 2, 4 and 8 divide 40.","Leave out 1. The allowed lengths are 2, 4 and 8.");
ask("Only the even matches","Find the even positive factors common to 36 and 60.",
  "common",[36,60,6],[2,4,6,12],"List the even factors of the smaller number.",
  "The even factors of 36 are 2, 4, 6, 12, 18 and 36.","Neither 18 nor 36 divides 60. The remaining four numbers all work.");
ask("Partners for a prime","A card gives 13. Another gives 30. Which positive factors are on both cards?",
  "s7Pairs",[13,30,1],1,"13 has only two factors.",
  "The factors of 13 are 1 and 13.","Only 1 divides 30, so there is just one shared factor.");

section("Find the highest",reader,6,[15,17,19],"Make a list of common factors. Its last member in increasing order is the HCF. When the smaller number divides the larger, the smaller number itself is the answer.",
  ["A useful bound","For 14 and 42, the number 14 divides both. Nothing greater can divide 14. That proves the HCF is 14."]);
ask("An HCF and its neighbour","Give the HCF of 18 and 30, then the next smaller common factor.",
  "s7Pairs",[18,30,1],[6,3],"Read the shared list from the largest end.",
  "The shared factors are 1, 2, 3, 6. Neither 9 nor 18 divides 30.","The greatest is 6. The next smaller one is 3.","ordered");
ask("Swap the labels","Calculate the HCF of 28 and 42. Then find the HCF of 42 and 28.",
  "common",[28,42,7],[14,14],"Does switching the rows change what they have in common?",
  "The matches are 1, 2, 7 and 14. The greatest is 14.","Reversing the rows leaves the same matches. The answer is again 14.","ordered");
ask("Use the smaller number","Give the HCF for each pair in order. First 16 and 80, then 27 and 81.",
  "s7Pairs",[16,80,4],[16,27],"Check whether the smaller number divides the larger.",
  "Five copies of 16 make 80. The first HCF is 16.","Three copies of 27 make 81. The second HCF is 27.","ordered");
ask("No factor above one","Find the HCF of 14 and 25, then of 14 and 35.",
  "common",[14,25,7],[1,7],"Factors of 14 are 1, 2, 7 and 14.",
  "Only 1 also divides 25.","For 35, both 1 and 7 work. The larger common factor is 7.","ordered");
ask("Consecutive labels","Find the HCF of 31 and 32, then the HCF of 44 and 45. Why should you expect equal results?",
  "s7Pairs",[44,45,4],[1,1],"A factor of two numbers also divides their difference.",
  "The two numbers in each pair differ by 1. Any common factor divides that single extra unit.","Only 1 divides 1, so each HCF is 1.","ordered");

section("Cut, share and count",reader,7,[20,22,24],"The HCF may count equal groups or measure the size of one piece. Read the units before using it. Divide the original amounts to check that nothing is left.",
  ["Length or number?","Ropes of 14 m and 21 m have longest common cut length 7 m. The numbers of pieces are ~14\\div7=2~ and ~21\\div7=3~. There are five pieces altogether."]);
ask("Equal pieces of wire","Two wires are 30 cm and 42 cm long. Cut both into pieces of the greatest possible equal whole length with no waste. Give the length in cm, then the numbers of pieces from the shorter and longer wires.",
  "cuts",[30,42,4],[6,5,7],"First find the greatest shared divisor.",
  "Common factors are 1, 2, 3 and 6. The longest pieces measure 6 cm.","The pieces number ~30\\div6=5~ and ~42\\div6=7~.","ordered");
ask("Paint kits","A teacher packs all 48 brushes and 60 paint pots into as many identical kits as possible. Give the kit count, brushes per kit and pots per kit.",
  "kits",[48,60,6],[12,4,5],"Try dividing both by their difference. Can a common factor exceed that difference?",
  "The difference is 12, so every shared factor divides 12. Since 12 divides both, the HCF is 12.","Make 12 kits, each with 4 brushes and 5 pots.","ordered");
ask("Count the cuts","Use the longest equal pieces possible from strips of 24 cm and 54 cm, with no waste. Cutting each strip separately, one piece at a time, give the number of pieces altogether and then the number of cuts.",
  "cuts",[24,54,3],[13,11],"Each strip already starts as one piece.",
  "The HCF is 6. The strips give ~24\\div6=4~ and ~54\\div6=9~ pieces, making 13 in total.","Four pieces take 3 cuts and nine pieces take 8 cuts. That is 11 cuts.","ordered");
ask("Three colours","Use all 18 blue, 30 yellow and 42 green beads for as many identical bracelets as possible. Give the number of bracelets, then the number of beads of all colours on each.",
  "kits",[18,30,3],[6,15],"Begin with the first two totals and check the third.",
  "The HCF of 18 and 30 is 6, which also divides 42. Six identical bracelets are possible.","Each has 3 blue, 5 yellow and 7 green beads, giving 15 beads.","ordered");
ask("A tiled display","Cover a rectangle 72 cm by 48 cm with equal square tiles in straight rows, with no gaps or cuts. Find the largest possible tile side in cm and the number of tiles needed.",
  "cuts",[72,48,12],[24,6],"The side length must divide both dimensions. Multiply the two tile counts.",
  "The HCF is 24 because 24 divides both and is their difference.","The rectangle fits 3 tiles by 2 tiles. That gives 6 squares in total.","ordered");

section("Cancel a common factor",fractions,7,[25,27,28],"Divide numerator and denominator by the same positive common factor. Using the HCF takes you straight to simplest form. Check that the new numbers have no shared factor above 1.",
  ["Same share, fewer parts","For ~\\frac{18}{42}~, the HCF of 18 and 42 is 6. Divide both numbers by 6 to get ~\\frac{3}{7}~. Three groups of six out of seven such groups still describe the same share."]);
ask("Reduce in one step","For ~\\frac{16}{24}~ give the HCF, then the numerator and denominator after cancelling that factor.",
  "eqFactor",[16,24,2],[8,2,3],"Find the largest equal group size that fits both counts.",
  "The HCF is 8 because 8 divides both numbers and is their difference.","Divide both by 8 to get ~\\frac{2}{3}~.","ordered");
ask("Find the final pair","Simplify ~\\frac{35}{49}~. Enter the final numerator followed by the denominator.",
  "eqFactor",[35,49,5],[5,7],"Which factor of 49 also divides 35?",
  "The only shared factor larger than 1 is 7.","Divide 35 and 49 by 7 to get ~\\frac{5}{7}~.","ordered");
ask("One cancellation left","A pupil simplified ~\\frac{30}{48}~ to ~\\frac{15}{24}~. Give the HCF of the new pair, then the numerator and denominator in simplest form.",
  "eqFactor",[15,24,2],[3,5,8],"The first cancellation was by 2. Try a different factor now.",
  "The HCF of 15 and 24 is 3.","Divide both by 3 to obtain ~\\frac{5}{8}~. No common factor above 1 remains.","ordered");
ask("Spot a false shortcut","Which move preserves the value of ~\\frac{24}{36}~ and takes it directly to simplest form?",
  "eqFactor",[24,36,3],"Divide both by 12","The operation must preserve the fraction and finish the job.",
  "Dividing both by 12 gives ~\\frac{2}{3}~. Dividing by 6 gives ~\\frac{4}{6}~, still reducible.",
  "Subtracting 12 gives ~\\frac{12}{24}=\\frac12~, a different value.",["Subtract 12 from both","Divide both by 6","Divide both by 12"]);
ask("A shared reading goal","A reader finishes 45 of 75 pages. Write the completed fraction in simplest form. Then give the fraction left in simplest form. Enter the numerator and denominator for each, in that order.",
  "eqFactor",[45,75,5],[3,5,2,5],"The two fractions add to one whole book.",
  "Divide 45 and 75 by their HCF, 15. The completed fraction is ~\\frac35~.","The remaining 30 out of 75 pages give ~\\frac25~. The two numerators add to 5.","ordered");

section("Search every rectangle",reader,6,[30,31,34],"A factor pair gives one possible rectangle. Record smaller sides in order. Keep only the pairs that meet all the conditions.",
  ["An extra rule","A 24-square rectangle must have both sides greater than 3. The pairs are 1 and 24, 2 and 12, 3 and 8, 4 and 6. Only 4 and 6 qualify."]);
ask("Difference of five","Two positive whole numbers multiply to 36. Their difference is 5. Find them, smaller first.",
  "array",[36,3],[4,9],"Compare the gaps in the factor pairs.",
  "Pairs 1 and 36, 2 and 18, 3 and 12, 4 and 9, 6 and 6 have gaps 35, 16, 9, 5 and 0.","Only 4 and 9 have the required gap.","ordered");
ask("Two-digit partners","A pair of positive whole numbers has product 72. Can both numbers have two digits?",
  "s7Pairs",[72,72,3],"No, their product would be at least 100","Think of the smallest two-digit number.",
  "Two positive two-digit numbers are each at least 10.","Their product must be at least ~10\\times10=100~, greater than 72.",["Yes, use 8 and 9","No, their product would be at least 100","Yes, use 6 and 12"]);
ask("A sum and a product","Two positive integers have sum 17 and product 60. Give the integers from smaller to larger.",
  "array",[60,4],[5,12],"Write the factor pairs of 60, then add each pair.",
  "The pairs 1 with 60, 2 with 30, 3 with 20, 4 with 15, 5 with 12 and 6 with 10 give sums 61, 32, 23, 19, 17 and 16.","Only 5 and 12 give 17.","ordered");
ask("Count the layouts","Use 48 tiles to make a rectangle with both sides at least 3 tiles. Count rotated layouts just once. How many layouts work?",
  "array",[48,3],3,"Try smaller sides in order, starting at 3.",
  "The pairs 1 with 48 and 2 with 24 are excluded. The remaining pairs are 3 with 16, 4 with 12 and 6 with 8.","These are three different layouts. Trying 8 again would repeat a layout.");
ask("Every possible pair","Select every pair of positive factors of 42 whose product is 42 and whose sum is even.",
  "s7Pairs",[42,42,1],"No such pair","An even sum needs two even or two odd numbers.",
  "The pairs are 1 and 42, 2 and 21, 3 and 14, 6 and 7.","Each pair has one odd and one even number. Every sum is odd.",["1 and 42","2 and 21","3 and 14","6 and 7","No such pair"]);
ask("Include the square","List the smaller side of every rectangle of area 64 square units with whole sides longer than 1 unit. Include the square once. Give the values in increasing order.",
  "array",[64,4],[2,4,8],"For the square, call the equal side length the smaller side too.",
  "After 1 with 64 is removed, the pairs are 2 with 32, 4 with 16 and 8 with 8.","The required side lengths are 2, 4 and 8.","ordered");

section("Factor or multiple?",reader,5,[36,38],"A shared step that fits into two totals is a common factor. A total you can reach with either step is a common multiple. Read which way the division goes.",
  ["Same pair, different question","For 4 and 10 the greatest shared group count is 2. The first shared landing is 20. Check by dividing 4 and 10 by 2, then dividing 20 by 4 and by 10."]);
ask("Shared factors and shared beats","Two beat lengths are 8 and 12. Find their HCF and their LCM in that order.",
  "cycles",[8,12,0],[4,24],"Look below or at 8 for a factor. Look at or above 12 for a multiple.",
  "The common factors are 1, 2 and 4, giving HCF 4.","The first positive multiple of 12 divisible by 8 is 24, so the LCM is 24.","ordered");
ask("Rebuild the totals","The greatest possible number of identical packs is 7. Each has 4 plain cards and 9 picture cards. Give the total numbers of plain cards and picture cards in order.",
  "ipFacts",[4,7,2],[28,63],"Multiply each share by 7.",
  "Seven copies of 4 give 28 cards. Seven copies of 9 give 63 cards.","Since 4 and 9 have no shared factor above 1, splitting into more identical packs is impossible.","ordered");
ask("Make a shared factor larger","The quantities are 10 and 16. Give their HCF. Now double both quantities and give the new HCF.",
  "s7Pairs",[10,16,1],[2,4],"Try the same test on 20 and 32.",
  "The only factors shared by 10 and 16 are 1 and 2.","The shared list for 20 and 32 is 1, 2, 4. The highest has doubled from 2 to 4.","ordered");

section("Find the hidden number",reader,6,[39,42,45],"A shared factor gives a list of candidates. Test every extra clue. If the clue gives the HCF, a larger shared factor rules a candidate out.",
  ["A factor is not always highest","For a partner of 15 with HCF 5, try 10 and 30. Both are multiples of 5. Only 10 works because 15 also divides 30."]);
ask("Partners of 18","Which of 12, 24, 27 and 36 have HCF exactly 6 with 18? Choose all that work.",
  "s7Pairs",[18,12,2],"12|24","A multiple of 6 might share more than 6 with 18.",
  "12 and 24 both share 1, 2, 3 and 6 with 18.","The HCF with 27 is 9. With 36 it is 18. These two fail the exact condition.",["12","24","27","36"]);
ask("Find a number below 30","A whole number is greater than 20 and less than 30. Its HCF with 40 is 8. What is the number?",
  "s7Pairs",[40,20,2],24,"Only test multiples of 8.",
  "The only multiple of 8 strictly between 20 and 30 is 24.","The shared factors of 24 and 40 are 1, 2, 4 and 8. The greatest is 8.");
ask("A misleading claim","A pupil says that any two even numbers have HCF 2. Which pair disproves this?",
  "s7Pairs",[12,20,1],"12 and 20","Look for a shared factor greater than 2.",
  "The HCF of 12 and 20 is 4, even though both are even.","The other pairs both have HCF 2. Being even guarantees a shared 2, but 2 need not be the highest.",["6 and 10","12 and 20","8 and 14"]);
ask("Choose a meeting time","Two clocks tick together now, then every 9 and 15 seconds respectively. Which number should be used for the next simultaneous tick?",
  "cycles",[9,15,0],"LCM, 45 seconds","The time has to contain whole copies of both tick periods.",
  "The first multiples of 15 are 15, 30 and 45. Only 45 is also a multiple of 9.","The LCM is 45 seconds. The HCF of 3 seconds is shorter than either tick period.",["HCF, 3 seconds","LCM, 45 seconds","Product, 135 seconds"]);
ask("Two equal numbers","A positive whole number has HCF 17 with itself. Find the number.",
  "s7Pairs",[12,12,2],17,"The greatest factor of a positive number is the number itself.",
  "Both factor lists are identical. Each contains the number itself as its last entry.","The highest match is therefore the number, which must be 17.");
ask("How many labels?","How many positive whole numbers smaller than 30 have HCF 5 with 20?",
  "s7Pairs",[20,5,1],3,"Start with the positive multiples of 5 below 30.",
  "Try 5, 10, 15, 20 and 25. The HCFs with 20 are 5, 10, 5, 20 and 5 respectively.","The three working labels are 5, 15 and 25.");
ask("A pair with two clues","A positive integer smaller than 40 has HCF 6 with 24 and is also a multiple of 9. Give the integer and its partner factor in 54.",
  "s7Pairs",[24,9,1],[18,3],"Try the multiples of 9 below 40, then divide 54 by the successful candidate.",
  "The candidates 9, 18, 27, 36 have HCFs 3, 6, 3, 12 with 24. Only 18 works.","The partner of 18 is ~54\\div18=3~.","ordered");

section("Exit check",reader,5,[46,47,48],"Check that your greatest value divides both totals. Use it to cancel a fraction or share objects equally.");
ask("Exit · greatest shared factor","What is the HCF of 32 and 56?",
  "s7Pairs",[32,56,1],8,"Compare the powers of two in the two factor lists.",
  "The factors of 32 are 1, 2, 4, 8, 16, 32.","Of these 1, 2, 4 and 8 divide 56. The greatest is 8.");
ask("Exit · simplify","Write ~\\frac{21}{35}~ in simplest form. Give the numerator followed by the denominator.",
  "eqFactor",[21,35,3],[3,5],"Which factor greater than 1 divides both?",
  "The HCF is 7.","Dividing both counts by 7 gives ~\\frac35~. Only 1 divides both new numbers.","ordered");
ask("Exit · team packs","Use all 36 flags and 48 bibs to make the greatest number of identical team packs. Give the pack count, then the total number of items in each pack.",
  "kits",[36,48,6],[12,7],"First find the HCF. Then count both kinds of item in each pack.",
  "The difference is 12 and 12 divides both totals. The HCF is 12.","The 12 packs each hold 3 flags and 4 bibs, so each contains 7 items.","ordered");

export const sharedFactorsDeck=assemble(lowerLessons[3],groups,cards,{model:"s7Pairs",seed:[24,36,1]},{
  hook:"Two helpers have 24 green tickets and 36 blue tickets. How many identical envelopes can they fill without leaving a ticket behind? How can you prove that no larger number will work?",
  objective:"List factor pairs for numbers below 100, find the highest common factor and use it to group, cut and simplify.",
  success:"I can show why my list is complete, choose between an HCF and an LCM, and use a shared factor to simplify a fraction.",
  codes:"7Ni.04 · Highest common factor · Application of 7Nf.04",
  homework:"Choose two different numbers below 100 whose HCF is 9. Show all factor pairs and mark the matches. Write the smaller number over the larger as a fraction and simplify. Give another pair that shares 9 but has a larger HCF.",
  examples,notes:[
    ["Factor pair","If two positive whole numbers multiply to the target, they are a factor pair. Each divides the target with no remainder."],
    ["Complete list","Record both ends of each pair. A square has a repeated partner. Count it once. Below 100, one member of each pair is at most 9, since ten tens make 100."],
    ["HCF","The highest common factor is the greatest entry on both factor lists. The number 1 is always shared by two positive integers."],
    ["HCF or LCM","For a greatest group count or longest equal cut use the HCF. For the first shared positive total or meeting time use the LCM."],
    ["Simplify","Divide both parts of a fraction by their HCF. Check the numerator and denominator have no common factor greater than 1 left."],
    ["Check a claim","A common factor divides the difference too. If the difference is positive and divides both numbers, it must be their HCF."]
  ]
});
