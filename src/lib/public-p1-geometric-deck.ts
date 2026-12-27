import {advancedLessons} from "./public-advanced-lessons";
import type {P1GeometricModel} from "./public-p1-geometric-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1GeometricModel>();
const terms="p1MultiplyTerms",sign="p1RatioSign",shift="p1ShiftSeries",limit="p1Convergence",tail="p1SignedTail";
const start=(...v:number[])=>[...v,0];


section("Track the multiplier",undefined,8,[1,3,5],
  "A geometric progression (GP) follows ~u_{n+1}=ru_n~ with the same multiplier r at every step. The first term is ~u_1=a~, and for ~n\\ge2~ the term is ~u_n=ar^{n-1}~. Count the jumps from position one. Use the multiplication rule even if a later term is zero. A partial sum ~S_n~ adds the first n terms.",
  ["Terms can alternate and shrink","With ~a=40~ and ~r=-1/2~, the terms start ~40,-20,10,-5~. Three multiplications give ~u_4=40(-1/2)^3=-5~. The running total at this point is ~S_4=40-20+10-5=25~."]);
ask("The sign after six jumps","The sequence ~5,-10,20,\\ldots~ continues geometrically. Find its seventh term.",
  terms,start(3,1,0),320,"Count the multiplications. An even number of changes of sign restores the initial sign.",
  "Consecutive terms have ratio ~-10/5=-2~. The seventh term uses six multiplications by this number.",
  "Hence ~u_7=5(-2)^6=5(64)=320~. The sixth term is negative, so the sign is consistent.");
ask("A shrinking negative start","An initial term of ~-96~ is multiplied by ~-1/2~ at each step. Give the eighth term as an exact value.",
  terms,start(6,2,0),"3/4","The starting sign and the sign of the seventh power both matter.",
  "Seven multiplications give ~u_8=-96(-1/2)^7~. The odd power is ~-1/128~.",
  "Multiplying the two negatives gives ~96/128=3/4~. The term is positive and smaller than one.");
ask("Can the rule still work at zero?","Select all lists that follow one fixed multiplier from left to right.",
  terms,start(4,3,0),"~11,0,0,0~|~7,7,7,7~|~8,-4,2,-1~","Test multiplication directly when a quotient would have zero denominator.",
  "The list starting at 11 works with ~r=0~. Equal terms of 7 work with ~r=1~. A zero term cannot become 4 by multiplying by a real number.",
  "The last list works with ~r=-1/2~. Thus the first, second and fourth lists are geometric.",
  ["~11,0,0,0~","~7,7,7,7~","~0,4,8,16~","~8,-4,2,-1~"]);
ask("Find a position by halving","In the GP ~48,24,12,\\ldots~, which position contains the term ~3/2~?",
  terms,start(3,4,0),6,"Divide the desired term by the first and compare with a power of one half.",
  "The equation ~48(1/2)^{n-1}=3/2~ gives ~(1/2)^{n-1}=1/32=(1/2)^5~.",
  "Therefore ~n-1=5~ and ~n=6~. The fifth term is 3 and its successor is ~3/2~.");
ask("A multiplier greater than one","An initial term of ~-3~ is followed by terms with ratio ~3/2~. Find ~u_5~ exactly.",
  terms,start(2,5,0),"-243/16","A positive ratio preserves the sign of the first term.",
  "Position five follows four multiplications. Hence ~u_5=-3(3/2)^4~.",
  "The fourth power is ~81/16~, giving ~u_5=-243/16~. Its magnitude has increased.");

section("Recover a ratio without losing a sign",undefined,10,[6,7,8],
  "If ~u_i\\ne0~ and ~j>i~, then ~r^{j-i}=u_j/u_i~. For real ratios an odd power determines the sign. An even power with a positive result leaves two possible signs. Recover the first term separately for each ratio and check any extra condition in the original sequence.",
  ["Two possible starting terms","Suppose ~u_2=10~ and ~u_4=90~. Then ~r^2=9~. For ~r=3~, ~a=10/3~. For ~r=-3~, ~a=-10/3~. Both give 90 at position four. Only the second choice gives a negative third term."]);
