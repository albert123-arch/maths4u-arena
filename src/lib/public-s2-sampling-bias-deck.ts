import {advancedLessons} from "./public-advanced-lessons";
import type {S2SurveyBiasModel} from "./public-s2-sampling-bias-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2SurveyBiasModel>();
const a="s2SurveyBiasCoverage",b="s2SurveyBiasResponse",c="s2SurveyBiasTickets",d="s2SurveyBiasPattern",e="s2SurveyBiasPrecision";
const start=(...v:number[])=>[...v,0];

section("Look for missing groups",undefined,10,[1,2,4],
  "To check a survey, state its target and who could actually be selected. A method is biased for a quantity if repeated use would systematically overestimate or underestimate it. In an explanation, name the excluded group and say how its values may differ. If you do not know the direction, say so.",
  ["Delivery times from one depot","Eighteen daytime deliveries take 10 minutes each. Six night deliveries take 22 minutes each. The population mean is ~(18\\times10+6\\times22)/24=13~ minutes. A random selection from the daytime list alone always has mean 10, underestimating by 3 minutes."]);
ask("A restricted survey","A centre asks weekday morning visitors how late the building should stay open. The aim is to represent all visitors. Which weakness is most relevant?",
  a,start(0,0,0),"Evening-only visitors cannot be sampled","Match the survey time with the target group.",
  "People who visit only in the evening never appear in the morning sample.",
  "They may prefer later closing. Excluding them can understate demand for evening access.",["The building may have several rooms","Evening-only visitors cannot be sampled","Morning visitors will always give identical answers"]);
ask("Mean of the full group","A workshop has 18 jobs taking 10 minutes each and 6 taking 22 minutes each. Calculate the mean time across all jobs.",
  a,start(7,0,0),13,"Weight each time by its number of jobs.",
  "Total time is ~180+132=312~ minutes.",
  "Divide by 24 jobs to obtain 13 minutes.");
ask("Direction of error","A register includes only jobs taking 10 minutes. The mean over all jobs is 13 minutes. Find the register mean minus the population mean in minutes.",
  a,start(16,0,0),-3,"Keep the order of subtraction.",
  "Every entry has value 10, so the register mean is 10.",
  "Its difference from the target is ~10-13=-3~, an underestimate.");
ask("Reverse the effect","A survey list includes 18 times of 10 minutes and omits 6 times of 2 minutes. Find the listed mean minus the full mean.",
  a,start(5,0,1),2,"Find the full mean using both groups.",
  "The population mean is ~(18\\times10+6\\times2)/24=8~ minutes.",
  "The list has mean 10, so the difference is ~10-8=2~ minutes.");
ask("A practical repair","A school wants travel times for every student. The original frame is a list of bus users. Which change directly addresses the coverage problem?",
  a,start(10,1,0),"Randomly select from the full current school roll","Identify whose chance of selection is zero.",
  "Students who walk or travel by other means cannot appear in the bus list. Their journey lengths may differ.",
  "A random draw from the full roll gives them a chance of selection too.",["Randomly select from the full current school roll","Ask twice as many bus users","Survey only the first bus to arrive"]);

section("Distinguish invitations from replies",undefined,10,[6,7,9,10],
  "A random invitation does not guarantee a representative set of replies. Some people may be less likely to respond because of the quantity being measured. Calculate the response fraction and consider whether following up missing replies could change the result.",
  ["Two response rates","A survey invites 40 occasional riders and 40 frequent riders. Eight occasional and 32 frequent riders reply. The response fraction is ~40/80=1/2~, but frequent riders make up ~32/40=80\\%~ of replies and only 50% of invitations. The reported number of journeys may be too high."]);
ask("A response fraction","A club invites all 24 members to a survey. Eight replies arrive by Friday. What fraction has replied?",
  b,start(0,0,0),"1/3","Use invitations as the denominator.",
  "The response count is 8 from 24 invitations.",
  "The fraction is ~8/24=1/3~.");
