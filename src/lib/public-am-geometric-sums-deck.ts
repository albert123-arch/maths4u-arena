import {additionalLessons} from "./public-additional-lessons";
import type {AmGeometricSumsModel} from "./public-am-geometric-sums-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmGeometricSumsModel>();
const shift="amShiftSeries",signs="amSumSigns",find="amSumLength",pair="amTermSumGP",story="amGrowingTotals";
const start=(...values:number[])=>[...values,0];

section("Line up a multiplied copy",undefined,8,[1,3,5],
  "Let ~S_n~ be the sum of the first n terms of a geometric progression (GP) with first term a and ratio r. Write the sum once, then multiply a copy by r. The copy starts at ~ar~ and ends at ~ar^n~. Subtracting the copy cancels the middle entries, leaving ~(1-r)S_n=a-ar^n~.",
  ["Leave two entries","For ~3+6+12+24~, write ~S_4=3+6+12+24~ and ~2S_4=6+12+24+48~. Subtract the second row from the first. Then ~-S_4=3-48=-45~, so ~S_4=45~. The extra 48 is one term beyond the original row."]);
ask("Read the two outside entries","For ~S_4=2+6+18+54~, multiply a copy by 3. Give the last entry of that copy, then the original sum.",shift,start(2,3,4),[162,80],
  "The extra entry is three times the last term in the original sum.","The copy is ~6+18+54+162~. In ~S_4-3S_4~, the entries 6, 18 and 54 cancel.",
  "This leaves ~-2S_4=2-162=-160~, so ~S_4=80~.","ordered");
ask("Distinguish the last term and the extra term","A GP starts at 5 and doubles each time. Give the fourth term, the next term and the sum of the first four terms.",shift,start(5,2,4),[40,80,75],
  "The fourth term uses three multiplications. The shifted copy uses one more.","The fourth term is ~5(2^3)=40~. The next is ~5(2^4)=80~.",
  "The shifted sum gives ~2S_4-S_4=80-5=75~. Check ~5+10+20+40=75~.","ordered");
ask("Subtract a negative multiple","Let ~S_4=3-6+12-24~. Give the coefficient of ~S_4~ in ~S_4-(-2S_4)~, then give ~S_4~.",shift,start(3,-2,4),[3,-15],
  "Subtracting a negative multiple adds the corresponding positive multiple.","The copy is ~-6+12-24+48~. Subtracting it gives ~3S_4=3-48=-45~.",
  "Hence the coefficient is 3 and ~S_4=-45/3=-15~.","ordered");
ask("Keep the first sign","A GP has ~a=-3~ and ~r=2~. Give the sum of its first five terms.",shift,start(-3,2,5),-93,
  "The extra term also has a negative sign.","The original row ends with ~-48~. Its doubled copy ends with ~-96~.",
  "Then ~S_5-2S_5=-3-(-96)=93~. Thus ~S_5=-93~.");
ask("When cancellation cannot give the total","The series is ~4+4+4+4+4~. Choose both true statements.",shift,start(4,1,5),"Subtraction gives ~0=0~.|The sum is 20.",
  "The common ratio is one. Compare the two copies.","Multiplying by 1 leaves the row unchanged. Subtracting the two sums gives ~0=0~, which cannot determine the total.",
  "Add five equal terms directly to get ~S_5=5(4)=20~. Dividing by ~1-r~ would mean dividing by zero.",
  ["Subtraction gives ~0=0~.","The sum is 20.","The sum must be zero.","We can divide by ~1-r~."]);

section("Choose the signs together",undefined,10,[6,7,8,10],
  "For ~r\\ne1~, divide by ~1-r~ to get ~S_n=a(1-r^n)/(1-r)~. Multiplying the numerator and denominator by ~-1~ gives ~S_n=a(r^n-1)/(r-1)~. Either form works. For ~r=1~, use ~S_n=na~. Use the exponent n for the sum and ~n-1~ for its final term.",
  ["Compare both versions","For ~a=8~, ~r=1.5~ and four terms, use ~1.5^4=5.0625~. The sum is ~8(5.0625-1)/0.5=65~. Reversing both differences gives ~8(1-5.0625)/(-0.5)=65~. Check by adding ~8+12+18+27~."]);
