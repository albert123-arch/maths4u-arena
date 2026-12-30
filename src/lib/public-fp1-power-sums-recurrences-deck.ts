import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsPowerSumsModel} from "./public-fp1-power-sums-recurrences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsPowerSumsModel>();
const a="fp1RootsSecondOrder",b="fp1RootsCountZero",c="fp1RootsSkip",d="fp1RootsBackwards",e="fp1RootsLeading";
const start=(...v:number[])=>[...v,0];

section("Turn one root equation into a recurrence",undefined,10,[1,2,4],
  "Write ~S_n~ for the sum of the nth powers of all root positions. Define ~S_0~ as the number of positions. For two roots ~\\alpha,\\beta~, use ~S_n=\\alpha^n+\\beta^n~ for positive n. To obtain a recurrence, write the equation satisfied by each root, multiply by an appropriate power and add the resulting equations.",
  ["Generate powers without solving","For ~x^2-3x+1=0~, each root z satisfies ~z^2=3z-1~. Multiplying by ~z^{n-2}~ and adding over both roots gives ~S_n=3S_{n-1}-S_{n-2}~ for ~n\\ge2~. Begin with ~S_0=2,S_1=3~. Then ~S_2=9-2=7~ and ~S_3=21-3=18~. The same rule gives ~S_4=54-7=47~."]);
ask("Choose the starting values","For the roots of ~x^2-3x+1=0~, give ~S_0~ and ~S_1~ in order, where ~S_n~ denotes a power sum.",
  a,start(2,0),[2,3],"Use the degree and the sum of roots.",
  "Two root positions give ~S_0=2~.",
  "The negative linear coefficient in the monic equation gives ~S_1=3~.","ordered");
ask("Choose a multiplier","A root z satisfies ~z^2=3z-1~. To obtain an equation with leading term ~z^7~, multiply by ~z^k~. Find k.",
  a,start(3,0),5,"Add the exponents on the left.",
  "We require ~k+2=7~.",
  "Subtracting two gives ~k=5~.");
ask("Apply a recurrence twice","Given ~S_n=3S_{n-1}-S_{n-2}~, ~S_2=7~ and ~S_3=18~, find ~S_4~ and then ~S_5~.",
  a,start(4,0),[47,123],"Use the newly calculated value immediately.",
  "First ~S_4=3(18)-7=47~.",
  "Next ~S_5=3(47)-18=123~.","ordered");
ask("Account for a different product","The roots of ~x^2-3x+2=0~ give power sums ~S_n~. Find ~S_5~ without solving for the roots.",
  a,start(5,1),33,"Use the recurrence with the coefficient two.",
  "Begin with ~S_0=2,S_1=3~. The rule ~S_n=3S_{n-1}-2S_{n-2}~ gives ~S_2=5,S_3=9~.",
  "Then ~S_4=27-10=17~ and ~S_5=51-18=33~.");
ask("Use the leading coefficient","For the roots of ~2x^2-5x+1=0~, the power sums satisfy ~S_n=(5/2)S_{n-1}+cS_{n-2}~ for ~n\\ge2~. Find c.",
  a,start(6,0),"-1/2","Isolate the highest power in the root equation.",
  "The equation is ~2z^2=5z-1~. Divide throughout by two.",
  "The coefficient on the older term is ~-1/2~.");

section("Count the constant once for each root",undefined,10,[6,7,9,10],
  "For ~x^3-2x^2-x+2=0~, add the three equations satisfied by the three root positions. The constant contributes six before rearrangement. For a recurrence at higher indices, each term is multiplied by the appropriate power of the root before summing.",
  ["Derive the cubic rule","The sum of roots is two and the pair sum is ~-1~, so ~S_2=2^2-2(-1)=6~. Multiply ~z^3=2z^2+z-2~ by ~z^{n-3}~ and add. Thus ~S_n=2S_{n-1}+S_{n-2}-2S_{n-3}~ for ~n\\ge3~. At three this gives ~2(6)+2-2(3)=8~. The next value is ~2(8)+6-2(2)=18~."]);
ask("Count root positions","For ~x^3-2x^2-x+2=0~, what is the total contribution of the constant ~+2~ on the left when the three root equations are added?",
  b,start(3,0),6,"The constant appears in each equation.",
  "There are three root positions.",
  "Adding the constants gives ~2+2+2=6~.");
