import {advancedLessons} from "./public-advanced-lessons";
import type {S2DensityMomentsModel} from "./public-s2-density-mean-and-variance-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2DensityMomentsModel>();
const a="s2DensityMomentsBalance",b="s2DensityMomentsMoment",c="s2DensityMomentsVariance",d="s2DensityMomentsScaling",e="s2DensityMomentsSigned";
const start=(...v:number[])=>[...v,0];

section("Locate the balance point",undefined,10,[1,2,4],
  "For a continuous variable X with density f on ~[a,b]~, its mean is ~E(X)=\\int_a^b x f(x)\\,dx~. Imagine each thin slice of probability placed at its x-value. The graph balances at the mean because the expected signed distance from the mean is zero. The median instead divides the probability equally. All densities in this lesson vanish outside their stated intervals.",
  ["A sloping density","With ~f(x)=2x~ on ~[0,1]~, the mean is ~\\int_0^1 2x^2\\,dx=2/3~. The area to its left is only ~4/9~. The smaller left-hand probability balances the larger right-hand probability because its values tend to be further from the balance point."]);
ask("Which integral?","For ~f(x)=3x^2~ on ~[0,1]~, which integral gives the mean?",
  a,start(0,0,0),"~\\int_0^1 3x^3\\,dx~","Attach one factor of x to the density.",
  "The height contributing to the first moment is ~x(3x^2)=3x^3~.",
  "Integrate this from 0 to 1. The other two integrals give the total probability and the second moment.",["~\\int_0^1 3x^2\\,dx~","~\\int_0^1 3x^4\\,dx~","~\\int_0^1 3x^3\\,dx~"]);
ask("A falling triangle","For density ~2(1-x)~ on ~[0,1]~, find the mean.",
  a,start(5,1,0),"1/3","Expand the weighted density before integrating.",
  "The required integral is ~\\int_0^1(2x-2x^2)\\,dx~.",
  "Evaluating ~[x^2-2x^3/3]_0^1~ gives ~1/3~.");
ask("Average length","A length has density ~x/2~ on ~[0,2]~ metres. Find its expected length in metres.",
  a,start(12,0,1),"4/3","Integrate the length times its density.",
  "Use ~E(X)=\\int_0^2 x^2/2\\,dx~.",
  "This gives ~[x^3/6]_0^2=4/3~ metres.");
ask("Symmetric interval","A density on ~[2,8]~ is symmetric about 5. Find the mean without knowing its precise formula.",
  a,start(8,1,1),5,"Pair points on either side of 5.",
  "The two points ~5-t~ and ~5+t~ have equal density.",
  "Their opposite deviations cancel. Thus ~E(X-5)=0~ and ~E(X)=5~.");
ask("Mean or median?","For density ~2x~ on ~[0,1]~, which is larger?",
  a,start(11,0,1),"The median","Compare the area below the mean with one half.",
  "The mean is ~[2x^3/3]_0^1=2/3~. The probability below it is ~4/9~.",
  "This is less than half, so the cut for half the area lies further right. The median is larger.",["The median","The mean","They are equal"]);

section("Weight the density twice",undefined,10,[6,7,9,10],
  "The second raw moment is ~E(X^2)=\\int_a^b x^2 f(x)\\,dx~. This measures squared values about zero. In general it differs from ~[E(X)]^2~. If X is measured in metres, both terms have units of square metres. The area under the weighted graph can exceed one.",
  ["A uniform bar","A point is chosen uniformly along a 3 m bar, measured from its left end. The density is ~1/3~. Its mean distance is ~[x^2/6]_0^3=3/2~ m and the second moment is ~[x^3/9]_0^3=3~ square metres. Squaring the mean gives ~9/4~, a different value."]);
ask("One extra power","Find ~E(X^2)~ for ~f(x)=2x~ on ~[0,1]~.",
  b,start(0,0,0),"1/2","Multiply by the square of the variable.",
  "The integrand is ~2x^3~.",
  "Integrating gives ~[x^4/2]_0^1=1/2~.");
