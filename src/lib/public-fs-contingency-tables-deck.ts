import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiIndependenceModel} from "./public-fs-contingency-tables-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiIndependenceModel>();
const margins="fsMarginGrid",product="fsRowProducts",four="fsTwoByTwo",turn="fsRotateTable",choice="fsChoiceTest";
const start=(...v:number[])=>[...v,0];

section("Classify each observation twice",undefined,10,[1,2,4],
  "A contingency table records two categorical variables for each individual. Each independent observation belongs to one cell. The row totals and column totals are called the margins. Under the null hypothesis the variables are independent. The alternative is that they are associated. Independence of observations is a sampling condition, while independence of the two variables is being tested.",
  ["Time of visit and drink","Of 60 morning visitors, 46 choose tea and 14 juice. Of 40 afternoon visitors, 24 choose tea and 16 juice. Overall 70 of 100 choose tea. Under independence the estimated tea proportion is 0.7 in each time group. Expected morning counts are 42 and 18, and afternoon counts are 28 and 12. Both sets of margins agree with the original table."]);
ask("State the null hypothesis","Each visitor is surveyed once. A researcher records the time group, morning or afternoon, and the chosen drink, tea or juice. Which null hypothesis is appropriate for a test of independence?",
  margins,start(4,0),"Time group and drink choice are independent","Name the two variables rather than the sample totals.",
  "The question is whether the distribution of drink choice changes with the time group.",
  "Independence means the probabilities of choosing each drink are the same across both time groups.",
  ["Both drinks are equally likely","Time group and drink choice are independent","Exactly half of visitors come in the morning","Drink choice determines the visit time"]);
ask("Complete the observed table","A survey covers 60 morning and 40 afternoon visitors. Of 70 tea drinkers, 46 visit in the morning. The only other drink is juice. Give the afternoon counts for tea and juice in that order.",
  margins,start(4,0),[24,16],"Use the tea column total, then the afternoon row total.",
  "The afternoon tea count is ~70-46=24~.",
  "The afternoon juice count is ~40-24=16~.","ordered");
ask("Find the estimated joint probability","Among 100 visitors, 60 visit in the morning and 70 choose tea. Using these marginal proportions and assuming independence, find the estimated probability of a morning visitor who chooses tea in a random selection from all visitors.",
  margins,start(4,0),"21/50","The selection is from the whole group.",
  "The two marginal proportions are ~60/100~ and ~70/100~.",
  "Under independence multiply them to give ~0.6(0.7)=0.42=21/50~.");
ask("Recover a missing expectation","Under independence a table with 60 morning and 40 afternoon visitors has a total of 30 juice drinkers out of 100. Calculate the expected afternoon juice count.",
  margins,start(4,0),12,"Apply the overall juice proportion to the afternoon total.",
  "The estimated juice proportion is ~30/100~.",
  "Multiplication gives ~40(30/100)=12~.");
ask("Separate two kinds of independence","A researcher records the same visitors on several days and treats every visit as an independent observation. Which issue must be addressed?",
  margins,start(5,1),"Repeated responses from one visitor may be dependent","Think about the observational unit.",
  "The responses of one visitor may be related across days.",
  "Repeated visits can violate the sampling assumption even when the two variables under investigation happen to be independent.",
  ["Tea and juice must have equal totals","The row totals must be identical","Repeated responses from one visitor may be dependent","The variables must be known to be independent beforehand"]);

section("Predict every cell from the margins",undefined,10,[6,7,9,10],
  "Let ~R_i~ be row i's total, ~C_j~ column j's total and N the grand total. Independence gives an estimated joint probability ~(R_i/N)(C_j/N)~. Multiply by N to obtain ~E_{ij}=R_iC_j/N~. Check every expectation is at least five. Each row and column of the expected table should add to its observed total.",
  ["Colours at two stalls","At stalls A and B, 150 visitors each choose one colour. There are 60 at A and 90 at B. The totals for red, blue and gold are 30, 45 and 75. Stall A accounts for 40% of all visitors, so its expected row is 12, 18, 30. Subtract from the column totals to obtain 18, 27, 45 at stall B."]);
ask("Predict the blue count","At stall A there are 60 of the 150 visitors. In total 45 choose blue. How many blue choices are expected at A under independence?",
  product,start(6,0),18,"Take the proportion visiting A of the total blue choices.",
  "The marginal proportion visiting A is ~60/150=0.4~.",
  "The expected blue count at A is ~45(0.4)=18~.");
