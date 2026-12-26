import {additionalLessons} from "./public-additional-lessons";
import {countTargets,type AmCountEquationsModel} from "./public-am-count-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCountEquationsModel>();
const order="amOrderTarget",pair="amPairTarget",factor="amFactorialBalance",ratio="amRatioBalance",sizes="amReverseSize";
const trial=(n:number,r:number,count:number)=>[n,r,countTargets.indexOf(count),0];
const pairs=(n:number,count:number)=>[n,countTargets.indexOf(count),0];
const compare=(n:number,r:number,p:number,q=1)=>[n,r,p,q,0];

section("Find the size of a pool",undefined,10,[1,2,4,5],
  "The unknown n counts different people or objects, so it is a whole number. For r different roles require ~n\\ge r~. Two roles give ~{}^nP_2=n(n-1)~ possible orders. Set the product equal to the reported count. Solve, discard impossible values and check the original condition. For a fixed positive number of roles the product increases strictly as the pool grows.",
  ["A presenter and a reserve","There are 42 choices for two different roles. Solve ~n(n-1)=42~, so ~(n-7)(n+6)=0~. The root ~-6~ cannot count people. Seven candidates give ~7\\times6=42~ choices."]);
ask("Recover a cast list","There are 56 ways to cast two different actors as a detective and a witness. All actors may play either role. How many actors are available?",order,trial(6,2,56),8,
  "Place the detective first. There is one fewer choice for the witness.","Write ~n(n-1)=56~. The two consecutive positive factors are 8 and 7.",
  "Thus ~n=8~. The other root of ~(n-8)(n+7)=0~ is negative. Eight choices followed by seven give 56.");
ask("Show the discarded root","Two different people from a pool of n can fill two named posts in 132 ways. Enter the negative root of the resulting quadratic first, then the valid pool size.",order,trial(11,2,132),[-11,12],
  "Rearrange as a monic quadratic and factorise.","From ~n(n-1)=132~ obtain ~n^2-n-132=0~. The factors are ~(n-12)(n+11)=0~.",
  "The roots are ~-11~ and 12. Only 12 satisfies ~n\\ge2~, and ~12\\times11=132~.","ordered");
ask("Write the correct equation","From n entries, a judge awards first and second place to different entrants. There are 182 possible results. Which equation models this?",order,trial(13,2,182),"~n(n-1)=182~",
  "Swapping the two names changes the result.","There are n possible winners, then ~n-1~ remaining entrants for second place. Their product must be 182.",
  "The equation is ~n(n-1)=182~. The solution is 14 because ~14\\times13=182~.",
  ["~n^2=182~","~n(n+1)=182~","~n(n-1)=182~","~n+(n-1)=182~"]);
ask("Challenge a reported total","A club reports exactly 80 ordered choices of a chair and a deputy. Everyone is eligible and no person holds both posts. Enter the two consecutive pool sizes whose counts bracket 80, smaller first.",order,trial(9,2,80),[9,10],
  "Look for one product below 80 and the next product above it.","For nine people the count is ~9\\times8=72~. For ten it is ~10\\times9=90~.",
  "The product increases for integers ~n\\ge2~. No integer lies between 9 and 10, so the report cannot be correct.","ordered");
ask("Use three distinct roles","A set of different films gives 504 ways to choose the opening, middle and closing film of a short programme. No film repeats. How many films are available?",order,trial(8,3,504),9,
  "Find a product of three consecutive positive integers near 504.","The model is ~n(n-1)(n-2)=504~. With eight films there are ~8\\times7\\times6=336~ orders.",
  "With nine films there are ~9\\times8\\times7=504~. The product keeps increasing, so 9 is the only possible size.");

section("Recover a pool from unordered pairs",undefined,10,[6,7,9],
  "For a pair only membership matters. Use ~{}^nC_2=\\frac{n(n-1)}2~. Double the reported count before solving the quadratic. Another check is to introduce a new person. Every new pair consists of that person and one of the original n, so the count increases by n.",
  ["A single round of fixtures","Each pair of teams plays once. There are 36 fixtures. Then ~n(n-1)=72~ and ~9\\times8=72~, so there are nine teams. Eight teams give 28 fixtures and the ninth adds eight more."]);
