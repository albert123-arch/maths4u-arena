import {additionalLessons} from "./public-additional-lessons";
import type {AmArithmeticTermsModel} from "./public-am-arithmetic-terms-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmArithmeticTermsModel>();
const count="amCountJumps",rule="amTermRule",find="amFindIndex",pair="amUseTwoTerms",context="amStepPlan";
const start=(...values:number[])=>[...values,0];

section("Count gaps before adding",undefined,8,[1,3,5],
  "Write the first term of an arithmetic progression (AP) as ~u_1=a~ and its common difference as d. The second term is ~a+d~ and the third is ~a+2d~. Moving from position one to position n takes ~n-1~ steps. This gives the rule ~u_n=a+(n-1)d~ for positive integers n.",
  ["Start with the first tile","Take ~a=-2~ and ~d=5~. The positions are 1, 2, 3, 4 and the corresponding terms are ~-2,3,8,13~. The fourth term is ~-2+3(5)=13~. Four additions would take you to the fifth tile."]);
ask("Count the moves","An AP starts at 7 and increases by 4 each step. Enter the number of additions to reach position 6, then the term there.",count,start(7,4,6),[5,27],
  "You have already reached position one before any addition.","There are ~6-1=5~ gaps. Each gap contributes 4.",
  "The total increase is ~5\\times4=20~. The sixth term is ~7+20=27~.","ordered");
ask("Move through zero","An AP starts ~5,2,-1,\\ldots~. Find its eighth term.",count,start(5,-3,8),-16,
  "Subtract the earlier term from the later one to find the signed difference.","The difference is ~2-5=-3~. Reaching position eight needs seven additions of ~-3~.",
  "Hence ~u_8=5+7(-3)=5-21=-16~.");
ask("Identify an extra step","A learner uses ~1+9\\times4~ to find the ninth term of ~1,5,9,\\ldots~. Which position did the calculation actually reach?",count,start(1,4,9),10,
  "Starting at 1 counts as the first position.","The expression adds 4 nine times. Nine gaps connect ten positions.",
  "It gives ~u_{10}=37~. The ninth term needs eight gaps and is ~1+8(4)=33~.");
ask("Track a rising progression","For ~a=-7~ and ~d=3~, give ~u_2~, ~u_4~ and ~u_6~, in order.",count,start(-7,3,6),[-4,2,8],
  "Use one, three and five additions.","The second term is ~-7+3=-4~. The fourth is ~-7+3(3)=2~.",
  "The sixth is ~-7+5(3)=8~. The three requested values differ by 6 since they are two positions apart.","ordered");
ask("Match a position to a formula","Which two identities hold for every AP with first term a and common difference d?",count,start(2,3,7),"~u_7=a+6d~|~u_7-u_3=4d~",
  "Count gaps from the beginning and between the two stated positions.","Seven positions have six gaps. Thus ~u_7=a+6d~. Similarly ~u_3=a+2d~.",
  "Subtracting gives ~u_7-u_3=4d~. Position one is a and position eight is ~a+7d~.",
  ["~u_7=a+6d~","~u_7=a+7d~","~u_7-u_3=4d~","~u_1=a+d~"]);

section("Use and rearrange the term rule",undefined,10,[6,7,8,10],
  "The same rule can be written as ~u_n=a+(n-1)d=dn+(a-d)~. The coefficient of n gives the step size. To recover the first term from an expanded rule, substitute ~n=1~. Use brackets around a negative difference.",
  ["Two forms of the same rule","The AP with ~a=9~ and ~d=-3~ has ~u_n=9-3(n-1)=12-3n~. At position one the result is 9. At position ten it is ~12-30=-18~. The constant 12 would belong to position zero if we extended the rule backwards."]);
ask("Jump to a distant term","An AP begins ~-3,1,5,\\ldots~. Find ~u_{15}~ without listing every term.",rule,start(-3,4,15),53,
  "Use the first term and fourteen changes.","The common difference is ~1-(-3)=4~. The term rule is ~u_n=-3+4(n-1)~.",
  "At position 15 this gives ~-3+14\\times4=-3+56=53~.");
ask("Use a fractional decrease","An AP has ~u_1=8~ and ~d=-3/2~. Find ~u_{12}~.",rule,start(8,-1.5,12),-8.5,
  "Multiply the fraction by eleven before adding the first term.","The change over eleven steps is ~11(-3/2)=-33/2~.",
  "So ~u_{12}=8-33/2=(16-33)/2=-17/2~. The negative value agrees with a decrease greater than 8.");
