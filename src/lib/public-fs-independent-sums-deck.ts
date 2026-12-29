import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfSumsModel} from "./public-fs-independent-sums-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfSumsModel>();
const a="fsPgfDependent",b="fsPgfPairs",c="fsPgfClosure",d="fsPgfAddRates",e="fsPgfDivide";
const start=(...v:number[])=>[...v,0];

section("Establish independence before multiplying",undefined,10,[1,2,4],
  "For integer counts X and Y, ~t^{X+Y}=t^Xt^Y~. Independence allows the expectation of the product to factor, so ~G_{X+Y}(t)=G_X(t)G_Y(t)~. Similar-looking individual distributions alone do not justify that step.",
  ["Two sensors or two records","A sensor gives one with probability ~3/8~ and zero otherwise. For independent sensors the total has PGF ~((5+3t)/8)^2~. Its linear coefficient is ~30/64=15/32~. Copying a single reading gives total ~2X~ with PGF ~(5+3t^2)/8~. A total of one is then impossible."]);
ask("Find the middle probability","Two independent sensors each give one with probability ~3/8~ and zero otherwise. Find the probability that their sum is one.",
  a,start(3,0),"15/32","One succeeds and the other fails.",
  "The two ordered outcomes each have probability ~(3/8)(5/8)~.",
  "Adding gives ~30/64=15/32~.");
ask("Locate the independence step","Which step in deriving the PGF for a sum is justified by independence?",
  a,start(3,0),"Factoring the expectation of the product","Distinguish an algebraic identity from a probabilistic one.",
  "The identity ~t^{X+Y}=t^Xt^Y~ always holds for positive t.",
  "Independence lets us write ~\\mathrm E(t^Xt^Y)=\\mathrm E(t^X)\\mathrm E(t^Y)~.",["Adding exponents when multiplying powers","Factoring the expectation of the product","Evaluating a PGF at one","Summing over possible counts"]);
ask("Read the highest term","A pair of independent binary readings each equals one with probability ~3/8~. Find the probability that their total equals two.",
  a,start(3,0),"9/64","Both readings must be one.",
  "Independence gives the product of their two probabilities.",
  "The result is ~(3/8)^2=9/64~.");
ask("Audit a duplicated record","A single binary reading with probability ~3/8~ of one is recorded twice. Find the probability that the recorded total equals two.",
  a,start(3,1),"3/8","How many independent chances are there?",
  "Both records equal one exactly when the single original reading is one.",
  "That one event has probability ~3/8~.");
ask("Test a proposed PGF","A fair binary observation is copied. What is the coefficient of t in the PGF of the sum of the two records?",
  a,start(4,1),0,"Write down the possible totals.",
  "The sum is either zero or two.",
  "The PGF is ~(1+t^2)/2~, with zero linear coefficient.");

section("Collect the pairs that give one total",undefined,10,[6,7,9,10],
  "If ~p_i=P(X=i)~ and ~q_j=P(Y=j)~ for independent counts, the coefficient of ~t^r~ in the product is ~\\sum_{i=0}^r p_iq_{r-i}~. This calculation is called convolution. Each ordered pair is a separate route to the required total. Missing outcomes contribute zero.",
  ["Two workshop trays","Two independent trays have counts X and Y with PGFs ~(1+2t+t^3)/4~ and ~(2+t+t^3)/4~. A total of three comes from (0,3) or (3,0). The pairs involving two have probability zero. Thus ~P(X+Y=3)=(1+2)/16=3/16~."]);
ask("Select useful pairs","Independent tray counts X and Y each take only 0, 1 and 3, all with positive probability. How many ordered pairs with positive probability give a total of three?",
  b,start(3,0),2,"Test each supported value of X.",
  "For ~X=1~ we would need ~Y=2~, which is impossible.",
  "The two pairs are (0,3) and (3,0).");
