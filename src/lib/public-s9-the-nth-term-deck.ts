import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-sequencing";

const cardsLab="s9LinearCards",strip="s8StepStrip";
const row=(first:number,d:number,n:number,q=1)=>[first,d,q,n,0,0];
const rule=" Write its nth term as a collected expression in n.";
section("From steps to a rule",reader,12,[1,2,3,4,5],
  "Assume each sequence here is linear. Label positions from 1. The common difference tells you the coefficient of n. Compare the first value with this coefficient to find the constant. Check the rule against every given term.",
  ["Compare two rows","The terms 11, 17, 23, 29 increase by 6. Compare with 6, 12, 18, 24. Every entry needs an extra 5, so the term at position n is ~6n+5~."]);
ask("Read a coefficient","The nth term of a sequence is ~7n-4~. Find the change from any term to the next.",cardsLab,row(3,7,6),7,
  "Compare the value at n + 1 with that at n.","The new value is 7n + 7 − 4.","Subtracting 7n − 4 leaves 7.");
ask("A falling row","Find the signed common difference of 18, 13, 8, 3, … .",strip,[18,-5,1,5,0,0],-5,
  "Subtract the preceding value from the following one.","13 − 18 = −5.","The next two differences also equal −5.");
ask("Build the falling rule","A linear sequence starts 18, 13, 8, 3, … ."+rule,cardsLab,row(18,-5,5),"-5n+23",
  "Begin with −5n.","At n = 1 the term −5 needs 23 added to reach 18.","The rule −5n + 23 gives 13 at n = 2 and decreases by 5.","collected");
ask("A distant value","Use the linear sequence beginning 18, 13, 8, 3 to find its 30th term.",cardsLab,row(18,-5,30),-127,
  "The position 30 is 29 changes from the start.","Use 18 + 29 × (−5).","18 − 145 = −127. The rule gives −150 + 23 as a check.");
ask("A missing constant","A pupil suggests ~4n+9~ for the sequence 9, 13, 17, 21, … . What constant should replace 9?",cardsLab,row(9,4,4),5,
  "Check position 1 before accepting the rule.","4 × 1 plus the constant must be 9.","The constant is 9 − 4 = 5. The original rule started one step too high.");

section("Positive and negative changes",reader,18,[6,7,8,9,10,11,12,13,14],
  "Subtract in the same direction for each consecutive pair. Check that a change of sign or a zero term has not altered the step. For membership, solve the rule for n and demand a positive integer.",
  ["Membership test","The sequence with rule ~5n-2~ contains 43 because 5n = 45 gives n = 9. It misses 44 because 46/5 is not a whole position."]);
ask("A · Check the step","Find the common difference of −6, 2, 10, 18, … .",strip,[-6,8,1,5,0,0],8,
  "Subtract the negative first term.","2 − (−6) = 8.","The next change from 2 to 10 confirms +8.");
ask("A · Find the rule","A linear sequence begins −6, 2, 10, 18, … ."+rule,cardsLab,row(-6,8,4),"8n-14",
  "Use a coefficient of 8.","8 + b = −6, so b = −14.","The nth term is 8n − 14. At n = 4 this gives 18.","collected");
ask("A · Locate a value","At what position in the linear sequence −6, 2, 10, 18, … does 98 occur?",cardsLab,row(-6,8,7),14,
  "Set the rule equal to 98.","8n − 14 = 98, so 8n = 112.","n = 14. This is a valid whole position.");
ask("B · Descend through zero","Find the common difference of 12, 9, 6, 3, 0, … .",strip,[12,-3,1,6,0,0],-3,
  "Take the change from 12 to 9.","9 − 12 = −3.","Every new term is three less, including the change from 3 to 0.");
ask("B · Find the rule","A linear sequence begins 12, 9, 6, 3, 0, … ."+rule,cardsLab,row(12,-3,5),"15-3n",
  "Use −3n as the variable term.","At n = 1 add 15 to −3 to get 12.","15 − 3n gives zero at n = 5, as required.","collected");
ask("B · First negative","For the sequence with nth term ~15-3n~, at which position is the first negative value?",cardsLab,row(12,-3,5),6,
  "Zero itself is not negative.","15 − 3n < 0 requires n > 5.","Position 6 gives −3.");
ask("C · Find a difference","A linear sequence begins −31, −25, −19, −13. Find its signed common difference.",strip,[-31,6,1,5,0,0],6,
  "Use the second value minus the first.","−25 − (−31) = 6.","The sequence increases even though the visible values are negative.");
ask("C · Find the rule","A linear sequence begins −31, −25, −19, −13, … ."+rule,cardsLab,row(-31,6,4),"6n-37",
  "Find the vertical shift from 6n.","At n = 1 the starting value is 37 below 6.","The rule is 6n − 37. At position 4 this gives −13.","collected");
ask("C · Test membership","Which of these values occurs in the sequence with nth term ~6n-37~?",cardsLab,row(-31,6,6),"35",
  "Add 37 to each candidate.","The totals are 71, 72 and 73. Only 72 is divisible by 6.","Position 12 gives 35.",["34","35","36"]);

section("Fractional steps",reader,10,[15,16,17,18],
  "Express the first term and step with a shared denominator. Work with the numerators, then restore the denominator. Position numbers remain positive integers even when terms are fractions.",
  ["Halves","The row ~1/2, 3/2, 5/2, 7/2~ has numerators ~2n-1~. The nth term is ~(2n-1)/2=n-1/2~."]);