ask("Quadratic weighting","A density is ~3x^2/8~ on ~[0,2]~. Find ~E(X^2)~.",
  b,start(6,1,1),"12/5","The weighted integrand has degree four.",
  "The integral is ~\\int_0^2 3x^4/8\\,dx~.",
  "The result is ~[3x^5/40]_0^2=12/5~.");
ask("Two moments","Find the first and second raw moments in that order for density ~3x^2~ on ~[0,1]~.",
  b,start(2,1,0),["3/4","3/5"],"Integrate with one and two factors of x.",
  "The first moment is ~[3x^4/4]_0^1=3/4~.",
  "The second is ~[3x^5/5]_0^1=3/5~.","ordered");
ask("An interval across zero","X is uniform between −3 and 3. Find ~E(X^2)~.",
  b,start(10,0,1),3,"Squared negative values still contribute positively.",
  "The density is ~1/6~. Symmetry gives ~2\\int_0^3 x^2/6\\,dx~.",
  "The result is ~[x^3/9]_0^3=3~.");
ask("Squared distance versus squared mean","A variable has mean 2 and second raw moment 7. Find ~E(X^2)-[E(X)]^2~.",
  b,start(14,1,1),3,"Only one of the supplied quantities needs squaring.",
  "The squared mean is ~2^2=4~.",
  "Subtracting from the second moment gives ~7-4=3~.");

section("Calculate variance",undefined,11,[11,12,14,15],
  "The variance is the expected squared distance from the mean, ~\\operatorname{Var}(X)=E(X^2)-[E(X)]^2~. Keep exact fractions until the subtraction is complete. The standard deviation is the positive square root for a non-constant variable. Check that the variance is non-negative.",
  ["Spread on a rising triangle","For ~f(x)=2x~ on ~[0,1]~, the mean is ~2/3~ and ~E(X^2)=1/2~. Thus the variance is ~1/2-4/9=1/18~ and the SD is ~1/\\sqrt{18}~. Integrating ~2x(x-2/3)^2~ over the same interval gives the same variance."]);
ask("Uniform variance","X is uniform on ~[0,1]~. Find its variance.",
  c,start(0,0,0),"1/12","Use the constant density one.",
  "The mean is ~\\int_0^1 x\\,dx=1/2~ and the second moment is ~\\int_0^1 x^2\\,dx=1/3~.",
  "Their required combination is ~1/3-1/4=1/12~.");
ask("Symmetric arch variance","For ~f(x)=6x(1-x)~ on ~[0,1]~, calculate the variance.",
  c,start(8,1,0),"1/20","Use symmetry for the mean.",
  "The mean is ~1/2~. The second moment is ~6[ x^4/4-x^5/5 ]_0^1=3/10~.",
  "The variance is ~3/10-1/4=1/20~.");
ask("Quadratic variance","A density is ~3x^2/8~ on ~[0,2]~. Find the variance as a fraction.",
  c,start(6,1,1),"3/20","Retain exact moments throughout.",
  "Compute ~E(X)=[3x^4/32]_0^2=3/2~ and ~E(X^2)=[3x^5/40]_0^2=12/5~.",
  "Subtracting the square of the first gives ~12/5-9/4=3/20~.");
ask("Give the SD","A length in centimetres has variance ~1/18~ square centimetres. Give its SD in centimetres to 3 decimal places.",
  c,start(9,0,1),"0.236","Return to the original measurement units.",
  "The SD is ~\\sqrt{1/18}~.",
  "This is ~0.235702\\ldots~ cm, rounding to 0.236 cm.","precision");
ask("Spot impossible data","A proposed density calculation gives ~E(X)=1.6~ and ~E(X^2)=2.4~. What invalid variance would this imply?",
  c,start(12,1,0),"-4/25","A negative result signals that at least one moment is wrong.",
  "Squaring 1.6 gives 2.56.",
  "The proposed variance is ~2.4-2.56=-0.16=-4/25~. It cannot be a true variance.");