ask("Keep unequal weights","Independent X and Y have PGFs ~(1+2t+t^3)/4~ and ~(2+t+t^3)/4~. Find ~P(X+Y=1)~.",
  b,start(1,0),"5/16","The two orders need not have the same probability.",
  "The pair (1,0) contributes ~2(2)/16~. The pair (0,1) contributes ~1(1)/16~.",
  "Together these give ~5/16~.");
ask("Collect the fourth power","Find ~P(S=4)~ for ~G_S(t)=(1+2t+t^3)(2+t+t^3)/16~.",
  b,start(4,0),"3/16","Look for powers adding to four.",
  "Choosing powers one and three contributes weight two. Choosing three and one contributes weight one.",
  "Their combined probability is ~3/16~.");
ask("Accumulate several totals","For ~G_S(t)=(1+2t+t^3)(2+t+t^3)/16~, calculate ~P(S\\le3)~.",
  b,start(3,1),"3/4","Expand only up to the cubic term.",
  "For powers zero through three the numerator coefficients are 2, 5, 2 and 3.",
  "The cumulative probability is ~12/16=3/4~.");
ask("Identify a missing total","The sum S of two independent counts has PGF ~(1+2t+t^3)(2+t+t^3)/16~. Find ~P(S=5)~.",
  b,start(5,0),0,"A total of five needs two and three in some order.",
  "Neither PGF has a quadratic term.",
  "The fifth power is absent from the product, so the probability is zero.");

section("Check when a binomial sum stays binomial",undefined,11,[11,12,14,15],
  "Independent binomial counts with the same success probability p have PGFs ~(1-p+pt)^m~ and ~(1-p+pt)^n~. Multiplication gives the same factor raised to ~m+n~. With unequal probabilities, keep the two different factors and combine coefficients directly.",
  ["Six independent items","Each of two groups contains three items. With success probability ~1/3~ throughout, the sum has PGF ~((2+t)/3)^6~. Its coefficient at three is ~\\binom63 2^3/3^6=160/729~. Changing the second probability to ~2/3~ gives ~(2+t)^3(1+2t)^3/729~ instead."]);
ask("Combine the trial counts","Independent counts each follow a binomial distribution with three trials and success probability ~1/3~. Give the trial count in the binomial distribution of their sum.",
  c,start(3,0),6,"Compare their linear factors.",
  "Both PGFs have the same bracket raised to the third power.",
  "The exponents add to six.");
ask("Check the common failure event","Each of six independent items succeeds with probability ~1/3~. Find the constant coefficient of the PGF of the total successes.",
  c,start(0,0),"64/729","Every item must fail.",
  "Each failure contributes ~2/3~.",
  "The constant is ~(2/3)^6=64/729~.");
ask("Use binomial closure","For two independent binomial counts with three trials each and common probability ~1/3~, find the probability of three successes in total.",
  c,start(3,0),"160/729","Choose three successes among six trials.",
  "There are twenty choices, each weighted by ~(1/3)^3(2/3)^3~.",
  "Their product gives ~160/729~.");
ask("Break the common-factor condition","Six independent trials have success probability ~1/3~ for the first three and ~2/3~ for the last three. Find the probability of no successes.",
  c,start(0,1),"8/729","Use the correct failure probability in each group.",
  "The first three all fail with probability ~8/27~ and the last three with probability ~1/27~.",
  "Their product is ~8/729~.");
ask("Use both brackets","For ~G(t)=(2+t)^3(1+2t)^3/729~, find the probability of exactly three successes.",
  c,start(3,1),"245/729","List coefficients of each cube in ascending order.",
  "They are ~8,12,6,1~ and ~1,6,12,8~. Pair them in opposite order.",
  "The numerator is ~8^2+12^2+6^2+1^2=245~, so the probability is ~245/729~.");

section("Add independent Poisson counts",undefined,10,[16,17,19],
  "For independent Poisson counts with means a and b, the product is ~e^{a(t-1)}e^{b(t-1)}=e^{(a+b)(t-1)}~. Thus the sum is Poisson with mean ~a+b~. Each parameter must describe the actual observation interval.",
  ["Two entry gates","During one minute the independent counts at two gates have means 1.2 and 0.8. The total has mean two. The probability of two arrivals is ~e^{-2}2^2/2!=2e^{-2}\\approx0.2707~. Adding the rates is justified here because both refer to one minute."]);