ask("Count the players","Every pair of players plays one chess game, making 45 games. How many players take part?",pair,pairs(8,45),10,
  "Each game uses two names and has no order in this count.","Set ~{}^nC_2=45~. Multiplying by 2 gives ~n(n-1)=90~.",
  "The consecutive factors are 10 and 9. Ten players give ~10\\times9/2=45~ games.");
ask("Add a new team","A league has 78 matches when every pair of teams meets once. Enter the current number of teams and the number of matches after one more team joins under the same rule.",pair,pairs(12,78),[13,91],
  "Find the original number of teams first. Count only the new pairings next.","Solve ~n(n-1)=156~. Since ~13\\times12=156~, the league has 13 teams.",
  "The new team adds one match with each of the 13 original teams. There are ~78+13=91~ matches, agreeing with ~{}^{14}C_2~.","ordered");
ask("Recognise the same pair","An art project uses one panel for every pair of different colours from a palette. Red with blue is the same as blue with red. There are 66 panels. Which palette size is possible?",pair,pairs(10,66),"12",
  "Double the number of panels before looking for consecutive factors.","The equation is ~n(n-1)=132~. Factorising ~n^2-n-132~ gives ~(n-12)(n+11)~.",
  "The positive solution is 12. In particular ~12\\times11/2=66~.",
  ["9","11","12","13"]);
ask("Rule out an impossible number of pairs","A designer claims that exactly 50 pairs can be made from a collection of distinct tiles. Enter the two attainable pair counts immediately below and above 50.",pair,pairs(10,50),[45,55],
  "Add one tile to a collection of ten. Count the new pairs involving it.","Ten tiles give ~{}^{10}C_2=45~ pairs. The eleventh tile adds ten pairs, bringing the total to 55.",
  "Every further tile increases the count, so there is no whole-number collection with precisely 50 pairs.","ordered");
ask("Remove one person","A group can form 105 different pairs. One person leaves. Enter the original group size and the remaining number of pairs.",pair,pairs(14,105),[15,91],
  "How many other people could the departing person have paired with?","Solve ~n(n-1)=210~ to obtain ~n=15~. Check ~15\\times14/2=105~.",
  "The departing person belonged to 14 pairs. There are ~105-14=91~ pairs left, also given by ~{}^{14}C_2~.","ordered");

section("Cancel a factorial equation safely",undefined,11,[11,12,14,16],
  "Each factorial argument must be a non-negative integer. Write this restriction first. Expand the larger factorial just far enough to cancel the smaller one. The cancelled factor is positive, even when it is ~0!=1~. Solve the remaining equation and substitute into the original quotient.",
  ["Stop at the common tail","Solve ~\\frac{(n+1)!}{(n-1)!}=72~ for integer ~n\\ge1~. The top is ~(n+1)n(n-1)!~. Cancelling gives ~n(n+1)=72~, so ~(n-8)(n+9)=0~. Only 8 is allowed. Check ~9!/7!=9\\times8=72~."]);
ask("Cancel to one factor","Find the non-negative integer n for which ~\\frac{(n+1)!}{n!}=15~.",factor,trial(12,0,15),14,
  "Write the top factorial as a product ending in the denominator.","Since ~(n+1)!=(n+1)n!~, the quotient is ~n+1~.",
  "Solve ~n+1=15~ to get 14. Check ~15!/14!=15~.");
ask("Keep two consecutive factors","Solve ~\\frac{(n+1)!}{(n-1)!}=90~. Enter the smallest integer allowed by the factorials, then the solution.",factor,trial(8,2,90),[1,9],
  "The smaller factorial is defined when ~n-1\\ge0~.","The domain begins at ~n=1~. Cancel ~(n-1)!~ to obtain ~(n+1)n=90~.",
  "Factorise ~n^2+n-90=(n-9)(n+10)~. Only 9 is allowed, and ~10!/8!=90~.","ordered");
