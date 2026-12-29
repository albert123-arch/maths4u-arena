import {advancedLessons} from "./public-advanced-lessons";
import type {FSPgfIntroModel} from "./public-fs-probability-generating-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPgfIntroModel>();
const a="fsPgfPowers",b="fsPgfScale",c="fsPgfCandidate",d="fsPgfArgument",e="fsPgfParity";
const start=(...v:number[])=>[...v,0];

section("Build a polynomial from a distribution",undefined,10,[1,2,4],
  "Let X be a non-negative integer count. Its probability generating function, or PGF, is ~G_X(t)=\\mathrm E(t^X)=\\sum_{r\\ge0}P(X=r)t^r~. Each possible count supplies a power of t. Its probability supplies the coefficient. The input t is a number we choose when evaluating the function.",
  ["Eight equally likely envelopes","Two envelopes contain no stamps, one contains one stamp, three contain two stamps and two contain four stamps. For the stamp count X the PGF is ~G_X(t)=(2+t+3t^2+2t^4)/8~. No envelope contains three stamps, so there is no cubic term."]);
ask("Explain a missing bar","For ~G_X(t)=(2+t+3t^2+2t^4)/8~, find the probability of exactly three stamps.",
  a,start(3,0),0,"Locate the coefficient of the third power.",
  "There is no ~t^3~ term in the expansion.",
  "Its coefficient is zero. A count of three cannot occur.");
ask("Convert a frequency to a coefficient","Three of eight equally likely envelopes contain two stamps. Find the coefficient of ~t^2~ in the PGF of the stamp count.",
  a,start(2,0),"3/8","Divide the frequency by the number of envelopes.",
  "The exponent is fixed by the count of two.",
  "The coefficient is the probability of that count, ~3/8~.");
ask("Keep the zero outcome","Two of eight equally likely envelopes are empty. What is the constant coefficient of the PGF of the number of stamps?",
  a,start(0,0),"1/4","Use the power for a count of zero.",
  "An empty envelope contributes to ~t^0=1~.",
  "The constant coefficient is ~2/8=1/4~.");
ask("Combine outcomes","A stamp count has PGF ~G_X(t)=(2+t+3t^2+2t^4)/8~. Find ~P(X\\le3)~.",
  a,start(3,1),"3/4","Include the constant and every power through three.",
  "The four coefficients are ~2/8,1/8,3/8,0~.",
  "Their sum is ~6/8=3/4~.");
ask("Distinguish support from degree","A polynomial PGF has positive coefficients only at powers 0, 1, 2 and 4. How many different values can the count take?",
  a,start(4,0),4,"Count powers with strictly positive probability.",
  "The missing third power does not represent a possible outcome.",
  "The support consists of four values, including zero.");

section("Normalise relative weights",undefined,10,[6,7,9,10],
  "If the coefficients are given only in proportion, multiply all of them by a common factor k. At ~t=1~ every power equals one, so a valid PGF satisfies ~G(1)=1~. First sum the weights, then divide by that sum.",
  ["Parcel counts","Counts 0, 1, 2 and 4 have weights 1, 4, 2 and 3. Write ~G(t)=k(1+4t+2t^2+3t^4)~. Substitution at one gives ~10k=1~, hence ~k=1/10~. The probability of four parcels is ~3/10~."]);
ask("Choose the normalising input","For a candidate PGF ~G(t)=k(1+4t+2t^2+3t^4)~, what input t adds all the coefficients without changing their signs or magnitudes?",
  b,start(4,0),1,"Make every power equal to one.",
  "At zero only the constant remains. At minus one the odd term changes sign.",
  "Substituting one gives exactly the sum of the coefficients.");
ask("Find the scale","Find k for the valid PGF ~G(t)=k(1+4t+2t^2+3t^4)~.",
  b,start(4,0),"1/10","Evaluate the expression at one.",
  "The weights sum to ~1+4+2+3=10~.",
  "Solving ~10k=1~ gives ~k=1/10~.");
