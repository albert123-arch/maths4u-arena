import {advancedLessons} from "./public-advanced-lessons";
import type {P1ApConditionsModel} from "./public-p1-ap-conditions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1ApConditionsModel>();
const gap="p1EqualGaps",roots="p1ParameterRoots",trig="p1AngleMeans",index="p1IndexLinks",sum="p1SumLinks";
const start=(...v:number[])=>[...v,0];


section("Test the gaps in order",undefined,8,[1,3,5],
  "Three numbers a, b, c in the stated order form an arithmetic progression (AP) when ~b-a=c-b~, or equivalently ~2b=a+c~. A constant sequence has common difference zero and is also an AP. For a fourth term, test its gap as well. Rearranging the terms can change the result.",
  ["The middle position matters","The terms ~12,7,2~ form a decreasing AP because ~7-12=2-7=-5~. In the order ~7,12,2~ the gaps are 5 and −10. The same entries no longer form an AP."]);
ask("Move the centre","The numbers ~-4,x,10~ are consecutive terms of an AP in this order. Find x.",
  gap,start(1,1,0),3,"Move the middle dot until both gaps agree.",
  "Twice the middle term is the sum of the outside terms, so ~2x=-4+10=6~.",
  "Thus ~x=3~. The gaps are ~3-(-4)=7~ and ~10-3=7~.");
ask("Keep a downward step","In the AP ~13,x,-3,\\ldots~, give x and then the common difference.",
  gap,start(2,2,0),[5,-8],"Find the middle value before calculating the signed change.",
  "Since ~2x=13-3=10~, the missing term is 5.",
  "The change is ~5-13=-8~. Check that ~5-8=-3~. The ordered pair is 5, −8.","ordered");
ask("Repair the fourth entry","A list begins ~x,2x+1,11,16~. Its first three entries form an AP. Give x and then the number that must replace 16 to continue the AP.",
  gap,start(3,3,0),[3,15],"Find x from the first three terms. Include the fourth dot to test its gap.",
  "We require ~2(2x+1)=x+11~, hence ~3x=9~ and ~x=3~. The first three values are 3, 7 and 11.",
  "The fourth entry must be ~11+4=15~. The proposed 16 would give a last gap of 5.","ordered");
ask("One extra restriction","All four terms ~2,2+x,2+2x,14~ form an AP. Find x.",
  gap,start(2,4,1),4,"The first two changes are already equal for every x. Use the last change too.",
  "Each of the first two jumps is x. After three jumps the fourth term must be ~2+3x~.",
  "Thus ~2+3x=14~, giving ~x=4~. The sequence is 2, 6, 10, 14.");
ask("A whole family of progressions","For real x the ordered terms are ~x+1,2x-3,3x-7~. Select every true statement.",
  gap,start(4,5,0),"Every real x gives an AP.|The AP is constant when x equals 4.|The AP decreases when x is less than 4.",
  "Compute the differences independently. Decide when they are zero or negative.",
  "The first gap is ~(2x-3)-(x+1)=x-4~. The second gap is ~(3x-7)-(2x-3)=x-4~ as well.",
  "They agree for every real x. At 4 the common difference is zero. For ~x<4~ the common difference is negative.",
  ["Every real x gives an AP.","The AP is constant when x equals 4.","Only positive x gives an AP.","The AP decreases when x is less than 4."]);

section("Find candidates and apply restrictions",undefined,10,[6,7,8,10],
  "Write the AP equation before cancelling any factor. Solve it completely. Then put each candidate back into the original terms. A non-constant progression requires ~d\\ne0~. An increasing progression requires ~d>0~. Neither condition is automatic.",
  ["A root lost by division","The triple ~1,1+t,1+t^2~ is arithmetic when ~2+2t=2+t^2~, or ~t(t-2)=0~. At ~t=0~ the terms are all 1. At ~t=2~ they are 1, 3, 5. Dividing by t would lose the constant solution."]);
