import {additionalLessons} from "./public-additional-lessons";
import type {AmArithmeticSumsModel} from "./public-am-arithmetic-sums-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmArithmeticSumsModel>();
const mirror="amReversePairs",choose="amChooseSum",part="amPartSum",clues="amTermAndSum",target="amTotalTarget";
const start=(...values:number[])=>[...values,0];

section("Pair two copies",undefined,8,[1,3,5],
  "An arithmetic progression (AP) starts with a and changes by d each step. Its nth term is ~u_n~. Adding its first n terms gives a series with sum ~S_n~. Write a second copy in reverse. Moving right adds d in one row and subtracts d in the other, so every column adds to ~a+u_n~. The two rows together make ~2S_n=n(a+u_n)~.",
  ["Reverse a short row","Write ~2,6,10,14~ above ~14,10,6,2~. Each column gives 16. The four column totals give ~4(16)=64~. This counts the original sum twice, so ~S_4=32~. Check by adding the first row alone."]);
ask("Double the row","The AP is ~4,7,10,13,16~. Write a reversed copy below it. Give one column total, the total of both rows and the sum of one row, in order.",mirror,start(4,3,5),[20,100,50],
  "Look at the first number in each row.","The first column gives ~4+16=20~. The next gives ~7+13=20~. Every column has this total.",
  "Five columns give ~5(20)=100~. This includes two copies, so the required single sum is 50.","ordered");
ask("Reverse a decreasing row","A six-term AP begins ~10,7,4,\\ldots~. Give its last term and the sum of all six terms.",mirror,start(10,-3,6),[-5,15],
  "There are five steps from the first term to the last.","The sixth term is ~10+5(-3)=-5~. Each column with a reversed copy gives ~10+(-5)=5~.",
  "Two copies give ~6(5)=30~. One copy gives ~S_6=15~.","ordered");
ask("An odd number of terms","The seven terms are ~-4,-2,0,2,4,6,8~. Give the middle term and the sum of all seven terms.",mirror,start(-4,2,7),[2,14],
  "Think about the centre column when you reverse the row.","The fourth term is 2. In the centre column it pairs with itself, making 4. Each outer column also gives ~-4+8=4~.",
  "Thus ~2S_7=7(4)=28~ and ~S_7=14~. The mean equals the middle term.","ordered");
ask("Cancellation","For ~-5,-3,-1,1,3,5~, which two statements are true?",mirror,start(-5,2,6),"The sum is zero.|Opposite ends cancel in pairs.",
  "Compare numbers at the same distance from opposite ends.","Every pair of outer terms has total zero. For example, ~-3+3=0~.",
  "So ~S_6=0~ although none of the six terms is zero. The mean is zero as well.",
  ["The sum is zero.","One term must be zero.","Opposite ends cancel in pairs.","The mean is 1."]);
ask("Spot the double counting","An AP has eight terms, first term 3 and last term 24. A student calculates ~8(3+24)=216~. Which two statements are correct?",mirror,start(3,3,8),"216 counts two copies.|The mean of the eight terms is 13.5.",
  "One copy contains eight numbers. Pairing it with the reversed copy uses sixteen numbers.","The calculation finds ~2S_8=216~. Therefore ~S_8=108~.",
  "The mean is ~108/8=13.5~. The step between terms is ~(24-3)/7=3~.",
  ["216 counts two copies.","The mean of the eight terms is 13.5.","The sum is 216.","The common difference is 7."]);

section("Choose a sum formula",undefined,10,[6,7,8,11],
  "With the endpoints known, use ~S_n=\\frac n2(a+u_n)~. With the step known, substitute ~u_n=a+(n-1)d~ to get ~S_n=\\frac n2[2a+(n-1)d]~. The expressions ~(n-1)d~ and ~d(n-1)~ have the same value. The mean ~S_n/n~ lies halfway between the endpoints.",
  ["One total, two methods","For ~a=8~, ~d=-2~ and ~n=10~, the tenth term is ~8+9(-2)=-10~. Using endpoints gives ~5(8-10)=-10~. Using the step gives ~5[16+9(-2)]=-10~. A positive first term can still lead to a negative sum."]);