ask("Find the initial error","A student calculates ~S_3=2S_2+S_1-2S_0~ using ~S_2=6,S_1=2~ and ~S_0=1~ for a cubic. Find the trial value and then the correct value.",
  b,start(3,1),[12,8],"The degree fixes the correct starting count.",
  "The trial gives ~12+2-2=12~.",
  "Replacing the count by three gives ~12+2-6=8~.","ordered");
ask("Recover the pair correction","For ~x^3-2x^2-x+2=0~, calculate the sum of squares of the roots from the coefficients.",
  b,start(4,0),6,"Use the sum and the pair sum.",
  "The sum is two and the pair sum is negative one.",
  "Therefore ~S_2=2^2-2(-1)=6~.");
ask("Reach the fifth power","Suppose ~S_n=2S_{n-1}+S_{n-2}-2S_{n-3}~ with ~S_2=6,S_3=8,S_4=18~. Find ~S_5~.",
  b,start(5,0),32,"Match all three earlier indices.",
  "Substitution gives ~S_5=2(18)+8-2(6)~.",
  "This is ~36+8-12=32~.");
ask("Identify the correct argument","Why can the same power recurrence be used for every root of a polynomial?",
  b,start(6,0),"Each root satisfies the original polynomial equation","Recall the definition of a root.",
  "Each root makes the polynomial zero, so the same algebraic identity holds at every root position.",
  "After applying the same power multiplier, addition collects the required power sums.",["All roots must be equal","All roots must be positive","Each root satisfies the original polynomial equation","Every coefficient must be one"]);

section("Follow the missing powers",undefined,11,[11,12,14,15],
  "For ~x^4-5x^2+4=0~, the missing cubic and linear terms cause the recurrence to skip alternate powers. The rule is ~S_{k+4}=5S_{k+2}-4S_k~ for non-negative integers k. The odd and even power sums can be generated separately.",
  ["Two linked sequences","The polynomial factors as ~(x^2-1)(x^2-4)~. Its two opposite pairs give ~S_1=S_3=0~ and every later odd sum is zero. Using ~S_0=4~ and ~S_2=10~, we get ~S_4=5(10)-4(4)=34~ and ~S_6=5(34)-4(10)=130~. Direct powers of ~1,-1,2,-2~ check both values."]);
ask("Choose an earlier index","For ~S_{k+4}=5S_{k+2}-4S_k~, which value of k gives an equation for ~S_{10}~?",
  c,start(2,0),6,"Match the index on the left.",
  "We need ~k+4=10~.",
  "The correct multiplier exponent is six.");
ask("Calculate an even power","For the roots of ~x^4-5x^2+4=0~, use ~S_2=10,S_4=34~ and ~S_{k+4}=5S_{k+2}-4S_k~ to find ~S_6~.",
  c,start(3,0),130,"Use ~k=2~.",
  "The recurrence gives ~5(34)-4(10)~.",
  "The result is ~170-40=130~.");
ask("Explain an odd power","The roots of ~x^4-5x^2+4=0~ are the opposite pairs ~\\pm1,\\pm2~. Find ~S_9~.",
  c,start(4,1),0,"Use the parity of the exponent.",
  "For any z, ~(-z)^9=-z^9~.",
  "Both pairs cancel, so the sum is zero.");
ask("Advance the even sequence","Given ~S_4=34,S_6=130~ and ~S_{k+4}=5S_{k+2}-4S_k~, find ~S_8~.",
  c,start(4,0),514,"Advance two indices from the sixth power.",
  "Use ~5(130)-4(34)~.",
  "The difference is ~650-136=514~.");
ask("Count a repeated pair","For the roots of ~(x^2-4)^2=0~, find the sum of their fourth powers, counting multiplicity.",
  c,start(5,1),64,"There are two copies of each root.",
  "Both roots two and negative two have fourth power sixteen.",
  "Four positions contribute sixteen each, giving 64.");

