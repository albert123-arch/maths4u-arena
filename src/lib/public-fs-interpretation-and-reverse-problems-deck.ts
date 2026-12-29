import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiReverseModel} from "./public-fs-interpretation-and-reverse-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiReverseModel>();
const rates="fsRateDirection",scale="fsScaleTest",missing="fsMissingPair",bracket="fsTailBracket",cell="fsInverseCell";
const start=(...v:number[])=>[...v,0];

section("Recover the direction of a discrepancy",undefined,10,[1,2,4],
  "A contribution ~(O-E)^2/E~ measures a discrepancy relative to its expected frequency. It cannot give the direction. Inspect ~O-E~ for an excess or shortfall. When groups differ in size, compare the proportions within those groups. Choose the denominator to match the question being asked.",
  ["Components from two batches","In batch A, 24 of 150 components fail. In batch B, 16 of 50 fail. The failure rates are 16% and 32%. Under independence of batch and outcome there are 40 failures in 200 tests, giving expectations of 30 and 10. The failure discrepancies are −6 and +6. Batch B has fewer failures in total yet twice the failure rate."]);
ask("Choose the group denominator","A test finds 24 failures among 150 components from A and 16 failures among 50 from B. What percentage of batch A fails? Enter the number before the percent sign.",
  rates,start(6,0),16,"Divide the failures from A by the number tested from A.",
  "The relevant proportion is ~24/150~.",
  "Multiply by 100 to obtain 16%.");
ask("Compare the failure rates","Of 150 components from A, 24 fail. Of 50 from B, 16 fail. Find the failure rate at B divided by the failure rate at A.",
  rates,start(6,0),2,"Compare the fractions rather than the counts.",
  "The rates are ~16/50=0.32~ at B and ~24/150=0.16~ at A.",
  "Their ratio is ~0.32/0.16=2~.");
ask("Find a signed discrepancy","A failure cell has observed count 24 and expectation 30. Calculate its signed difference using observed minus expected.",
  rates,start(6,0),-6,"Do not square the difference here.",
  "Subtract the expected value from the observation.",
  "The difference is ~24-30=-6~, indicating a shortfall.");
ask("Distinguish equal differences","Failure counts at A and B are 24 and 16 against expectations 30 and 10. Find the contribution from B divided by that from A.",
  rates,start(6,0),3,"The signed differences have opposite signs and equal magnitudes.",
  "The contribution at B is ~36/10~ and the contribution at A is ~36/30~.",
  "The ratio is 3. A discrepancy of six has greater weight at the smaller expectation.");
ask("Use both rows in the conclusion","A survey finds an association between batch and component failure. Batch A has more failures but a lower percentage failing than B. What can be reported from these observations?",
  rates,start(6,0),"B has the higher observed failure rate","Distinguish a direction of association from a claim about its cause.",
  "The rates compare failures per component tested, adjusting for the unequal group sizes.",
  "B has the higher observed rate. The analysis alone does not identify a cause.",
  ["A must be less reliable because 24 exceeds 16","B has the higher observed failure rate","The batch label caused each failure","The two failure probabilities must be equal"]);

section("Reverse a sample-size calculation",undefined,10,[6,7,9,10],
  "If a larger independent sample has the same observed proportions and model probabilities, multiplying every observed and expected count by m multiplies the statistic by m. Each squared deviation scales by ~m^2~ and each denominator by m. Check that grouping and parameter assumptions remain the same. Duplicating existing records supplies no new evidence.",
  ["Three equally likely designs","A sample of 60 has counts 24, 18, 18 against 20 each. The statistic is ~(16+4+4)/20=1.2~. For fresh independent samples with those proportions and size ~60m~, rejection at 5% on row 2 requires ~1.2m>5.991~. The least positive integer multiplier is 5, giving a sample of 300."]);
ask("Compute the starting statistic","A product trial with three equally likely designs gives counts 24, 18 and 18 out of 60. Find the chi-squared statistic.",
  scale,start(0,0),"1.2","Calculate the common expected count first.",
  "The expectation is 20 for each group. The discrepancies are 4, −2 and −2.",
  "The sum is ~(16+4+4)/20=1.2~.");
ask("Scale a contribution","An original contribution is 0.8. A new independent sample has triple the observed count and triple its expected count in that cell. What is the new contribution?",
  scale,start(2,0),"2.4","Scale the numerator and denominator separately.",
  "The squared difference becomes nine times as large and the expected count triples.",
  "The factor is ~9/3=3~, so the contribution is ~3(0.8)=2.4~.");
