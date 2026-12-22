import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const sets="sets-two-counts",cond="prob-conditional-groups",seq="sequences-patterns",num="number-factors",ind="indices-integer-laws";
const survey="Among 24 pupils, 15 choose art, 10 choose sport and 5 choose neither. ";
const group="givenGroup",clubs="Of 24 pupils, 6 choose both art and sport, 9 art only, 4 sport only and 5 neither. ";
const chain="One row of n equal squares is made from unit sticks. Adjacent squares share a complete side. ";

section("A survey with missing cells",sets,10,[1,2,4],
  "Write the size of the universe. Mark the outside region, then work inwards. Verify that all separate regions add to the total.",
  ["Two optional subjects","In a group of 35 pupils, 22 study music, 17 study drama and 4 choose neither. Of the 31 who study at least one, 22 + 17 − 31 = 8 study both."]);
ask("Recover the overlap",survey+"How many choose both? In the diagram adjust the trial overlap.","seCounts",[24,15,10,3],6,
  "Use the number choosing at least one activity.","There are 24 − 5 = 19 in the union. Adding 15 and 10 counts the overlap twice.","Subtract 19 from 25 to obtain 6 pupils in both groups.");
ask("Separate entries",survey+"How many choose art alone? How many choose sport alone? Give the answers in that order.","seCounts",[24,15,10,6],[9,4],
  "Remove the overlap from each total.","The overlap is 15 + 10 − (24 − 5) = 6. Art alone accounts for 15 − 6 = 9.","Sport alone accounts for 10 − 6 = 4. Check that 9 + 4 + 6 + 5 = 24.","ordered");
ask("Not in art",survey+"Let A be the set of art pupils and B the set of sport pupils. Which regions make up ~A'~? Select all that apply.","seShade2",[3,0],"Sport only|Neither",
  "Stay inside the rectangle but outside A.","Both art-only pupils and pupils taking both activities are in A.","Sport only and neither are outside A. The counts give 4 + 5 = 9.",["Art only","Both","Sport only","Neither"]);
ask("Can the report be right?","A report on 24 pupils gives 15 in art, 10 in sport and no pupil in both. Which is the smallest possible overlap, keeping both group sizes?","seCounts",[24,15,10,0],1,
  "Try making the union as large as possible.","The two totals sum to 25 while the union has at most 24 pupils, so at least one pupil must be in both.","An overlap of one leaves 14 in art only, 9 in sport only and nobody outside. This is possible.");

section("Extended · a smaller group",cond,12,[5,6,8],
  "Circle the group from which the person is chosen. Its size is the denominator. Only favourable people inside that group count towards the numerator.",
  ["The return journey","Twelve of 30 travellers used a train, including five who returned by bus. Choose one of the train users at random. The probability of a bus return is 5/12. Choosing from all travellers would answer a different question."]);
ask("Interview an artist",clubs+"A pupil is chosen at random from those who choose art. Find the probability that this pupil also chooses sport.",group,[6,9,4,5,2,2],"2/5",
  "Exclude every pupil who did not choose art.","The group contains 6 + 9 = 15 pupils. Six of them choose sport.","The probability is 6/15 = 2/5.");
ask("Reverse the condition",clubs+"A pupil who chose sport is picked at random. Find the probability that this pupil also chose art.",group,[6,9,4,5,4,1],"3/5",
  "Keep the overlap fixed. Change the group you choose from.","Sport contains 6 + 4 = 10 pupils. All six taking both are eligible.","The probability is 6/10 = 3/5.");
ask("No sport",clubs+"Choose randomly among pupils who did not choose sport. What is the probability that the pupil chose art?",group,[6,9,4,5,5,1],"9/14",
  "Use the no-sport column.","The denominator is 9 + 5 = 14. Among these pupils, nine chose art.","The probability is 9/14.");