ask("Read an expanded rule","The general term is ~u_n=3n-5~. Enter the first term, the common difference and the tenth term.",rule,start(-2,3,10),[-2,3,25],
  "Evaluate at positions one and two before using the coefficient of n.","At ~n=1~ the result is ~3-5=-2~. At ~n=2~ it is 1, a step of 3.",
  "Every unit increase in n adds 3. At position ten, ~u_{10}=30-5=25~.","ordered");
ask("Choose equivalent forms","An AP starts ~7,5,3,\\ldots~. Select all expressions for its nth term.",rule,start(7,-2,8),"~7-2(n-1)~|~9-2n~",
  "Check the first value and the signed change.","The first term is 7 and the difference is ~-2~. Therefore ~u_n=7-2(n-1)~.",
  "Expanding gives ~7-2n+2=9-2n~. Both expressions start at 7 and decrease by 2.",
  ["~7-2n~","~7-2(n-1)~","~9-2n~","~7+2(n-1)~"]);
ask("Reverse the journey","The ninth term of an AP is 26 and ~d=2.5~. Find its first term.",rule,start(6,2.5,9),6,
  "Undo eight changes of 2.5.","The ninth-term equation is ~26=a+8(2.5)~. The change since position one is 20.",
  "Subtract 20 to obtain ~a=6~. Checking forwards gives ~6+20=26~.");
ask("Remove the unknown start","In an AP, ~u_{16}-u_6=-25~. Find d.",rule,start(8,-2.5,16),-2.5,
  "Subtract the two term formulas. The first term cancels.","The difference is ~(a+15d)-(a+5d)=10d~.",
  "Thus ~10d=-25~ and ~d=-5/2~. No value of a is needed.");

section("Decide whether a target occurs",undefined,10,[12,13,16],
  "For a target value T, solve ~T=a+(n-1)d~. If ~d\\ne0~, then ~n=1+(T-a)/d~. A term must have a positive integer position. If ~d=0~ every term is a, so test the target directly without dividing.",
  ["A target between terms","Does 25 occur in ~2,6,10,\\ldots~? Solving ~25=2+4(n-1)~ gives ~n=1+23/4=6.75~. The sixth term is 22 and the seventh is 26. No term equals 25."]);
ask("Recover the position","At which position does 40 occur in the AP ~4,7,10,\\ldots~?",find,start(1,0),13,
  "Find the number of steps first. Convert steps to a position.","Solve ~40=4+3(n-1)~. Subtracting 4 and dividing by 3 gives ~n-1=12~.",
  "The position is ~n=13~. Check ~4+12(3)=40~.");
ask("Explain a missing target","The AP starts ~7,11,15,\\ldots~. Which two consecutive terms lie on either side of 42? Enter the smaller, then the larger.",find,start(2,0),[39,43],
  "Solve for the proposed position and locate the integers on either side.","The equation gives ~n=1+35/4=9.75~. Use positions 9 and 10.",
  "The terms are ~7+8(4)=39~ and ~7+9(4)=43~. Neither equals 42, so rounding the position cannot produce a match.","ordered");
ask("Find a negative target","The AP ~18,15,12,\\ldots~ continues with the same difference. At what position does ~-12~ occur?",find,start(3,0),11,
  "The change and the difference are both negative.","Solve ~-12=18-3(n-1)~. The change is ~-30~, so ~n-1=10~.",
  "Hence ~n=11~. The check is ~18-3(10)=-12~.");
ask("Reject position zero","An AP begins ~12,16,20,\\ldots~. Solving for the value 8 gives ~n=0~. What does that mean?",find,start(4,0),"The value would occur one step before the first term.",
  "The indexing starts at one.","The equation ~8=12+4(n-1)~ gives ~n-1=-1~ and ~n=0~.",
  "Moving back one step from 12 gives 8. The given progression starts at 12, so 8 is absent.",
  ["The value is the first term.","The value would occur one step before the first term.","The value is the common difference.","Every term equals 8."]);
ask("Handle a zero difference","For the AP ~6,6,6,\\ldots~, which two statements are true?",find,start(5,0),"Every positive integer position gives 6.|The target 7 never occurs.",
  "Substitute zero for d in the original term rule.","The formula becomes ~u_n=6+(n-1)0=6~ for every positive integer n.",
  "Every position therefore gives 6 and none gives 7. Dividing by zero to solve for n is invalid.",
  ["Only position one gives 6.","Every positive integer position gives 6.","The target 7 never occurs.","Divide the change by zero to find n."]);

