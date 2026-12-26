import {additionalLessons} from "./public-additional-lessons";
import type {AmGeometricTermsModel} from "./public-am-geometric-terms-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmGeometricTermsModel>();
const count="amGeoPowers",sign="amSignedTerms",clues="amRatioClues",triple="amTripleGP",context="amScalePlan";
const start=(...values:number[])=>[...values,0];

section("Count multiplications",undefined,7,[1,3,5],
  "A geometric progression (GP) starts at ~u_1=a~. Multiply by the same number r, called the common ratio, to get each next term. The terms begin ~a,ar,ar^2,ar^3~. Reaching position n takes ~n-1~ multiplications, so ~u_n=ar^{n-1}~ for ~n\\ge2~. At position one just use a, even if r is zero.",
  ["Start on the first tile","Start with 4 and multiply by 3 on every arrow. The tiles read ~4,12,36,108~. Three arrows give ~u_4=4(3^3)=108~. Four arrows would take you to the fifth tile."]);
ask("Arrows and tiles","A GP starts ~3,6,12,\\ldots~. Give the number of multiplications needed to reach the sixth term, then give the term.",count,start(3,2,6),[5,96],
  "The first tile is already in place.","Each step multiplies by ~6/3=2~. There are ~6-1=5~ steps.",
  "The sixth term is ~3(2^5)=3(32)=96~.","ordered");
ask("A negative starting value","The first term is ~-2~ and the common ratio is 3. Find ~u_5~.",count,start(-2,3,5),-162,
  "Only the ratio is repeatedly multiplied.","Position five uses four multiplications by positive 3, so the term stays negative.",
  "Calculate ~u_5=(-2)3^4=(-2)(81)=-162~.");
ask("Identify the position","For a GP with ~a=5~ and ~r=2~, a student writes ~5(2^6)~ for the sixth term. Which position does this expression actually give?",count,start(5,2,6),7,
  "What is the position after one multiplication?","The exponent is the number of arrows. An exponent of 6 means ~n-1=6~.",
  "Thus ~n=7~. The expression gives 320, whereas the sixth term is ~5(2^5)=160~.");
ask("A zero multiplier","A sequence starts with 5. Every next term is the previous one multiplied by 0. Give the first, second and fourth terms.",count,start(5,0,4),[5,0,0],
  "The operation starts after the first term.","The first value is given as 5. One multiplication gives ~5(0)=0~.",
  "Multiplying zero by zero keeps giving zero. The requested terms are 5, 0 and 0.","ordered");
ask("Which rules always work?","For any GP with first term a and ratio r, choose the two identities that always hold.",count,start(2,-2,6),"~u_6=ar^5~|~u_6=u_2r^4~",
  "Count from the starting position of each expression.","It takes five steps to go from term one to term six, and four from term two to term six.",
  "Hence ~u_6=ar^5=u_2r^4~. From term three there are only three steps to term six.",
  ["~u_6=ar^5~","~u_6=ar^6~","~u_6=u_2r^4~","~u_6=u_3r^4~"]);

section("Track signs and sizes",undefined,9,[6,7,8,10],
  "A negative ratio reverses the sign of a non-zero term at every step. For a non-zero starting value, ~|r|>1~ makes the magnitude grow and ~0<|r|<1~ makes it shrink. Enclose a negative ratio in brackets before raising it to a power.",
  ["Halve and change sign","Take ~a=-16~ and ~r=-\\tfrac12~. The terms begin ~-16,8,-4,2,-1~. After four changes the sign is back where it started. The fifth term is ~-16(-\\tfrac12)^4=-1~."]);
ask("Alternate and shrink","The sequence starts ~16,-8,4,\\ldots~. Find the sixth term as an exact number.",sign,start(1,6,0),-.5,
  "Find the multiplier including its sign.","The ratio is ~-8/16=-1/2~. Five changes of sign give a negative term.",
  "So ~u_6=16(-\\tfrac12)^5=-16/32=-\\tfrac12~.");
ask("Predict the signs first","In a GP, ~a=-5~ and ~r=-2~. Find ~u_5~ and ~u_6~.",sign,start(2,5,0),[-80,160],
  "An even power of a negative number is positive. Then include the starting sign.","The fifth term is ~(-5)(-2)^4=-5(16)=-80~.",
  "One more multiplication gives ~u_6=(-80)(-2)=160~.","ordered");
