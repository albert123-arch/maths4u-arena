import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();

section("Move between terms and positions","sequences-patterns",6,[1,3,5],"Identify a consistent step, then decide whether moving one step at a time is efficient. Test any proposed rule at the first position.",
  ["An offset below zero","The first term is −2 and each step adds 7. Position 30 is 29 steps later, giving −2 + 29 × 7 = 201. The same result follows from 7n − 9."]);
ask("Consecutive drops","Readings at equal times start 29, 25, 21, 17. The same amount is lost each time. Enter the next two readings.","sqWalk",[29,1,-4,4],[13,9],
  "Find the signed change from 29 to 25.","The common change is −4. Subtract 4 from 17 to obtain 13.","Another step gives 9.","ordered");
ask("Add neighbouring values","Start a sequence with 3 and 8. Each later term is the sum of the two just before it. Give the fifth and sixth terms.","sqPair",[3,8,2],[30,49],
  "Record both new terms before moving on.","The third and fourth terms are 11 and 19.","The fifth is 11 + 19 = 30 and the sixth is 19 + 30 = 49.","ordered");
ask("Build from the first value","Find the nth term of the linear sequence −3, 5, 13, 21, … .","sqLine",[8,-11,1],"8n-11",
  "The coefficient is the gap between successive terms.","The gap is 8. At position 1 the value 8 needs to decrease by 11.","The rule 8n − 11 gives −3 at n = 1 and 21 at n = 4.","expression");
ask("Recover a term number","A sequence has nth term 7n + 4. Which position contains 193?","sqFind",[7,4,193],27,
  "Undo addition before multiplication.","7n = 193 − 4 = 189.","Divide by 7 to obtain position 27.");
ask("Challenge a claim","A learner says 96 occurs in the sequence 8n − 3. Choose the correct conclusion.","sqFind",[8,-3,96],"No, it falls between positions 12 and 13",
  "Solve for the position and check whether it is an integer.","8n = 99 would give n = 12.375.","At 12 and 13 the values are 93 and 101. The sequence skips 96.",["Yes, at position 12","No, it falls between positions 12 and 13","Yes, at position 13"]);
ask("A fixed multiplier","The sequence 50, 10, 2, … continues by the same multiplier. Give the next two terms as exact fractions. Check by reversing the list with ×5.","sqWalk",[2,8,0,1],"2/5,2/25",
  "The multiplier is 10/50.","Multiply by 1/5 at each step, so the next value is 2/5.","Multiplying again gives 2/25.","ordered");

section("Two designs with the same growth","sequences-linear-nth",6,[7,10,11],"Use a fixed centre or the four corners to explain why two designs have the same rate of growth but different totals.",
  ["A shared rate","Two patterns have rules 5n + 1 and 5n + 6. Both add five pieces per stage. At every common position the second has five extra pieces."]);
ask("Cross and frame at stage five","A dot cross has one centre and four arms of n dots each. A square frame has n + 2 dots per edge including both corners. Find the two totals at stage 5, cross first.","sqBuild",[6,1,5],[21,24],
  "Count the four corners of the frame only once.","The cross contains 4 × 5 + 1 = 21 dots.","The frame contains 4 × 7 − 4 = 24 dots.","ordered");
ask("Fixed centre","Give the number of tiles in a cross with four arms of n tiles extending from a single centre tile. Express the answer in n.","sqBuild",[6,1,3],"4n+1",
  "The arms exclude the centre.","Four equal arms contain 4n tiles.","Add the single centre to give 4n + 1.","expression");
ask("Fixed corners","A square frame has n interior dots between its two corner dots on every edge. Give the number of distinct dots as a formula in n.","sqBuild",[5,1,4],"4n+4",
  "Separate the corners from the edge interiors.","There are n interior dots on each of four sides.","Add the four corners to obtain 4n + 4.","expression");
ask("Identify the design","The tile cross has rule 4n + 1 and the frame has rule 4n + 4. A pattern contains 129 tiles. Give its stage number and explain which design it must be.","sqFind",[4,1,129],32,
  "Compare the remainder on division by four.","129 leaves remainder 1, so only the cross is possible.","4n + 1 = 129 gives n = 32.");