ask("Keep the zero solution","Find all real x for which ~0,x,x^2-x~ are consecutive terms of an AP.",
  roots,start(1,1,0),[0,3],"Keep every factor when the middle-term condition is rearranged.",
  "We need ~2x=x^2-x~, so ~x^2-3x=x(x-3)=0~.",
  "At zero we get ~0,0,0~. At 3 we get ~0,3,6~. Both sequences are arithmetic.");
ask("Only the increasing branch","For which real x are ~x^2,x+8,8~ consecutive terms of a strictly increasing AP?",
  roots,start(4,2,0),-2,"There are two algebraic candidates. Apply the increasing filter to the original terms.",
  "The equation ~2(x+8)=x^2+8~ gives ~(x-4)(x+2)=0~.",
  "At 4 the terms ~16,12,8~ decrease. At ~-2~ the values ~4,6,8~ increase. Only ~x=-2~ qualifies.");
ask("A constant branch is excluded","The triple ~x+6,2x+3,x^2~ forms a non-constant AP. Find x and then the common difference.",
  roots,start(3,3,1),[0,-3],"A non-constant AP may decrease. Test the difference at each root.",
  "The condition ~2(2x+3)=x+6+x^2~ reduces to ~x(x-3)=0~. The two candidates are 0 and 3.",
  "At 3 all terms equal 9, which is excluded. At 0 the terms are 6, 3, 0, giving ~d=-3~. The pair is ~0,-3~.","ordered");
ask("One repeated solution","For real x the terms ~x^2+4,2x,0~ form an AP. Find its common difference.",
  roots,start(1,4,0),-4,"The graph of the condition touches zero once.",
  "The AP test gives ~x^2-4x+4=(x-2)^2=0~, hence ~x=2~.",
  "The terms are ~8,4,0~. Their common difference is ~4-8=-4~. The repeated root does not give two different progressions.");
ask("No crossing","How many real values of x make ~x^2+2,x,1~ a consecutive AP?",
  roots,start(1,5,0),0,"Complete the square in the difference between the two sides of the AP test.",
  "The condition is ~2x=x^2+3~, which is equivalent to ~(x-1)^2+2=0~.",
  "A real square is non-negative, so the left side is at least 2. There are no real solutions.");

section("Use trigonometric terms",undefined,11,[11,12,14,15],
  "Apply ~2b=a+c~ to the values of the ratios. Use ~\\sin^2\\theta+\\cos^2\\theta=1~ when both squares occur. Keep zero factors, search the entire stated interval and then apply any extra conditions. A sample of angles illustrates the equation but cannot prove all solutions have been found.",
  ["One level, two angles","For ~-1,\\cos\\theta,0~ to form an AP we need ~2\\cos\\theta=-1~. On ~0\\le\\theta<2\\pi~, the solutions are ~2\\pi/3~ and ~4\\pi/3~. Both produce ~-1,-1/2,0~ with difference ~1/2~."]);
ask("A sine in the centre","For ~0^\\circ\\le\\theta<360^\\circ~, the numbers ~0,\\sin\\theta,1~ are in AP. Find every angle in degrees.",
  trig,start(0,1,0),[30,150],"Find the middle term first. Look in both quadrants where sine is positive.",
  "The condition gives ~2\\sin\\theta=1~, so ~\\sin\\theta=1/2~.",
  "The reference angle is 30°. Sine is also positive at ~180^\\circ-30^\\circ=150^\\circ~. Both angles give the same triple.");
ask("An identity for every angle","For which real angles do ~\\cos^2\\theta,1/2,\\sin^2\\theta~ form an AP?",
  trig,start(3,2,0),"Every real angle","Compare the sum of the two outside terms with twice the middle.",
  "The outside terms always add to 1. Twice the middle term is ~2(1/2)=1~ as well.",
  "Thus the AP condition holds for every real angle. A constant triple is allowed when both outside terms equal ~1/2~.",
  ["Only multiples of 90°","Only angles with positive sine","Every real angle","No real angle"]);