section("Move to negative powers safely",undefined,10,[16,17,19],
  "Negative powers require every root to be non-zero. Check the constant term before dividing by a root. For ~x^2-3x+2=0~, rearrange the recurrence to ~S_{k-2}=(3S_{k-1}-S_k)/2~. This works for negative indices too because neither root is zero.",
  ["Calculate two reciprocal sums","Begin with ~S_0=2,S_1=3~. At ~k=1~ the backward rule gives ~S_{-1}=(3(2)-3)/2=3/2~. At ~k=0~ it gives ~S_{-2}=[3(3/2)-2]/2=5/4~. The roots one and two confirm ~1+1/4=5/4~."]);
ask("Recognise the earlier index","For ~S_{k-2}=(3S_{k-1}-S_k)/2~, which k gives ~S_{-1}~ on the left?",
  d,start(2,0),1,"Equate the indices.",
  "The equation is ~k-2=-1~.",
  "Adding two yields ~k=1~.");
ask("Use reciprocal powers","For non-zero roots of ~x^2-3x+2=0~, find ~S_{-1}~ using the sum and product of the roots.",
  d,start(1,0),"3/2","Put the two reciprocals over a common denominator.",
  "Their numerator is the root sum three and their denominator is the product two.",
  "Thus ~S_{-1}=3/2~.");
ask("Step back again","Use ~S_{-1}=3/2,S_{-2}=5/4~ and ~S_{k-2}=(3S_{k-1}-S_k)/2~ to find ~S_{-3}~.",
  d,start(3,0),"9/8","Take ~k=-1~.",
  "The result is ~[3(5/4)-3/2]/2~.",
  "This gives ~(15/4-6/4)/2=9/8~.");
ask("Detect a forbidden step","Why is the sum of reciprocal powers of all roots of ~x^2-x=0~ unavailable?",
  d,start(4,1),"One root is zero","Factor before dividing by a root.",
  "The equation is ~x(x-1)=0~.",
  "The zero root has no reciprocal, so the negative-index sum cannot be formed.",["The leading coefficient is one","One root is zero","The equation has a negative coefficient","The root sum is one"]);
ask("Use a cubic backwards","For ~x^3-2x^2-x+2=0~, the rule ~S_{k+3}=2S_{k+2}+S_{k+1}-2S_k~ holds also at ~k=-1~. Use ~S_0=3,S_1=2,S_2=6~ to find ~S_{-1}~.",
  d,start(2,0),"1/2","All roots are non-zero because the constant is two.",
  "At ~k=-1~ we have ~6=2(2)+3-2S_{-1}~.",
  "Thus ~2S_{-1}=1~, giving ~1/2~.");

section("Keep the leading coefficient",undefined,12,[21,22,24,26],
  "For ~2x^3-2x^2-4x+4=0~, adding the root identities gives ~2S_n=2S_{n-1}+4S_{n-2}-4S_{n-3}~. Divide every term by two. If the question asks for one high order, choose the multiplier exponent by subtracting the degree from that target order.",
  ["From the original equation to order four","The initial sums are ~S_0=3,S_1=1,S_2=1^2-2(-2)=5~. At three, ~2S_3=2(5)+4(1)-4(3)=2~, so ~S_3=1~. At four, ~2S_4=2(1)+4(5)-4(1)=18~, giving ~S_4=9~. The unnormalised right side is twice the required sum."]);
ask("Normalise all terms","For the cubic ~2x^3-2x^2-4x+4=0~, write ~S_n=aS_{n-1}+bS_{n-2}+cS_{n-3}~ for ~n\\ge3~. Give a, b and c in order.",
  e,start(4,0),[1,2,-2],"Move the lower powers to the other side.",
  "The right side of the equation for ~2S_n~ has coefficients ~2,4,-4~.",
  "Divide each by two to get ~1,2,-2~.","ordered");
ask("Calculate the starting square sum","For ~2x^3-2x^2-4x+4=0~, find ~S_2~.",
  e,start(3,0),5,"Read the two normalised coefficient ratios.",
  "The root sum is one and the pair sum is negative two.",
  "The square sum is ~1^2-2(-2)=5~.");
ask("Match a target order","Each root satisfies ~2z^3-2z^2-4z+4=0~. What exponent k should be used in the multiplier ~z^k~ to reach a highest power of twelve?",
  e,start(5,0),9,"Identify the leading degree.",
  "Multiplication raises the highest power from three to ~k+3~.",
  "Solving ~k+3=12~ gives nine.");