ask("Read a tail from weights","A count has weights 1, 4, 2 and 3 at outcomes 0, 1, 2 and 4 respectively. Find the probability of at least two.",
  b,start(4,0),"1/2","Identify the qualifying outcomes before dividing.",
  "Outcomes two and four carry weight ~2+3=5~.",
  "The total weight is ten, so the probability is ~5/10=1/2~.");
ask("Rebalance after doubling","In a distribution with weights 1, 4, 2 and 3 at 0, 1, 2 and 4, only the last weight is doubled. Find the new probability of four.",
  b,start(4,1),"6/13","Both the numerator and denominator change.",
  "The new weights are 1, 4, 2 and 6, summing to 13.",
  "The last outcome now has probability ~6/13~.");
ask("Recover a weight from the constant","The PGF ~G(t)=k(1+at+2t^2+3t^4)~ has constant term ~1/6~. Determine a.",
  b,start(0,0),0,"The constant coefficient is k.",
  "Normalisation gives ~(6+a)/6=1~.",
  "Thus ~a=0~. The outcome one drops out of the support.");

section("Decide whether a candidate is valid",undefined,11,[11,12,14,15],
  "For a polynomial in non-negative integer powers, check both that its coefficients sum to one and that every coefficient is non-negative. A missing term may have probability zero. Collect like powers before judging the coefficients.",
  ["A hidden negative probability","For ~F(t)=0.2+0.4t+0.5t^2+ct^3~, requiring ~F(1)=1~ gives ~c=-0.1~. The total is correct, but a negative probability is impossible. Reducing the quadratic coefficient to 0.25 gives ~c=0.15~, which is valid."]);
ask("Complete the polynomial","A candidate is ~F(t)=0.2+0.4t+0.5t^2+ct^3~. Find c from the condition ~F(1)=1~ alone.",
  c,start(4,0),-0.1,"Keep the sign of the remainder.",
  "The known coefficients sum to 1.1.",
  "The required remainder is ~1-1.1=-0.1~.");
ask("Challenge a validity claim","A candidate has coefficients 0.2, 0.4, 0.5 and −0.1 in ascending powers. Why is it invalid?",
  c,start(4,0),"The coefficient of the cubic term is negative","Check the coefficients after checking the sum.",
  "The sum is one, so normalisation succeeds.",
  "The cubic term would require ~P(X=3)=-0.1~, which is impossible.",["It has too many powers","The coefficient of the cubic term is negative","Its value at one is zero","It includes an outcome of zero"]);
ask("Repair the distribution","For ~G(t)=0.2+0.4t+0.25t^2+ct^3~ find the missing probability c.",
  c,start(4,1),0.15,"Calculate the remaining mass.",
  "The known mass is ~0.2+0.4+0.25=0.85~.",
  "The remaining 0.15 makes all four coefficients non-negative and their sum one.");
ask("Find the feasible interval","For ~G(t)=0.2+at+0.5t^2+ct^3~ find the least and greatest possible values of a, in that order.",
  c,start(3,0),[0,0.3],"Use the constraints on a and c simultaneously.",
  "Normalisation gives ~c=0.3-a~. Each unknown coefficient must be non-negative.",
  "Thus ~0\\le a\\le0.3~. Both endpoints are possible.","ordered");
ask("Handle an endpoint","In ~G(t)=0.2+0.3t+0.5t^2+ct^3~, normalisation gives c = 0. What is the maximum possible outcome?",
  c,start(3,0),2,"Look only at positive coefficients.",
  "The cubic term disappears when c is zero.",
  "The highest remaining power is two and its coefficient is positive.");

section("Evaluate the PGF at a chosen input",undefined,10,[16,17,19],
  "The input t and the random count X play different roles. Substitution produces a weighted sum of powers. For non-negative counts ~G(0)=P(X=0)~ and ~G(1)=1~. For a general input the result need not be the probability of a single outcome.",
  ["Evaluate at one half","For ~G(t)=(2+t+3t^2+2t^4)/8~, substitution gives ~G(1/2)=(2+1/2+3/4+1/8)/8=27/64~. This differs from the coefficient of the linear term, which is ~1/8~."]);