ask("Two signs in radians","The terms ~0,\\cos^2\\theta,1~ form an AP on ~0\\le\\theta<2\\pi~. Give every coefficient k in ~\\theta=k\\pi~.",
  trig,start(2,3,1),["1/4","3/4","5/4","7/4"],"Both signs of cosine can square to the required middle term.",
  "The equation ~2\\cos^2\\theta=1~ gives ~\\cos\\theta=\\pm\\sqrt2/2~.",
  "Using the reference angle ~\\pi/4~ in all four quadrants gives the coefficients ~1/4,3/4,5/4,7/4~.");
ask("A constant triple at two angles","Find every angle in degrees on ~0^\\circ\\le\\theta<360^\\circ~ for which ~0,\\sin^2\\theta,\\sin\\theta~ form an AP.",
  trig,start(0,4,0),[0,30,150,180],"Factor the equation. Do not divide by sine before checking when it is zero.",
  "The condition is ~2\\sin^2\\theta=\\sin\\theta~, hence ~\\sin\\theta(2\\sin\\theta-1)=0~.",
  "The zero factor gives 0° and 180° with a constant triple. The other factor gives 30° and 150°. All four are valid.");
ask("The sign of the common difference","The terms ~\\sin\\theta,0,\\cos\\theta~ form an increasing AP. Find the angle in degrees on ~0^\\circ\\le\\theta<360^\\circ~.",
  trig,start(9,6,0),315,"The outside values must be opposite. Which one has to be negative?",
  "We need ~\\sin\\theta=-\\cos\\theta~. Squaring and using the identity gives equal squared values of ~1/2~. Opposite signs leave 135° and 315°.",
  "Increasing order requires ~\\sin\\theta<0<\\cos\\theta~. Only the fourth-quadrant angle 315° has these signs.");

section("Match two term positions",undefined,10,[16,17,19],
  "Let ~u_n~ and ~v_m~ be terms from different APs. Give each its own first term, common difference and index. Translate the index rule before equating the terms. A crossing between consecutive integer positions represents no match there. If two formulae are identical, check whether every permitted position works.",
  ["A shift of two positions","For ~u_n=4+3(n-1)~ and ~v_m=10+(m-1)~, solve ~u_n=v_{n+2}~. The equation is ~3n+1=n+11~, giving ~n=5~. Indeed ~u_5=v_7=16~. The two subscripts are different."]);
ask("Same index, same value","AP A begins ~3,8,13,\\ldots~ and AP B begins ~31,32,33,\\ldots~. Give the common index n at which their terms agree and then the common value.",
  index,start(5,1,0),[8,38],"Write both term rules at position n. Check the intersection is at a whole position.",
  "The terms are ~3+5(n-1)=5n-2~ and ~31+(n-1)=n+30~. Equality gives ~4n=32~.",
  "Hence ~n=8~ and both terms equal 38. The answer in order is 8, 38.","ordered");
ask("Look one term ahead","In A the first term is 30 and the step is ~-2~. In B the first term is 2 and the step is 1. Find n if ~u_n=v_{n+1}~.",
  index,start(6,2,1),10,"Use n jumps from the first term of B to its term at position n plus one.",
  "For A we have ~u_n=30-2(n-1)=32-2n~. For B, ~v_{n+1}=2+n~.",
  "Solving ~32-2n=2+n~ gives ~n=10~. Both ~u_{10}~ and ~v_{11}~ equal 12.");
ask("Read only the odd positions","A has first term 7 and difference 3. B has first term 15 and difference 1. Find n when ~u_n=v_{2n-1}~.",
  index,start(5,3,2),9,"The odd positions in B are two jumps apart.",
  "The term rules become ~u_n=3n+4~ and ~v_{2n-1}=15+(2n-2)=2n+13~.",
  "Equate them to get ~n=9~. Check ~u_9=v_{17}=31~.");
ask("Parallel or identical?","A begins ~2,6,10,\\ldots~ and B begins ~2,4,6,\\ldots~. Which positive indices n satisfy ~u_n=v_{2n-1}~?",
  index,start(4,5,2),"Every positive integer","Compare the formulae after substituting the odd index into B.",
  "For A, ~u_n=2+4(n-1)=4n-2~. For B, ~v_{2n-1}=2+2(2n-2)=4n-2~.",
  "They are identical. Every positive integer works, even though the two original progressions have different steps.",
  ["Only 1","Only odd positive integers","Every positive integer","None"]);