section("Use the right reference point",undefined,10,[16,17,19],
  "For any constant c, expansion gives ~E((X-c)^2)=\\operatorname{Var}(X)+(\\mu-c)^2~. The smallest expected squared distance occurs at the mean. Under a change of units ~Y=aX+b~, the mean becomes ~a\\mu+b~ and the variance becomes ~a^2\\operatorname{Var}(X)~.",
  ["Choose a fixed prediction","A time has mean 4 minutes and variance 1.5 square minutes. Predicting 6 gives expected squared error ~1.5+(4-6)^2=5.5~. Predicting 4 reduces this to 1.5. Adding an offset to every time changes the best prediction by that offset and leaves the minimum error unchanged."]);
ask("A shifted density","X has density ~2x~ on ~[0,1]~. Find the mean of ~Y=3X+2~.",
  d,start(0,0,0),4,"Calculate the mean of X first.",
  "The first moment is ~[2x^3/3]_0^1=2/3~.",
  "Hence ~E(Y)=3(2/3)+2=4~.");
ask("Reflected uniform","X is uniform on ~[0,1]~. Find the variance of ~Y=3-2X~.",
  d,start(4,1,1),"1/3","The fixed shift has no effect on spread.",
  "The variance of X is ~1/3-(1/2)^2=1/12~.",
  "Scale it by ~(-2)^2~ to obtain ~4/12=1/3~.");
ask("A prediction away from the centre","With ~E(X)=5~ and ~\\operatorname{Var}(X)=2~, find ~E((X-3)^2)~.",
  d,start(12,0,1),6,"Add the squared displacement of the prediction from the mean.",
  "The displacement is ~5-3=2~.",
  "The expected squared distance is ~2+2^2=6~.");
ask("Best prediction","A variable has density ~3x^2~ on ~[0,1]~. Which real constant c minimises ~E((X-c)^2)~?",
  d,start(10,0,0),"3/4","The squared displacement term is smallest at zero.",
  "Since ~E((X-c)^2)=\\operatorname{Var}(X)+(E(X)-c)^2~, choose ~c=E(X)~.",
  "The integral ~[3x^4/4]_0^1~ gives ~c=3/4~.");
ask("Recover the scale","X is uniform on ~[0,1]~ and ~Y=aX+3~ with positive a. If the variance of Y is ~4/3~, find a.",
  d,start(16,1,0),4,"The original variance is one twelfth.",
  "Solve ~a^2/12=4/3~ to obtain ~a^2=16~.",
  "The positive multiplier is 4.");

section("Account for negative values",undefined,12,[21,22,24,26],
  "A density is non-negative, but the weighted curve ~xf(x)~ can lie below zero. Integrate its signed values. On an interval symmetric about zero, an odd integrand has integral zero. For the second moment, ~x^2 f(x)~ is always non-negative.",
  ["A tilted line","Let ~f(x)=(1+x)/2~ on ~[-1,1]~. Then ~E(X)=\\int_{-1}^1(x+x^2)/2\\,dx=1/3~ since the x term cancels. Similarly ~E(X^2)=1/3~ since the cubic term cancels. The variance is ~1/3-1/9=2/9~."]);
ask("A left tilt","For density ~(1-x)/2~ on ~[-1,1]~, find the mean.",
  e,start(0,0,0),"-1/3","The x term in the weighted curve is odd.",
  "Integrate ~(x-x^2)/2~ across the interval.",
  "The first term cancels, leaving ~-[x^3/6]_{-1}^{1}=-1/3~.");
ask("A general tilt","For ~f(x)=(1+rx)/2~ on ~[-1,1]~ with ~-1\\le r\\le1~, find the mean when ~r=3/4~.",
  e,start(10,0,1),"1/4","Integrate the even part of ~xf(x)~.",
  "The mean is ~r\\int_{-1}^1 x^2/2\\,dx=r/3~.",
  "With ~r=3/4~ this becomes ~1/4~.");
ask("A cubic tilt","Find ~E(X)~ for ~f(x)=(1+x^3)/2~ on ~[-1,1]~.",
  e,start(14,1,1),"1/5","Multiplying by x creates a fourth power.",
  "The odd part of ~(x+x^4)/2~ integrates to zero.",
  "The even part gives ~[x^5/10]_{-1}^{1}=1/5~.");