section("Use two known terms",undefined,12,[17,18,19,21],
  "Given ~u_i~ and ~u_j~ for ~j>i~, subtract the two equations to get ~u_j-u_i=(j-i)d~. Divide by the number of gaps, then step back to position one using ~a=u_i-(i-1)d~. Check your rule against both observations.",
  ["The start is missing","Given ~u_4=18~ and ~u_{10}=42~, write ~a+3d=18~ and ~a+9d=42~. Subtracting gives ~6d=24~, so ~d=4~ and ~a=18-12=6~. The checks are ~6+3(4)=18~ and ~6+9(4)=42~."]);
ask("Recover both parameters","An AP has ~u_3=11~ and ~u_8=31~. Enter d, then a.",pair,start(1,1),[4,3],
  "The increase of 20 takes five steps.","Subtract ~a+2d=11~ from ~a+7d=31~. This leaves ~5d=20~, so ~d=4~.",
  "The third term is two steps after the first. Hence ~a=11-2(4)=3~.","ordered");
ask("Read a decreasing pair","An AP has ~u_4=24~ and ~u_{10}=6~. Give d, a and ~u_{12}~, in that order.",pair,start(2,12),[-3,33,0],
  "Use the same subtraction order for values and positions.","The difference is ~(6-24)/(10-4)=-3~. From the fourth term, ~a=24-3(-3)=33~.",
  "Now ~u_{12}=33+11(-3)=0~. This is also two steps of ~-3~ after 6.","ordered");
ask("Interpolate with a fraction","In an AP, ~u_5=7~ and ~u_{13}=19~. Give d and the ninth term.",pair,start(3,9),[1.5,13],
  "Count eight gaps. Position nine lies halfway between the two known positions.","The common difference is ~(19-7)/8=3/2~.",
  "From position five, move four steps to obtain ~u_9=7+4(3/2)=13~. The average of 7 and 19 confirms the result.","ordered");
ask("Find the missing start below zero","An AP satisfies ~u_3=-7~ and ~u_9=11~. Find its first term.",pair,start(5,1),-13,
  "The total change is the later value minus a negative value.","The common difference is ~(11-(-7))/(9-3)=18/6=3~.",
  "Step back twice from the third term to obtain ~a=-7-2(3)=-13~. Check ~-13+8(3)=11~.");
ask("Combine two clues","In an AP, ~u_2+u_7=24~ and ~u_7-u_2=10~. Enter ~u_2~, ~u_7~, d and a.",pair,start(4,1),[7,17,2,5],
  "Add the equations to eliminate the second term. Only then use the gap between positions.","Adding gives ~2u_7=34~, so ~u_7=17~ and ~u_2=24-17=7~.",
  "The five gaps give ~d=(17-7)/5=2~. Therefore ~a=7-2=5~. Substitution gives both the required sum and difference.","ordered");

section("Choose the right position in a model",undefined,13,[22,23,25,27],
  "Decide which measurement is the first term and count the intervals after it. State what one term measures. If a model describes a fixed number of positions, check the proposed position against that limit. A formula can return a number outside the range where the model applies.",
  ["Initial reading or first change?","A tank contains 96 litres at reading one. The amount falls by 7 litres between consecutive readings. Reading six follows five changes, so it records ~96-5(7)=61~ litres. Six full changes would take us to reading seven."]);
ask("Seats in one row","A hall has 12 rows. The first row contains 18 seats and each following row has 3 more than the row in front. How many seats are in row 10?",context,start(1,10),45,
  "The question asks for the size of one row.","The tenth row is nine increases after the first. Thus ~u_{10}=18+9(3)~.",
  "There are 45 seats in row 10. The position lies within the 12 rows of the hall.");
ask("Number the observations","A tank starts with 96 litres at reading one. Each later reading shows 7 litres less. The record ends at reading 14. At which reading is the amount 33 litres?",context,start(2,10),10,
  "Divide the total decrease by the decrease per interval.","The amount falls by ~96-33=63~ litres. That is ~63/7=9~ intervals.",
  "Starting at reading one gives reading ten. The check is ~96-9(7)=33~ litres.");
ask("A one-off charge","The first hour of hire costs 5 credits. Each extra whole hour adds 2.5 credits to the quoted charge. For up to 16 hours, the total quote is an AP indexed by the number of whole hours. Find the quote for 9 hours.",context,start(3,9),25,
  "One hour is already included in the first quote.","There are ~9-1=8~ extra hours. The added cost is ~8(2.5)=20~ credits.",
  "The ninth quote is ~5+20=25~ credits. The quotes describe alternative hire lengths, so they are not added together.");