ask("Use a step directly","An AP starts at 5 and increases by 4 each time. Find ~u_{14}~ and ~S_{14}~.",choose,start(1,14,1),[57,434],
  "Use 13 differences but 14 terms.","The last term is ~5+13(4)=57~. In the sum formula use ~2a=10~.",
  "Then ~S_{14}=7[10+13(4)]=434~. Endpoints give the same total, ~7(5+57)~.","ordered");
ask("Use the endpoints","An arithmetic series has eleven terms. It starts with 38 and ends with 8. Find its sum.",choose,start(2,11,0),253,
  "The two endpoints give the mean directly.","The mean is ~(38+8)/2=23~. All eleven terms contribute to the sum.",
  "Hence ~S_{11}=11(23)=253~. There is no need to find d first.");
ask("Work with halves","The first three terms of an AP are ~3.5,5,6.5~. Give the twelfth term and the sum of the first twelve terms.",choose,start(3,12,1),[20,141],
  "Keep the half units throughout.","The difference is 1.5. So ~u_{12}=3.5+11(1.5)=20~.",
  "Use ~S_{12}=6(3.5+20)=141~. The mean is 11.75.","ordered");
ask("A negative final term","An AP has ~a=45~ and ~d=-4~. Find the sum of the first eighteen terms.",choose,start(4,18,1),198,
  "Use brackets around the signed difference.","With 17 gaps, the last term is ~45-68=-23~. The endpoint sum is ~45+(-23)=22~.",
  "The required total is ~9(22)=198~. Taking the absolute value of the last term would change the sum.");
ask("Two valid substitutions","For the first fourteen terms of ~-9,-7,-5,\\ldots~, which two expressions give the sum?",choose,start(5,14,1),"~7(-9+17)~|~7[-18+13(2)]~",
  "Check the number of gaps in each substitution.","Here ~d=2~ and ~u_{14}=-9+13(2)=17~. The endpoint formula gives ~7(-9+17)~.",
  "The step formula gives ~7[-18+13(2)]~. Both equal 56. The factor 7 accounts for halving.",
  ["~7(-9+17)~","~7[-18+13(2)]~","~14(-9+17)~","~7[-18+14(2)]~"]);
ask("Recover the first term","An AP has ~S_{15}=510~ and ~u_{15}=62~. Find a and d, in order.",clues,start(9,0),[6,4],
  "Find the mean before finding the missing endpoint.","The mean is ~510/15=34~. Hence ~a+62=2(34)=68~ and ~a=6~.",
  "The change from 6 to 62 takes fourteen steps. Thus ~d=(62-6)/14=4~.","ordered");

section("Keep a block of terms",undefined,9,[12,13,16],
  "To add terms from position p to position q inclusive, subtract ~S_{p-1}~ from ~S_q~. Use ~S_0=0~ for the empty sum. Keeping just the nth term gives ~u_n=S_n-S_{n-1}~. Check your block contains ~q-p+1~ terms.",
  ["Leave the fourth term in","Take ~7,9,11,13,15,17,19,\\ldots~. Positions four to seven have total ~S_7-S_3=91-27=64~. Check with their own endpoints, ~4(13+19)/2=64~. Subtracting ~S_4~ would remove the 13 as well."]);
ask("Cut after position three","For ~5,9,13,\\ldots~, find the sum of terms four to eight inclusive.",part,start(1,3,5),125,
  "Keep five terms. Remove only the first three.","The eighth term is 33. The first eight terms give ~S_8=4(5+33)=152~.",
  "The first three give ~S_3=5+9+13=27~. The required sum is ~152-27=125~.");