ask("Combine two means","The arrival counts at two gates in one minute are independent Poisson variables with means 1.2 and 0.8. Find the parameter of the Poisson law for the combined count.",
  d,start(2,0),2,"Multiply the PGFs.",
  "Their exponents add to ~(1.2+0.8)(t-1)~.",
  "The new parameter is two.");
ask("Find an empty minute","Two independent Poisson event counts in one minute have means 1.2 and 0.8. Find the probability that neither records an event to four decimal places.",
  d,start(0,0),"0.1353","Take the constant coefficient of the product.",
  "The probability is ~e^{-1.2}e^{-0.8}=e^{-2}~.",
  "Its value ~0.135335\\ldots~ rounds to 0.1353.","precision");
ask("Select an exponential coefficient","A combined Poisson count has PGF ~e^{2(t-1)}~. Find the probability of exactly two to four decimal places.",
  d,start(2,0),"0.2707","Use the factorial for the quadratic term.",
  "The coefficient is ~e^{-2}2^2/2!~.",
  "This is ~0.270670\\ldots~, giving 0.2707.","precision");
ask("Track a change of intensity","One-minute arrival counts at the two gates now follow independent Poisson laws with means 1.2 and 1.8. Find the probability of exactly two arrivals across both gates in a minute to four decimal places.",
  d,start(2,1),"0.2240","Update the parameter before calculating.",
  "The new parameter is three. The required probability is ~9e^{-3}/2~.",
  "This is ~0.224041\\ldots~, which rounds to 0.2240.","precision");
ask("Infer the other mean","A total of two independent Poisson counts has PGF ~e^{3(t-1)}~. The first count has mean 1.2. Find the second mean.",
  d,start(2,1),1.8,"Divide the total PGF by the known one.",
  "The quotient is ~e^{(3-1.2)(t-1)}~.",
  "The remaining parameter is 1.8.");

section("Combine different waiting times",undefined,12,[21,22,24,26],
  "Let A and B independently count trials through a first success with probabilities ~1/2~ and ~2/3~ respectively. Then ~G_A(t)=t/(2-t)~ and ~G_B(t)=2t/(3-t)~. Their product begins with the second power because each wait needs at least one trial.",
  ["Finishing two stages","For ~S=A+B~, the PGF is ~2t^2/((2-t)(3-t))~. Finishing in three trials means waits (1,2) or (2,1). The probability is ~\\frac12\\frac29+\\frac14\\frac23=5/18~. The two contributions are unequal."]);
ask("Identify the minimum duration","Two independent waits each count all trials through the first success. Each has success probability strictly between zero and one. Find their smallest possible total.",
  e,start(2,0),2,"Consider immediate successes.",
  "Each stage requires at least one trial and can finish on that trial.",
  "Both can succeed immediately, giving a total of two.");
ask("Finish at the minimum","Two stages use independent trials with success probabilities ~1/2~ and ~2/3~. Each stage stops at its first success. Find the probability of two trials in total.",
  e,start(2,0),"1/3","There is only one possible pair of durations.",
  "Each stage must succeed on its first trial.",
  "The probability is ~(1/2)(2/3)=1/3~.");
ask("Keep the order of the waits","Independent waiting times A and B include the first success and have PGFs ~t/(2-t)~ and ~2t/(3-t)~. Find ~P(A=1,B=2)~.",
  e,start(3,0),"1/9","Read the first power from one factor and the second from the other.",
  "The relevant coefficients are ~1/2~ and ~(1/3)(2/3)=2/9~.",
  "Independence gives ~1/9~.");
