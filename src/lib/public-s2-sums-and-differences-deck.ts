import {advancedLessons} from "./public-advanced-lessons";
import type {S2IndependentCopiesModel} from "./public-s2-sums-and-differences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2IndependentCopiesModel>();
const a="s2IndependentCopiesMargins",b="s2IndependentCopiesParts",c="s2IndependentCopiesCopies",d="s2IndependentCopiesAverage",e="s2IndependentCopiesOverlap";
const start=(...v:number[])=>[...v,0];

section("Combine expected values",undefined,10,[1,2,4],
  "For fixed coefficients a and b, ~E(aX+bY)=aE(X)+bE(Y)~. The average of a total is the total of the averages, even when the variables are linked. In the grid, change the pairing of outcomes while holding both individual distributions fixed. Track the mean and the variance separately.",
  ["Two ways to pair the same outcomes","X is equally likely to be 1 or 5. Y is equally likely to be 2 or 6. Pairing low with low gives sums 3 and 11. Pairing low with high gives 7 every time. Both designs have mean ~3+4=7~. Their variances are 16 and 0 respectively. Knowing the means settles only the mean of the sum."]);
ask("Expected net time","A journey takes X minutes with mean 42. A shortcut saves Y minutes with mean 6 on the same journey. Find the mean of ~X-Y~ even if the saving depends on traffic.",
  a,start(0,0,0),36,"Keep the minus sign in the expectation.",
  "Use linearity for the duration and the saving.",
  "The expected time is ~42-6=36~ minutes.");
ask("Two signed weights","Given ~E(X)=3~ and ~E(Y)=4~, find ~E(2X-Y)~.",
  a,start(8,1,1),2,"Apply each coefficient to its own average.",
  "The contribution from X is ~2(3)=6~.",
  "Subtracting the contribution from Y gives ~6-4=2~.");
ask("Matching ends","The pairs ~(X,Y)=(1,2)~ and ~(5,6)~ are equally likely. Find the variance of ~X+Y~.",
  a,start(16,0,0),16,"Compute the two possible sums.",
  "The sums are 3 and 11 with mean 7.",
  "Both squared deviations equal 16, so their weighted average is 16.");
ask("Opposite ends","X and Y take the pairs ~(1,6)~ or ~(5,2)~ with equal probabilities. Find the standard deviation of ~X+Y~.",
  a,start(0,0,1),0,"Check whether the total varies.",
  "Both possible pairs give sum 7.",
  "The sum is constant, so its variance and SD are both 0.");
ask("What is determined?","Only the separate means and variances of two non-constant variables X and Y are given. Which quantity is always determined?",
  a,start(12,1,0),"~E(3X-2Y)~","Ask which calculation does not need information about how X and Y occur together.",
  "The pairing can affect spread and comparisons between individual values.",
  "The expression ~3E(X)-2E(Y)~ uses only the two known means.",["~\\operatorname{Var}(X+Y)~","~E(3X-2Y)~","~P(X>Y)~"]);

section("Add independent variance contributions",undefined,10,[6,7,9,10],
  "For independent X and Y, ~\\operatorname{Var}(aX+bY)=a^2\\operatorname{Var}(X)+b^2\\operatorname{Var}(Y)~. Squaring the coefficients makes a difference of independent measurements have the same variance as their sum. A fixed offset changes neither contribution. Combine variances before taking the square root.",
  ["Clearance between two parts","Independent lengths X and Y have means 52 and 47 mm and SDs 1.2 and 0.9 mm. The clearance ~X-Y~ has mean 5 mm. Its variance is ~1.2^2+0.9^2=2.25~ square mm, giving SD 1.5 mm. Changing the difference to a sum would change the mean to 99 mm."]);
ask("Timing a difference","Independent times X and Y have variances 9 and 16 in square seconds. Find the SD of ~X-Y~ in seconds.",
  b,start(0,0,0),5,"The multiplier on Y is minus one.",
  "The variance is ~9+(-1)^2(16)=25~.",
  "Taking the positive square root gives 5 seconds.");