ask("Late replies","Twelve people report 12 visits each and four report 24 visits each. What is the mean for these 16 replies?",
  b,start(8,0,0),15,"Combine totals before dividing.",
  "The visits reported total ~12\\times12+4\\times24=240~.",
  "The reply mean is ~240/16=15~ visits.");
ask("Follow-up changes a mean","Sixteen replies have mean 15. Eight later replies have mean 24. What is the mean of all 24 replies?",
  b,start(16,0,0),18,"The groups have different sizes.",
  "The combined sum is ~16\\times15+8\\times24=432~.",
  "The full mean is ~432/24=18~, higher than the original mean.");
ask("Voluntary replies","A café posts a complaint survey that anyone may choose to complete. Which conclusion is justified?",
  b,start(4,1,0),"Dissatisfied customers might be more likely to respond","Think about the incentive to take part.",
  "Customers with a bad experience may be especially motivated to reply.",
  "Their views can be overrepresented. The sign and size of the actual error cannot be established from the invitation alone.",["All customers are equally likely to answer","The results must underestimate complaints","Dissatisfied customers might be more likely to respond"]);
ask("Reach non-respondents","A random list of staff is invited by email. Staff working away from desks are less likely to see it. Which action best addresses this issue?",
  b,start(12,0,1),"Follow up those selected using another contact method","Keep the selected staff in the investigation.",
  "Workers away from desks may have different experiences. Email alone can miss these people.",
  "Contacting selected non-respondents another way can improve coverage of their views without inventing answers.",["Invite only the fastest respondents again","Follow up those selected using another contact method","Count missing replies as agreement"]);

section("Count chances per unit",undefined,11,[11,12,14,15],
  "A random choice of a row is fair to rows. If a person has several rows, that person may be overrepresented in a survey about people. Check the sampling unit before removing repeated records. A survey of visits may legitimately treat each visit separately.",
  ["One row per booking","Six people each make one booking and six each make two. The list has ~6+12=18~ rows. One of the frequent bookers has chance ~2/18=1/9~ on a row draw, compared with ~1/18~ for one of the others. To sample people uniformly, list each person once."]);
ask("Count the entries","A file contains one row for each of six people and two rows for each of six more. How many rows are in the file?",
  c,start(0,0,0),18,"Count the contributions of the two groups separately.",
  "The first six contribute six rows. The others contribute ~6\\times2=12~.",
  "There are ~6+12=18~ rows.");
ask("Three entries per member","Six people have one row each and six have three rows each. One row is chosen uniformly. Find the probability of selecting one particular person with three rows.",
  c,start(8,0,1),"1/8","Find the size of the whole list.",
  "The total is ~6+18=24~. Three rows belong to the specified person.",
  "The probability is ~3/24=1/8~.");
ask("Compare two chances","One visitor appears in three rows and another in one. A row is chosen uniformly. How many times as likely is the first visitor to be chosen?",
  c,start(10,1,1),3,"The two probabilities have the same denominator.",
  "With R rows the chances are ~3/R~ and ~1/R~.",
  "Their ratio is ~(3/R)/(1/R)=3~.");
ask("A row-weighted mean","Six people score 10 and six score 20. Each score of 10 is listed once and each score of 20 three times. Calculate the mean across rows.",
  c,start(14,0,1),"35/2","Weight the two scores by row counts.",
  "The total is ~6\\times10+18\\times20=420~ from 24 rows.",
  "The mean across rows is ~420/24=35/2~. The mean across people would be 15.");
ask("Which unit?","A pool manager wants the mean length of a visit, over all visits last week. Some people came several times. Which frame fits that target?",
  c,start(16,1,0),"One row for each visit","Read what is averaged.",
  "The unit of interest is a visit. Each return by one person creates another valid visit.",
  "One row per visit keeps all the intended units available for random selection.",["One row for each visit","One row for each distinct visitor","Only rows for first visits"]);