ask("Find a minimum multiplier","A statistic scales as ~1.2m~ for positive integers m. The rejection cut is 5.991. Give the least integer multiplier that produces rejection.",
  scale,start(4,0),5,"Solve before rounding.",
  "The inequality gives ~m>5.991/1.2=4.9925~.",
  "At 4 the statistic is 4.8, while at 5 it is 6. The first rejection is at 5.");
ask("Move to a stricter level","Samples have sizes ~60m~ where m is a positive integer, and their statistics are ~1.2m~. Find the smallest sample size giving a statistic above the 1% cut of 9.210.",
  scale,start(7,1),480,"The question asks for a sample size, not the multiplier.",
  "The condition is ~m>9.210/1.2=7.675~. The first possible multiplier is 8.",
  "The required size is ~60(8)=480~, giving statistic 9.6.");
ask("Notice a changed grouping","A larger independent sample now allows a tail to be kept separate, whereas the smaller sample required combining it. How should the larger sample be analysed if the new grouping is used?",
  scale,start(5,0),"Recompute the statistic and the reference row","The old sum and the new sum use different categories.",
  "Splitting a group changes the individual contributions and may change the degrees of freedom.",
  "Calculate the new expected row, check it and use the final number of groups. Multiplication alone is insufficient.",
  ["Multiply only the old critical value","Report the same p-value","Recompute the statistic and the reference row","Discard every tail observation"]);

section("Find missing counts without losing a solution",undefined,11,[11,12,14,15],
  "Use a known total to express the other missing frequencies in terms of one variable. Substitute into the statistic, solve the resulting equation and check every candidate against the original constraints. A squared deviation may leave two possible directions. Counts must be nonnegative integers.",
  ["An incomplete record","Three equally likely outcomes occur x, ~40-x~ and 20 times. Their expectations are all 20. The two nonzero discrepancies are opposites, so ~X^2=2(x-20)^2/20~. Given a statistic of 3.6, solve ~(x-20)^2=36~. Both 14 and 26 are valid first counts. Information about which group is larger would identify the order."]);
ask("Recover the other unknown","The three counts are x, y and 20, with total 60. If x is 26, find y.",
  missing,start(3,0),14,"Use the total before using any test statistic.",
  "The two unknowns sum to ~60-20=40~.",
  "Therefore ~y=40-26=14~.");
ask("Keep both signs","Counts x, ~40-x~ and 20 are tested against three equal probabilities. The statistic is 3.6. Give both possible values of x, smaller first.",
  missing,start(3,1),[14,26],"Two contributions are equal and the third is zero.",
  "Solve ~(x-20)^2/10=3.6~, so ~|x-20|=6~.",
  "Both ~20-6=14~ and ~20+6=26~ give valid count tables.","ordered");
ask("Use the direction to decide","A test with observed frequencies x, ~40-x~ and 20 against 20 each gives a statistic of 8.1. The first group exceeds the second. Find x.",
  missing,start(6,0),29,"The first count must exceed 20.",
  "From ~(x-20)^2/10=8.1~ the distance from 20 is 9.",
  "The larger solution is ~20+9=29~. Its partner count is 11.");
ask("Use the final contribution","Three expected frequencies are 20 each. The total statistic is 6.4 and the third cell contributes zero. The first two observations sum to 40. Find the contribution of the first cell.",
  missing,start(5,0),"3.2","The other two deviations are opposites.",
  "Their squared deviations and denominators match.",
  "The two equal contributions sum to 6.4, so each is 3.2.");
ask("Check for integer solutions","A record claims the exact statistic is 5 for the model ~X^2=(x-20)^2/10~, where x is an observed count. What does the equation show?",
  missing,start(4,0),"No integer count gives that exact value","Check whether the required square is a perfect square.",
  "The equation requires ~(x-20)^2=50~.",
  "The square root of 50 is not an integer. The exact claim is impossible even though rounding could give a nearby value.",
  ["Only 25 is possible","No integer count gives that exact value","Both 13 and 27 are exact","Any integer above 20 works"]);

section("Bracket a p-value from upper cuts",undefined,10,[16,17,19],
  "The p-value is the upper-tail probability under the null model of a statistic at least as large as the observed one. For a fixed row, a larger statistic leaves a smaller upper area. When given only selected table entries, report a justified interval. This probability does not represent the chance that the null hypothesis is true.",
  ["The same statistic on two rows","For a statistic of 8 on row 2 the 5% and 1% upper cuts are 5.991 and 9.210. Hence ~0.01<p<0.05~. On row 4 the 10% and 5% cuts are 7.779 and 9.488. The same statistic gives ~0.05<p<0.10~. A reference row must be chosen from the model and the final groups."]);