ask("Will they meet?","The cross has 4n + 1 tiles and the frame has 4n + 4 tiles. At position 75, by how many tiles does the frame exceed the cross?","sqLine",[4,4,75],3,
  "Cancel the equal variable parts before substituting.","The difference is (4n + 4) − (4n + 1).","This simplifies to 3 for every position, including 75.");
ask("A different growth rate","A rectangular pattern has n rows and n + 3 columns. Write its number of cells in terms of n.","sqBuild",[4,3,4],"n^2+3n",
  "Multiply rows by columns.","There are n(n + 3) cells.","The expanded expression is n² + 3n.","expression");
ask("Hidden triangular row","A triangular arrangement has rows with 1 up to 9 counters. Find the total number of counters.","sqBuild",[3,1,8],45,
  "Join two copies to make a rectangle.","Two triangles together give a 9 by 10 array.","Halve 90 to obtain 45.");

section("Powers and linked patterns","sequences-simple-powers",5,[14,16],"Compare terms with the powers of their positions. For a fraction sequence look for a separate rule in the top and bottom rows.",
  ["A shifted power","The sequence 0, 7, 26, 63 follows the positive cubes with one subtracted. Under this rule its tenth term is 10³ − 1 = 999."]);
ask("A quadratic comparison","Find the nth term of the form ~an^2+b~ for −1, 8, 23, 44, … .","sqDiff",[3,0,-4,2,1],"3n^2-4",
  "Compare the first gap with the gap between 1² and 2².","The first gap is 9, three times the change between the squares. Multiply n² by 3.","The values are each 4 below 3n². The rule is 3n² − 4.","expression");
ask("A cubic offset","Find the nth term of the form ~an^3+b~ for 5, 19, 57, 131, … .","sqDiff",[2,0,3,3,1],"2n^3+3",
  "Compare 19 − 5 with 8 − 1.","The cube part is doubled. Removing 2n³ leaves 3 every time.","The nth term is 2n³ + 3.","expression");
ask("Evaluate a direct rule","A sequence is defined by ~T_n=2n^2-9~. Calculate ~T_7~.","sqIndex",[2,2,-9,7],89,
  "The subscript supplies the input.","Squaring 7 gives 49. Double to get 98.","The term is 98 − 9 = 89.");
ask("A simplifying fraction","A sequence has nth term ~(n+1)/(2n+1)~. Enter the second term as a fraction in lowest terms.","sqRatio",[1,1,2,1,2],"3/5",
  "Use 2 in both expressions.","The numerator is 2 + 1 = 3. The denominator is 4 + 1 = 5.","The fraction is 3/5.","simplest");
ask("Two corresponding terms","Sequences A and B have nth terms n² + n and 5n − 2. Enter the sixth terms of A and B in order.","sqMix",[1,1,1,0,6],[42,28],
  "Use n = 6 for both sequences.","The first gives 36 + 6 = 42.","The second gives 30 − 2 = 28.","ordered");
ask("Spot a ratio","Which rule generates 4, 12, 36, 108 from the first term?","sqWalk",[4,6,0,1],"Multiply by 3 each time",
  "Compare ratios as well as differences.","The differences vary. The ratios 12/4, 36/12 and 108/36 all equal 3.","Each term is three times the previous term.",["Add 8 each time","Multiply by 3 each time","Square the previous term"]);

section("Recognise an exact number","fdp-terminating-decimals",6,[20,23,25],"Work from the exact rule, fraction or square. A short display can conceal rounding or a recurring block.",
  ["Reduce and decide","The fraction 24/90 becomes 4/15. Its denominator still has a factor of 3, so the decimal recurs. The number is rational."]);
ask("Find the terminating cases","Which fractions terminate when written as decimals? Select all that apply.","rnEnd",[27,45],"27/45|14/56|33/120",
  "Work with each reduced denominator.","The three fractions reduce to 3/5, 1/4 and 11/40, with denominators built from 2 and 5.","The remaining fraction 10/42 reduces to 5/21, so it recurs.",["27/45","14/56","10/42","33/120"]);
ask("A decimal length","How many decimal places are needed to write 37/250 exactly with no trailing zeros?","rnEnd",[37,250],3,
  "The denominator is 2 × 5³.","Multiplying both parts by 4 gives 148/1000.","The decimal 0.148 needs three decimal places.");
ask("A finite decimal is exact","Write 0.084 as a fraction in lowest terms.","rnEnd",[84,1000],"21/250",
  "Use the denominator 1000.","The original fraction is 84/1000.","Divide by 4 to obtain 21/250.","simplest");