ask("A crossing between terms","A starts at 6 with step 4. B starts at 23 with step 1. How many positive integers n give ~u_n=v_n~?",
  index,start(6,6,0),0,"Use the graph to locate the crossing. Check its exact index before accepting it.",
  "Solving ~4n+2=n+22~ gives ~n=20/3~. This is the only real crossing.",
  "Since ~6<20/3<7~, there is no integer match. At 6 the values are 26 and 28, and at 7 they are 30 and 29.");

section("Match totals with their own lengths",undefined,15,[21,23,25,27],
  "Use ~A_n~ and ~B_m~ for the sums of the first n and m terms. The AP formula uses the length twice, in the outside factor and in the last term. Set up the two totals separately. A question about equal terms need not have the same answer as one about equal totals. All block lengths here are positive integers.",
  ["One meeting for terms, another for sums","Take APs with first terms 2 and 10 and steps 3 and 1. Equality of terms gives ~3n-1=n+9~, so ~n=5~. Equality of totals gives ~n(3n+1)/2=n(n+19)/2~. Since ~n>0~, cancel n to get ~n=9~. Both totals are then 126."]);
ask("Find the total at the meeting","A starts at 4 with step 4. B starts at 16 with step 1. Give the positive integer n with ~A_n=B_n~ and then their common total.",
  sum,start(5,1,0),[9,180],"Use the sum formula for both progressions. An equality of individual terms would be a different condition.",
  "The totals are ~A_n=n(4n+4)/2~ and ~B_n=n(n+31)/2~. Cancelling ~n/2~ gives ~4n+4=n+31~.",
  "Thus ~n=9~ and the total is ~9(40)/2=180~ in each case.","ordered");
ask("Compare the two meetings","Two APs have first terms 4 and 16 and differences 4 and 1 respectively. How many positions later do the running totals agree than the individual terms?",
  sum,start(5,1,0),4,"Find both indices using separate equations.",
  "For terms, ~4n=n+15~ gives ~n=5~. For sums, equality of means gives ~4+4n=16+(n+15)~, so ~n=9~.",
  "The totals agree ~9-5=4~ positions later. Equal current terms alone do not remove the previous difference between the totals.");
ask("A falling AP and a rising AP","A has ~a=26,d=-3~ and B has ~a=6,d=1~. Find the positive integer n for which ~A_n=B_n~.",
  sum,start(8,2,0),11,"A negative common difference is allowed. Keep it inside the sum formula.",
  "Equality of the two sums gives ~n[52-3(n-1)]/2=n[12+(n-1)]/2~.",
  "For positive n this becomes ~55-3n=n+11~, giving ~n=11~. Both totals are ~11(22)/2=121~.");
ask("Double the second length","A has first term 18 and step 4. B has first term 4 and step 2. Find n and then the common sum if ~A_n=B_{2n}~.",
  sum,start(3,3,2),[5,130],"Use twice the length for both appearances of the index in the sum for B.",
  "The sums are ~A_n=n(2n+16)~ and ~B_{2n}=n[8+2(2n-1)]=n(4n+6)~.",
  "Cancel n and solve ~2n+16=4n+6~ to get ~n=5~. Then ~A_5=B_{10}=5(26)=130~.","ordered");
ask("One extra contribution","A is ~4,8,12,\\ldots~ and B is ~6,8,10,\\ldots~. Find the positive integer n for which ~A_n=B_{n+1}~.",
  sum,start(4,4,1),6,"The second sum contains one more term. Look for a shared factor after simplifying.",
  "The sums are ~A_n=2n(n+1)~ and ~B_{n+1}=(n+1)(n+6)~.",
  "The factor ~n+1~ is positive. Cancelling gives ~2n=n+6~, so ~n=6~. Check ~A_6=B_7=84~.");