ask("A misleading fraction",clubs+"A pupil is chosen at random from those who did not choose art. Which fraction gives the probability of neither activity?",group,[6,9,4,5,3,5],"5/9",
  "Check the denominator of each option.","The eligible group consists of four sport-only pupils and five who chose neither.","There are five favourable choices among nine, giving 5/9.",["5/24","5/14","4/9","5/9"]);

section("A row of joined squares",seq,12,[9,10,12],
  "Identify which sides are equal and which segments are shared. Derive a rule by counting the horizontal and vertical segments separately. Test it at a small position.",
  ["Joined triangles","If a new triangle shares one existing side and touches nothing else, it adds two sticks. Starting with three, n triangles use 3 + 2(n − 1) = 2n + 1 sticks."]);
ask("One more join",chain+"Give the number of shared sides and the total number of sticks for eight squares.","sqBuild",[1,1,8],[7,25],
  "The first square has no join to its left.","Eight squares have seven joins. Counting four sides per square counts each shared side twice.","Subtract the seven repeats from 32 to obtain 25 sticks.","ordered");
ask("Equivalent counts",chain+"Choose all rules for the number of sticks that work for every positive integer n.","sqBuild",[1,1,5],"~3n+1~|~4+3(n-1)~|~2n+(n+1)~",
  "Count the horizontal sticks in two rows. Count verticals including the ends.","There are 2n horizontal and n + 1 vertical sticks, giving 3n + 1.","Starting at four and adding three per new square also gives 4 + 3(n − 1). The expression 4n ignores the shared sides.",["~3n+1~","~4n~","~4+3(n-1)~","~2n+(n+1)~"]);
ask("Work backwards",chain+"If every one of 154 sticks is used, how many squares are made?","sqFind",[3,1,154],51,
  "Undo the constant term before dividing.","The row uses 3n + 1 sticks. Hence 3n = 153.","This gives n = 51, and 3 × 51 + 1 = 154.");
ask("Two separate rows","Two separate rows each contain n unit squares with adjacent squares sharing a side. One long row contains 2n such squares. How many more sticks do the separate rows need?","sqBuild",[1,1,4],1,
  "Compare the number of joins.","The two rows need 2(3n + 1) = 6n + 2 sticks. The long row needs 3(2n) + 1 = 6n + 1.","The extra stick supplies the second end at the split, so the difference is one.");

section("Test a claim about numbers",num,10,[13,14,15],
  "List positive factors systematically. A single counterexample disproves a universal claim. To prove a count, explain why the list is complete.",
  ["An even square","The statement that every square is odd fails for 4. In fact a square is even whenever its root is an even integer, since ~(2k)^2=4k^2~."]);
ask("Factors in a window","A code must be a positive factor of 72 strictly between 6 and 25. How many codes are possible?","seRule",[25,2,72],5,
  "Use factor pairs, then remove values outside the interval.","The pairs are 1 and 72, 2 and 36, 3 and 24, 4 and 18, 6 and 12, 8 and 9.","Only 8, 9, 12, 18 and 24 meet both strict bounds. That gives five.");
ask("Squares and primes","A pupil says that one of the square numbers from 1 to 36 is prime. Which reasoning rules this out?","seRule",[36,4,1],"One is not prime and every larger square has a factor between 1 and itself",
  "Treat 1 separately, then consider the square root.","The number 1 has only one positive factor. Every larger square has an integer square root greater than 1 and smaller than the square.","That root is a proper factor. Therefore no square on the list is prime.",["Every square is even","Every square ends in 0 or 5","One is not prime and every larger square has a factor between 1 and itself"]);
ask("A shared divisor","A positive integer divides both 72 and 90. Find the largest possible value and the number of its positive divisors, in that order.","seRule",[18,2,18],[18,6],
  "Any common divisor divides the difference. Check the difference itself.","The difference is 18. Since 72 = 4 × 18 and 90 = 5 × 18, the highest common factor is 18.","Its positive divisors are 1, 2, 3, 6, 9 and 18, giving six.","ordered");