ask("A growing sum","A GP begins ~3,6,12,\\ldots~. Find the sum of its first eight terms.",signs,start(1,8,1),765,
  "Choose the form with the positive denominator ~r-1~.","Here ~a=3~ and ~r=2~. The eight-term formula uses ~2^8=256~.",
  "Thus ~S_8=3(256-1)/(2-1)=765~.");
ask("A total just below 128","Add the first seven terms of ~64,32,16,\\ldots~.",signs,start(2,7,0),127,
  "Use the fraction ~1/2~ and keep the exponent 7.","The sum is ~64(1-(1/2)^7)/(1-1/2)~. The power is ~1/128~.",
  "This simplifies to ~128(127/128)=127~. The seven terms run from 64 down to 1.");
ask("A negative ratio with an odd count","A geometric series has ~a=2~, ~r=-3~ and five terms. Find its sum.",signs,start(3,5,0),122,
  "Place brackets around the negative ratio before taking the fifth power.","The power is ~(-3)^5=-243~. The denominator is ~1-(-3)=4~.",
  "Hence ~S_5=2(1+243)/4=122~. Direct addition gives ~2-6+18-54+162=122~.");
ask("Pair alternating terms","The GP is ~6,-6,6,-6,\\ldots~. Give ~S_7~ and ~S_8~.",signs,start(4,7,0),[6,0],
  "Consider a pair of neighbouring terms.","Each complete pair sums to 0. There are three pairs and one extra 6 in the first seven terms.",
  "Thus ~S_7=6~. The eighth term is ~-6~, so ~S_8=0~.","ordered");
ask("Handle two negative signs","A geometric progression starts ~-8,4,-2,\\ldots~. Find ~S_5~ exactly.",signs,start(5,5,0),-5.5,
  "First find the signed ratio from the first two terms.","The common ratio is ~4/(-8)=-1/2~. The fifth power is ~-1/32~.",
  "Then ~S_5=-8(1+1/32)/(1+1/2)=-11/2~. The five terms sum to ~-8+4-2+1-1/2~.");
ask("A single contribution","A sequence starts at 12 and each term after the first is the previous value multiplied by zero. Which two statements hold?",signs,start(6,7,0),"The seventh term is zero.|Every positive number of terms gives the same sum.",
  "Write the first three terms before choosing a formula.","The sequence begins ~12,0,0~ and all further terms are zero.",
  "For every positive integer n, ~S_n=12(1-0^n)/(1-0)=12~. A term and a running total can differ.",
  ["The seventh term is zero.","Every positive number of terms gives the same sum.","The seventh sum is zero.","The multiplier is one."]);

section("How many terms?",undefined,10,[12,14,16],
  "If the sum is known, isolate ~r^n~ and check whether it gives a positive integer n. For a threshold, inspect neighbouring totals. With alternating signs you may need more than one answer. In the experiment, each dot represents a sum from the start.",
  ["Match a power","The first n terms of ~3,6,12,\\ldots~ total 93. Solve ~3(2^n-1)=93~. Then ~2^n=32~ so ~n=5~. Direct addition gives ~3+6+12+24+48=93~."]);
ask("Find the count for an exact total","The GP ~5,10,20,\\ldots~ has first n terms with total 315. Find n.",find,start(1,4),6,
  "Undo the factor 5, then add 1.","Use ~5(2^n-1)=315~. This gives ~2^n-1=63~.",
  "Hence ~2^n=64=2^6~ and ~n=6~.");