ask("Compare two infinite rules","A decimal has a 6 followed by one zero, then a 6 followed by three zeros, then a 6 followed by five zeros. The number of zeros increases by two forever. Classify it.","rnPattern",[6,1,2,5],"Irrational because the gaps grow without bound",
  "Compare its gaps with any fixed block length.","The non-zero digits keep appearing but become arbitrarily far apart.","No fixed block can produce this pattern, so the decimal is irrational.",["Rational because it has a rule","Irrational because the gaps grow without bound","Rational because it uses two digits"]);
ask("The root of a ratio","Evaluate ~\\sqrt{98/32}~ exactly as a fraction in lowest terms.","rnRoot",[98,32,1],"7/4",
  "Reduce the fraction under the root.","98/32 reduces to 49/16.","Take the positive square roots to get 7/4.","simplest");
ask("Use both strict inequalities","List every integer k for which ~2.1<\\sqrt{k}<2.8~.","rnBetween",[6,21,28],[5,6,7],
  "Square the two non-negative bounds.","4.41 < k < 7.84.","The allowed integers are 5, 6 and 7.");
ask("What does division show?","Extended. Use long division to find the period of the repeating decimal for 7/22.","rnDivide",[7,22,1],2,
  "A fixed digit can precede the recurring block.","The first divisions give 3 remainder 4, then 1 remainder 18 and 8 remainder 4.","The block 18 repeats, giving period 2.");

section("Sets and their boundaries","sets-notation",5,[27,32],"Apply all membership conditions. Give each distinct element once and explain how the universe affects a complement.",
  ["A strict lower endpoint","In the integers from −2 to 4, the condition −1 < x ≤ 2 gives {0, 1, 2}. The complement in that universe is {−2, −1, 3, 4}."]);
ask("Keep the correct endpoints","List the integer members of {x : −5 < x ≤ 3 and x is odd}.","seWindow",[-5,3,0,1],[-3,-1,1,3],
  "Apply the bounds before checking odd numbers.","−5 is excluded and 3 is included.","The odd integers that remain are −3, −1, 1 and 3.");
ask("Fewer than the full list","List the positive factors of 30 strictly above 4 and below 16.","seRule",[15,2,30],[5,6,10,15],
  "Start with the factor pairs of 30.","These are (1, 30), (2, 15), (3, 10) and (5, 6).","The permitted factors are 5, 6, 10 and 15.");
ask("A complement after union","In the integers 1 through 6, P = {2, 5} and Q = {2, 4, 6}. Find (P ∪ Q)′.","seLists",[18,42,7],[1,3],
  "Use A for P and B for Q in the model.","The union is {2, 4, 5, 6}.","The other two elements are 1 and 3.");
ask("A counted overlap","For A = {1, 4, 5, 6} and B = {2, 4, 5}, enter n(A ∩ B) then n(A ∪ B).","seLists",[57,26,2],[2,5],
  "Find the common elements first.","The intersection contains 4 and 5. Its size is 2.","The union has 4 + 3 − 2 = 5 members.","ordered");
ask("Find the exception","Extended. In the integers from 1 through 15, A contains squares and B contains odd numbers. Which member of A proves that A is not a subset of B?","seCompare",[15,3,5],4,
  "Look for an even square.","The squares are 1, 4 and 9.","Only 4 is even, so it is the required counterexample.");
ask("Test two coordinates","Extended. Select all ordered pairs belonging to the set of integer points on y = −2x + 1.","sePoint",[-2,1,1,0],"(−2, 5)|(0, 1)|(2, −3)",
  "Use the first coordinate in the equation.","The inputs −2, 0 and 2 give 5, 1 and −3 respectively.","When x = 1 the output is −1, so (1, 3) fails.",["(−2, 5)","(0, 1)","(1, 3)","(2, −3)"]);

section("Read and check a diagram","sets-two-regions",5,[33,35],"Distinguish a complete circle from its single region. Check any proposed survey against the size of the rectangle.",
  ["Two single regions","If n(A) = 16, n(B) = 22 and n(A ∩ B) = 7, then 9 lie in A only and 15 in B only. The count in exactly one group is 24."]);