ask("First session above a limit","A training plan has 15 sessions. Session one lasts 10 minutes. Each new session lasts 4 minutes longer. Enter the first session number with a duration strictly greater than 40 minutes, then its duration.",context,start(4,9),[9,42],
  "Solve the inequality, then check the preceding session.","From ~10+4(n-1)>40~ we get ~n-1>7.5~, hence ~n>8.5~. The first integer is 9.",
  "Session nine lasts ~10+8(4)=42~ minutes. Session eight lasts 38 minutes, so nine is the first to exceed 40.","ordered");
ask("Reject an impossible prediction","A roll has 48 metres of tape at reading one. Four metres are cut between readings until none remains. Which is the last valid reading and why?",context,start(5,13),"Reading 13, when the remaining length is zero.",
  "The first reading is taken before any cut.","The roll allows ~48/4=12~ cuts. Twelve changes after reading one give reading 13.",
  "The formula gives ~48-12(4)=0~ at reading 13. Reading 14 would predict a negative length and lies outside the model.",
  ["Reading 12, when 12 cuts have been made.","Reading 13, when the remaining length is zero.","Reading 14, when the remaining length is negative.","There is no final reading."]);
ask("Compare two seating designs","Two halls each have 12 rows. Hall A starts with 18 seats and adds 3 per row. Hall B starts with 30 and adds 1 per row. Give the row number at which their row sizes agree and the number of seats in that row of each hall.",context,start(1,7),[7,36],
  "Build an expression for the same row number in both halls.","Equate the terms to get ~18+3(n-1)=30+(n-1)~. Then ~2(n-1)=12~ and ~n=7~.",
  "Hall A has ~18+6(3)=36~ seats there. Hall B has ~30+6=36~ seats. Row 7 exists in both halls.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether the unknown is a term, a position or a parameter. Use the difference in positions to count steps. Verify both observed terms after solving, and reject positions outside the allowed domain.",
  ["Check a reconstructed pair","If ~u_2=6~ and ~u_8=30~, then ~6d=24~ gives ~d=4~. The start is ~a=2~. To check for a term equal to 20, solve ~2+4(n-1)=20~. The result ~n=5.5~ is not a position in the AP."]);
ask("Exit · evaluate a signed rule","For an AP with ~a=-6~ and ~d=3.5~, give the number of steps from the first term to ~u_{14}~, then give ~u_{14}~.",rule,start(-6,3.5,14),[13,39.5],
  "Use position minus one as the multiplier of d.","There are 13 steps. The change is ~13(3.5)=45.5~.",
  "The fourteenth term is ~-6+45.5=39.5~.","ordered");
ask("Exit · check the boundary","The AP begins ~31,27,23,\\ldots~. Give the position of its first negative term and the value of that term.",find,start(8,0),[9,-1],
  "Locate the real solution for a zero term. Then test the integers on either side.","The equation ~31-4(n-1)=0~ gives ~n=8.75~. The eighth term is ~31-28=3~.",
  "The ninth term is ~31-32=-1~. Since the terms decrease, this is the first negative term.","ordered");
ask("Exit · reconstruct and predict","An AP has ~u_5=19~ and ~u_{11}=37~. Give d, a and ~u_{18}~.",pair,start(8,18),[3,7,58],
  "Start by finding the six-step change.","The difference is ~(37-19)/(11-5)=3~. The first term is ~19-4(3)=7~.",
  "Therefore ~u_{18}=7+17(3)=58~. A second route gives ~37+7(3)=58~ from position eleven.","ordered");

export const amArithmeticTermsDeck=assemble(additionalLessons[45],groups,cards,{model:count,seed:start(-2,5,4)},{
  hook:"If a staircase has ten marked positions, how many moves take you from the first to the last?",
  objective:"Use the arithmetic term rule to find terms, recover missing parameters and test whether a specified value occurs.",
  success:"I can count the gaps between observations, check an index is valid and interpret my result in context.",
  codes:"0606 · 12.4 · Arithmetic terms",
  homework:"An AP has ~u_4=22~ and ~u_{10}=4~. Find d, a and ~u_{17}~. Decide whether ~-20~ and ~-21~ occur. A second AP begins ~2.5,4,5.5,\\ldots~. Find the first term above 30 and state its position.",
  examples,notes:[
    ["Term rule","For a positive integer n, ~u_n=a+(n-1)d~."],
    ["Expanded form","In ~u_n=dn+(a-d)~, substitute 1 for n to get the first term."],
    ["Two observations","For ~j>i~, use ~d=(u_j-u_i)/(j-i)~."],
    ["Position","If ~d\\ne0~, test ~n=1+(T-a)/d~. Never round a position when checking an exact target."],
    ["Model","Identify the first measurement, the step, the units and the valid range."]
  ]
});