ask("Independent costs","Independent random variables X and Y have variances 4 and 1. Find ~\\operatorname{Var}(3X-2Y+7)~.",
  b,start(11,1,0),40,"Ignore the fixed fee for the spread calculation.",
  "The X contribution is ~3^2(4)=36~. The Y contribution is ~(-2)^2(1)=4~.",
  "Add to obtain 40.");
ask("Track both moments","Independent X and Y have means 3 and 4 and SDs 2 and 3. Give the mean followed by the variance of ~-2X+2Y~.",
  b,start(6,0,1),[2,52],"Square both coefficients and both SDs for the variance.",
  "The mean is ~-2(3)+2(4)=2~.",
  "The variance is ~4(4)+4(9)=52~.","ordered");
ask("Find a missing variance","X and Y are independent. Given ~\\operatorname{Var}(X-2Y)=40~ and ~\\operatorname{Var}(X)=4~, find the variance of Y.",
  b,start(9,1,1),9,"Treat the unknown variance as a single number.",
  "Write ~4+4\\operatorname{Var}(Y)=40~.",
  "Subtract 4 and divide by 4 to get 9.");
ask("A check on assumptions","A learner subtracts the variances of two independent lengths to find the variance of their difference. What is the specific error?",
  b,start(13,1,0),"The negative multiplier must be squared","Write the difference as a sum with a negative coefficient.",
  "In ~X+(-1)Y~ the second coefficient contributes its square.",
  "Because ~(-1)^2=1~, the variance contributions add.",["The lengths must have equal means","Subtract the SDs first","The negative multiplier must be squared"]);

section("Observe once or draw again",undefined,11,[11,12,14,15],
  "Independent copies ~X_1,\\ldots,X_m~ have the same distribution and are sampled independently. Their sum has mean ~m\\mu~ and variance ~m\\sigma^2~. The quantity ~mX~ uses one observation m times. It has the same mean but variance ~m^2\\sigma^2~. Identify the number of independent observations before writing a formula.",
  ["Four bags on a scale","A bag has mean mass 2 kg and SD 0.3 kg. Four independent bags have total mean 8 kg and variance ~4(0.09)=0.36~ square kg. Weighing one bag and multiplying by 4 gives variance ~16(0.09)=1.44~. The corresponding SDs are 0.6 and 1.2 kg."]);
ask("Repeated draw or repeated value","A variable has variance 4. Give the variance of the sum of three independent copies, then the variance of three times one copy.",
  c,start(0,0,0),[12,36],"Count how many independent contributions occur in each case.",
  "Three independent copies give ~3(4)=12~.",
  "Scaling one copy gives ~3^2(4)=36~.","ordered");
ask("Four days of journeys","Each day a bus carries a random number of passengers with mean 48 and SD 2. What is the SD of its four-day total if the days are independent?",
  c,start(3,1,1),4,"Form the variance of the total first.",
  "Four days contribute ~4(2^2)=16~.",
  "The total SD is ~\\sqrt{16}=4~ passengers.");
ask("One price for three items","A supplier charges the same random unit price X for all three items on a single order. The price variance is 5. Find the variance of the order charge.",
  c,start(8,0,0),45,"How many prices are drawn for this order?",
  "One price applies to all three items, so the charge is ~3X~.",
  "Its variance is ~9(5)=45~.");
ask("Ratio of spreads","For nine independent copies of X, compare the SD of ~9X~ with the SD of their sum. Give the ratio, first divided by second, if ~\\operatorname{Var}(X)>0~.",
  c,start(11,1,1),3,"Write both SDs as multiples of the same positive number.",
  "The scaled value has SD ~9\\sigma~. The sum has SD ~\\sqrt{9}\\sigma=3\\sigma~.",
  "The ratio is ~9/3=3~.");
ask("Random ticket weights","Individual tickets have mean weight 3 g and variance 0.25 square grams. An independent batch has total variance 4 square grams. Give its size followed by its expected weight in grams.",
  c,start(15,1,0),[16,48],"The total variance grows in proportion to batch size.",
  "Solve ~0.25m=4~ to get 16 tickets.",
  "The expected batch weight is ~16(3)=48~ g.","ordered");