ask("Two ratios through the same rings","The second and sixth terms of a real GP are 6 and 96. Find every possible common ratio.",
  sign,start(6,1,0),[-2,2],"The gap between the observations is four jumps. Switch the sign and watch the second ring.",
  "Divide to get ~r^4=96/6=16~. A fourth power is unchanged when the sign of r is reversed.",
  "The two real possibilities are ~r=-2~ with ~a=-3~ and ~r=2~ with ~a=3~. Both reproduce the two terms.");
ask("Choose the correct start","A real GP has ~u_2=6~ and ~u_6=96~. The third term is negative. Find its first term.",
  sign,start(3,1,0),-3,"Use the sign of the third term to decide between the two ratios.",
  "The four jumps give ~r^4=16~, so ~r=2~ or ~r=-2~. Since ~u_3=6r<0~, the ratio is ~-2~.",
  "From ~ar=6~ the first term is ~a=6/(-2)=-3~. This gives ~u_3=-12~ as required.");
ask("An odd number of multiplications","In a GP, ~u_3=20~ and ~u_6=-5/2~. Find the first term and then the common ratio.",
  sign,start(6,2,0),[80,"-1/2"],"The quotient gives a cube. Recover a using the third term.",
  "There are three jumps, so ~r^3=(-5/2)/20=-1/8~. The unique real cube root is ~r=-1/2~.",
  "Now ~ar^2=20~, giving ~a=20/(1/4)=80~. The pair is ~80,-1/2~.","ordered");
ask("An earlier term from two later ones","Given ~u_4=-27~ and ~u_7=729~ in a GP, find ~u_1~.",
  sign,start(4,3,0),1,"Compare indices 4 and 7. Going back from position 4 to position 1 uses the same number of jumps.",
  "The quotient gives ~r^3=729/(-27)=-27~, so ~r=-3~.",
  "As ~u_4=ar^3~, division gives ~a=(-27)/(-27)=1~. This also gives ~u_7=(-3)^6=729~.");
ask("Use an extra observation","For a GP, ~u_3=8~ and ~u_7=1/2~. If ~u_2>0~, find ~u_2~.",
  sign,start(2,4,1),16,"Check which possible ratio has the right sign when multiplied by the second term.",
  "Four jumps give ~r^4=(1/2)/8=1/16~, so ~r=1/2~ or ~r=-1/2~.",
  "The second and third terms are both positive. Thus ~r=1/2~ and ~u_2=8/(1/2)=16~.");

section("Cancel two rows of terms",undefined,10,[11,12,13,15],
  "Write ~S_n=a+ar+\\cdots+ar^{n-1}~ and multiply by r. Subtract ~rS_n~ from ~S_n~. The common powers cancel, leaving ~(1-r)S_n=a-ar^n~. For ~r\\ne1~, ~S_n=a(1-r^n)/(1-r)~. If ~r=1~, count n equal terms instead, so ~S_n=na~.",
  ["The extra term is outside the sum","For ~a=2,r=3,n=4~, the first row is ~2+6+18+54~. The shifted row is ~6+18+54+162~. Subtract to get ~-2S_4=2-162=-160~, giving ~S_4=80~. The extra term is the fifth, 162."]);
ask("The term left at the far end","Find the sum of the first eight terms of the GP ~3,6,12,\\ldots~.",
  shift,start(8,1,0),765,"After multiplying by 2, the new last term is one position beyond the original sum.",
  "We have ~a=3,r=2~. Subtraction of the rows gives ~(1-2)S_8=3-3(2^8)~.",
  "The right side is ~3-768=-765~. Divide by ~-1~ to get ~S_8=765~.");
ask("An alternating finite sum","Evaluate ~32-16+8-4+2-1~ using the GP sum formula.",
  shift,start(6,2,0),21,"Count six terms and place the negative ratio inside brackets.",
  "Here ~a=32,r=-1/2~ and ~(-1/2)^6=1/64~. The denominator is ~1-(-1/2)=3/2~.",
  "Hence ~S_6=32(1-1/64)/(3/2)=21~. Direct pairing gives ~16+4+1=21~.");
