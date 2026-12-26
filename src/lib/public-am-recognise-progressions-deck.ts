import {additionalLessons} from "./public-additional-lessons";
import type {AmRecogniseProgressionsModel} from "./public-am-recognise-progressions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmRecogniseProgressionsModel>();
const add="amAddSteps",scale="amScaleSteps",test="amProgressionTest",gap="amFourGaps",compare="amTwoRules";
const start=(u:number,v:number)=>[u,v,0];
const types=["AP only","GP only","Both","Neither"];

section("Recognise an arithmetic progression",undefined,9,[1,2,4],
  "A sequence is an ordered list. Its first term is ~u_1=a~. An arithmetic progression (AP) adds the same number d at every step. Calculate later term minus earlier term. The common difference can be positive, negative or zero. Test each neighbouring pair that you are given.",
  ["Steps through zero","For ~11,6,1,-4~, the successive differences are ~6-11=-5~, ~1-6=-5~ and ~-4-1=-5~. These terms fit an AP with ~a=11~ and ~d=-5~. Continuing this rule gives ~u_5=-4-5=-9~."]);
ask("Name the start and the change","The first four terms of an AP are ~5,8,11,14~. Enter a, then d.",add,start(5,3),[5,3],
  "The first term is at position one. Subtract it from the second term.","The first number is 5. The step to 8 is ~8-5=3~.",
  "The other steps are ~11-8=3~ and ~14-11=3~. Thus ~a=5~ and ~d=3~.","ordered");
ask("Continue a decreasing AP","An AP begins ~7,2,-3~. Give its common difference, fourth term and fifth term, in order.",add,start(7,-5),[-5,-8,-13],
  "Keep the sign when you subtract in the given direction.","Both ~2-7~ and ~-3-2~ equal ~-5~. Subtract 5 from the current term each time.",
  "From ~-3~ the next term is ~-8~, then ~-13~. The terms keep decreasing after crossing zero.","ordered");
ask("Match a rule to a list","Which list starts an AP with ~a=-9~ and ~d=4~?",add,start(-9,4),"~-9,-5,-1,3~",
  "Check both the initial value and the direction of change.","Begin at ~-9~. Adding 4 gives ~-5~, then ~-1~, then 3.",
  "The required list is ~-9,-5,-1,3~. A first step from ~-9~ to ~-13~ would use ~d=-4~.",
  ["~-9,-13,-17,-21~","~-5,-1,3,7~","~-9,-5,-1,3~","~-9,-5,1,5~"]);
ask("Undo two additions","An AP has ~u_3=4~ and ~u_4=10~. Find d and then a.",add,start(-8,6),[6,-8],
  "There are two steps from the first term to the third.","The third and fourth terms are consecutive, so ~d=10-4=6~.",
  "Step backwards twice, from 4 to ~-2~ and then to ~-8~. The first term is ~a=-8~.","ordered");
ask("Translate position into symbols","Select both statements that hold for every AP with first term a and common difference d.",add,start(4,-3),"~u_2=a+d~|~u_4-u_2=2d~",
  "Count the jumps between the two positions.","The four terms are ~a,a+d,a+2d,a+3d~. In particular the second is ~a+d~.",
  "Subtracting ~u_2~ from ~u_4~ leaves ~2d~. The third term is reached after two steps and the change from position one to four is ~3d~.",
  ["~u_2=a+d~","~u_3=a+3d~","~u_4-u_2=2d~","~u_4-u_1=4d~"]);

section("Recognise a geometric progression",undefined,11,[6,7,8,11],
  "A geometric progression (GP) multiplies by a fixed number r. If the earlier term is non-zero, divide the later term by it to find the ratio. Test by multiplying through all the steps. A negative ratio can alternate signs, and a ratio with magnitude less than one shrinks non-zero magnitudes.",
  ["A fractional multiplier","For ~-16,8,-4,2~, each quotient equals ~-1/2~. Multiplication by ~-1/2~ changes the sign and halves the magnitude. The first term is ~a=-16~ and the fifth is ~2(-1/2)=-1~."]);
ask("Read a multiplier","An increasing GP begins ~3,9,27~. Give a, r and the fourth term.",scale,start(3,3),[3,3,81],
  "Compare quotients for both neighbouring pairs.","The first term is 3. Both ~9/3~ and ~27/9~ equal 3.",
  "The next product is ~27\\times3=81~. Adding six repeatedly would have given 15 as the third term.","ordered");
ask("Shrink a positive quantity","A GP begins ~12,6,3~. Give the common ratio and the fifth term.",scale,start(12,0.5),[0.5,0.75],
  "Divide the second term by the first. Keep the fraction exact.","The ratio is ~6/12=1/2~. This also gives ~3/6=1/2~.",
  "The fourth term is ~3/2~ and the fifth is ~3/4~. Each is half its predecessor.","ordered");