ask("Recover the missing exponent","The first n terms of ~64,32,16,\\ldots~ total 124. Find n.",find,start(2,3),5,
  "Simplify the denominator before isolating the power.","From ~128(1-(1/2)^n)=124~ we get ~(1/2)^n=1-124/128=1/32~.",
  "Since ~1/32=(1/2)^5~, the sum uses five terms.");
ask("An unreachable exact total","A GP begins ~7,21,63,\\ldots~. Give the consecutive running totals just below and just above 500, in that order.",find,start(3,3),[280,847],
  "All contributions are positive, so there is only one crossing.","The fourth sum is ~7(3^4-1)/2=280~. The fifth term is ~7(3^4)=567~.",
  "Thus ~S_5=280+567=847~. No whole number of terms gives exactly 500.","ordered");
ask("More than one matching count","For ~4,-4,4,-4,\\ldots~, give all values of n between 1 and 8 inclusive for which ~S_n=4~. Use increasing order.",find,start(4,2),[1,3,5,7],
  "Think about the totals for odd and even counts.","Every pair sums to zero. Each odd count leaves an extra 4.",
  "The matching counts are therefore 1, 3, 5 and 7.","ordered");
ask("Reach at least 200","A geometric series has first term 10 and ratio ~3/2~. Give the smallest n for which ~S_n\\ge200~ and the exact sum then.",find,start(5,4),[6,207.8125],
  "Rearrange the inequality and compare two consecutive powers of 1.5.","Since ~S_n=20[(1.5)^n-1]~, we need ~(1.5)^n\\ge11~. The fifth power is 7.59375 and the sixth is 11.390625.",
  "The sum increases, so the first count is 6. Then ~S_6=20(11.390625-1)=207.8125~.","ordered");

section("One term and one sum",undefined,13,[17,18,19,20],
  "Call the first three GP terms ~a,b,c~. Here b is given and non-zero. One partner uses the total to find ~a+c=S_3-b~. The other uses the GP condition ~ac=b^2~. Substitute for c to make a quadratic in a. Find every real first term, then use ~r=b/a~ and test the original clues.",
  ["Exchange the outer terms","Given ~b=8~ and ~S_3=28~, the outer terms sum to 20 and multiply to 64. From ~a(20-a)=64~ obtain ~(a-4)(a-16)=0~. The triples ~4,8,16~ and ~16,8,4~ both work. The possible ratios are 2 and ~1/2~."]);
ask("Two possible progressions","A GP has ~u_2=6~ and ~S_3=21~. Give the smaller first term and its ratio, then the larger first term and its ratio.",pair,start(1,5),[3,2,12,.5],
  "The outer terms have a known sum and a known product.","Since ~a+c=15~ and ~ac=36~, solve ~a(15-a)=36~. This gives ~(a-3)(a-12)=0~.",
  "The first terms are 3 and 12. The ratios are ~6/3=2~ and ~6/12=1/2~ respectively. Both triples sum to 21.","ordered");
ask("A negative middle term","A GP has second term ~-4~ and first three terms with sum 6. Give the smaller possible first term and its ratio, then the larger first term and its ratio.",pair,start(2,4),[2,-2,8,-.5],
  "Subtract the signed middle term from 6.","The outer sum is ~6-(-4)=10~ and the outer product is ~(-4)^2=16~. Thus ~a^2-10a+16=0~.",
  "The roots are 2 and 8. The terms ~2,-4,8~ have ratio ~-2~ and ~8,-4,2~ have ratio ~-1/2~.","ordered");
ask("A repeated solution","For a GP, ~u_2=5~ and ~S_3=15~. Give its first term, common ratio and the sum of its first nine terms.",pair,start(3,2),[5,1,45],
  "The quadratic may have just one distinct root.","Here ~a+c=10~ and ~ac=25~. Hence ~a^2-10a+25=(a-5)^2=0~.",
  "The first term is 5 and the ratio is 1. Add nine equal terms to get ~S_9=45~.","ordered");