ask("Read the shifted index","For a non-negative integer n, ~\\frac{(n+2)!}{n!}=132~. Find n.",factor,trial(9,1,132),10,
  "The two factors left are one and two above n.","Cancelling gives ~(n+2)(n+1)=132~. The two consecutive positive factors are 12 and 11.",
  "The larger factor is ~n+2=12~, giving ~n=10~. Indeed ~12!/10!=132~.");
ask("Match three factors","Solve ~\\frac{n!}{(n-3)!}=336~ for an integer ~n\\ge3~.",factor,trial(7,4,336),8,
  "Stop expanding at ~(n-3)!~. The top factor is n itself.","The equation becomes ~n(n-1)(n-2)=336~. The nearby product ~7\\times6\\times5=210~ is too small.",
  "The next product is ~8\\times7\\times6=336~. Each factor then increases, so the unique answer is 8.");
ask("Check both shifts","Find n if ~\\frac{(n+2)!}{(n-1)!}=210~. All factorials must be defined.",factor,trial(4,5,210),5,
  "Identify the smallest of the three factors after cancellation.","The condition is ~n\\ge1~. Expand to get ~(n+2)(n+1)n=210~.",
  "As ~7\\times6\\times5=210~, the smallest factor is 5. Hence ~n=5~, and ~7!/4!=210~.");
ask("Test the boundary value","Solve ~\\frac{n!}{(n-2)!}=2~. Enter n and the value of the denominator at that solution.",factor,trial(1,3,2),[2,1],
  "Try the smallest n for which the denominator is defined.","The condition ~n\\ge2~ permits ~n=2~. Then ~2!/(0!)=2/1=2~.",
  "The denominator has value 1. Cancelling gives ~n(n-1)=2~, whose other root ~-1~ violates the domain.","ordered");

section("Turn a ratio into an equation",undefined,11,[17,18,20,22],
  "For ~0\\le r<n~, divide the formula for groups of size ~r+1~ by the formula for size r. The common ~n!~ cancels. The remaining factorials give ~\\frac{{}^nC_{r+1}}{{}^nC_r}=\\frac{n-r}{r+1}~. Multiply across to solve for the missing integer. Keep the larger group size in the numerator throughout.",
  ["Three times as many","Suppose ~{}^nC_3=3\\,{}^nC_2~. Divide by ~{}^nC_2~ to get ~(n-2)/3=3~. Hence ~n=11~. Check ~{}^{11}C_3=165~ and ~{}^{11}C_2=55~, giving exactly three times as many."]);
ask("Calculate a neighbouring multiplier","Eleven students are available. How many times as many groups of four as groups of three are there?",ratio,compare(10,3,2),2,
  "Use the group of three as the smaller size r.","The ratio is ~\\frac{{}^{11}C_4}{{}^{11}C_3}=\\frac{11-3}{3+1}=\\frac84=2~.",
  "Check ~{}^{11}C_3=165~ and ~{}^{11}C_4=330~. Groups of four are twice as numerous.");
ask("Recover a pool from twice as many","A club has twice as many three-person groups as two-person groups. Find the number n of members, given ~n\\ge3~.",ratio,compare(7,2,2),8,
  "Write the ratio of the larger group count to the smaller group count.","From ~{}^nC_3=2\\,{}^nC_2~ obtain ~\\frac{n-2}{3}=2~.",
  "Then ~n-2=6~ and ~n=8~. The counts are 56 and 28, which satisfy the statement.");
ask("Use an exact fractional ratio","For a pool of n people the number of groups of four is ~\\frac32~ times the number of groups of three. Find n.",ratio,compare(8,3,3,2),9,
  "Multiply across rather than rounding the ratio.","Write ~\\frac{n-3}{4}=\\frac32~. Cross multiplication gives ~2(n-3)=12~.",
  "This gives ~n=9~. Check ~{}^9C_4/{}^9C_3=126/84=3/2~.");