ask("Account for the signs","The terms ~-2,4,-8,16~ belong to a GP. Find r, then ~u_5~.",scale,start(-2,-2),[-2,-32],
  "The multiplier must reverse the sign.","The quotients ~4/(-2)~, ~-8/4~ and ~16/(-8)~ are all ~-2~.",
  "Multiplying 16 by ~-2~ gives ~-32~. Doubling only the magnitude misses the sign change.","ordered");
ask("Rebuild the beginning","A GP has ~u_2=-6~ and ~u_3=3~. Find r and then the first term.",scale,start(12,-0.5),[-0.5,12],
  "Use the known pair to find r. Divide to go backwards.","The common ratio is ~3/(-6)=-1/2~. The first term satisfies ~a(-1/2)=-6~.",
  "Division gives ~a=12~. Multiplying by ~-1/2~ twice reproduces ~-6,3~.","ordered");
ask("Check multiplication at zero","Starting from 9, a sequence is formed by multiplying by zero each time. Which statement is valid?",scale,start(9,0),"The rule gives 9, 0, 0, 0 and continues with zeros.",
  "Apply the given multiplication. Quotients are needed only when you try to recover the ratio.","The first step gives ~9\\times0=0~. Every later step is ~0\\times0=0~.",
  "The fixed multiplier is zero. The quotient ~0/0~ is undefined, so it cannot be used to find or reject that multiplier.",
  ["Every step subtracts 9.","The rule gives 9, 0, 0, 0 and continues with zeros.","The third term is 9.","The quotient of two zero terms is zero."]);
ask("Follow the factors","For a GP with first term a and ratio r, select both identities that must hold.",scale,start(5,2),"~u_3=ar^2~|~u_5=u_2r^3~",
  "Write one factor of r for each transition.","The terms start ~a,ar,ar^2,ar^3,ar^4~. There are two multiplications to position three.",
  "From position two to five there are three more multiplications. Thus ~u_5=u_2r^3~.",
  ["~u_3=ar^2~","~u_4=ar^4~","~u_5=u_2r^3~","~u_2=a+r~"]);

section("Test both rules independently",undefined,10,[12,14,15],
  "An AP needs equal differences. A GP needs one multiplier that works throughout. Compare every available step. Two terms can suggest several rules. Even a longer list only establishes that a proposed rule fits the terms shown.",
  ["A misleading first step","For ~4,8,12,16~, the first step might mean add 4 or multiply by 2. The next term is 12. The differences are all 4, while the first two quotients are 2 and ~3/2~. The list fits an AP only."]);
ask("Use a zero crossing","Classify the four terms ~-4,0,4,8~. Which rules fit all three steps?",test,start(5,0),"AP only",
  "Look at the step out of zero.","All differences equal 4. A fixed multiplier would have to take 0 to 4.",
  "No number multiplied by zero gives 4. Only the AP rule fits.",types);
ask("Look beyond a growing list","Classify ~2,5,10,17~ using the two progression tests.",test,start(3,0),"Neither",
  "Increasing terms alone do not settle either test.","The differences are 3, 5 and 7. These are unequal. The first two ratios are ~5/2~ and ~10/5=2~.",
  "Neither a fixed difference nor a fixed multiplier generates the whole list.",types);
ask("Can both tests pass?","Which rules fit ~6,6,6,6~?",test,start(4,0),"Both",
  "Consider adding zero and multiplying by one.","Each difference is ~6-6=0~. Each quotient is ~6/6=1~.",
  "It is an AP with ~d=0~ and a GP with ~r=1~. A non-zero constant list passes both tests.",types);
ask("Repair one term","A proposed GP is ~1,3,9,26~. Only the final term is incorrect. Enter the corrected term, then the amount to add to 26.",test,start(7,0),[27,1],
  "Use the first two ratios to predict the fourth term.","Both ~3/1~ and ~9/3~ equal 3. The next term must be ~9\\times3=27~.",
  "The required change is ~27-26=1~. With that change all three ratios agree.","ordered");
ask("Reject a false arithmetic rule","The terms ~5,-5,5,-5~ repeat. Which classification fits them?",test,start(9,0),"GP only",
  "Keep the signs when comparing differences.","The differences are ~-10,10,-10~. Their sizes agree but their signs differ.",
  "All three quotients are ~-1~. Only a GP fits the four terms.",types);