ask("The first strict lead","A begins ~10,12,14,\\ldots~ and B begins ~1,5,9,\\ldots~. Find the first positive n for which ~B_n>A_n~.",
  sum,start(10,5,0),11,"Find the equality point, then decide when the difference becomes positive.",
  "The totals are ~A_n=n(n+9)~ and ~B_n=n(2n-1)~. Therefore ~B_n-A_n=n(n-10)~.",
  "For positive n the difference is positive exactly when ~n>10~. Equality at 10 fails, so the first lead is at 11.");
ask("A new difference from equal sums","A starts at 3 and adds 6. B starts at 12. Their first seven terms have equal sums. Find the common difference of B.",
  sum,start(7,6,0),3,"With seven terms the mean equals the fourth term in each progression.",
  "The fourth term of A is ~3+3(6)=21~. The seven-term total is ~7(21)=147~.",
  "The fourth term of B must also be 21. Solve ~12+3d=21~ to obtain ~d=3~.");

section("Exit check",undefined,6,[28,29,30],
  "Write the condition in the order given. Keep all algebraic candidates until the restrictions are known. For two progressions name both positions or lengths, and substitute the answer into each original rule.",
  ["A quick order check","For ~4,2x,10~ to be an AP, ~4x=14~ gives ~x=7/2~. In the order ~4,10,2x~ the condition is ~20=4+2x~, giving ~x=8~ instead."]);
ask("An order-sensitive value","The terms ~2x+1,3x,3x+6~ form an AP. Find x.",
  gap,start(2,6,0),7,"Compare the first change with the known last change.",
  "The first change is ~3x-(2x+1)=x-1~. The next change is 6.",
  "Equating the two gives ~x=7~. The values are 15, 21 and 27.");
ask("Check both directions","Find all angles in degrees on ~0^\\circ\\le\\theta<360^\\circ~ for which ~\\cos\\theta,0,1/2~ are consecutive terms of an AP.",
  trig,start(6,5,0),[120,240],"Twice the middle term is zero. Find both angles with the required cosine.",
  "The equation ~\\cos\\theta+1/2=0~ gives ~\\cos\\theta=-1/2~.",
  "The reference angle is 60°. The two solutions are 120° and 240°, giving equal gaps of ~1/2~.");
ask("A fixed gap between totals","AP A starts at 18 with step 4. AP B starts at 4 with step 2. If the sum of the first n terms of A equals the sum of the first n terms of B plus 90, find n.",
  sum,start(4,3,0),5,"Match the lengths before subtracting the two formulae.",
  "The difference of equal-length totals is ~n(2n+16)-n(n+3)=n(n+13)~. Setting this equal to 90 gives ~(n-5)(n+18)=0~.",
  "Only the positive root ~n=5~ qualifies. The totals are 130 and 40, whose difference is 90.");

export const p1ApConditionsDeck=assemble(advancedLessons.find(l=>l.id==="p1ApConditions")!,groups,cards,{model:gap,seed:start(3,3,0)},{
  hook:"The first three points lie on a straight line. Does a proposed fourth point continue the progression? Reveal it and compare the gaps.",
  objective:"Solve arithmetic conditions involving parameters and angles, then link terms and partial sums at distinct indices.",
  success:"I can keep a constant solution when appropriate and check both progressions at the indices the question specifies.",
  codes:"9709 P1 · 1.6 Series · Arithmetic conditions",
  homework:"Find every real x for which ~2,x,x^2-4~ form an AP. On ~0\\le\\theta<2\\pi~, find every angle giving an AP ~1,\\sin^2\\theta,0~. Compare APs ~6,10,14,\\ldots~ and ~18,20,22,\\ldots~. Find the positive equal-length sum index.",
  examples,notes:[
    ["Order","The condition ~2b=a+c~ applies to three consecutive terms in that order. Check each additional gap."],
    ["Filter","Test each root. Exclude ~d=0~ only if the question requires it."],
    ["Angles","Keep zero factors and search the full stated interval."],
    ["Link","Choose n and m separately. Translate any rule for m before solving."],
    ["Check","Distinguish a term from a total. Verify equality at positive integer positions."]
  ]
});