section("Inspect the ordering",undefined,10,[16,17,19],
  "Selecting every kth item can interact with a pattern in the list. If a repeated feature always occurs in the same position, a fixed start may miss it or select only that feature. Even with a random start, individual samples may differ sharply.",
  ["A packing cycle","In each cycle five packs weigh 12 g each and the sixth weighs 30 g. The mean is ~(5\\times12+30)/6=15~ g. Every sixth pack starting at 1 gives only 12 g. Starting at 6 gives only 30 g. The average over six equally likely starts is 15 g, yet no single start gives that mean."]);
ask("Fixed start","Four identical cycles each contain the values 12, 12, 12, 12, 12, 30 in that order. Find the mean of positions 1, 7, 13 and 19.",
  d,start(0,0,0),12,"Locate the position inside each cycle.",
  "All four positions are first in their cycle, so every selected value is 12.",
  "Their mean is ~48/4=12~.");
ask("The last position","Each six-item cycle ends with 30 and the other five values are 12. Take every sixth item starting at 6. Find the sample mean minus the population mean for whole cycles.",
  d,start(5,0,0),15,"Calculate the mean within one cycle.",
  "The population mean is ~(60+30)/6=15~. The selected values are all 30.",
  "The difference is ~30-15=15~.");
ask("Change the spacing","Four cycles of 12, 12, 12, 12, 12, 30 form a list. Select positions 3, 6, 9 and so on through 24. Find the sample mean.",
  d,start(2,0,1),21,"Check positions 3 and 6 within each cycle.",
  "Each cycle contributes one 12 and one 30. There are eight selected readings.",
  "The mean is ~4(12+30)/8=21~.");
ask("A random start","The six possible starts of a regular sample give means 12, 12, 12, 12, 12 and 30. The start is chosen uniformly. Find the expected sample mean.",
  d,start(11,0,0),15,"Each start has weight one sixth.",
  "The six means sum to ~5\\times12+30=90~.",
  "Their average is ~90/6=15~. The individual means still vary widely.");
ask("Break the pattern","A machine produces a special item every sixth time. Which approach gives every set of four different items in a batch of 24 the same chance?",
  d,start(16,1,0),"Shuffle all 24 labels uniformly and take the first four","Require every possible group of four to be eligible.",
  "A fixed spacing or a convenience choice limits the possible groups.",
  "A uniform shuffle places each set of four at the front with the same probability.",["Take every sixth item starting from 1","Take the four closest items","Shuffle all 24 labels uniformly and take the first four"]);

section("Separate bias from variation",undefined,12,[21,22,24,26],
  "A larger random sample can reduce the usual variation between samples. It cannot by itself remove a systematic error in the list or response process. Compare the average of repeated estimates with the true target. Their difference is the bias. Also consider how far individual estimates spread around their own average.",
  ["Tight results in the wrong place","Exactly half of a population would answer yes. A list with only a quarter answering yes is used for independent random draws with replacement. Each draw has chance ~1/4~ of yes. The average sample proportion over repeated samples stays at ~1/4~. Its bias is ~1/4-1/2=-1/4~, even as the sample grows."]);
ask("A centred survey","The population proportion is 0.5. Over repeated samples the estimate has expectation 0.5. Calculate its bias.",
  e,start(0,0,0),0,"Subtract the true value from the expectation.",
  "The expectation and the target are equal.",
  "The bias is ~0.5-0.5=0~. Individual estimates can still differ.");
ask("An incomplete list","A method has expected proportion 0.25 for a target of 0.50. Find the signed bias.",
  e,start(8,1,0),"-1/4","Use expected estimate minus target.",
  "Subtraction gives ~0.25-0.50=-0.25~.",
  "As a fraction this is ~-1/4~.");
ask("Change the skew","The true proportion is one half and the expected estimate is three quarters. Find the bias.",
  e,start(8,1,1),"1/4","Keep the sign of the difference.",
  "The expected estimate is higher than the target.",
  "The bias is ~3/4-1/2=1/4~.");