ask("Calculate a weighted sum","For ~G(t)=(2+t+3t^2+2t^4)/8~, find the exact value of ~G(1/2)~.",
  d,start(6,0),"27/64","Raise one half to the indicated powers before adding.",
  "The numerator becomes ~2+1/2+3/4+1/8=27/8~.",
  "Divide by eight to obtain ~27/64~.");
ask("Recover the probability of a positive count","A non-negative integer count has ~G(0)=1/4~. Calculate ~P(X>0)~.",
  d,start(4,0),"3/4","Use the complement of the zero event.",
  "Only the constant term remains at zero, so ~P(X=0)=1/4~.",
  "The other outcomes together have probability ~1-1/4=3/4~.");
ask("Move the empty outcome","A distribution moves all its mass at zero to outcome three. All other probabilities stay fixed. What is the new value of ~G(0)~?",
  d,start(4,1),0,"The move removes the constant term.",
  "The moved mass now multiplies ~t^3~.",
  "All remaining terms vanish at zero, so the new value is zero.");
ask("Check the effect of moving mass","A new PGF is ~H(t)=(t+3t^2+2t^3+2t^4)/8~. Find ~H(1/2)~ exactly.",
  d,start(6,1),"13/64","The moved mass now contributes a cubic term.",
  "At one half the numerator is ~1/2+3/4+1/4+1/8=13/8~.",
  "Dividing by eight gives ~13/64~.");
ask("Explain a shared point","Two distinct polynomial PGFs both pass through the point (1, 1). What does this establish?",
  d,start(8,1),"Both distributions have total probability one","Evaluate what the ordinate means at this input.",
  "At one every power contributes its full coefficient.",
  "The value one verifies the common total. It gives no information about how the mass is shared among outcomes.",["They have equal probabilities at zero","They represent the same distribution","Both distributions have total probability one","Both random counts can only equal one"]);

section("Separate even and odd counts",undefined,12,[21,22,24,26],
  "At minus one each even power is one and each odd power is minus one. Therefore ~G(-1)=P(X\\text{ even})-P(X\\text{ odd})~. Combine this with the total probability condition to recover either probability. Zero counts as even.",
  ["An odd power moves","Let ~G(t)=(3t+5t^2)/8~. The even probability is ~5/8~ and the odd probability is ~3/8~. At minus one the result is ~2/8=1/4~. Moving the whole linear term to the third power leaves this difference unchanged."]);
ask("Evaluate a signed input","For ~G(t)=(3t+5t^2)/8~, find ~G(-1)~.",
  e,start(5,0),"1/4","A negative input reverses the sign of the linear term.",
  "The two numerator contributions are −3 and 5.",
  "Divide their sum by eight to obtain ~2/8=1/4~.");
ask("Recover even mass","A count has ~G(-1)=1/4~. Find the probability that it is even.",
  e,start(5,0),"5/8","Let E and O be the two parity probabilities.",
  "The equations are ~E+O=1~ and ~E-O=1/4~.",
  "Adding gives ~2E=5/4~, so ~E=5/8~.");
ask("Preserve the parity total","The PGF changes from ~(3t+5t^2)/8~ to ~(3t^3+5t^2)/8~. By how much does the probability of an odd value change?",
  e,start(5,1),0,"Identify the parity of both affected exponents.",
  "The mass ~3/8~ moves between two odd outcomes.",
  "The odd probability remains ~3/8~, giving zero change.");
ask("Interpret a negative evaluation","For a valid PGF a calculation gives ~G(-1)=-1/2~. Find the probability of an odd count.",
  e,start(2,0),"3/4","A negative difference means the odd probability is larger.",
  "Use ~E-O=-1/2~ and ~E+O=1~.",
  "Subtract to get ~2O=3/2~, so ~O=3/4~.");