ask("Tilt and the second moment","Find ~E(X^2)~ for density ~(1-x^3)/2~ on ~[-1,1]~.",
  e,start(8,1,0),"1/3","Identify the odd term in the second-moment integrand.",
  "The weighted curve is ~(x^2-x^5)/2~.",
  "Only ~x^2/2~ contributes to the integral, so the second moment is ~1/3~.");
ask("Combine the moments","For density ~(1+x^3)/2~ on ~[-1,1]~, find the variance.",
  e,start(16,1,1),"22/75","Use the first moment ~1/5~ and the second moment ~1/3~.",
  "Integrating the even terms in the weighted curves gives ~E(X)=1/5~ and ~E(X^2)=1/3~.",
  "Hence the variance is ~1/3-1/25=22/75~.");
ask("Match a target mean","A variable has density ~(1+rx)/2~ for ~-1\\le x\\le1~ and mean ~-1/6~. Determine r.",
  e,start(3,0,1),"-1/2","Express the mean in terms of r.",
  "Integration gives ~E(X)=r/3~. Set ~r/3=-1/6~.",
  "The solution is ~r=-1/2~, which keeps both endpoint heights positive.");
ask("A negative weighted area","If ~xf(x)~ is negative on part of an interval, what can this indicate for a valid density?",
  e,start(6,1,1),"Negative observations contribute to the mean","Check the signs of each factor.",
  "Where ~f(x)>0~ and ~x<0~, the product ~xf(x)~ is negative.",
  "This part subtracts from the first moment. The density itself and the second-moment integrand remain non-negative.",["Total probability exceeds one","Negative observations contribute to the mean","The second raw moment must be negative"]);

section("Exit check",undefined,7,[28,29,30],
  "Write the density, first moment and second moment in separate lines. For the variance subtract the square of the first moment from the second, and check the units.",
  ["A shifted uniform reading","A measurement is uniform from 2 to 4. Its mean is 3 and its second moment is ~[x^3/6]_2^4=28/3~. The variance is ~28/3-9=1/3~. Shifting the interval to start at zero keeps this variance."]);
ask("Exit · first moment","A variable has density ~1-x/2~ on ~[0,2]~. Find its mean.",
  a,start(5,1,0),"2/3","Use the first-moment integrand.",
  "Compute ~[x^2/2-x^3/6]_0^2~.",
  "This gives ~2-4/3=2/3~.");
ask("Exit · second moment","Find the second moment for a uniform variable on ~[0,2]~.",
  b,start(6,0,1),"4/3","Multiply the constant density by ~x^2~.",
  "Integrate ~x^2/2~ from 0 to 2.",
  "This gives ~[x^3/6]_0^2=4/3~.");
ask("Exit · spread","X has density ~x/2~ on ~[0,2]~. Find its variance.",
  c,start(12,0,1),"2/9","Calculate both raw moments.",
  "Integrating ~x^2/2~ and ~x^3/2~ gives ~E(X)=4/3~ and ~E(X^2)=2~.",
  "Subtraction gives ~2-16/9=2/9~.");

export const s2DensityMomentsDeck=assemble(advancedLessons.find(l=>l.id==="s2DensityMoments")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Does the point that balances a density always split its area in half?",
  objective:"Use a density to calculate moments and explain the effect of a shift or scale on variance.",
  success:"I can distinguish the second moment from the squared mean and check the result by integrating a squared distance.",
  codes:"9709 Probability & Statistics 2 · 6.3 · Continuous random variables",
  homework:"For density ~f(x)=3(1-x)^2~ on ~[0,1]~ and zero elsewhere, calculate the first and second moments. Determine the variance. Verify it directly by integrating the squared distance from your mean against the density.",
  examples,notes:[
    ["Centre","~E(X)=\\int x f(x)\\,dx~ over the support."],
    ["Second moment","~E(X^2)=\\int x^2 f(x)\\,dx~ over the same interval."],
    ["Variance","Subtract the squared mean from the second moment."],
    ["Scale","A multiplier a changes variance by the factor ~a^2~."],
    ["Check","Integrating ~(x-\\mu)^2 f(x)~ directly gives the variance."]
  ]
});