ask("Choose all but the overlap","Which regions form (A ∩ B)′ in a two-set diagram? Select all that apply.","seShade2",[6,0],"A only|B only|Neither",
  "Start with the part you must leave clear.","The shared part belongs to both circles and fails the complement.","The rest of the rectangle consists of A only, B only and neither.",["A only","B only","Both","Neither"]);
ask("Two ways to count","A group has 58 people. Twenty-nine attend A, 27 attend B and 10 attend both. Find how many attend neither.","seCounts",[58,29,27,10],12,
  "Count the union first.","29 + 27 − 10 = 46 attend at least one.","58 − 46 = 12 attend neither.");
ask("Spot an impossible return","A report for 46 people lists 31 in A, 23 in B and 5 in both. What is the minimum increase needed in the shared count to make a possible survey with these same totals?","seCounts",[46,31,23,5],3,
  "The smallest possible overlap makes the union fill the rectangle.","The shared count must be at least 31 + 23 − 46 = 8.","Increase 5 to 8, a change of 3.");
ask("From four separate parts","A diagram shows 12 in A only, 15 in B only, 6 in both and 9 in neither. Give the sizes of A, B and the universal set, in order.","seCounts",[42,18,21,6],[18,21,42],
  "Include the overlap in each circle total.","A contains 12 + 6 = 18 and B contains 15 + 6 = 21.","The four separate parts sum to 42.","ordered");
ask("A region inside C","Extended. Which three-set expression selects only the part of C outside both other circles?","seShade3",[3,0],"C ∩ (A ∪ B)′",
  "The selected point must belong to C.","Exclude everything in the union of A and B.","This leaves C ∩ (A ∪ B)′.",["C ∩ (A ∪ B)′","C ∪ (A ∩ B)","A ∩ B ∩ C"]);
ask("Use a shared centre","Extended. The numbers in A ∩ B, A ∩ C and B ∩ C are 9, 11 and 7. Each includes the three people in all groups. How many people belong to exactly two groups?","seTriple",[66,28,26,22,9,11,7,3],18,
  "Remove three from every pair count.","The pair-only regions contain 6, 8 and 4.","Their sum is 18.");

section("Exam-style problems · sequences","sequences-higher-differences",7,[39,42,45],"Show why the proposed rule fits the structure of the list. When working backwards, check that the answer gives a valid position.",
  ["An independent check","A quadratic list begins 8, 15, 26, 41. The second difference is 4. Subtract 2n² to leave 6, 7, 8, 9. The rule 2n² + n + 5 also gives the stated fourth term 41."]);
ask("Two-stage rule","A linear pattern uses 24 pieces at stage 3 and 69 pieces at stage 12. Find its nth term in n.","sqLine",[5,9,3],"5n+9",
  "Count the gaps between the two known stages.","The difference per stage is (69 − 24) ÷ (12 − 3) = 5.","At stage 3, 5n accounts for 15. Add 9 to obtain 5n + 9.","expression");
ask("A fixed supply","A builder has 149 rods for one row of joined unit squares. Each pair of neighbours shares one side. Give the greatest number of complete squares and the number of rods left over.","sqBuild",[1,1,6],[49,1],
  "Allow one end rod and three rods per square.","After removing one rod there are 148. This makes 49 groups of 3 and one extra rod.","The row contains 49 squares and uses 148 rods, leaving one.","ordered");
ask("Solve from a term","Extended. For ~T_n=2n^2+n~, the sequence has a term of value 171. Find its position.","sqDiff",[2,1,0,2,5],9,
  "Look for n(2n + 1) = 171.","The factors 9 and 19 multiply to 171, and 19 = 2 × 9 + 1.","The sequence increases for every positive n. The unique position is 9.");
ask("Find the quadratic rule","Extended. A quadratic sequence begins 6, 18, 36, 60, 90. Find its nth term.","sqDiff",[3,3,0,2,1],"3n^2+3n",
  "Find the constant second difference.","The gaps 12, 18, 24, 30 increase by 6, giving 3n² as the leading term.","Removing 3n² leaves 3, 6, 9, 12, 15. The rule is 3n² + 3n.","expression");
ask("Exponential comparison","Extended. A population model uses ~P_n=6\\times2^{n-1}~. Find the first position for which the value is over 350 and give that value.","sqWalk",[6,5,0,5],[7,384],
  "Keep track of the position while doubling.","The values at 5 and 6 are 96 and 192. They are below 350.","Position 7 gives 384 and is the first above 350.","ordered");