ask("Recover one contribution","The first ten terms of an AP total 225 and the first nine total 189. What is the tenth term?",part,start(8,9,1),36,
  "Write the longer sum as the shorter sum plus one term.","The two sums contain exactly the same first nine terms. Hence ~225=189+u_{10}~.",
  "Subtract to get ~u_{10}=36~. The value ~225/10~ would be the mean.");
ask("Remove more than the final sum","For the AP ~14,12,10,\\ldots~, find the total of terms nine to twelve.",part,start(9,8,4),-20,
  "A running sum can fall after the terms become negative.","The eighth term is 0 and the twelfth is ~-8~. Hence ~S_8=4(14+0)=56~ and ~S_{12}=6(14-8)=36~.",
  "Subtract in time order, ~36-56=-20~. The terms kept are ~-2,-4,-6,-8~.");
ask("Measure a group of strips","Strip lengths in metres form the AP ~2.5,4,5.5,\\ldots~. What length in metres is needed for strips five to nine inclusive?",part,start(10,4,5),57.5,
  "Use the endpoints of the smaller AP.","The fifth and ninth strips measure ~2.5+4(1.5)=8.5~ and ~2.5+8(1.5)=14.5~ metres.",
  "There are ~9-5+1=5~ lengths. Their total is ~5(8.5+14.5)/2=57.5~ metres.");
ask("From a sum rule to a term","For an arithmetic series, ~S_n=3n^2-2n~. Find ~S_6~ and ~u_6~.",part,start(11,5,1),[96,31],
  "Substitute 6 and 5 into the sum rule.","The totals are ~S_6=3(36)-12=96~ and ~S_5=3(25)-10=65~.",
  "Only the sixth term is new, so ~u_6=96-65=31~.","ordered");

section("Use a term and a sum together",undefined,13,[17,18,19,20],
  "One term gives ~a+(k-1)d=u_k~. A sum gives ~2a+(n-1)d=2S_n/n~. Work in pairs. One partner holds the known term fixed while the other tests the total. Then double the term equation and subtract to eliminate a. Check whether the equations give two independent clues.",
  ["A fixed second term","Suppose ~u_2=9~ and ~S_6=90~. Then ~a+d=9~ and ~2a+5d=30~. Subtract ~2a+2d=18~ from the second equation to get ~3d=12~. Thus ~d=4~ and ~a=5~. Check ~S_6=3(5+25)=90~."]);
ask("Hold the third term fixed","An AP has ~u_3=11~ and ~S_8=124~. Find a and d.",clues,start(1,1),[5,3],
  "Turn the sum into an equation starting with ~2a~.","The term gives ~a+2d=11~. The sum gives ~4(2a+7d)=124~, so ~2a+7d=31~.",
  "Subtract ~2a+4d=22~. Then ~3d=9~ and ~d=3~. Substitute to get ~a=11-6=5~.","ordered");
ask("A small seventh term","An AP has ~u_7=2~ and ~S_{10}=65~. Give a, d and ~u_{10}~.",clues,start(2,0),[20,-3,-7],
  "The seventh term is below the mean of the first ten. Predict the sign of d.","The two equations are ~a+6d=2~ and ~2a+9d=13~. Double the first and subtract the second to get ~3d=4-13=-9~.",
  "Hence ~d=-3~, ~a=2-6(-3)=20~ and ~u_{10}=20-27=-7~. Check ~5(20-7)=65~.","ordered");
ask("Use the term next to the centre","The fourth term is 2 and the first nine terms total 31.5. Give the first term and common difference.",clues,start(3,0),[-2.5,1.5],
  "The fifth term is the mean of the first nine terms.","The sum tells us ~a+4d=31.5/9=3.5~. The fourth term gives ~a+3d=2~.",
  "The difference between these equations gives ~d=1.5~. Then ~a=2-3(1.5)=-2.5~.","ordered");