ask("Inconsistent clues","A real GP is claimed to have second term 8 and first three terms with sum 20. Which two statements are true?",pair,start(4,6),"The outer terms must multiply to 64.|There is no real solution.",
  "Check the discriminant of the quadratic for the first term.","The outer sum is ~20-8=12~. The outer product is ~8^2=64~. So ~a^2-12a+64=0~.",
  "The discriminant is ~144-256=-112~. There is no real first term and hence no real GP with both clues.",
  ["The outer terms must multiply to 64.","There is no real solution.","The outer terms must add to 20.","A ratio of one works."]);
ask("Use the sign restriction","The second term of a GP is 4, the first three terms total ~-6~ and ~|r|<1~. Give the first term and r.",pair,start(5,-4),[-8,-.5],
  "Find both possible first terms before applying the restriction.","We have ~a+c=-10~ and ~ac=16~, hence ~(a+8)(a+2)=0~. With ~a=-2~, the ratio is ~4/(-2)=-2~.",
  "With ~a=-8~, the ratio is ~-1/2~. Only this has magnitude below 1. Check ~-8+4-2=-6~.","ordered");

section("Decide what to add",undefined,12,[22,24,25,27],
  "Define one contribution and count how often it occurs. A path may include an initial drop and repeated up-and-down distances. To compare an arithmetic progression (AP) and a GP, use the same number of contributions. The model labels the AP total ~A_n~ and the GP total ~S_n~.",
  ["An order in batches","The first batch has 5 tiles. Each later batch has twice the previous count. The first four batches total ~5(2^4-1)=75~ tiles. The fourth batch alone has ~5(2^3)=40~ tiles. The order needs the sum."]);
ask("Minutes across sessions","A training session lasts 16 minutes. Each of the next three sessions lasts 50% longer than the previous one. Give the fourth duration and the total duration in minutes.",story,start(1,4),[54,130],
  "The multiplier is 1.5. Use three changes for the last session and four contributions for the total.","The fourth duration is ~16(1.5)^3=54~. The four durations are 16, 24, 36 and 54 minutes.",
  "Hence the total is ~16[(1.5)^4-1]/0.5=130~ minutes.","ordered");
ask("Lay the strips end to end","The first strip is 128 cm long and each next strip is half as long as the previous one. How many cm do five strips cover without overlap?",story,start(2,5),248,
  "Add all five lengths.","Here ~a=128~ and ~r=1/2~. The fifth strip is 8 cm long.",
  "The total length is ~128[1-(1/2)^5]/(1-1/2)=248~ cm.");
ask("Count each rebound twice","A ball falls 16 m to the ground. Each rebound reaches half the previous height. Find the total vertical distance in metres from release until the ball returns to the ground after its third rebound.",story,start(3,3),44,
  "The first fall is counted once. A complete rebound goes up and back down.","The three rebound heights are 8, 4 and 2 metres, totalling ~S_3=8(1-0.5^3)/0.5=14~ metres.",
  "The total vertical distance is ~16+2S_3=16+28=44~ metres.");
ask("An equal total","Two players receive tokens in six rounds. Player A receives ~3,6,9,\\ldots~ in an AP and player B receives ~2,4,8,\\ldots~ in a GP. Give the first round when their running totals are equal and that total.",story,start(4,2),[4,30],
  "Compare the totals at the end of each round, starting at round one.","The AP totals start ~3,9,18,30~. The GP totals start ~2,6,14,30~.",
  "Both players first have 30 tokens after round four. Their fourth awards differ, since 12 and 16 are the new contributions.","ordered");