ask("When cancellation gives no information","A GP has ~a=7~ and ~r=1~. Calculate ~S_{23}~.",
  shift,start(5,3,1),161,"What does multiplication by one do to a term?",
  "Both sides of ~(1-r)S_n=a(1-r^n)~ become zero, so division by ~1-r~ is invalid.",
  "All 23 terms are 7. Thus ~S_{23}=23(7)=161~.");
ask("Pair the alternating terms","A GP has ~a=13~ and ~r=-1~. Give ~S_{71}~ and then ~S_{72}~.",
  shift,start(7,4,1),[13,0],"Compare an odd number of terms with an even number.",
  "Every pair ~13,-13~ has sum zero. The first 70 terms make 35 complete pairs.",
  "The next term is 13 and the one after it is ~-13~. The two sums are 13 and 0 respectively.","ordered");
ask("Recover the number of terms","The sum of the first n terms of ~1,2,4,8,\\ldots~ equals 1023. Find n.",
  shift,start(5,5,0),10,"Simplify the finite sum before matching powers.",
  "Using ~r=2~ gives ~S_n=(1-2^n)/(1-2)=2^n-1~.",
  "Then ~2^n=1024=2^{10}~, so ~n=10~. The final term included is 512.");

section("Decide whether a limit exists",undefined,11,[16,17,19,20],
  "An infinite series has a sum when its partial sums tend to a finite limit. For a non-zero first term the geometric condition is ~|r|<1~. Then ~r^n\\to0~ and ~S_\\infty=a/(1-r)~. At ~r=1~ the totals grow in magnitude, and at ~r=-1~ they alternate between a and zero. A finite list of dots suggests what to prove.",
  ["An alternating sequence can settle","For ~a=10,r=-1/4~, the first sums are ~10,15/2,65/8~. They lie on alternate sides of 8. Since ~|-1/4|<1~, the sums converge and ~S_\\infty=10/(1+1/4)=8~."]);
ask("An alternating limit","Calculate the sum to infinity of ~9-9/2+9/4-9/8+\\cdots~.",
  limit,start(4,1,-2),6,"Keep the sign when evaluating one minus the common ratio.",
  "The common ratio is ~-1/2~. Its magnitude is less than one, so the sum exists.",
  "Thus ~S_\\infty=9/(1+1/2)=9/(3/2)=6~. The first two totals are 9 and ~9/2~, on opposite sides of 6.");
ask("Test the boundary values","A GP starts with 6. Select all ratios for which the infinite series has a finite sum.",
  limit,start(8,2,-4),"~-3/4~|~0~|~3/4~","Test the magnitude. Include a ratio that produces zero after the first step.",
  "With a non-zero start we need ~-1<r<1~. The two endpoints give alternating or steadily growing totals.",
  "The values ~-3/4,0,3/4~ qualify. At zero, all terms after the first vanish and the total stays at 6.",
  ["~-1~","~-3/4~","~0~","~3/4~","~1~"]);
ask("A ratio from a proposed limit","An infinite geometric series begins with 6 and sums to 24. Find the common ratio.",
  limit,start(6,2,2),"3/4","Solve for one minus the ratio, then verify convergence.",
  "From ~24=6/(1-r)~ we get ~1-r=1/4~ and ~r=3/4~.",
  "Its magnitude is below 1. Substitution gives ~6/(1/4)=24~, so the ratio is valid.");
ask("A second term leaves two possibilities","A convergent geometric series has second term 9 and sum to infinity 48. Find every possible value of the first term.",
  limit,start(4,3,3),[12,36],"Express a in terms of r using the limit. Then use the second term.",
  "We have ~a=48(1-r)~ and ~ar=9~. Thus ~16r^2-16r+3=(4r-1)(4r-3)=0~.",
  "Both ~r=1/4~ and ~r=3/4~ have magnitude below one. They give ~a=36~ and ~a=12~ respectively. Each product ar is 9.");