section("Divide a sum carefully",undefined,10,[16,17,19],
  "A mean of m independent copies is a sum scaled by ~1/m~. Its expectation is ~\\mu~ and its variance is ~m\\sigma^2/m^2=\\sigma^2/m~. In contrast, averaging m copies of the same recorded number gives that number back. For a weighted mean of independent readings, square each weight in the variance calculation.",
  ["Three recordings and one duplicate","Three independent readings each have variance 12. Their mean has variance ~12/3=4~. A data entry error replaces the third reading with the second. The new average is ~(X_1+2X_2)/3~. Its variance is ~(12+4(12))/9=20/3~. Count the repeated reading twice in its coefficient."]);
ask("A mean of four","Each of four independent readings has mean 11 and variance 16. Give the mean and variance of their average, in order.",
  d,start(0,0,0),[11,4],"Scale the four-reading sum by one quarter.",
  "The sum has mean 44 and variance 64.",
  "Divide the mean by 4 and variance by 16 to get 11 and 4.","ordered");
ask("Nine measurements","Each independent measurement has SD 2. Find the SD of the mean of nine such measurements as a fraction.",
  d,start(8,1,1),"2/3","Divide the SD by the square root of the sample size.",
  "The mean has variance ~4/9~.",
  "The positive square root is ~2/3~.");
ask("Reuse a reading","A single reading X has variance 13. A spreadsheet displays the average of eight identical copies of this single reading. Find the variance of that average.",
  d,start(7,0,1),13,"Simplify the spreadsheet expression.",
  "The mean of the eight entries is ~8X/8=X~.",
  "Repetition gives no new information, so the variance remains 13.");
ask("Preserve a target precision","Independent copies have SD 6. Find the smallest number of copies whose mean has SD at most 1.5.",
  d,start(10,1,0),16,"Start from the SD of the mean.",
  "Require ~6/\\sqrt m\\le1.5~, hence ~\\sqrt m\\ge4~.",
  "Squaring gives ~m\\ge16~. At 16 the SD equals the limit.");
ask("Unequal weights","X and Y are independent with variances 9 and 4. Find the variance of the weighted mean ~(X+2Y)/3~.",
  d,start(5,0,0),"25/9","Use coefficients one third and two thirds.",
  "The numerator variance is ~9+4(4)=25~.",
  "Dividing the numerator by 3 divides its variance by 9, giving ~25/9~.");

section("Collect shared terms first",undefined,12,[21,22,24,26],
  "Independent ingredients can produce dependent totals. If ~A=X+Y~ and ~B=X+Z~, then ~A+cB=(1+c)X+Y+cZ~. Collect repeated letters before applying the independent variance rule to X, Y and Z. Use the model to compare a common ingredient with a fresh independent draw.",
  ["A common zero error","Two readings are ~A=X+Y~ and ~B=X+Z~, where X, Y and Z are independent with variances 1, 4 and 9. The shared error X cancels in ~A-B=Y-Z~, whose variance is 13. In ~A+B=2X+Y+Z~ it doubles, giving variance ~4+4+9=17~. Adding the two separate variances of A and B would give 15 in both calculations."]);
ask("A shared reading","Let ~A=X+Y~ and ~B=X+Z~. The independent inputs X, Y and Z have variances 1, 4 and 1. Find ~\\operatorname{Var}(A-B)~.",
  e,start(0,0,0),5,"Write both totals in full before squaring.",
  "The X terms cancel, leaving ~Y-Z~.",
  "Independence gives variance ~4+1=5~.");
ask("Add both bills","Two bills ~A=X+Y~ and ~B=X+Z~ share a surcharge X. The independent inputs X, Y and Z have variances 1, 4 and 1. Find the variance of the combined bill.",
  e,start(12,0,0),9,"There is one surcharge value with coefficient 2.",
  "The sum is ~2X+Y+Z~.",
  "Its variance is ~4(1)+4+1=9~.");
ask("Separate surcharges","Independent X, W, Y and Z have variances 1, 1, 4 and 1 respectively. For ~A=X+Y~ and ~B=W+Z~, find ~\\operatorname{Var}(A-B)~.",
  e,start(4,1,0),7,"Check that the two surcharges now have different letters.",
  "The difference is ~X+Y-W-Z~ with four independent terms.",
  "Each coefficient has square 1, giving variance ~1+4+1+1=7~.");