ask("Test whether the clues are independent","An AP satisfies ~u_5=13~ and ~S_9=117~. Which two statements are true?",clues,start(4,2),"The sum adds no new restriction.|Both ~d=2~ and ~d=-2~ are possible.",
  "Compare the middle term with the mean.","The sum gives ~a+4d=117/9=13~. The given term is exactly the same equation.",
  "For ~d=2~, the first term is 5. For ~d=-2~, it is 21. Both work, as does every pair with ~a=13-4d~.",
  ["The sum adds no new restriction.","Only a constant AP works.","Both ~d=2~ and ~d=-2~ are possible.","The first term must be 13."]);
ask("A data check","An AP is reported to have ~u_4=-2~ and ~S_7=14~. Which conclusion follows?",clues,start(5,-1),"No AP satisfies both records.",
  "In seven terms the fourth is central.","A fourth term of ~-2~ forces the sum to be ~7(-2)=-14~. The reported sum instead requires the fourth term to be 2.",
  "These conditions contradict each other for every d. Changing the first term while keeping the fourth fixed cannot help.",
  ["There is one possible AP.","All differences are possible.","No AP satisfies both records.","Only a positive difference works."]);

section("When does a total reach a target?",undefined,13,[22,23,26,27],
  "Decide whether the question asks for one contribution or a cumulative total. For an exact target solve ~S_n=T~ and check every root against the allowed positive integers. For a threshold, compare neighbouring totals. Only positive contributions guarantee a strictly rising total.",
  ["Tile target","A team lays 5 tiles on the first day and 2 more each next day, for up to 16 days. The total after n days is ~n[10+2(n-1)]/2=n(n+4)~. To reach 96 solve ~(n-8)(n+12)=0~. Only day 8 is possible. Day 7 gives 77 and day 8 adds 19."]);
ask("Fill the order","A club makes 12 badges on day one and 2 more each following day for up to 16 days. After how many complete days will the total be exactly 210?",target,start(1,6),10,
  "The last day alone does not supply 210 badges.","The total after n days is ~n[24+2(n-1)]/2=n(n+11)~.",
  "Solving ~n^2+11n-210=0~ gives ~(n-10)(n+21)=0~. Reject the negative root. Day 10 gives 210 badges.");
ask("Cross a threshold","Training lasts 4 minutes on the first day and increases by 3 minutes each day for 16 days. Give the first day when the total reaches at least 150 minutes and the total on that day.",target,start(2,8),[10,175],
  "Use the running total. Find two consecutive totals on either side of 150.","Here ~S_n=n(3n+5)/2~. The ninth total is ~9(32)/2=144~ and the tenth is ~10(35)/2=175~.",
  "Every daily time is positive, so the first qualifying day is 10. The total is then 175 minutes.","ordered");
ask("What if the last contribution is zero?","A ten-day record starts at 18 boxes moved on day one and falls by 2 boxes per day. On which two days does the running total equal 90? Give the days in increasing order.",target,start(3,7),[9,10],
  "The tenth day still counts as a recorded day.","Use ~S_n=n(19-n)~. Setting this equal to 90 gives ~n^2-19n+90=0~, or ~(n-9)(n-10)=0~.",
  "Both days 9 and 10 are allowed. Day 10 contributes ~18-9(2)=0~ boxes, so the total stays at 90.","ordered");
ask("Reject a prediction beyond the plan","A team fits 15 panels on day one and 2 fewer each day for exactly eight days. For which recorded day does the cumulative count equal 63?",target,start(4,6),7,
  "Check the number of days in the plan as well as the equation.","The running total is ~n(16-n)~. Solving ~n(16-n)=63~ gives ~(n-7)(n-9)=0~.",
  "The roots are 7 and 9. Only day 7 is within the eight-day plan. Day 8 adds one more panel for a total of 64.");