ask("Correct a missing division","A calculation gives ~2S_4=18~ for a non-monic cubic. A student records 18 as the fourth power sum. Give the corrected sum.",
  e,start(4,1),9,"Isolate the required quantity.",
  "The equation gives twice the desired value.",
  "Dividing by two gives ~S_4=9~.");
ask("Use three previous values","If ~S_n=S_{n-1}+2S_{n-2}-2S_{n-3}~ with ~S_2=5,S_3=1,S_4=9~, find ~S_5~.",
  e,start(5,0),1,"Use the coefficients in descending order of index.",
  "Substitution gives ~9+2(1)-2(5)~.",
  "The result is ~9+2-10=1~.");
ask("Continue to an even order","Use ~S_n=S_{n-1}+2S_{n-2}-2S_{n-3}~ with ~S_3=1,S_4=9,S_5=1~ to calculate ~S_6~.",
  e,start(6,0),17,"The coefficient two multiplies the fourth power sum.",
  "We have ~S_6=1+2(9)-2(1)~.",
  "This equals 17.");
ask("Explain an observed pattern","The cubic factors as ~2(x-1)(x^2-2)~. Why is every positive odd power sum one?",
  e,start(7,0),"The opposite roots cancel and the power of one remains","Write all three roots.",
  "They are ~1,\\sqrt2,-\\sqrt2~.",
  "Each odd power of the opposite pair cancels, leaving the contribution from one.",["Only one root exists","All roots are one","Each odd power is positive","The opposite roots cancel and the power of one remains"]);

section("Check the recurrence against the degree",undefined,7,[28,29,30],
  "State the definition of the power sum, identify the starting values and justify the multiplier at a general root. Add over every root position. For a missing power include its zero coefficient, and for a negative index check that no denominator vanishes.",
  ["Transfer to another quadratic","For ~x^2+x-3=0~, each root satisfies ~z^2=-z+3~. The recurrence is ~S_n=-S_{n-1}+3S_{n-2}~. From ~S_0=2,S_1=-1~, obtain ~S_2=7~ and ~S_3=-10~. Going backwards gives ~S_{-1}=(S_1+S_0)/3=1/3~."]);
ask("Exit · check both signs","For ~x^2+x-3=0~, use ~S_1=-1,S_2=7~ to find ~S_3~.",
  a,start(3,0),-10,"Use the relation ~z^2=-z+3~ at each root.",
  "Multiplying by z and adding gives ~S_3=-S_2+3S_1~.",
  "The answer is ~-7+3(-1)=-10~.");
ask("Exit · count the constant","The roots of ~x^3-5x+4=0~ have sum zero. Find ~S_3~ by adding their equations.",
  b,start(4,0),-12,"There are three root positions.",
  "Each root satisfies ~z^3=5z-4~. Adding gives ~S_3=5S_1-4S_0~.",
  "Use ~S_1=0,S_0=3~ to obtain ~-12~.");
ask("Exit · check negative powers","For the roots of ~x^2+x-3=0~, find the sum of their reciprocals.",
  d,start(1,0),"1/3","The non-zero constant permits division.",
  "The root sum is negative one and their product is negative three.",
  "The ratio ~(-1)/(-3)=1/3~ gives the reciprocal sum.");

export const fp1RootsPowerSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsPowerSums")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"How can a short list of coefficients determine very high powers of roots we have never calculated?",
  objective:"Derive and use power-sum recurrences for degrees two through four and justify when a recurrence can be used backwards.",
  success:"I can choose a multiplier, count root positions correctly and check the constant term before seeking negative power sums.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Power sums and recurrences",
  homework:"For ~x^3-4x^2+x+6=0~, derive the recurrence and its three starting values. Use them to find the fourth and fifth power sums. Find the reciprocal sum by going backwards and verify the results by factoring the cubic.",
  examples,notes:[
    ["Definition","A power sum includes one contribution per root position."],
    ["Start","The zero-index sum is the degree."],
    ["Multiplier","Subtract the degree from the desired highest exponent."],
    ["Leading term","Divide the entire recurrence by the leading coefficient."],
    ["Backwards","A zero root prevents a negative power sum."]
  ]
});