ask("Locate equal neighbours","There are equal numbers of groups of four and groups of five, with both sizes possible. Enter the pool size and the common count.",ratio,compare(8,4,1),[9,126],
  "An equal count gives a ratio of one.","Set ~\\frac{n-4}{5}=1~. Thus ~n-4=5~ and ~n=9~.",
  "The common count is ~{}^9C_4={}^9C_5=126~. The two sizes are complementary in a pool of nine.","ordered");
ask("Find the unknown group size","For 14 available people, ~{}^{14}C_{r+1}=2\\,{}^{14}C_r~ with ~0\\le r<14~. Find r.",ratio,compare(14,3,2),4,
  "The pool stays fixed while r changes on both sides of the ratio equation.","Set ~\\frac{14-r}{r+1}=2~. Then ~14-r=2r+2~ and ~3r=12~.",
  "Hence ~r=4~. Check the neighbouring counts, ~{}^{14}C_4=1001~ and ~{}^{14}C_5=2002~.");
ask("Reject a rounded solution","A group organiser claims that ~{}^nC_3=\\frac32\\,{}^nC_2~ with both sizes possible. Which conclusion is justified?",ratio,compare(6,2,3,2),"No whole-number pool",
  "Check the exact value of n after multiplying across. A pool size cannot be rounded to satisfy an equality.","The equation is ~\\frac{n-2}{3}=\\frac32~, giving ~2(n-2)=9~. Thus ~n=13/2~.",
  "This is not an integer. The ratios at 6 and 7 are ~4/3~ and ~5/3~ respectively. Neither equals ~3/2~.",
  ["6 people","7 people","No whole-number pool","Both 6 and 7 people"]);

section("Find all possible group sizes",undefined,11,[23,24,26],
  "When n is fixed, try whole-number sizes from zero up to n. The counts rise towards the centre, then fall symmetrically, because the adjacent ratio is greater than one before the centre and less than one afterwards. If r works, so does ~n-r~. Check whether these two answers coincide or a boundary is excluded.",
  ["A count of 21","For seven available objects the counts for sizes 0, 1, 2 and 3 are 1, 7, 21 and 35. Size 2 works. The omitted objects give size ~7-2=5~ as well. No other sizes work since the counts rise up to the centre and are symmetric."]);
ask("Find two group sizes","Find every integer r with ~0\\le r\\le8~ for which ~{}^8C_r=28~.",sizes,trial(8,1,28),[2,6],
  "Try small values of r. Use the complement once a match is found.","The counts from size zero to four are 1, 8, 28, 56 and 70. The match on this side is ~r=2~.",
  "The complementary size is ~8-2=6~. The remaining counts mirror the first half, so the answers are 2 and 6.");
ask("Count the centre only once","For ten candidates, ~{}^{10}C_r=252~. Find r.",sizes,trial(10,4,252),5,
  "Look for the central group size. Does taking its complement give another size?","For size five the count is ~{}^{10}C_5=252~. The adjacent sizes four and six give 210 each.",
  "The counts decrease on both sides of the peak. The complement of size five is also five, so there is just one answer.");
ask("Test the endpoints","Find both integer values of r in ~0\\le r\\le9~ for which ~{}^9C_r=1~.",sizes,trial(9,1,1),[0,9],
  "Think about choosing none and choosing all.","The empty group can be chosen in one way. Choosing all nine also gives a single group.",
  "For sizes 1 to 8 even the smallest counts are 9. Only ~r=0~ and ~r=9~ give one selection.");
ask("Test a missing height","A planner wants exactly 60 possible groups of a single size from eight people. Enter the nearest attainable counts below and above 60.",sizes,trial(8,3,60),[56,70],
  "List only the sizes up to four. The rest repeat those counts.","The counts for sizes 0 to 4 are 1, 8, 28, 56 and 70. Hence the target is between 56 and 70.",
  "The complementary sizes give no new counts. There is no group size producing 60 choices.","ordered");