ask("Find a position by powers","The first term is 32 and the common ratio is ~1/2~. At which position is the term ~1/4~?",sign,start(3,6,0),8,
  "Write both the start and the target as powers of 2.","Since ~32=2^5~ and ~1/4=2^{-2}~, seven halvings are needed. Equivalently, ~5-(n-1)=-2~.",
  "Thus ~n-1=7~ and the target is at position 8.");
ask("A fractional growth factor","The first term is 6 and the common ratio is ~3/2~. Give the fifth term exactly.",sign,start(4,5,0),30.375,
  "Raise both parts of the fraction to the fourth power.","The exponent is four, so ~u_5=6(3/2)^4=6(81/16)~.",
  "This is ~243/8=30.375~. Keep all the digits until the final step.");
ask("A repeating pattern","A GP starts ~10,-10,10,\\ldots~. Choose the two correct statements.",sign,start(5,7,0),"Term 29 is 10.|All terms have magnitude 10.",
  "Test odd and even positions separately.","The common ratio is ~-1~. Every step reverses the sign but keeps the magnitude 10.",
  "Term 29 has exponent 28, so it is 10. Even positions give ~-10~. No term is zero.",
  ["Term 29 is 10.","Term 30 is 10.","All terms have magnitude 10.","Term 31 is zero."]);
ask("Read the signed ratio","The first two terms are 8 and ~-12~. Find the common ratio, the fourth term and the fifth term.",sign,start(6,4,0),[-1.5,-27,40.5],
  "Divide the second term by the first and include the minus sign.","Here ~r=-12/8=-3/2~. The fourth term is ~8(-3/2)^3=-27~.",
  "The fifth term is ~(-27)(-3/2)=81/2=40.5~.","ordered");

section("Recover all possible ratios",undefined,12,[12,13,14,15],
  "For two non-zero terms at positions i and j with ~j>i~, divide the later term by the earlier one. This gives ~r^{j-i}=u_j/u_i~. An odd power has one real root. For an even power, a positive quotient gives two real roots and a negative quotient gives none. Check both original terms.",
  ["The signs can both work","Suppose ~u_3=28~ and ~u_5=112~. Two multiplications give ~r^2=112/28=4~. Thus ~r=2~ or ~r=-2~. Both give ~a=28/r^2=7~, but the fourth term can be 56 or ~-56~."]);
ask("A three-step gap","A GP has ~u_2=6~ and ~u_5=162~. Give r and a, in order.",clues,start(1,1),[3,2],
  "The second term is the starting point for three multiplications.","Divide to get ~r^3=162/6=27~, so ~r=3~.",
  "Since ~ar=6~, the first term is ~a=6/3=2~. Check ~2(3^4)=162~.","ordered");
ask("Two different first terms","A GP has ~u_2=12~ and ~u_4=48~. Give the negative ratio and its first term, then the positive ratio and its first term.",clues,start(2,1),[-2,-6,2,6],
  "An even number of multiplications hides the sign of the ratio.","We have ~r^2=48/12=4~, so ~r=-2~ or ~r=2~.",
  "Use ~a=12/r~. With ~r=-2~ this gives ~a=-6~. With ~r=2~ it gives ~a=6~.","ordered");
ask("Opposite signs across three gaps","In a GP, ~u_3=20~ and ~u_6=-2.5~. Find r and a.",clues,start(3,1),[-.5,80],
  "Divide the sixth term by the third, then take the real cube root.","We have ~r^3=-2.5/20=-1/8~, so ~r=-1/2~.",
  "Use ~ar^2=20~. Since ~r^2=1/4~, the first term is ~20/(1/4)=80~.","ordered");
ask("Test an impossible record","A real GP is claimed to have ~u_2=8~ and ~u_6=-128~. Which conclusion follows?",clues,start(4,-2),"No real common ratio fits.",
  "Count the gaps between positions two and six.","Four multiplications would require ~r^4=-128/8=-16~.",
  "Every real fourth power is non-negative. Both 2 and ~-2~ give positive 16 when raised to the fourth power.",
  ["Only 2 works.","Only ~-2~ works.","Both 2 and ~-2~ work.","No real common ratio fits."]);
ask("Recover a shared starting value","The third term is 12 and the seventh term is 192. Give the two possible real ratios in increasing order, followed by the first term common to both GPs.",clues,start(5,1),[-2,2,3],
  "The quotient represents four steps. The third term is two steps from the start.","The quotient is ~192/12=16~, so ~r^4=16~ and ~r=-2~ or ~r=2~.",
  "In both cases ~r^2=4~. From ~ar^2=12~ we get ~a=3~.","ordered");