ask("When does the lead change?","An arithmetic award starts at 3 tokens and rises by 3 per round. A second award starts at 2 tokens and doubles. Over six rounds, give the first round when the geometric total leads and its lead in tokens.",story,start(4,3),[5,17],
  "Use the first four rounds to check that no earlier lead has occurred.","The totals for the first four rounds are ~3,9,18,30~ and ~2,6,14,30~ respectively. The GP has yet to lead.",
  "At round five, ~S_5=2(2^5-1)=62~ and ~A_5=5(3+15)/2=45~. The lead is ~62-45=17~ tokens.","ordered");
ask("Compare only the final three stages","Pattern A uses ~4,8,12,\\ldots~ tiles per stage in an AP. Pattern B uses ~4,8,16,\\ldots~ in a GP. Across stages four to six inclusive, how many more tiles does B use than A?",story,start(5,6),164,
  "Subtract the first three stages from the first six in each pattern.","For B, ~S_6-S_3=4(2^6-1)-4(2^3-1)=252-28=224~.",
  "For A, the three stages use ~16+20+24=60~ tiles. So B uses ~224-60=164~ extra tiles.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Check the power in the sum formula, test whether a count is a positive integer and list every ratio that satisfies the clues.",
  ["A fractional option","A GP has ~u_2=3~ and ~S_3=13~. The outer terms have sum 10 and product 9. They are 1 and 9. In the order ~1,3,9~ the ratio is 3. Reversing gives ~9,3,1~ with ratio ~1/3~."]);
ask("Exit · a signed total","The first term is 4 and the ratio is ~-2~. Find the sum of the first six terms.",signs,start(7,6,0),-84,
  "Use the even power of the signed multiplier.","Since ~(-2)^6=64~, we have ~S_6=4(1-64)/(1+2)~.",
  "This equals ~4(-63)/3=-84~. The large negative sixth term is consistent with the sign.");
ask("Exit · missing count","The GP ~9,18,36,\\ldots~ has a running total of 279 after n terms. Find n.",find,start(6,3),5,
  "Write the sum as a multiple of ~2^n-1~.","The equation ~9(2^n-1)=279~ gives ~2^n-1=31~.",
  "Therefore ~2^n=32~ and ~n=5~.");
ask("Exit · two signed ratios","A GP has ~u_2=-6~ and ~S_3=9~. Give the smaller first term and its ratio, followed by the larger first term and its ratio.",pair,start(8,5),[3,-2,12,-.5],
  "The sum of the outer terms is greater than the sum of all three.","The outer sum is ~9-(-6)=15~ and the product is 36. The quadratic ~a^2-15a+36=0~ has roots 3 and 12.",
  "The triple ~3,-6,12~ has ratio ~-2~. The triple ~12,-6,3~ has ratio ~-1/2~.","ordered");

export const amGeometricSumsDeck=assemble(additionalLessons[48],groups,cards,{model:shift,seed:start(3,2,4)},{
  hook:"What disappears if you subtract a multiplied copy of a geometric series from the original?",
  objective:"Choose and use a finite geometric sum formula, find a missing count and recover possible progressions from a term and a sum.",
  success:"I can explain the extra power, check exceptional ratios and distinguish a single contribution from a total.",
  codes:"0606 · 12.4 · Finite geometric sums",
  homework:"Find ~S_6~ for ~a=48~ and ~r=-1/2~. For a second GP, ~u_2=10~ and ~S_3=35~. Find every first term and ratio. A ball drops 24 m and rebounds to one third of its previous height. Find its total vertical travel through four complete rebounds.",
  examples,notes:[
    ["Shift a copy","Subtract to leave ~(1-r)S_n=a-ar^n~."],
    ["Finite sum","For ~r\\ne1~, use ~S_n=a(1-r^n)/(1-r)=a(r^n-1)/(r-1)~."],
    ["Constant terms","For ~r=1~, use ~S_n=na~."],
    ["Count","An exact count must be a positive integer. Check neighbouring totals for a threshold."],
    ["Three terms","If ~b\\ne0~, the outer terms a and c satisfy ~a+c=S_3-b~ and ~ac=b^2~."]
  ]
});