ask("Identify parity balance","A device returns either two or three signals. The two counts are equally likely. Find the PGF value at minus one.",
  e,start(4,1),0,"Even and odd contributions have opposite signs.",
  "The PGF is ~(t^2+t^3)/2~.",
  "At minus one the numerator is ~1-1=0~, so the result is zero.");
ask("Locate a limiting case","A non-negative integer count has ~G(-1)=1~. Find the total mass at odd powers.",
  e,start(8,1),0,"The even-minus-odd difference equals the entire mass.",
  "Subtract ~E-O=1~ from ~E+O=1~.",
  "This gives ~2O=0~, hence there is no odd mass.");
ask("Include zero in parity","For ~G(t)=(2+t+3t^2+2t^4)/8~, calculate the exact probability of an even count.",
  d,start(0,0),"7/8","Keep the constant term among the even powers.",
  "The even counts are 0, 2 and 4.",
  "Their coefficients total ~(2+3+2)/8=7/8~.");

section("Reconstruct a distribution from checks",undefined,7,[28,29,30],
  "Combine conditions at zero, one and minus one with the stated support. Check non-negativity and verify that the reconstructed PGF reproduces every condition. Two evaluations alone need not specify an arbitrary distribution.",
  ["A three-outcome counter","A count takes only 0, 1 and 2. Its PGF satisfies ~G(0)=1/5~ and ~G(-1)=1/5~. Only 1 is odd, so ~P(X=1)=(1-1/5)/2=2/5~. The remaining probability at 2 is ~1-1/5-2/5=2/5~. The three coefficients are non-negative and sum to one."]);
ask("Exit · separate the odd outcome","A count takes only 0, 1 and 2. Its PGF satisfies ~G(-1)=0.4~. Find ~P(X=1)~.",
  c,start(3,0),0.3,"The linear term is the entire odd mass.",
  "The odd probability is half of one minus the value at minus one.",
  "Hence ~P(X=1)=(1-0.4)/2=0.3~.");
ask("Exit · complete a law","A count takes only 0, 1 and 2. The PGF satisfies ~G(0)=0.2~ and ~G(-1)=0.4~. Find ~P(X=2)~.",
  c,start(3,0),0.5,"Use the constant term and recover the odd mass.",
  "The zero probability is 0.2. The odd probability is ~(1-0.4)/2=0.3~.",
  "The mass at 2 is ~1-0.2-0.3=0.5~.");
ask("Exit · check a reconstructed polynomial","For ~G(t)=0.2+0.3t+0.5t^2~, find the exact value of ~G(1/2)~.",
  c,start(3,0),"19/40","Use one quarter for the square of one half.",
  "The value is ~0.2+0.15+0.125=0.475~.",
  "As a fraction this is ~19/40~.");

export const fsPgfIntroDeck=assemble(advancedLessons.find(l=>l.id==="fsPgfIntro")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"If three stamps never appear in an envelope, what should happen to the third power of a probability generating function?",
  objective:"Construct a finite probability generating function, check whether a polynomial is valid and use its values to recover probabilities.",
  success:"I can connect each exponent to an outcome, normalise coefficients and use evaluations at zero, one and minus one to check a distribution.",
  codes:"9231 Further Probability & Statistics · 4.5 Probability generating functions · Construction and validity",
  homework:"A snack machine releases zero, one, two or five items with relative weights 2, 3, 4 and 1. Construct its PGF and check its value at one. Calculate the probability of at most two items. Recover the odd probability both from the coefficients and from the value at minus one.",
  examples,notes:[
    ["Power","The exponent is the count and its coefficient is the probability."],
    ["Gaps","Missing powers have zero probability."],
    ["Validity","All coefficients must be non-negative and their sum must equal one."],
    ["Zero","A constant term records the probability of a zero count."],
    ["Parity","The value at minus one is the even probability minus the odd probability."]
  ]
});