section("Three consecutive terms",undefined,13,[17,18,19,20],
  "Write consecutive terms as ~p,q,t~. If one multiplier r works, then ~q=pr~ and ~t=qr~, so ~q^2=pt~. Solve that equation for the unknown and substitute each candidate into all three terms. If p is zero, the next two terms must both be zero as well.",
  ["Try each root","For ~x-1,4,x-1~, use ~16=(x-1)^2~. This gives ~x=5~ or ~x=-3~. The triples are ~4,4,4~ and ~-4,4,-4~. Their ratios are 1 and ~-1~, so both roots work."]);
ask("Find the middle term","The numbers ~4,x,36~ are consecutive terms of a real GP. Give both possible values of x in increasing order.",triple,start(1,8),[-12,12],
  "The square of the middle term is the product of the outer terms.","We have ~x^2=4(36)=144~, giving ~x=-12~ or ~x=12~.",
  "For ~x=-12~ the multiplier is ~-3~ and for ~x=12~ it is 3. Each gives 36 on the next step.","ordered");
ask("Two algebraic possibilities","The expressions ~x-1,6,x+4~ are consecutive GP terms. Give the smaller x and its ratio, then the larger x and its ratio.",triple,start(2,1),[-8,"-2/3",5,1.5],
  "Expand the product of the outer terms. Use the first two terms to find the ratio for each root.","From ~36=(x-1)(x+4)~ we get ~x^2+3x-40=0~, or ~(x+8)(x-5)=0~.",
  "When ~x=-8~, the terms ~-9,6,-4~ use ~r=-2/3~. When ~x=5~, the terms ~4,6,9~ use ~r=3/2~.","ordered");
ask("Reject a false candidate","The terms ~x,2x,8~ must form a GP. Find the valid x and its ratio.",triple,start(3,0),[2,2],
  "Keep both roots of the product equation until you have checked the arrows.","The equation ~4x^2=8x~ gives ~4x(x-2)=0~. At ~x=0~ the triple is ~0,0,8~. No multiplier can turn 0 into 8.",
  "At ~x=2~ the triple is ~2,4,8~, with common ratio 2.","ordered");
ask("Keep a zero ratio","A sequence is formed by repeatedly multiplying by a real number, which may be zero. Its first three terms are ~x+2,x+5,2x+10~. Give both possible x values in increasing order.",triple,start(4,2),[-5,1],
  "Factor the equation before dividing by any expression involving x.","From ~(x+5)^2=2(x+2)(x+5)~ we get ~(x+5)(1-x)=0~. Dividing by ~x+5~ would lose a root.",
  "At ~x=-5~, the terms ~-3,0,0~ use ratio 0. At ~x=1~, the terms ~3,6,12~ use ratio 2.","ordered");
ask("A positive length","Three positive lengths in cm are ~9,x+1,16~ in GP order. Find x.",triple,start(5,4),11,
  "First find the actual middle length.","We need ~(x+1)^2=9(16)=144~. The middle length must be positive, so ~x+1=12~.",
  "Hence ~x=11~. The lengths ~9,12,16~ have ratio ~4/3~.");

section("Set the time origin",undefined,12,[22,23,27],
  "Let ~T_n~ be the value at label n. A model may label the initial value as day one or as time zero. Use the number of completed changes as the exponent. A decrease of 25% keeps 75%, so its multiplier is 0.75. Include the units and stay within the stated time range.",
  ["Start at time zero","A printer starts with 12 copies at cycle zero. It doubles the number after each cycle. After four cycles it has ~12(2^4)=192~ copies. In a list starting with the initial 12, this is the fifth entry."]);
ask("Day one is already counted","A workshop finishes 8 panels on day one. It doubles its daily output each day for eight days. How many panels does it finish on day six alone?",context,start(1,6),256,
  "Daily output on the first day needs no doubling.","Day six is five changes after day one. The daily output is ~8(2^5)~.",
  "This gives ~8(32)=256~ panels on day six.");
ask("Keep the remaining liquid","A vessel contains 1024 ml before the first round. In each of five rounds, 25% of the current liquid is removed. How many ml remain after round three?",context,start(2,3),432,
  "Use the fraction that remains, applied three times.","Each round leaves ~1-0.25=0.75=3/4~ of the previous volume. The initial measurement is at round zero.",
  "The remaining volume is ~1024(3/4)^3=1024(27/64)=432~ ml.");
ask("Growth after four changes","A collection is worth 320 credits at week zero. Its value rises by 25% each week for four weeks. Find the value after the fourth increase, in credits.",context,start(3,4),781.25,
  "Include the original 100% in the growth multiplier.","A 25% increase gives the ratio ~1.25=5/4~. There are four changes.",
  "The value is ~320(5/4)^4=320(625/256)=781.25~ credits.");