ask("Read the direction of the tail","A chi-squared test of fit gives an observed statistic of 8. Which reference probability defines its approximate p-value?",
  bracket,start(4,0),"The probability under the null of a statistic at least 8","Large discrepancies count against the model.",
  "The test places extreme evidence in the upper tail.",
  "Use the probability of 8 or more under the null hypothesis and the appropriate reference distribution.",
  ["The probability that the model is true","The probability under the null of a statistic below 8","The probability under the null of a statistic at least 8","The probability of exactly 8"]);
ask("Bracket using row 2","For two degrees of freedom the upper 5% cut is 5.991 and the upper 1% cut is 9.210. The observed statistic is 8. Which bracket follows?",
  bracket,start(4,0),"0.01 < p < 0.05","Match the larger cut with the smaller upper probability.",
  "Eight is above 5.991, so the area is less than 0.05.",
  "It is below 9.210, so the area exceeds 0.01.",
  ["0.01 < p < 0.05","0.05 < p < 0.10","p > 0.10","p < 0.01"]);
ask("Bracket using row 4","For four degrees of freedom a statistic of 8 lies between the 10% cut of 7.779 and the 5% cut of 9.488. What can be concluded?",
  bracket,start(4,1),"0.05 < p < 0.10","Use the table row for this particular test.",
  "The observed value is larger than the 10% critical value, so its upper area is below 0.10.",
  "It is smaller than the 5% critical value, so the upper area exceeds 0.05.",
  ["p < 0.01","p = 0.05","0.01 < p < 0.05","0.05 < p < 0.10"]);
ask("Avoid false precision","The only p-value information available is ~0.01<p<0.05~. Which decision is certain without an additional calculation?",
  bracket,start(4,0),"Reject at 5% and do not reject at 1%","Compare both stated levels with the entire interval.",
  "Every possible p-value is below 0.05 but above 0.01.",
  "This determines the two decisions. A level inside the interval would require more information.",
  ["Reject at 2%","Reject at 5% and do not reject at 1%","The exact p-value is 0.03","Do not reject at 10%"]);
ask("Read beyond the final cut","A statistic of 12 on row 2 exceeds the 1% critical value of 9.210. What can be stated using this cut alone?",
  bracket,start(8,0),"The p-value is less than 0.01","The tail beyond 12 is smaller than the tail beyond 9.210.",
  "The 1% cut leaves area 0.01 on its right.",
  "Moving to 12 reduces the area. The table entry alone cannot supply its exact value.",
  ["The p-value is less than 0.01","The p-value is zero","The null hypothesis has probability 0.01","The significance level must be 12%"]);

section("Solve an inequality for a table entry",undefined,12,[21,22,24,26],
  "When the margins of a two-by-two table are fixed, one cell x determines all the observations. Express each count in terms of x, check feasibility and compare the resulting quadratic with the critical value. Keep both ranges if either direction can show an association.",
  ["Left or right?","Two groups contain 40 and 60 independent participants. There are 50 left and 50 right choices. With x left choices in group I, the rows are x, ~40-x~ and ~50-x~, ~10+x~. Under independence they have expectations 20, 20 and 30, 30. The statistic is ~(x-20)^2/6~. For rejection at 5%, ~|x-20|>\\sqrt{6(3.841)}\\approx4.80~. Feasible integers therefore satisfy ~0\\le x\\le15~ or ~25\\le x\\le40~."]);
ask("Reconstruct a fixed-margin table","Groups I and II contain 40 and 60 people. Fifty choose left and fifty right. If 25 in group I choose left, give the other three entries in order, I right, II left, II right.",
  cell,start(5,0),[15,25,35],"Complete the first row and the first column.",
  "The first row needs ~40-25=15~ on the right. Group II has ~50-25=25~ on the left.",
  "Its remaining right count is ~60-25=35~.","ordered");
ask("Find the feasible endpoints","The table rows are x, ~40-x~ and ~50-x~, ~10+x~. Give the minimum and maximum feasible counts x, in order.",
  cell,start(8,0),[0,40],"Every entry must be nonnegative.",
  "The first row requires ~0\\le x\\le40~.",
  "The second row requires ~-10\\le x\\le50~. Their intersection has endpoints 0 and 40.","ordered");
ask("Recover the quadratic coefficient","In a table with expected rows 20, 20 and 30, 30 every deviation has magnitude ~|x-20|~. Find c in ~X^2=c(x-20)^2~.",
  cell,start(4,0),"1/6","Sum the four reciprocal expectations.",
  "The coefficient is ~2/20+2/30~.",
  "This equals ~1/10+1/15=1/6~.");