ask("Return to the same score","A game lasts 14 rounds. The first round scores 9 points and each round scores 2 fewer points than the previous round. Negative scores are allowed. After which rounds is the total exactly 21? Give both in order.",target,start(5,5),[3,7],
  "The running total can fall once the round scores become negative.","The sum is ~S_n=n[18-2(n-1)]/2=n(10-n)~. Hence ~n^2-10n+21=0~.",
  "The factors are ~(n-3)(n-7)~. Both 3 and 7 are valid. The intervening round scores ~3,1,-1,-3~ sum to zero.","ordered");
ask("Compare two hire plans","Plan A costs 6 credits on day one and 2 extra credits for each successive day's charge. Plan B charges 17 credits every day. Which hire period of 1 to 16 days gives equal total costs? Give the duration and the common cost.",target,start(6,7),[12,204],
  "Compare two totals charged over the same number of days.","Plan A costs ~n(6+n-1)=n(n+5)~ in total. Plan B costs ~17n~. Thus ~n(n-12)=0~.",
  "Zero days is excluded. At 12 days the two costs are both ~17(12)=204~ credits.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Check the requested quantity before calculating. Write the units, identify the positions included and test your result against the given data.",
  ["Mean as a check","If ~u_5=9~ and ~S_8=72~, the mean is 9. It lies halfway between terms four and five. Since term five already equals 9, term four must be 9 as well. This forces ~d=0~ and ~a=9~."]);
ask("Exit · signed step","For ~a=15.5~ and ~d=-1.5~, give ~u_{10}~ and ~S_{10}~.",choose,start(12,10,1),[2,87.5],
  "Ten terms have nine gaps.","Use ~u_{10}=15.5-9(1.5)=2~.",
  "The sum is ~5(15.5+2)=87.5~.","ordered");
ask("Exit · a section of a display","A display has 40 lights in row one and 3 fewer lights in each next row. How many lights are in rows seven to eleven inclusive?",part,start(13,6,5),80,
  "There are five rows to add.","The end rows contain ~40-6(3)=22~ and ~40-10(3)=10~ lights.",
  "Their mean is 16 lights. The five rows have ~5(16)=80~ lights in total.");
ask("Exit · predict a longer sum","In an AP, ~u_8=27~ and ~S_{10}=220~. Find a, d and ~S_{15}~.",clues,start(6,-1),[13,2,405],
  "Use the first ten terms to find the same a and d that apply to all fifteen.","The equations are ~a+7d=27~ and ~2a+9d=44~. Double the first and subtract the second to find ~5d=10~.",
  "Hence ~d=2~ and ~a=13~. The fifteenth term is ~13+14(2)=41~, so ~S_{15}=15(13+41)/2=405~.","ordered");

export const amArithmeticSumsDeck=assemble(additionalLessons[46],groups,cards,{model:mirror,seed:start(2,4,4)},{
  hook:"How can reversing a row of numbers turn a long addition into one multiplication and one division?",
  objective:"Find arithmetic sums, use a known term and sum to recover a progression and solve problems with running totals.",
  success:"I can choose a formula from the data, isolate a block of terms and check all possible positions against a situation.",
  codes:"0606 · 12.4 · Arithmetic series",
  homework:"An AP satisfies ~u_3=15~ and ~S_{10}=200~. Find a and d, then add terms six to twelve inclusive. A separate project makes 7 frames on day one and 4 more each successive day for 12 days. When does the total first exceed 200? Check the previous day.",
  examples,notes:[
    ["Endpoints","~S_n=\\frac n2(a+u_n)~. The mean of the terms is ~(a+u_n)/2~."],
    ["Common difference","~S_n=\\frac n2[2a+(n-1)d]~."],
    ["Part of a series","From p to q inclusive, use ~S_q-S_{p-1}~ with ~S_0=0~."],
    ["Two clues","Use ~a+(k-1)d=u_k~ and ~2a+(n-1)d=2S_n/n~. Check whether both give the same information."],
    ["Targets","Check all positive integer roots in the stated range. A total can fall if some terms are negative."]
  ]
});