ask("Restore the second expected row","Totals for red, blue and gold are 30, 45 and 75. The expected row for stall A is 12, 18 and 30. Give the three expected counts at the only other stall, B, in the same order.",
  product,start(5,0),[18,27,45],"Each expected column has the observed column total.",
  "Subtract 12, 18 and 30 from the respective column totals.",
  "The results are 18, 27 and 45. The row sums to 90.","ordered");
ask("Work backwards from a prediction","An expected cell count under independence is 18. Its row total is 60 and the grand total is 150. Find the column total.",
  product,start(4,0),45,"Rearrange the product of the margins.",
  "If the column total is C then ~60C/150=18~.",
  "Hence ~C=18(150)/60=45~.");
ask("Measure a blue shortfall","Twelve visitors at stall A choose blue against an expectation of 18. Find this cell's contribution to the Pearson statistic.",
  product,start(6,0),2,"Use the expected count in the denominator.",
  "The difference is ~12-18=-6~.",
  "Its squared contribution is ~36/18=2~.");
ask("Compare equal discrepancies","One count exceeds its expectation of 12 by six. Another exceeds its expectation of 30 by six. Find the first contribution divided by the second.",
  product,start(6,1),"5/2","The numerators are equal.",
  "The two contributions are ~36/12~ and ~36/30~.",
  "Divide to obtain ~30/12=5/2~. Smaller expected counts give larger weights.");

section("Complete a two-by-two test",undefined,11,[11,12,14,15],
  "Use ~X^2=\\sum (O-E)^2/E~ over the interior cells only. Never count marginal totals as observations. For r rows and c columns the degrees of freedom are ~(r-1)(c-1)~. Use the ordinary Pearson statistic without a continuity adjustment. Large values challenge independence.",
  ["Gate and travel mode","For 80 independent visitors, bus and walk counts are 24 and 16 at East, 16 and 24 at West. Test independence of gate and mode against association. The row and column totals are all 40. Each expectation is 20. The statistic is ~4(16/20)=3.2~. On row 1 the 5% upper value is 3.841. There is insufficient evidence of an association at this level."]);
ask("Locate the fourth cell","At East, 24 visitors arrive by bus and 16 on foot. At West, 16 arrive by bus. In total there are 80 visitors. Find the number walking to West.",
  four,start(3,0),24,"Count the visitors already classified.",
  "The three known counts add to ~24+16+16=56~.",
  "The remaining count is ~80-56=24~.");
ask("Count the free cells","A two-by-two contingency table has both row totals and both column totals fixed. Once the top left cell is chosen within its allowed range, the other three follow. Find the degrees of freedom.",
  four,start(3,0),1,"Only one choice can be made independently.",
  "The top right and bottom left cells follow by subtracting the first entry from their respective margins.",
  "The final cell is then fixed, leaving ~(2-1)(2-1)=1~ degree of freedom.");
ask("Calculate all four terms","Bus and walk counts at East are 25 and 15. At West they are 15 and 25. All expected counts under independence are 20. Find the Pearson statistic without an adjustment.",
  four,start(4,0),5,"Each discrepancy has magnitude five.",
  "Every cell contributes ~25/20=1.25~.",
  "The four terms sum to 5. The margins give no extra terms.");
ask("Interpret a rejection","A two-by-two survey of gate and travel mode gives statistic 5 with one degree of freedom. The upper 5% cut is 3.841. Which conclusion is appropriate?",
  four,start(4,0),"There is evidence of association between gate and travel mode","Use the alternative hypothesis in context.",
  "Since ~5>3.841~, reject independence at 5%.",
  "The data suggest an association. A survey alone does not show that the gate caused the choice of travel mode.",
  ["Using a gate causes bus travel","The variables are proved independent","There is evidence of association between gate and travel mode","Exactly five visitors are unusual"]);
ask("Increase the sample size","A fresh independent survey has counts 48, 32 in the first row and 32, 48 in the second. Under independence each expectation is 40. Find the statistic.",
  four,start(3,1),"6.4","Each discrepancy has magnitude eight.",
  "The four contributions each equal ~64/40=1.6~.",
  "The sum is 6.4. A larger sample can reveal evidence at the same observed proportions.");

section("Exchange rows and columns",undefined,10,[16,17,19],
  "The hypothesis of independence is symmetric in the two variables. Exchanging the rows and columns transposes the observed table and its expected table. The same terms enter the statistic, and the reference row stays the same. This is different from joining categories.",
  ["Two questions, three possible choices","The first response is A or B and the second is X, Y or Z. The observed rows are 20, 25, 15 and 5, 25, 10. Their expected rows are 15, 30, 15 and 10, 20, 10. The statistic is ~25(1/15+1/30+1/10+1/20)=6.25~. There are two degrees of freedom. As 6.25 exceeds 5.991, there is evidence of association at 5%."]);