ask("Double the second total","Suppose ~A=X+Y~ and ~B=X+Z~ with independent ingredients of variances 1, 4 and 9 for X, Y and Z. Calculate ~\\operatorname{Var}(A+2B)~.",
  e,start(16,0,1),49,"Collect the coefficient of X first.",
  "Expand to ~3X+Y+2Z~.",
  "Its variance is ~9(1)+4+4(9)=49~.");
ask("Remove a nuisance term","Measurements are ~A=3X+Y~ and ~B=2X+Z~. Find c so that ~A+cB~ contains no X term.",
  e,start(6,0,1),"-3/2","Set the combined coefficient of X equal to zero.",
  "In ~A+cB~, the coefficient of X is ~3+2c~.",
  "Solve ~3+2c=0~ to obtain ~c=-3/2~.");
ask("Best weight","X and Y are independent estimates with the same mean, with variances 4 and 1 respectively. Find the value of w minimising the variance of ~wX+(1-w)Y~.",
  e,start(10,1,1),"1/5","Minimise a quadratic in w.",
  "The variance is ~4w^2+(1-w)^2=5w^2-2w+1~.",
  "Completing the square gives ~5(w-1/5)^2+4/5~, minimised at ~w=1/5~.");
ask("Mixed ingredients","Independent X and Y have means 2 and 5 and variances 3 and 8. Give the mean and variance of ~(X+Y)+(2X-Y)~.",
  e,start(14,0,1),[6,27],"Simplify the entire expression before using either rule.",
  "The Y terms cancel to leave ~3X~. Its mean is ~3(2)=6~.",
  "Its variance is ~9(3)=27~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "State where independence is used. Keep signs in the mean, square coefficients for independent variances and combine repeated variables before either calculation. Check the units of the final spread.",
  ["One setup and two runs","A process uses one random setup time S and two independent run times ~R_1,R_2~. All three are independent. Let S have mean 5 and variance 4, each run mean 12 and variance 9. Then ~S+R_1+R_2~ has mean 29 and variance 22. Using ~S+2R_1~ would instead give variance 40."]);
ask("Exit · a difference","Independent X and Y have means 7 and 5 and variances 2 and 3. Give the mean and variance of ~2X-Y~.",
  b,start(10,1,0),[9,11],"Keep the minus sign only in the mean calculation.",
  "The mean is ~2(7)-5=9~.",
  "The variance is ~4(2)+3=11~.","ordered");
ask("Exit · independent copies","Six independent copies of X have a sum of variance 42. Find the variance of six times a single copy of X.",
  c,start(5,1,0),252,"Recover the variance of one copy.",
  "From ~6\\operatorname{Var}(X)=42~, each variance is 7.",
  "Scaling a single copy gives ~6^2(7)=252~.");
ask("Exit · cancel a common error","Two readings ~X+U~ and ~X+V~ have independent ingredients X, U and V with SDs 4, 3 and 4. Find the SD of their difference.",
  e,start(4,0,1),5,"Remove the shared X.",
  "The difference ~U-V~ has variance ~3^2+4^2=25~.",
  "Its SD is 5.");

export const s2IndependentCopiesDeck=assemble(advancedLessons.find(l=>l.id==="s2IndependentCopies")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two sums with identical means have completely different spreads?",
  objective:"Combine random variables and decide when independent variances may be added.",
  success:"I can tell a repeated value from a fresh observation and collect shared terms before finding variance.",
  codes:"9709 Probability & Statistics 2 · 6.2 · Linear combinations of random variables",
  homework:"X, Y and Z are independent with means 4, 5 and 7 and variances 9, 4 and 16. Define ~A=X+Y~ and ~B=X+Z~. Find the mean and variance of A. Find the mean and variance of A minus B. Compare its variance with the variance when the X in B is replaced by an independent copy.",
  examples,notes:[
    ["Mean","~E(aX+bY)=aE(X)+bE(Y)~ does not require independence."],
    ["Variance","For independent terms add their variances after squaring the coefficients."],
    ["Copies","m independent draws have sum variance ~m\\sigma^2~. One scaled draw gives ~m^2\\sigma^2~."],
    ["Average","A mean of m independent copies has variance ~\\sigma^2/m~."],
    ["Overlap","Gather repeated letters before applying the independent variance rule."]
  ]
});