ask("Test an impossible claim","A student claims that an infinite geometric series starts with 15 and sums to 6. Which conclusion is correct?",
  limit,start(6,5,-6),"The implied ratio is outside the convergence interval.","Recover the only possible ratio before deciding whether the formula is valid.",
  "If the series converged we would have ~1-r=15/6=5/2~, giving ~r=-3/2~.",
  "This ratio has magnitude greater than one. Its terms do not tend to zero, so no such convergent series exists.",
  ["The sum is valid because the ratio is negative.","The ratio must equal 2/5.","The implied ratio is outside the convergence interval.","Every sum less than the first term is impossible."]);

section("Measure the missing tail",undefined,15,[21,23,26,27],
  "For a convergent series the first omitted term is ~ar^n~. The signed remainder is ~R_n=S_\\infty-S_n=ar^n/(1-r)=S_\\infty r^n~. A negative remainder means the partial sum is too high. Use ~|R_n|~ for the size of the error. When seeking the smallest n, check the preceding index and the strictness of the bound.",
  ["The sign changes the interpretation","For ~a=30,r=-1/2~, the limit is 20. The first three terms sum to ~30-15+15/2=45/2~. The correction ~R_3=20(-1/2)^3=-5/2~ is negative. The error size is ~5/2~, and subtracting it brings the total back to 20."]);
ask("A correction below zero","A GP has ~a=12,r=-1/2~. Find ~S_\\infty-S_3~ with its sign.",
  tail,start(3,1,0),-1,"Compare the third partial sum with the limit. A sum above the limit needs a downward correction.",
  "The sum to infinity is ~12/(3/2)=8~. The first three terms give ~S_3=12-6+3=9~.",
  "The signed correction is ~8-9=-1~. Its size is one, but the requested difference is negative.");
ask("Sum all terms after the fifth","In the GP ~18,9,9/2,\\ldots~, find the sum of all terms from the sixth onwards.",
  tail,start(5,2,0),"9/8","The sixth term has already undergone five multiplications.",
  "The first term of the tail is ~18(1/2)^5=9/16~. The tail still has ratio ~1/2~.",
  "Its sum is ~(9/16)/(1-1/2)=9/8~. Equivalently the complete sum 36 is multiplied by ~1/32~.");
ask("An error strictly below the bound","For ~a=9,r=-1/2~, find the least positive n such that ~|S_\\infty-S_n|<3/16~.",
  tail,start(5,3,1),6,"The magnitude halves at each step. Check whether equality suffices.",
  "Here ~S_\\infty=6~ and ~|R_n|=6/2^n~. We need ~2^n>32~.",
  "At ~n=5~ the error equals ~3/16~ and fails the strict test. At ~n=6~ it is ~3/32~. The first acceptable index is 6.");
ask("A positive tail from a negative ratio","The GP with first term 15 has common ratio ~-1/4~. Find the signed sum of all terms after the second.",
  tail,start(2,4,0),"3/4","The first omitted term has a positive sign. Check the parity of the exponent.",
  "The full sum is ~15/(1+1/4)=12~. Removing the first two terms leaves ~R_2=12(-1/4)^2~.",
  "The result is ~12/16=3/4~. The first two terms sum to ~45/4~, and adding ~3/4~ gives 12.");
ask("A negative limit","For ~a=-6,r=1/2~, give the signed remainder ~S_\\infty-S_3~ and then its absolute value.",
  tail,start(3,5,0),["-3/2","3/2"],"A positive ratio keeps every term negative in this series.",
  "The full sum is ~-6/(1/2)=-12~. The signed remainder is ~-12(1/2)^3=-3/2~.",
  "Its absolute value is ~3/2~. The two entries in order are ~-3/2,3/2~.","ordered");
ask("Recover a series from two remainders","Write ~R_n=S_\\infty-S_n~. For one convergent GP, ~R_4=1~ and ~R_5=-1/2~. Find r and then a.",
  tail,start(4,6,0),["-1/2",24],"Consecutive remainders have the same multiplier as consecutive terms.",
  "The ratio is ~R_5/R_4=-1/2~. Since ~R_4=S_\\infty r^4=1~, the full sum is 16.",
  "Then ~a=16(1-r)=16(3/2)=24~. This gives ~R_5=16(-1/2)^5=-1/2~.","ordered");