ask("Find the first upper rejection","A cell count x gives ~X^2=(x-20)^2/6~. For a 5% cut of 3.841 find the smallest integer x above 20 that gives rejection.",
  cell,start(5,0),25,"Find the first whole-number distance that works.",
  "The squared distance must exceed ~6(3.841)=23.046~.",
  "Four squared is too small but five squared works. The first upper rejection is at ~20+5=25~.");
ask("Find the last lower rejection","With ~X^2=(x-20)^2/6~ and critical value 3.841, find the largest integer x below 20 that gives rejection.",
  cell,start(5,1),15,"Use the lower side of the same inequality.",
  "Rejection needs a distance of at least five for integer counts.",
  "The rejected count closest to 20 from below is ~20-5=15~.");
ask("Count the non-rejections","For feasible integer counts from 0 to 40, a test rejects for x at most 15 or at least 25. How many feasible values give non-rejection?",
  cell,start(4,1),9,"Include both endpoints of the remaining range.",
  "The non-rejected values run from 16 through 24.",
  "There are ~24-16+1=9~ such integers.");
ask("Recover a pair from the statistic","A table with fixed margins has statistic ~X^2=(x-20)^2/6~. Given the exact statistic 6, enter the two possible first counts in increasing order.",
  cell,start(6,0),[14,26],"Both sides of the expected count are possible.",
  "The squared displacement is ~6(6)=36~.",
  "Use ~20\\pm6~ to obtain 14 and 26. Both satisfy the margins.","ordered");

section("Exit check · explain the inverse result",undefined,7,[28,29,30],
  "Before giving a final result, check the unit asked for, all possible signs, the integer constraints and the final reference row. Distinguish a planned sample-size calculation from a claim about data that have not yet been observed.",
  ["A threshold for a second experiment","Three equally likely outcomes give 14, 10, 6 in 30 trials. Their statistic is ~32/10=3.2~. If new samples preserve these proportions at sizes ~30m~, then ~3.2m>5.991~ first holds for integer ~m=2~. The smallest such sample is 60. This is a conditional calculation, not a prediction of the future counts."]);
ask("Exit · scale a three-group test","A sample of 60 gives 24, 18, 18 against three equal probabilities. A new sample of 240 has exactly the same proportions. What is the new test statistic?",
  scale,start(3,0),"4.8","Find the multiplier and the original statistic.",
  "The original statistic is ~(16+4+4)/20=1.2~.",
  "The multiplier is four, giving ~4(1.2)=4.8~.");
ask("Exit · identify the minimum size","For samples of size ~60m~, preserving the proportions 0.4, 0.3, 0.3 gives a statistic of ~1.2m~. What is the least such sample size giving rejection at 5% on row 2 with upper cut 5.991? Use positive integers m.",
  scale,start(4,0),300,"Report the number of observations.",
  "The multiplier must exceed ~5.991/1.2=4.9925~.",
  "The smallest integer multiplier is five and the size is ~60(5)=300~.");
ask("Exit · qualify the result","An experiment would first reject at 300 observations if the new proportions stayed equal to the pilot proportions. What is the correct interpretation?",
  scale,start(4,0),"The calculation depends on the future proportions","A future independent sample need not repeat the pilot pattern.",
  "A larger sample changes the statistic predictably only under the stated proportional pattern.",
  "The threshold is conditional. It guarantees neither a particular set of future counts nor rejection.",
  ["Copying the pilot five times is enough","Rejection is guaranteed for every sample of 300","The calculation depends on the future proportions","The p-value is fixed by the sample size alone"]);

export const fsChiReverseDeck=assemble(advancedLessons.find(l=>l.id==="fsChiReverse")!,groups,cards,{model:rates,seed:start(6,0)},{
  hook:"Batch A records more failures than batch B. How could a component from B still be twice as likely to have failed in the sample?",
  objective:"Interpret conditional proportions and signed differences, recover missing frequencies, bracket tail areas and solve integer rejection inequalities.",
  success:"I can distinguish a contribution from its sign and check every feasible solution to an inverse test problem.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Interpretation and reverse problems",
  homework:"A random allocation gives counts 36, 30 and 24 against equal chances. Find the statistic and compare it with 5.991 on row 2. For fresh independent samples of size ~90m~ with identical proportions, find the least integer multiplier and sample size producing rejection at 5%. Explain the assumption behind this threshold.",
  examples,notes:[
    ["Direction","Inspect observed minus expected before describing a departure."],
    ["Rates","Condition on the group whose rate is being compared."],
    ["Scaling","Keep proportions, model constraints and final groups fixed."],
    ["Tail area","Larger statistics give smaller upper-tail probabilities on the same row."],
    ["Reverse tests","Retain both signs, check integer counts and respect all margins."]
  ]
});