ask("Apply an extra condition","Eleven people give 330 possible groups of size r. More people must be selected than left out. Find r.",sizes,trial(11,4,330),7,
  "Find a complementary pair of sizes, then apply the condition.","The counts for sizes 3, 4 and 5 are 165, 330 and 462. Symmetry and the rise towards the centre give possible sizes 4 and 7.",
  "Only 7 exceeds half of 11. Selecting seven leaves four people out, so ~r=7~.");

section("Exit check",undefined,7,[28,29,30],
  "State the integer domain. Choose the count that represents the words and simplify before solving. Check each answer by direct substitution. Where the unknown is the group size, account for its complement.",
  ["Two tests for the same pool","A pool of n has 55 possible pairs. The equation ~n(n-1)=110~ gives ~n=11~. The next smaller pool gives 45 pairs, and the extra person creates ten more. Both checks give 55."]);
ask("Recover the number of entrants","A contest can award three distinct medals in 1320 ways, with nobody receiving two medals. Find the number of entrants.",order,trial(11,3,1320),12,
  "The three consecutive factors are just above 10.","Use ~n(n-1)(n-2)=1320~. For ~n=11~ the product is ~11\\times10\\times9=990~.",
  "For ~n=12~ the product is ~12\\times11\\times10=1320~. Larger n gives a larger product, so 12 is unique.");
ask("Recover a shifted value","Find the integer n satisfying ~\\frac{(n+2)!}{(n-1)!}=720~.",factor,trial(7,5,720),8,
  "The domain starts at 1. The smallest factor left after cancellation is n.","After cancelling ~(n-1)!~, solve ~(n+2)(n+1)n=720~.",
  "Use ~10\\times9\\times8=720~. The smallest factor gives ~n=8~, with ~10!/7!=720~.");
ask("Check the original group counts","In a pool of n people, the number of six-person groups is 50% larger than the number of five-person groups. Thus ~{}^nC_6=\\frac32\\,{}^nC_5~ with ~n\\ge6~. Enter n, the number of groups of five and the number of groups of six.",ratio,compare(13,5,3,2),[14,2002,3003],
  "Use a ratio with groups of six in the numerator. Check both original counts after finding n.","Solve ~\\frac{n-5}{6}=\\frac32~. This gives ~2(n-5)=18~, hence ~n=14~.",
  "The counts are ~{}^{14}C_5=2002~ and ~{}^{14}C_6=3003~. Verify by ~2\\times3003=3\\times2002=6006~.","ordered");

export const amCountEquationsDeck=assemble(additionalLessons[40],groups,cards,{model:order,seed:trial(6,2,42)},{
  hook:"Could an organiser have exactly 80 different ways to fill two named roles? How can you disprove a count without listing every order?",
  objective:"Recover unknown pool and group sizes from counting equations and decide whether the reported counts are possible.",
  success:"I can state the integer domain, simplify factorials or ratios, find all allowed values and verify them in the original count.",
  codes:"0606 · 11.3 · Algebraic counting problems",
  homework:"Find n for 156 ordered pairs, then for 91 unordered pairs. Solve ~\\frac{(n+2)!}{n!}=210~. For a new pool, find n when the ratio of groups of four to groups of three is ~5:2~. Finally find every size giving 220 groups from 12 people. Show a check for each result.",
  examples,notes:[
    ["Domain","Use whole numbers and non-negative factorial arguments. Require ~n\\ge r~ for r places."],
    ["Orders","For two named roles solve ~n(n-1)=T~, where T is the reported count."],
    ["Pairs","For unordered pairs solve ~n(n-1)=2T~."],
    ["Ratios","For ~0\\le r<n~, the count at size ~r+1~ divided by the count at size r is ~(n-r)/(r+1)~."],
    ["Symmetry","If ~{}^nC_r=T~, test the complementary size ~n-r~ and check every restriction."]
  ]
});