ask("First reading below a limit","An initial mass of 96 grams halves every hour. Readings are taken at whole hours from 0 to 7. Give the first hour with less than 7 grams left and the mass then, in grams.",context,start(4,3),[4,6],
  "Check two consecutive readings around 7 grams.","At hour 3 the mass is ~96(1/2)^3=12~ grams. At hour 4 it is ~96(1/2)^4=6~ grams.",
  "The readings decrease, so hour 4 is the first below 7 grams.","ordered");
ask("Check whether the target occurs","A six-week plan sets 5 drills in week one. The number triples each week. In which week does the plan set exactly 405 drills?",context,start(5,4),5,
  "Divide by the initial count before matching powers.","Solve ~5(3^{n-1})=405~. We need ~3^{n-1}=81=3^4~.",
  "Hence ~n=5~, within the six-week plan. The preceding week has 135 drills.");
ask("Compare two designs","At stage one, tile A is 10 mm wide and tile B is 8 mm wide. Over six stages, A gains 5 mm at each step and B grows by 50% at each step. Give the first stage when B is wider, then its width in mm.",context,start(6,3),[4,27],
  "Compare the two widths at each stage from the beginning.","The arithmetic widths start ~10,15,20,25~. Multiplying by 1.5 gives geometric widths ~8,12,18,27~.",
  "B is narrower through stage three. At stage four, ~8(1.5)^3=27~ mm exceeds 25 mm.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Count gaps, check the possible signs and use every condition. For algebraic terms, verify both steps with the same multiplier.",
  ["Check two signs","If ~u_2=16~ and ~u_4=4~, then ~r^2=4/16=1/4~. The ratios ~-1/2~ and ~1/2~ give first terms ~-32~ and 32 respectively. Both choices reproduce 16 and 4."]);
ask("Exit · parity","A GP has ~a=3~ and ~r=-2~. Give its seventh term.",sign,start(7,7,0),192,
  "The position is odd. Count the multiplications.","The exponent is 6, so ~(-2)^6=64~.",
  "Therefore ~u_7=3(64)=192~.");
ask("Exit · use the extra condition","A GP has a positive first term, ~u_4=-54~ and ~u_6=-486~. Give r and a.",clues,start(6,1),[-3,2],
  "Which sign of r can produce a negative fourth term from a positive start?","We obtain ~r^2=(-486)/(-54)=9~, so ~r=3~ or ~r=-3~. Since ~ar^3=-54~ and ~a>0~, only the negative ratio works.",
  "Use ~a=-54/(-3)^3=2~. Check ~2(-3)^5=-486~.","ordered");
ask("Exit · two checked triples","For consecutive GP terms ~x+1,4,2x-2~, give the smaller x and its ratio, then the larger x and its ratio.",triple,start(6,0),[-3,-2,3,1],
  "Use the difference of two squares in the outer product.","The equation is ~16=2(x+1)(x-1)=2(x^2-1)~. Thus ~x^2=9~.",
  "When ~x=-3~, the triple ~-2,4,-8~ has ratio ~-2~. When ~x=3~, the triple ~4,4,4~ has ratio 1.","ordered");

export const amGeometricTermsDeck=assemble(additionalLessons[47],groups,cards,{model:count,seed:start(4,3,4)},{
  hook:"Knowing a second term and a fourth term can leave two possible first terms. How can that happen?",
  objective:"Predict geometric terms, recover possible real ratios and test a geometric model against algebraic or practical conditions.",
  success:"I can choose the correct exponent, check both signs when needed and reject a false solution by testing the original terms.",
  codes:"0606 · 12.4 · Geometric terms",
  homework:"A GP has ~u_2=-15~ and ~u_5=405~. Find r, a and ~u_7~. Find both possible values of x and the corresponding ratios for consecutive terms ~x-3,8,x+9~. A sheet is initially 640 mm wide and loses 25% of its current width at each cut. Give the width after three cuts.",
  examples,notes:[
    ["Term rule","Start at ~u_1=a~. For ~n\\ge2~, use ~u_n=ar^{n-1}~."],
    ["Two clues","For non-zero terms and ~j>i~, use ~r^{j-i}=u_j/u_i~."],
    ["Signs","Test both real signs for an even power equal to a positive number."],
    ["Three terms","Check ~q^2=pt~ and verify the same multiplier takes p to q and q to t."],
    ["Time labels","From time 0 to time n there are n changes. From position 1 to position n there are ~n-1~."]
  ]
});