ask("More of the same","A very large random sample is taken from a list that omits all residents without internet access. The target is all residents. What remains a concern?",
  e,start(16,1,0),"The omitted group may have different opinions","Distinguish a problem with the list from sample size.",
  "Residents without internet access have zero chance of appearing. Their opinions may differ.",
  "Increasing the number selected from the same list cannot correct this missing coverage.",["A large sample guarantees zero error","The omitted group may have different opinions","A random sample must include missing names"]);
ask("One surprise","An unbiased method estimates a known mean of 18 by 21 in one sample. Calculate the error in that sample, estimate minus target.",
  e,start(12,0,0),3,"An individual error need not equal the bias.",
  "For this sample the difference is ~21-18=3~.",
  "The error is 3 even though the average error over repeated samples is zero.");
ask("Interpret reduced spread","Two unbiased methods estimate the same proportion. Their standard deviations are 0.12 and 0.04. How many times as large is the first standard deviation as the second?",
  e,start(10,0,1),3,"Divide the first measure of spread by the second.",
  "The ratio is ~0.12/0.04=3~.",
  "The first standard deviation is three times as large. Both methods are centred on the target.");
ask("Diagnose the cause","A machine has been set to add 2 g to every reading. More items are selected at random. Which change addresses the systematic error directly?",
  e,start(15,1,1),"Calibrate the machine","Identify what affects every observation.",
  "Every reading contains the same offset, so the sample mean also gains 2 g.",
  "Calibration removes the cause. Changing the size or order leaves the offset in place.",["Calibrate the machine","Increase the sample size only","Randomise the order of weighing"]);

section("Exit check",undefined,7,[28,29,30],
  "A useful criticism names the affected group, explains a possible effect on the result and proposes a practical change. Distinguish a chance difference in a single sample from the behaviour of a method over repeated use.",
  ["Different opening hours","A shop receives 60 morning orders averaging 4 items and 40 evening orders averaging 9. The full mean is ~(60\\times4+40\\times9)/100=6~ items. Sampling morning orders alone gives an expected underestimate of 2. Numbering all orders and using random labels covers both periods."]);
ask("Exit · responses","Of 120 selected households, 90 reply. Find the fraction of selected households that did not reply.",
  b,start(10,0,0),"1/4","Subtract responses from invitations.",
  "There are ~120-90=30~ missing replies.",
  "Their fraction is ~30/120=1/4~.");
ask("Exit · unequal chances","One person has four entries in a file of 50 rows. What is the probability of selecting that person with a single uniform row draw?",
  c,start(6,0,1),"2/25","Count the favourable rows.",
  "Each row has probability ~1/50~ and four rows represent the person.",
  "Adding these probabilities gives ~4/50=2/25~.");
ask("Exit · signed bias","An estimator has expectation 41.5 and the target mean is 40. Calculate the bias.",
  e,start(5,1,1),"3/2","Subtract the target from the expectation.",
  "The difference is ~41.5-40=1.5~.",
  "Thus the method overestimates by ~3/2~ on average.");

export const s2SurveyBiasDeck=assemble(advancedLessons.find(l=>l.id==="s2SurveyBias")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can surveying more people make an estimate more consistent while leaving it wrong on average?",
  objective:"Evaluate how selection and response affect an estimate and propose a fairer investigation.",
  success:"I can identify a group at risk of being missed, justify a possible effect and distinguish bias from variation.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"A gym has 30 morning members averaging 3 visits a week and 20 evening members averaging 8. Find the overall mean. Work out the bias from sampling only morning members at random. Design a random draw of five different members using two-digit blocks, including rules for invalid and repeated labels.",
  examples,notes:[
    ["Coverage","Which units are absent from the list?"],
    ["Response","Do people who reply differ from those who do not?"],
    ["Selection","Count chances for the intended unit."],
    ["Pattern","Check whether the spacing repeats a feature of the list."],
    ["Bias","Use expected estimate minus target. A large sample can still be biased."]
  ]
});