ask("Include the second route","Two independent geometric waits count trials through success, with probabilities ~1/2~ and ~2/3~ per trial. Calculate the probability of exactly three trials in total.",
  e,start(3,0),"5/18","List the ordered pairs summing to three.",
  "The probabilities for (1,2) and (2,1) are ~1/9~ and ~1/6~ respectively.",
  "Adding gives ~2/18+3/18=5/18~.");
ask("Collect three routes","For ~G_S(t)=2t^2/((2-t)(3-t))~, calculate ~P(S=4)~.",
  e,start(4,0),"19/108","Use the pairs (1,3), (2,2) and (3,1).",
  "Their probabilities are ~1/27,1/18,1/12~ respectively.",
  "The sum is ~(4+6+9)/108=19/108~.");
ask("Choose the shorter route","A total waiting time has PGF ~2t^2/((2-t)(3-t))~. Find the probability that at least four trials are needed.",
  e,start(3,0),"7/18","Subtract the two shortest possible durations.",
  "The probabilities at two and three are ~1/3~ and ~5/18~.",
  "The complement is ~1-11/18=7/18~.");
ask("Read a remaining coefficient","For ~G_B(t)=2t/(3-t)~, find the probability that the remaining stage takes exactly two trials.",
  e,start(2,1),"2/9","The success probability is two thirds.",
  "One failure precedes one success.",
  "The probability is ~(1/3)(2/3)=2/9~.");

section("Recover an unknown summand",undefined,7,[28,29,30],
  "If ~S=A+B~ and the summands are independent, divide the PGF of S by the known PGF of A. Cancel algebraic factors before evaluating at a point where both functions vanish. Check that the quotient is a valid PGF and that multiplication reconstructs the total.",
  ["Recover the second stage","Divide ~2t^2/((2-t)(3-t))~ by ~t/(2-t)~. Cancellation gives ~2t/(3-t)~. This starts at one, has positive coefficients with ratio one third and evaluates to one at one. The success probability for B is two thirds."]);
ask("Exit · remove one factor","Suppose ~S=A+B~ with independent counts, ~G_S(t)=2t^2/((2-t)(3-t))~ and ~G_A(t)=t/(2-t)~. What is the least possible value of B?",
  e,start(1,1),1,"Cancel the known factor before evaluating.",
  "The quotient is ~2t/(3-t)~.",
  "The first non-zero term is linear, so the least value is one.");
ask("Exit · identify a parameter","Given independent counts A and B with sum PGF ~2t^2/((2-t)(3-t))~ and ~G_A(t)=t/(2-t)~, find ~P(B=1)~.",
  e,start(1,1),"2/3","Use the quotient of the PGFs.",
  "The quotient simplifies to ~(2/3)t/(1-t/3)~.",
  "Its linear coefficient is ~2/3~.");
ask("Exit · check a longer wait","After removing one independent summand, the remaining PGF is ~2t/(3-t)~. Find the probability that the remaining wait exceeds two trials.",
  e,start(3,1),"1/9","The first two trials both fail.",
  "Each failure has probability one third.",
  "The required probability is ~(1/3)^2=1/9~.");

export const fsPgfSumsDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfSums")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"If reading one sensor twice gives two records, when can the total have the same law as two fresh readings?",
  objective:"Justify the product rule for independent counts, use convolution and check a recovered PGF.",
  success:"I can explain where independence is used, match terms in a product and verify an unknown summand.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Independent sums",
  homework:"Two independent counters A and B have sum PGF ~(1+t)(1+2t^2)/6~. The PGF of A is ~(1+t)/2~. Recover the PGF and support of B. Find the probability that the total equals two. Decide whether the same marginals alone would determine that probability without independence, giving an example.",
  examples,notes:[
    ["Independence","Use it to factor the expectation of a product."],
    ["Convolution","Sum the probabilities of every pair with the required total."],
    ["Binomial","Check for a common success probability before combining the trial counts."],
    ["Poisson","Independent counts add their means when their PGFs are multiplied."],
    ["Quotient","Cancel factors and verify support, non-negative coefficients and normalisation."]
  ]
});
