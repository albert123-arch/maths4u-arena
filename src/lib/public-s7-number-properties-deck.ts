import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-factors-multiples",powers="lower-0862-s7-powers-order";

const board="The nine cells in row order are (45, 99), (12, 30), (16, 64), (68, 76), (9, 25), (85, 95), (12, 60), (27, 81), (48, 78). ";
const rules="A means HCF 6. B means LCM 60. C means the smaller divides the larger. D means the difference is a cube. E means the sum is a square. F means both are squares. G means a sum of at least 100 divisible by 9. H means a sum of at least 100 divisible by 4. I means both are multiples of 5. ";
const goal="Use each rule once and put one letter in each cell. A match is a possibility until you know it must be used. ";

section("Build a candidate grid",powers,9,[1],"Work in pairs. Draw a three-by-three grid numbered 1 to 9 from left to right, starting at the top. Copy the pairs. Take turns predicting and checking a rule. Pencil in every possible letter. Record a reason when you rule a letter out.",
  ["Try a spare pair","For 4 and 16, the smaller divides the larger and both are squares. Keep C and F as candidates. Neither is a final answer until you have checked the rest of a puzzle."]);
ask("Which rule is forced first?",board+rules+goal+"Test all nine rules on cell 5, the pair 9 and 25. Which is its only possible letter? Record why each other rule fails.",
  "s7BoardPairs",[5,1,0],"F","Check the factors of 9 and 25, the gap 16 and the sum 34. Is the gap a cube or a square?",
  "The HCF is 1, the LCM is 225 and 9 does not divide 25. The gap 16 is not a cube. The sum 34 is not a square and is below 100. Only one number is a multiple of 5.",
  "Both ~9=3^2~ and ~25=5^2~ are squares. Only F fits cell 5. Ink in F and remove it from other cells.",["A","B","C","D","E","F","G","H","I"]);

section("Follow a forced chain",reader,11,[2],"A letter may fit two cells but can be used only once. Draw arrows to show which earlier placement forces the next. Check a partner's reasoning in reverse.",
  ["A miniature deduction","Suppose a cell fits just A and B, while another fits only A. The second cell needs A, so the first must take B. Finding one true property is only the start."]);
ask("Two more locked cells",rules+"Cell 5 has used F. Find the remaining possible label for cell 3 (16, 64). Then check cell 7 (12, 60). Which two letters must go in cells 3 and 7 in that order? Show the calculation that rules out A in cell 7.",
  "s7BoardPairs",[3,3,0],"C then B","Check whether the smaller number divides the larger. If it does, the smaller is the HCF and the larger the LCM.",
  "Cell 3 fits C and F only. Its sum is 80 and its gap is 48. F is taken, so C must go here. In cell 7, 12 divides 60, so its HCF is 12 and its LCM is 60.",
  "Cell 7 fits B and C only. C is already used, so B must go in cell 7. Check that neither pair has a cube difference or square sum.",["B then C","F then B","C then A","C then B"]);

section("Pass a clue across the grid",reader,13,[3],"One partner checks the sums with quick tests. The other checks common factors and multiples. Compare your candidate lists before you commit to any letter. Write down a rejected alternative and what it would break.",
  ["Two different sum tests","A sum of 126 passes the test for 9 because the digits add to 9. The ending 26 fails the test for 4. The sum therefore qualifies for G but not for H."]);
ask("Place three more labels",board+rules+"F, C and B have been placed in cells 5, 3 and 7. Examine cell 2, then cell 9, then cell 8. Enter the cell numbers for A, G and H in that letter order. Justify each crossing out.",
  "s7BoardPairs",[2,1,0],[2,9,8],"For cell 2 list the factors of 12 and 30. For cells 9 and 8, compare the sums 126 and 108. Do not forget the already used letters.",
  "Cell 2 fits A and B. The HCF is 6 and the LCM is 60. With B taken, A goes in 2. Cell 9 fits A and G. The HCF of 48 and 78 is 6 and the sum 126 passes for 9 but not 4, so G goes in 9.",
  "In cell 8, 27 divides 81 and the sum 108 passes for both 9 and 4. The choices are C, G and H. The first two are taken, so H goes in 8.","ordered");

section("Separate possible from necessary",powers,9,[4],"Only cells 1, 4 and 6 are empty. List the three unused letters. Look for a property that has only one possible home. Check the roots by multiplying.",
  ["Same sum, different gap","Pairs 6 and 10, and 4 and 12, both total 16. Their gaps are 4 and 8. Only the second gap is a cube, so a rule about a sum cannot decide a rule about a difference."]);
ask("The two sums of 144","The remaining rules are D for a cube difference, E for a square sum, and I for two multiples of 5. Cell 1 is (45, 99), cell 4 is (68, 76) and cell 6 is (85, 95). Which letter must go into cell 4? Explain why the other sum of 144 matters.",
  "s7BoardPairs",[4,4,0],"D","Subtract the smaller number from the larger in each pair. Compare each gap with 1, 8, 27 and 64.",
  "The gaps are 54, 8 and 10. Only cell 4 has a cube gap, ~8=2^3~. Both cells 1 and 4 have sum ~144=12^2~, but cell 1 cannot take D.",
  "Reserve D for cell 4 and E for cell 1. Cell 6 takes I. The two entries 85 and 95 both end in 5.",["D","E","I"]);