section("Bridge the first and fifth terms",undefined,11,[17,18,19,21],
  "Positions one and five are four steps apart. In an AP the total change is ~4d~. In a GP the total multiplier is ~r^4~. When ~u_1~ is non-zero and ~u_5/u_1~ is positive, two real ratios of opposite signs fit the endpoints. Check whether the problem specifies positive terms or supplies another clue.",
  ["One pair, three routes","For ~u_1=1~ and ~u_5=16~, an AP has ~4d=15~, giving ~d=15/4~. A GP has ~r^4=16~, so ~r=2~ or ~r=-2~. The GP routes start ~1,2,4~ and ~1,-2,4~. The second term distinguishes them."]);
ask("Count the gaps","An AP has first term 2 and fifth term 32. Find d and then the third term.",gap,start(1,0),[7.5,17],
  "Draw five positions and count the spaces between them.","Four equal steps cover ~32-2=30~. Each step is ~30/4=15/2~.",
  "The middle term is ~2+2(15/2)=17~. It lies halfway between 2 and 32.","ordered");
ask("Complete the positive GP","A GP with all terms positive has ~u_1=1~ and ~u_5=81~. Give the three missing terms in order.",gap,start(2,1),[3,9,27],
  "The overall multiplier is 81, spread across four steps.","The ratio must satisfy ~r^4=81~. The positive solution is 3. A negative ratio would make the second term negative.",
  "Multiply by 3 repeatedly to obtain ~1,3,9,27,81~. The three interior terms are 3, 9 and 27.","ordered");
ask("Keep the second route","The first and fifth terms of a real GP are 3 and 48. Enter all possible values of r.",gap,start(4,2),[-2,2],
  "A fourth power can hide a negative sign.","The equation is ~3r^4=48~, so ~r^4=16~. Both 2 and ~-2~ solve it.",
  "The two routes are ~3,6,12,24,48~ and ~3,-6,12,-24,48~. Both meet the endpoints.");
ask("Use one extra observation","A GP has ~u_1=16~, ~u_5=1~ and ~u_2<0~. Give r, then the second and fourth terms.",gap,start(3,2),[-0.5,-8,-2],
  "Use the sign of the second term to decide between the roots.","The quotient gives ~r^4=1/16~. The sign clue requires ~r=-1/2~.",
  "The route is ~16,-8,4,-2,1~. The second and fourth terms are negative.","ordered");
ask("Decide which clue settles the sign","A real GP starts at 4 and reaches 64 at its fifth term. Which extra facts, each considered separately, would force the ratio to be negative?",gap,start(7,2),"~u_2=-8~|~u_4=-32~",
  "Compare terms at even and odd positions for the two possible ratios.","Here ~r^4=16~, so ~r=2~ or ~r=-2~. Both give ~u_3=16~ and ~u_5=64~.",
  "Only the negative choice gives ~u_2=-8~ and ~u_4=-32~. Either of those facts settles the sign.",
  ["~u_2=-8~","~u_3=16~","~u_4=-32~","~u_5=64~"]);

section("Choose a rule from the situation",undefined,12,[22,23,25,27],
  "Decide what stays fixed at each step. A fixed amount added or removed gives an AP. A fixed percentage of the latest value gives a GP. If two rules fit the same initial pair, predict a third value for each and ask what evidence would decide between them.",
  ["Two forecasts for a collection","A collection grows from 8 to 12 items. Adding 4 each time gives a third count of 16. Multiplying each time by ~12/8=1.5~ gives 18. A statement that four items are added each time selects the first rule."]);
ask("Compare two offers","A reward rises from 10 credits to 15. One plan adds the same number of credits each time. Another multiplies the latest reward by the same ratio. Give the third reward under each plan, in that order.",compare,start(10,1.5),[20,22.5],
  "Calculate the difference and the ratio separately.","The fixed addition is ~15-10=5~, so the first forecast is ~15+5=20~.",
  "The fixed ratio is ~15/10=3/2~. Multiplying gives ~15(3/2)=22.5~ credits.","ordered");
ask("Distinguish two kinds of decrease","A light starts at intensity 16 units and then reads 8. Compare subtracting 8 units each time with halving the latest intensity. Give the third reading for each rule, in order.",compare,start(16,0.5),[0,4],
  "One rule changes the amount by a fixed number. The other uses the latest reading.","Subtracting 8 gives ~8-8=0~ at the third reading.",
  "Halving gives ~8/2=4~. A fourth subtraction would predict a negative intensity, so that rule cannot continue indefinitely for this light.","ordered");
ask("Translate a percentage","A sample has initial mass 14 g. After each stage its mass increases by 50% of the previous mass. Give the common ratio and the mass in grams after two increases.",compare,start(14,1.5),[1.5,31.5],
  "The initial mass is the first term. Include the original 100% in the multiplier.","Each stage multiplies the mass by ~1+0.5=1.5~. The first increase gives ~14\\times1.5=21~ g.",
  "The next increase starts from 21 g. It gives ~21\\times1.5=31.5~ g.","ordered");