ask("D · A half-step pattern","The terms are 2, 3.5, 5, 6.5, … . Choose the correct linear rule.",cardsLab,row(4,3,5,2),"(3n + 1)/2",
  "Write the terms as 4, 7, 10, 13 halves.","The numerators rise by 3 and start at 4.","The rule (3n + 1)/2 gives 2 at position 1 and increases by 1.5.",["(3n + 4)/2","(3n + 1)/2","3n + 1/2"]);
ask("D · A distant half","Find term 48 of the linear sequence 2, 3.5, 5, 6.5, … as a decimal.",cardsLab,row(4,3,48,2),72.5,
  "Use 47 steps from term 1.","2 + 47 × 1.5 = 2 + 70.5.","The result is 72.5, also given by (3 × 48 + 1)/2.");
ask("E · Decreasing thirds","Choose the rule for the linear sequence ~5/3,1,1/3,-1/3,\\ldots~.",cardsLab,row(5,-2,5,3),"(7 − 2n)/3",
  "Compare numerators in thirds.","The numerator sequence 5, 3, 1, −1 falls by 2.","7 − 2n starts at 5. Divide the expression by 3.",["(5 − 2n)/3","(7 − 2n)/3","(2n + 3)/3"]);
ask("E · Predict a term","Find term 20 when the rule is ~(7-2n)/3~.",cardsLab,row(5,-2,20,3),-11,
  "Substitute 20 for n.","The numerator is 7 − 40 = −33.","−33/3 = −11.");

section("Pair and prove",reader,14,[19,20,21,22],
  "Write the sequence and the position rule on separate cards. Mix the cards, justify each pairing and replace any missing partner. For a linear sequence, knowing the first value and the common difference fixes all subsequent values.",
  ["Check for all positions","The rule ~2+7(n-1)~ uses the first term and the number of gaps. Expanding gives ~7n-5~. Since both expressions agree algebraically, the matching card works at every positive integer."]);
ask("A proof for all n","A linear sequence starts at a and changes by d each time. Which formula counts exactly the number of steps from term 1 to term n?",cardsLab,row(5,6,4),"a + (n − 1)d",
  "Test what happens at the first position.","There are zero steps at position 1 and n − 1 at position n.","Add the common difference n − 1 times to the starting value a.",["a + nd","a + (n − 1)d","d + (n − 1)a"]);
ask("Fill a missing row","A rule card reads ~26-7n~. Give the first four values on its matching sequence card, in order.",cardsLab,[19,-7,1,5,1,0],[19,12,5,-2],
  "Use n = 1, 2, 3 and 4.","At position 1 the result is 19.","Subtract 7 repeatedly to get 19, 12, 5 and −2.","ordered");
ask("One and seven","A card shows a first term of −9 and seventh term of 15. The sequence is linear. Find the common difference and the fourth term, in that order.",cardsLab,[-9,4,1,7,1,0],[4,3],
  "Count the six gaps between the visible values.","The total change is 24, giving a step of 4.","Term 4 is three steps from −9, so it equals 3. It is also the mean of the two given terms.","ordered");
ask("Replace a missing rule","A sequence card shows 14, 23, 32, 41. A partner has only the rule cards ~9n-5~ and ~14n+9~. Neither fits. Write the correct collected expression in n for this linear sequence.",cardsLab,row(14,9,4),"9n+5",
  "First choose the multiplier using the change.","The difference is 9. At n = 1 we need 9 + 5.","9n + 5 starts at 14 and has difference 9, proving the match.","collected");

section("Exit check",reader,6,[23,24,25],
  "Use the rule in both directions. Check that an inferred position is a positive integer.");
ask("Exit · A new rule","The linear sequence starts 4, −2, −8, −14, … ."+rule,cardsLab,row(4,-6,4),"10-6n",
  "The change is negative.","The multiplier is −6 and the first term is 4.","Add 10 to −6n to get the required first term.","collected");
ask("Exit · A quarter step","The rule is ~(5n-3)/4~. Give term 15.",cardsLab,row(2,5,15,4),18,
  "Evaluate the complete numerator first.","5 × 15 − 3 = 72.","72/4 = 18.");
ask("Exit · Reverse the rule","The nth term is ~8n+3~. Find the position of 187.",cardsLab,row(11,8,8),23,
  "Set 8n + 3 equal to the target.","Subtract 3 to obtain 8n = 184.","n = 23 is positive and 8 × 23 + 3 = 187.");

export const position9Deck=assemble(lowerLessons[224],groups,cards,{model:cardsLab,seed:row(11,6,5)},{
  hook:"If you can see the first and seventh values, how many changes separate them?",
  objective:"Describe and justify a linear nth term with positive, negative or fractional coefficients and use it to test membership.",
  success:"I can match a rule to a sequence, explain the constant term and find a distant value without listing the intermediate terms.",
  codes:"9As.02",
  homework:"Make three pairs of rule and sequence cards, one with a negative step and one with a fractional step. Remove one rule and one sequence. Ask a partner to replace them and prove that the first value and the change agree.",
  examples,notes:[
    ["Difference","Subtract the earlier term from the later one."],
    ["Gaps","The nth term is n − 1 steps from the first."],
    ["Constant","Subtract the step from the first value to find the constant."],
    ["Fractions","Use a shared denominator for the step and the first value."],
    ["Membership","The position must be a positive whole number."]
  ]
});