ask("Use an overshoot to choose a sign","A convergent GP has ~S_\\infty=40~, ~S_2=30~ and ~S_3>40~. Find the first term.",
  tail,start(3,8,0),60,"Use the second remainder for the magnitude and the third for the sign. Compare the neighbouring cases.",
  "From ~R_2=10=40r^2~ we get ~r=\\pm1/2~. Since ~S_3>40~, the third remainder ~40r^3~ is negative.",
  "We need ~r=-1/2~. Then ~a=40(1+1/2)=60~. The first three terms give ~60-30+15=45~, above 40.");

section("Exit check",undefined,6,[28,29,30],
  "Separate terms, finite totals and limits. Check the sign of the ratio against all observations. Use the first omitted term for the remainder and distinguish a correction from its magnitude.",
  ["A quick consistency test","If ~S_\\infty=30~ and ~S_2=27~, then ~R_2=3=30r^2~. Thus ~r=\\pm1/\\sqrt{10}~. Both magnitudes are below one. A further observation is needed to choose the sign."]);
ask("Interpolate a term","A GP has ~u_3=20~ and ~u_6=-5/2~. Find ~u_5~.",
  sign,start(5,2,1),5,"Find the ratio from three jumps and move back one position.",
  "The ratio satisfies ~r^3=(-5/2)/20=-1/8~, so ~r=-1/2~.",
  "Divide the sixth term by r to get ~u_5=(-5/2)/(-1/2)=5~.");
ask("Only the middle five terms","A GP starts ~32,-16,8,\\ldots~. Find the sum from the third to the seventh term inclusive.",
  shift,start(7,2,0),"11/2","Start a new sum at the third term. Count the terms in the block.",
  "The terms to include are ~8,-4,2,-1,1/2~. Their first term is 8 and there are five terms.",
  "The finite sum is ~8(1-(-1/2)^5)/(1+1/2)=11/2~. Adding the five entries directly agrees.");
ask("Infer a ratio from a high total","A convergent geometric series has ~S_\\infty=8~ and ~S_3=9~. Find r and then a.",
  tail,start(3,1,0),["-1/2",12],"The third partial sum is above the limit. Use the signed third remainder.",
  "The remainder is ~8-9=-1=8r^3~. Thus ~r^3=-1/8~ and the real ratio is ~-1/2~.",
  "Then ~a=8(1+1/2)=12~. Check ~12-6+3=9~ and ~|r|<1~.","ordered");

export const p1GeometricDeck=assemble(advancedLessons.find(l=>l.id==="p1Geometric")!,groups,cards,{model:tail,seed:start(3,1,0)},{
  hook:"Three terms add to 9. How could adding all the remaining terms reduce the total to 8? Follow the alternating corrections.",
  objective:"Reconstruct a geometric progression, evaluate finite sums and decide when a limiting total and signed remainder exist.",
  success:"I can test both possible signs, justify convergence and use the correct first omitted term.",
  codes:"9709 P1 · 1.6 Series · Geometric progressions",
  homework:"A GP has ~u_2=15~ and ~u_5=-120~. Find r and a. Calculate the sum of six terms starting at 81 with ratio ~-1/3~. For ~a=20,r=1/2~, find the first n with absolute remainder below ~5/8~.",
  examples,notes:[
    ["Move","Start from ~u_1=a~. Each jump multiplies by r. For ~u_i\\ne0~, ~r^{j-i}=u_j/u_i~ when ~j>i~."],
    ["Sum","For ~r\\ne1~, ~S_n=a(1-r^n)/(1-r)~. For ~r=1~, use ~na~."],
    ["Test","With ~a\\ne0~, the sum to infinity exists exactly when ~|r|<1~, and equals ~a/(1-r)~."],
    ["Correct","~R_n=S_\\infty r^n~. A negative value corrects a partial sum that is too high."],
    ["Bound","Use the magnitude for an accuracy target. Check the previous index before claiming the least n."]
  ]
});