ask("Shift the sequence","Extended. If ~A_n=n^2+3n~, give an expression in n for ~A_{n+1}~.","sqMix",[1,1,3,0,2],"n^2+5n+4",
  "Substitute n + 1 for both appearances of n.","Expand ~(n+1)^2+3(n+1)~ to get n² + 2n + 1 + 3n + 3.","Combining like terms gives n² + 5n + 4.","expression");
ask("A cube and a line","Extended. The rule is ~U_n=an^3+bn~. The first term is 5 and the second term is 22. Find a and b in order.","sqMix",[2,2,3,0,1],[2,3],
  "Write one equation for each term.","The equations are a + b = 5 and 8a + 2b = 22. Subtract twice the first equation to get 6a = 12.","So a = 2 and b = 3.","ordered");

section("Exam-style problems · exact decimals","fdp-recurring",6,[46,48,50],"Extended. Keep the entire repeating block in the aligned subtraction. Check the result by reversing the division.",
  ["A zero at the front","For ~x=0.3\\dot0\\dot5~, use 1000x − 10x = 305 − 3. This gives x = 302/990 = 151/495."]);
ask("Two digits fixed","Let ~x=0.23\\dot8~. Give the coefficient of x and the integer on the right after subtracting 100x from 1000x.","rnBlock",[0,23,8,1],[900,215],
  "Write the integer part of both scaled rows.","1000x = 238.888… and 100x = 23.888… .","Subtract to get 900x = 215. Enter 900 and 215.","ordered");
ask("Reduce the result","Convert ~0.3\\dot2\\dot7~ to a fraction in lowest terms.","rnBlock",[0,3,27,2],"18/55",
  "Use 10x and 1000x.","The subtraction gives 990x = 327 − 3 = 324.","324/990 simplifies to 18/55.","simplest");
ask("A leading zero in the cycle","Write ~0.\\dot06\\dot3~ as a fraction in lowest terms.","rnBlock",[0,-1,63,3],"7/111",
  "Count all three digits in 063.","1000x − x = 63 gives 999x = 63.","Divide 63/999 by 9 in top and bottom to obtain 7/111.","simplest");
ask("Return to dots","Use division to select the exact decimal for 17/30.","rnDivide",[17,30,1],"~0.5\\dot6~",
  "Track the remainder after the first digit.","170 ÷ 30 gives 5 remainder 20. Then 200 ÷ 30 gives 6 remainder 20.","The 6 repeats after one fixed 5.",["~0.\\dot5\\dot6~","~0.5\\dot6~","0.56","0.57"]);
ask("A recurring total","Find the exact sum of ~0.\\dot4~ and ~0.\\dot1\\dot8~ as a fraction in lowest terms.","rnBlock",[0,-1,18,2],"62/99",
  "Convert both values to ninety-ninths.","The first is 4/9 = 44/99. The second is 18/99.","The sum is 62/99, already in lowest terms.","simplest");

section("Exam-style problems · survey and sets","sets-three-regions",7,[51,54,56],"Check the whole rectangle before giving a conclusion. A pair intersection in a three-set problem already includes the centre.",
  ["From groups to the outside","In 40 responses, 21 choose A, 22 choose B and 9 choose both. The union has 34. A check gives 12 + 9 + 13 + 6 = 40 including the six outside."]);
ask("A survey in reverse","Of 96 people, 54 chose a walk and 46 a cycle ride. Sixteen chose neither. Give the number choosing both, then the number choosing exactly one.","seCounts",[96,54,46,20],[20,60],
  "Find the union first.","The union is 96 − 16 = 80. The overlap is 54 + 46 − 80 = 20.","Subtract 20 from 80 for the 60 people choosing exactly one.","ordered");
ask("Changing membership","In a group of 50, 14 use A only, 9 use both, 15 use B only and 12 use neither. Six from neither start using B, and three from A only start using B as well. Give the new B total and new outside count.","seCounts",[50,23,24,9],[33,6],
  "Only the first move changes the outside region.","The initial B total is 9 + 15 = 24. Both moves increase it, giving 24 + 6 + 3 = 33.","There are 12 − 6 = 6 people outside.","ordered");
ask("Members of a rule","List the integers x that satisfy both −2 ≤ x < 6 and x² ≤ 9 and that are odd.","seWindow",[-2,3,1,1],[-1,1,3],
  "First intersect the two numerical ranges.","The square condition allows −3 through 3. Combining this with the stated range gives −2 through 3.","Retain the odd integers −1, 1 and 3.");