ask("Use the table dimensions","A table has two response categories down the side and three across the top, excluding totals. Find the degrees of freedom for testing independence.",
  turn,start(5,0),2,"Use the number of categories of each variable.",
  "The two adjusted dimensions are ~2-1=1~ and ~3-1=2~.",
  "Their product is 2.");
ask("Transpose one column","For columns X, Y and Z, observed row A is 20, 25, 15 and row B is 5, 25, 10. After transposing, what is the new row X in column order A, B?",
  turn,start(5,1),[20,5],"Read down the original first column.",
  "The X response was recorded for 20 people in A and 5 in B.",
  "The ordered row is 20, 5. Its total remains 25.","ordered");
ask("Recover a last row","A three-by-two table has column totals 60 and 40. The first two rows are 20, 5 and 25, 25. Give the last row from left to right.",
  turn,start(5,1),[15,10],"Work down the two columns independently.",
  "The first remaining count is ~60-20-25=15~.",
  "The second is ~40-5-25=10~. Together they make the last row of 25.","ordered");
ask("Test a rectangular table","Observed rows are 20, 25, 15 and 5, 25, 10. Under independence the expected rows are 15, 30, 15 and 10, 20, 10. Calculate the statistic.",
  turn,start(5,0),"25/4","The third column contributes zero.",
  "The four remaining cells have squared discrepancies of 25.",
  "The reciprocal expectations sum to ~1/15+1/30+1/10+1/20=1/4~. The total is ~25/4~.");
ask("Predict a transposed test","A two-by-three independence test has statistic 6.25 on two degrees of freedom. What happens when the identical observations are displayed as three rows and two columns?",
  turn,start(5,1),"Both the statistic and reference row stay the same","Examine the terms as well as the table dimensions.",
  "Each term moves to the transposed position without changing its value.",
  "The product of the adjusted dimensions is unchanged, so the decision also stays the same.",
  ["The statistic doubles","Both the statistic and reference row stay the same","The new reference row is 3","The two variables must now be independent"]);

section("Interpret a larger table",undefined,12,[21,22,24,26],
  "A larger table may contain many small contributions and a few large ones. Use all interior cells to test the global hypothesis. Inspect individual discrepancies to describe a pattern, but do not treat each as a separate test of significance. Check the chosen significance level before reporting.",
  ["Session and activity choice","In sessions I, II and III the counts for Art, Lab and Talk are 27, 13, 20 then 13, 27, 20 then 20, 20, 20. All row and column totals are 60. Each expectation is ~60(60)/180=20~. The statistic is ~4(49/20)=9.8~ on four degrees of freedom. At 5% it exceeds 9.488. There is evidence of association between session and activity choice."]);
ask("Predict a single activity count","At a festival 180 independent attendees each report one session and one activity. Of these, 60 attend session I and 60 choose Art overall. Under independence, find the expected Art count for session I.",
  choice,start(6,0),20,"Use the product of the two marginal totals.",
  "The overall proportion choosing Art is ~60/180=1/3~.",
  "Among the 60 attendees of session I the expectation is ~60/3=20~.");
ask("Find the larger table's reference row","The festival data have three sessions and three activity categories, with every expected count equal to 20. Find the degrees of freedom.",
  choice,start(6,0),4,"Exclude the totals row and totals column.",
  "There are three categories on each axis.",
  "The reference row is ~(3-1)(3-1)=4~.");
ask("Calculate from a pattern","Four cells of a three-by-three table differ from their expected counts of 20 by seven in magnitude. The other five agree exactly. Find the statistic.",
  choice,start(6,0),"9.8","Count each departure once.",
  "Each of the four changing cells contributes ~7^2/20~.",
  "The total is ~196/20=9.8~.");
ask("Use two significance levels","On four degrees of freedom the upper values are 9.488 at 5% and 13.277 at 1%. A test of independence gives 9.8. How strong is the evidence?",
  choice,start(6,1),"Significant at 5% but not at 1%","Locate 9.8 between the stated critical values.",
  "The statistic exceeds 9.488 but is below 13.277.",
  "It is in the rejection region at 5% only. The p-value lies between 0.01 and 0.05.",
  ["Significant at both levels","Significant at 1% only","Significant at 5% but not at 1%","The p-value is exactly 0.05"]);