section("Recover the exponent",ind,10,[16,17,18],
  "Track the coefficient and the power separately. In a division by a power subtract the entire denominator index, including its sign. Use non-zero bases where necessary.",
  ["A power of a product","For ~(-2x^3)^4~, the coefficient is ~(-2)^4=16~. Four copies of the power add twelve factors of x, so the result is ~16x^{12}~."]);
ask("A negative coefficient","Write ~(-3x^2)^3~ as ~ax^b~. Give a and b in that order.","nestedPower",[-3,2,3],[-27,6],
  "The cube applies to every factor inside the brackets.","The numerical coefficient is (−3) × (−3) × (−3) = −27.","The three copies of ~x^2~ give exponent 2 × 3 = 6.","ordered");
ask("Keep the letters apart","For non-zero x and y, simplify ~\\frac{x^7 y^3}{x^2 y^5}~ to ~x^a y^b~. Give a and b in that order.","twinIndices",[7,3,2,5,1],[5,-2],
  "Match x with x and y with y.","The x index is 7 − 2 = 5. The y index is 3 − 5 = −2.","Thus the expression is ~x^5y^{-2}~, also written ~\\frac{x^5}{y^2}~.","ordered");
ask("Divide by a reciprocal","The identity ~x^{-3}\\div x^k=x^4~ holds for every non-zero x. Find k.","indexMove",[-3,-2,1],-7,
  "Solve a subtraction equation. Use the second slider to test k.","Dividing powers gives the equation −3 − k = 4.","Subtracting −7 increases −3 to 4, so k = −7.");

section("Exit · three independent decisions",cond,6,[19,20,21],
  "Work without hints. Choose the group first, count each segment once and use the correct rule for division.");
ask("Exit · the correct denominator","Five pupils chose both art and sport, seven art only, eight sport only and four neither. One art pupil is picked at random. Find the probability they did not choose sport.","givenGroup",[5,7,8,4,2,4],"7/12",
  "Choose only from the art row.","There are 5 + 7 = 12 art pupils, seven of whom did not choose sport.","The probability is 7/12.");
ask("Exit · sticks to spare",chain+"A packet holds 100 sticks. After making 29 squares, how many sticks remain?","sqLine",[3,1,29],12,
  "Find the number used before subtracting.","The pattern uses 3 × 29 + 1 = 88 sticks.","There are 100 − 88 = 12 sticks left.");
ask("Exit · index check","For non-zero x, simplify ~x^3\\div x^{-5}~ to a single power of x. Give the exponent.","indexMove",[3,-5,1],8,
  "Subtract a negative index.","The calculation is 3 − (−5).","This equals 8, giving ~x^8~.");

export const unitsExamDeck=assemble(course[67],groups,cards,{model:group,seed:[6,9,4,5,1,3]},{
  hook:"Six pupils choose both activities. Why is the chance of finding one of them different when we interview artists and when we interview sports players?",
  objective:"Use set counts and conditional probabilities, justify a pattern rule and solve original mixed problems on factors and powers.",
  success:"I can name the group used as a denominator, connect a diagram to a general term and justify a conclusion for every permitted value.",
  codes:"C1.1 / E1.1 · E1.2 · C2.4 / E2.4 · C2.7 / E2.7 · C4.1 / E4.1 · E8.4",
  homework:"Make a survey table of 30 people with two overlapping activities. Write two reverse conditional questions with different answers. Draw two rows of joined squares and count the sticks saved by joining the rows end to end.",
  examples,
  notes:[
    ["Sets","Start with the total and account for neither. Subtract the overlap once when combining two group counts."],
    ["Given a group","The denominator counts eligible pupils. Retain the favourable pupils in that group. An empty group cannot be sampled."],
    ["A shared side","Each extra square in a straight row shares one side, adding three sticks. The first square requires four."],
    ["Divisors","Write factor pairs in increasing order of the smaller factor. Count the square root once for a perfect square."],
    ["Indices","Multiply indices for a power of a power. Subtract indices for division with the same non-zero base."]
  ]
});