ask("Three groups and a centre","Extended. Of 90 people, 41, 34 and 29 join A, B and C. The AB, AC and BC intersections contain 16, 12 and 10 respectively, including 6 in all three. How many are in A only and how many are outside every group?","seTriple",[90,41,34,29,16,12,10,6],[19,18],
  "AB denotes membership in both A and B. Remove the centre once from each pair.","A only has 41 − 16 − 12 + 6 = 19. The union has 41 + 34 + 29 − 16 − 12 − 10 + 6 = 72.","Outside all groups there are 90 − 72 = 18.","ordered");
ask("Exactly one with three choices","Extended. In a three-set diagram the A, B and C totals are 25, 21 and 18. The AB, AC and BC intersections are 8, 7 and 6, including 2 in all three. Find the number in exactly one set.","seTriple",[55,25,21,18,8,7,6,2],28,
  "Find the single part of each circle separately.","A only is 25 − 8 − 7 + 2 = 12. B only is 21 − 8 − 6 + 2 = 9. C only is 18 − 7 − 6 + 2 = 7.","The three separate counts sum to 28.");
ask("Which regions survive?","Extended. Select all regions of A′ ∩ (B ∪ C) in a three-set diagram.","seShade3",[5,0],"B only|C only|B and C only",
  "Erase every part of A from the union of B and C.","B only and C only remain outside A.","The B and C overlap outside A also qualifies. The centre is excluded.",["B only","C only","B and C only","A and B only","All three"]);

section("Exit check","sequences-combined-sequences",7,[57,58,59],"Use a formula for a position, justify a number type and reconstruct an overlap.");
ask("Exit · a decreasing rule","A linear sequence begins 22, 16, 10, 4. Find its nth term.","sqLine",[-6,28,1],"28-6n",
  "Use the signed difference.","The coefficient of n is −6. At n = 1 the value must be 22.","Add 28 to −6n to obtain 28 − 6n.","expression");
ask("Exit · exact classification","Which numbers are irrational? Select all that apply.","rnRoot",[18,1,1],"~\\sqrt{18}~|~\\pi/4~",
  "Test which roots are perfect squares of rational numbers.","√18 is irrational. If π/4 were rational then multiplying by 4 would make π rational.","The remaining numbers are rational because √(9/16) = 3/4 and 0.707 is finite.",["~\\sqrt{18}~","~\\sqrt{9/16}~","0.707","~\\pi/4~"]);
ask("Exit · inside the rectangle","A club of 44 members has 28 in A, 20 in B and 6 outside both. Find how many are in A only.","seCounts",[44,28,20,10],18,
  "The union is 44 − 6 = 38.","Within the union every person outside B belongs to A only.","Subtract 20 from 38 to obtain 18.");

export const patternsReviewDeck=assemble(course[50],groups,cards,{model:"sqBuild",seed:[6,1,4]},{
  hook:"A cross and a square border both gain four dots each time. Could one ever catch the other at the same stage?",
  objective:"Justify a sequence rule, distinguish exact number types and reconcile overlapping sets using an appropriate model.",
  success:"I can explain a formula from a diagram, check an index, align recurring digits and account for every Venn region.",
  codes:"C2.7 / E2.7 · C1.1 / E1.1 · C1.2 / E1.2 · C1.4 / E1.4",
  homework:"Design a pair of growing arrangements with the same increase but different fixed parts. Write their rules. Use the first ten terms of each as sets and draw their Venn diagram. Explain whether meeting at different positions is possible.",
  examples,
  notes:[
    ["Position","For a linear pattern find the change per step. The first position has already been counted, leaving n − 1 steps."],
    ["Growth","Test squares and cubes as well as constant differences. For Extended sequences, compare differences, ratios and linked rules at the same position."],
    ["Exact values","A fraction of integers with a non-zero denominator is rational. Reduce it before testing whether its decimal terminates. A rounded display cannot decide the type of its source."],
    ["Extended · recurring blocks","Multiply by powers of ten until the entire tails match. Subtract and simplify. Long division verifies the repeating digits."],
    ["Sets","A union includes shared elements once. A complement needs a universe. Use the common centre first when filling a three-set diagram."]
  ]
});