ask("Find the first decisive transfer","In a three-by-three table four deviations have magnitude d and the other five vanish. All expected cells are 20. Find the smallest positive integer d giving a statistic above 9.488.",
  choice,start(6,0),7,"Solve for the square of the departure.",
  "The statistic is ~4d^2/20=d^2/5~. Hence ~d^2>47.44~.",
  "Six gives 36 and seven gives 49, so 7 is the first integer that works.");
ask("Describe the direction","In session I there are 27 choices of Art against an expectation of 20 and 13 choices of Lab against 20. Which description matches these data?",
  choice,start(6,0),"More Art and fewer Lab choices than expected under independence","Use the signs of the original differences.",
  "The Art difference is positive seven. The Lab difference is negative seven.",
  "The squared terms are equal but the original signs identify the direction of the pattern.",
  ["More Art and fewer Lab choices than expected under independence","Both activities are above expectation","The session caused seven choices to change","Equal squared terms imply equal observed counts"]);
ask("Identify a missing condition","Each attendee could tick several activities and every tick was entered separately in a table treating ticks as independent people. Why is an ordinary independence analysis questionable?",
  choice,start(5,0),"Several cells may contain responses from the same person","Check whether the table classifies independent units.",
  "One attendee can now contribute several related observations.",
  "The usual table requires one classification per independent individual. The recording design needs to be taken into account.",
  ["The table must have only two columns","Several cells may contain responses from the same person","All the margins have to be different","Association is assumed in advance"]);

section("Exit check · move from a table to a statement",undefined,7,[28,29,30],
  "Name the variables, form expectations from the margins, check conditions, calculate the statistic and select the row from the final dimensions. End with a statement about association in the population being studied.",
  ["Another visitor survey","Morning tea and juice counts are 46 and 14, afternoon counts 24 and 16. The expected rows are 42, 18 and 28, 12. The statistic is ~16(1/42+1/18+1/28+1/12)=200/63~. It is below 3.841 on row 1, so there is insufficient evidence of association at 5%."]);
ask("Exit · recover the margins","The red, blue and gold counts at stall A are 18, 12 and 30. At B they are 12, 33 and 45. Give the three colour totals in that order.",
  product,start(6,0),[30,45,75],"Add the two stalls within each colour.",
  "Red gives ~18+12=30~ and blue gives ~12+33=45~.",
  "Gold gives ~30+45=75~. The three totals add to 150.","ordered");
ask("Exit · use four nonzero terms","The observed rows at two stalls are 18, 12, 30 and 12, 33, 45. The expected rows are 12, 18, 30 and 18, 27, 45. Find the exact statistic.",
  product,start(6,0),"25/3","The four nonzero discrepancies each have magnitude six.",
  "The contributions are ~36/12,36/18,36/18~ and ~36/27~.",
  "Their sum is ~3+2+2+4/3=25/3~.");
ask("Exit · report the association","For a two-by-three table of stall and colour, the statistic is ~25/3~. All expected counts reach five and the 5% upper value on row 2 is 5.991. What should be reported?",
  product,start(6,0),"There is evidence of association between stall and colour","Compare with the critical value for the final dimensions.",
  "There are two degrees of freedom and ~25/3>5.991~.",
  "Reject independence at 5%. This does not establish a causal effect of the stall.",
  ["All colours must be equally popular","The stall causes a preference","There is evidence of association between stall and colour","There is no evidence because one column matches"]);

export const fsChiIndependenceDeck=assemble(advancedLessons.find(l=>l.id==="fsChiIndependence")!,groups,cards,{model:margins,seed:start(4,0)},{
  hook:"A stall attracts more visitors than its neighbour. Does a larger count of blue choices there tell you that its visitors have a stronger preference for blue?",
  objective:"Use a contingency table to calculate expected frequencies under independence, test for association and explain what the data support.",
  success:"I can recover missing counts, preserve both margins, use the final table dimensions and distinguish association from cause.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Independence",
  homework:"A survey of 120 different visitors records museum floor and guide choice. On the lower floor 36 use audio and 24 use print. Upstairs 24 use audio and 36 use print. State the hypotheses and construct the expected table. Compute the statistic and degrees of freedom. Use the 5% cut of 3.841 to interpret the association.",
  examples,notes:[
    ["Observation","Each independent person contributes to one cell for the two variables."],
    ["Expectation","Multiply the two marginal totals and divide by the grand total."],
    ["Margins","Check that predicted counts preserve every row and column sum."],
    ["Reference","Multiply the number of rows less one by the number of columns less one."],
    ["Conclusion","Describe evidence of association without claiming that one variable caused the other."]
  ]
});