section("Present a proof",reader,10,[5],"Prepare a short presentation. Include the completed grid, one quick test with a three-digit sum and a chain of forced choices. Exchange your grid with another pair. Ask them to try a different assignment and explain where it fails.",
  ["Audit a proposed grid","Checking that every label appears once is necessary. A permutation can still be wrong. Test the number pair against the assigned rule in every cell and show why an alternative is impossible."]);
ask("Which grid survives the audit?",board+rules+goal+"Each answer shows three rows from left to right. Choose the valid grid and give a chain that proves it is unique. Challenge a partner to find the first impossible letter in another grid.",
  "s7BoardPairs",[1,5,0],"E A C / D F I / B H G","Start with the unique rule for cell 5, then follow the chain through 3, 7, 2, 9 and 8. Check the last three cells using their gaps and sums.",
  "Cell 5 forces F, so cell 3 takes C and cell 7 takes B. Then cell 2 takes A, cell 9 takes G and cell 8 takes H. Cell 6 takes I as both numbers are multiples of 5 and its gap and sum fail D and E.",
  "Only cell 4 has a cube difference, so it takes D and cell 1 takes E. Every letter is now forced. Swapping E and D would put a cube difference on 54. Swapping C and F would require 9 to divide 25.",["D A C / E F I / B H G","E A F / D C I / B H G","E A C / D F I / B H G","E B C / D F I / A H G"]);

section("Exit check",reader,8,[6,7,8],"Work alone. Apply the rules to new pairs, then think about what makes a solution unique.");
ask("Exit · a replacement pair","A spare pair is 18 and 42. Of the rules A for HCF 6, B for LCM 60 and C for the smaller dividing the larger, which one fits?",
  "s7Pairs",[18,42,1],"A","Test the factors of 18 against 42.",
  "The shared factors are 1, 2, 3 and 6. The HCF is 6. The smaller number 18 does not divide 42.","The LCM is 126 because the first two multiples of 42 fail the test for 18 but 126 passes. Only A fits.",["A","B","C"]);
ask("Exit · a shared sum","For the extra pair 48 and 96, give the sum, then its square root, then the remainder when the sum is divided by 9.",
  "s7Compare",[144,9,4,0],[144,12,0],"Compute the sum first. Use two separate tests for a square and a multiple of 9.",
  "The sum is 144. Since ~12\\times12=144~, its square root is 12.","The digit sum is 9, so the remainder is 0. A single pair can pass several rules.","ordered");
ask("Exit · change one card","Suppose we replace cell 1 with (68, 76), exactly the same pair as cell 4. Both now have a cube gap and a square sum. Leave the other seven labels fixed. How many assignments of D and E to the two cells now work?",
  "s7BoardPairs",[4,5,0],2,"Use the original model to check both D and E on cell 4. Imagine a copy in cell 1.",
  "The difference 8 is a cube and the sum 144 is a square, so either label can go in the first cell.","Putting D first forces E second, and putting E first forces D second. Both orders work. The changed puzzle is no longer unique.");

export const numberPropertiesDeck=assemble(lowerLessons[7],groups,cards,{model:"s7BoardPairs",seed:[5,1,0]},{
  hook:"Nine pairs have lost their labels. More than one label can describe a pair, but every label must be used exactly once. Can you reconstruct the only possible grid and convince another team?",
  objective:"Use common factors, multiples, divisibility tests, square and cube facts to solve a matching puzzle. Compare methods and justify uniqueness.",
  success:"I can distinguish a possible match from a forced choice and show what changes when a clue is replaced.",
  codes:"7Ni.04 · 7Ni.05 · 7Ni.06 · TWM.04 · TWM.07 · TWM.08",
  homework:"Replace one pair in your completed grid. Try to keep the same unique answer. Give your new pair, all its possible letters and a reason the solution is still forced. Invite someone to challenge your proof.",
  examples,notes:[
    ["Set up",board+goal],
    ["Labels A to C","A requires highest common factor 6. B requires lowest common multiple 60. C requires the larger number to be a multiple of the smaller."],
    ["Labels D to F","D requires a cube difference. E requires a square sum. F requires two individual squares. Check a root by raising it to the matching power."],
    ["Labels G to I","G and H require sums of at least 100. Test the digit sum for divisibility by 9 for G. Test the last two digits for divisibility by 4 for H. For I, both numbers must end in 0 or 5."],
    ["Proof","Keep every possible letter at first. A single remaining candidate forces a cell. A letter with only one possible cell is also forced. Remove a fixed letter elsewhere and repeat."],
    ["Your evidence","Show the nine assigned labels, the tests you used and the order of forced choices. Explain where a proposed alternative fails. A correct arrangement alone does not demonstrate uniqueness."]
  ]
});