ask("Select the geometric situations","Which descriptions specify a geometric progression of positive values?",compare,start(4,2),"Each new length is double the previous length.|Each new payment is 90% of the previous payment.",
  "Decide whether each change uses a fixed amount or a fixed multiplier.","Doubling fixes the multiplier at 2. Paying 90% of the previous payment fixes it at ~0.9~.",
  "Adding two tiles fixes a difference. Adding 10% of the same original deposit each year also fixes an amount, so both of those describe arithmetic change.",
  ["Each new length is double the previous length.","Each row has two more tiles than the previous row.","Each new payment is 90% of the previous payment.","Each year adds 10% of the original positive deposit."]);
ask("Show why a third term matters","A sequence begins ~6,12~. Give its possible third term if it is an AP, then its possible third term if it is a GP.",compare,start(6,2),[18,24],
  "The two observations give one difference and one quotient.","For an AP use ~d=12-6=6~. The next term is ~12+6=18~.",
  "For a GP use ~r=12/6=2~. The next term is ~12\\times2=24~. Both rules fit the given pair.","ordered");
ask("Test a letter in the middle","The first, third and fifth terms of a progression are ~4,t,64~, with ~t>0~. Find t if it is an AP, then find t if it is a GP.",gap,start(7,1),[34,16],
  "Each gap spans two steps. The AP adds the same amount twice, and the GP uses the same two-step multiplier twice.","For an AP both changes are ~2d~. Solve ~t-4=64-t~ to get ~2t=68~, hence ~t=34~.",
  "For a GP both multipliers are ~r^2~. Solve ~t/4=64/t~. Then ~t^2=256~. Since ~t>0~, the middle term is 16.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Read the term positions carefully. Check a proposed rule on every transition. Use the context to decide whether a change is added or multiplied and test all signs allowed by the data.",
  ["Diagnose the first broken step","The list ~12,9,6,4~ begins with two changes of ~-3~. Its last change is ~-2~, so it fails the AP test. The first two ratios are ~3/4~ and ~2/3~, so it also fails the GP test. Changing 4 to 3 restores the AP."]);
ask("Exit · classify the changes","Which classification fits the list ~8,-4,2,-1~?",test,start(6,0),"GP only",
  "Look for a repeated signed multiplier.","The differences are ~-12,6,-3~. These are unequal.",
  "The ratios are all ~-1/2~. Each sign changes and each magnitude halves, so this is a GP only.",types);
ask("Exit · cross four gaps","An AP begins at ~-2~ and has fifth term ~-32~. Give d and then the second term.",gap,start(5,0),[-7.5,-9.5],
  "Subtract the first term from the fifth before dividing.","The total change is ~-32-(-2)=-30~. Four steps give ~d=-30/4=-7.5~.",
  "The second term is ~-2-7.5=-9.5~. Three further steps of ~-7.5~ reach ~-32~.","ordered");
ask("Exit · compare two rules","A sequence begins ~8,4~. Give its fourth term if the change is arithmetic, then its fourth term if the change is geometric. Which prediction stays positive? Use the two numbers as your answer.",compare,start(8,0.5),[-4,1],
  "Find the third term before going to the fourth.","The AP subtracts 4. Its terms are ~8,4,0,-4~.",
  "The GP multiplies by ~1/2~. Its terms are ~8,4,2,1~. Only the geometric prediction stays positive.","ordered");

export const amRecogniseProgressionsDeck=assemble(additionalLessons[44],groups,cards,{model:compare,seed:start(8,1.5)},{
  hook:"A sequence starts with 8 and 12. Can you defend two different predictions for its next term?",
  objective:"Recognise arithmetic and geometric progressions, describe them using a, d and r, and use missing terms or context to distinguish possible rules.",
  success:"I can check every transition, handle zeros and negative ratios, and explain why two endpoints may allow more than one progression.",
  codes:"0606 · 12.3 · Recognising progressions",
  homework:"Classify ~-3,9,-27,81~ and find the next term. An AP starts at 13 and reaches ~-7~ in position five. Find d and the middle term. A GP has ~u_1=-16~ and ~u_5=-1~. Find both real ratios and decide which fits ~u_2>0~.",
  examples,notes:[
    ["First term","The first term is ~u_1=a~. Count steps between positions."],
    ["AP","Check that ~u_{n+1}-u_n=d~ for each pair."],
    ["GP","Check ~u_{n+1}=ru_n~. Divide by ~u_n~ only when it is non-zero."],
    ["Four steps","For positions one and five use ~u_5-a=4d~ or ~u_5=ar^4~."],
    ["Evidence","A fixed amount suggests an AP. A fixed proportion of the previous value suggests a GP."]
  ]
});
