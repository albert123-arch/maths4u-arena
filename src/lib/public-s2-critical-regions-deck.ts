import {advancedLessons} from "./public-advanced-lessons";
import type {S2RegionsModel} from "./public-s2-critical-regions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2RegionsModel>();
const a="s2RegionsEdge",b="s2RegionsBudget",c="s2RegionsBoth",d="s2RegionsAcceptance",e="s2RegionsContext";
const start=(...v:number[])=>[...v,0];

section("Draw the boundary",undefined,10,[1,2,4],
  "A critical region, also called a rejection region, lists all values of a statistic that lead us to reject ~H_0~. The critical value is a boundary. For integer counts ~X\\ge c~ includes c, whereas ~X>c~ starts at ~c+1~. Write the possible counts before deciding what lies outside the region.",
  ["A machine alarm","A machine sounds an alarm if at least 12 out of 16 pieces show a defect. The alarm region is ~X\\ge12~, meaning 12, 13, 14, 15 or 16. A count of 12 triggers the alarm. The largest count that does not trigger it is 11."]);
ask("An inclusive lower end","A count can be any integer from 0 to 16. How many possible counts are in the region ~X\\le3~?",
  a,start(0,0,0),4,"Do not drop zero.",
  "The qualifying counts are 0, 1, 2 and 3.",
  "There are four values including the boundary 3.");
ask("Count an upper region","For a count from 0 through 16, how many outcomes are in the critical region ~X\\ge12~?",
  a,start(12,0,0),5,"Include both 12 and 16.",
  "The count starts at 12 and ends at 16.",
  "The number of integers is ~16-12+1=5~.");
ask("Strict inequality","A test rejects for an integer count ~X>9~. What is the smallest count causing rejection?",
  a,start(9,0,0),10,"Test equality at 9 first.",
  "The value 9 fails the strict inequality.",
  "The next integer is 10 and it is included.");
ask("Complement of a lower tail","A test rejects when ~X\\le4~. Find the smallest integer in the non-rejection region.",
  a,start(4,1,1),5,"Reverse the inequality and exclude the original boundary.",
  "Non-rejection means ~X>4~.",
  "The first such integer is 5.");
ask("Exactly on the boundary","An upper test has critical region ~X\\ge13~ and observes 13. What is the decision?",
  a,start(13,0,0),"Reject the null","Inspect the equality part of the inequality.",
  "The rejection region includes 13 as its smallest count.",
  "The observed count is in the region, so reject the null using the planned rule.",["Reject the null","Do not reject because the count equals the boundary","Repeat the test until the count changes"]);

section("Fit a discrete tail to a level",undefined,10,[6,7,9,10],
  "Compute probabilities using the null distribution. For an upper test find the smallest c for which ~P(X\\ge c)\\le\\alpha~. Check that including ~c-1~ would exceed the level. For a lower test find the largest allowed cutoff. Discrete probabilities change in steps, so the actual size can be strictly less than the nominal level.",
  ["Inspect neighbouring tails","Suppose ~X\\sim\\mathrm B(16,0.5)~ under the null. The upper tails at 12 and 11 have probabilities 0.03841 and 0.10506 to five places. At 5 percent, ~X\\ge12~ fits while ~X\\ge11~ is too large. The actual significance level is about 3.84 percent."]);
ask("Use a 1 percent budget","An upper test has null tail probabilities 0.01064 at 13 and 0.00209 at 14. At level 0.01 find the smallest allowed cutoff.",
  b,start(0,0,0),14,"The probability must not exceed the chosen budget.",
  "The tail starting at 13 is slightly too large because ~0.01064>0.01~.",
  "The tail at 14 is small enough, so the correct boundary is 14.");
ask("A lower-tail cutoff","Under a null model, ~P(X\\le4)=0.03841~ and ~P(X\\le5)=0.10506~ to five places. Find the largest allowed lower-tail cutoff at 5 percent.",
  b,start(4,1,0),4,"Expand the lower region until the next count would use too much probability.",
  "Including 4 costs 0.03841, below 0.05.",
  "Including 5 would exceed 0.05, so the region ends at 4.");
ask("Same region at two levels","Upper-tail probabilities at 11 and 12 are 0.10506 and 0.03841. What is the smallest allowed cutoff for a 10 percent upper test?",
  b,start(9,0,0),12,"Compare the tail at 11 with 0.10.",
  "The probability 0.10506 still exceeds the new level.",
  "Since 0.03841 is small enough, 12 remains the cutoff.");
ask("One more count","At a level of 0.11, the null tail probabilities starting at 10, 11 and 12 are 0.22725, 0.10506 and 0.03841. What is the smallest allowed cutoff?",
  b,start(10,0,0),11,"Find the widest valid upper tail.",
  "The tail at 10 exceeds 0.11, but the tail at 11 does not.",
  "The largest allowed region begins at 11. Starting at 12 would discard a permitted outcome.");
ask("Actual size from a rule","A test uses a nominal level of 0.05. Its null rejection probability is exactly 0.0384. What is its actual size as a percentage?",
  b,start(4,0,1),3.84,"Convert the probability of rejection under the null.",
  "The rule rejects a true null with probability 0.0384.",
  "Multiplying by 100 gives 3.84 percent, below the nominal 5 percent.");

section("Combine disjoint critical tails",undefined,11,[11,12,14,15],
  "In an equal-tail design allocate at most ~\\alpha/2~ to each tail. Find the left and right cutoffs separately. Add the two actual tail probabilities to find the size. Even with equal budgets the two actual probabilities can differ, especially when the null distribution is skewed.",
  ["A two-sided change","Under ~\\mathrm B(16,0.5)~, each of the tails ~X\\le3~ and ~X\\ge13~ has probability about 0.01064. Moving either cutoff one count inward would increase that tail to 0.03841. At 5 percent the per-tail limit is 0.025, so reject at or below 3 or at or above 13. Using full precision gives size about 0.02127."]);
ask("Allocate probability","A test for a change uses two equal tail budgets and a total significance level of 0.10. What probability is available per tail?",
  c,start(0,0,0),"1/20","Both tails share the total.",
  "Divide the probability 0.10 equally.",
  "Each receives ~0.10/2=0.05=1/20~.");
ask("A symmetric rule","In a symmetric null distribution on 0 through 16, the lower rejection tail is ~X\\le3~. Find the start of the reflected upper tail.",
  c,start(3,0,0),13,"The centre is 8.",
  "The boundary 3 is five below the centre.",
  "The reflected boundary is five above it, at ~8+5=13~.");
ask("An asymmetric model","A 5 percent test uses equal tail budgets. Lower cumulative probabilities at counts 1 and 2 are 0.00976 and 0.04509. Upper-tail probabilities at 9 and 10 are 0.06706 and 0.02286. Give the two rejection boundaries, lower first.",
  c,start(6,1,0),[1,10],"Check each side against 0.025 separately.",
  "On the left, 1 fits and 2 does not. On the right, 9 does not fit but 10 does.",
  "The rejection rule is ~X\\le1~ or ~X\\ge10~, so enter 1 and 10.","ordered");
ask("Actual area of both tails","Two disjoint rejection tails have exact null probabilities 0.045 and 0.023. Find the actual total rejection probability.",
  c,start(10,1,1),"17/250","The two events cannot happen together.",
  "The probability of their union is ~0.045+0.023=0.068~.",
  "Simplification gives ~68/1000=17/250~.");
ask("An incorrect sum","A student tests at 5 percent with two tails and chooses null tail areas of 0.04 each. What total rejection probability results?",
  c,start(14,0,1),"2/25","Add the two distinct tails before comparing with 0.05.",
  "The total is ~0.04+0.04=0.08~.",
  "This is ~2/25~, exceeding the allowed 0.05. The chosen region is too large.");

section("Read the non-rejection region",undefined,10,[16,17,19],
  "The complement of the critical region is often called the acceptance region. An outcome here means there is insufficient evidence to reject the null. It does not prove the reference parameter correct. For an integer count, remove both included rejection boundaries when listing the remaining values.",
  ["A central set of counts","Reject if ~X\\le3~ or ~X\\ge13~. Non-rejection requires ~3<X<13~, so counts 4 through 12 remain. An observation of 12 does not lead to rejection. Increasing the count by one changes the decision."]);
ask("Largest count retained","A rule rejects for ~X\\ge12~. What is the largest integer in the acceptance region?",
  d,start(0,0,0),11,"The boundary belongs to the rejection region.",
  "The complement is ~X<12~.",
  "Its largest integer is 11.");
ask("Both endpoints","The rejection region is ~X\\le3~ or ~X\\ge13~. Give the smallest and largest counts in the acceptance region.",
  d,start(8,1,1),[4,12],"Move one count inside each boundary.",
  "Remaining outcomes satisfy ~3<X<13~.",
  "The first integer is 4 and the last is 12.","ordered");
ask("Count remaining outcomes","For a statistic with integer values 0 through 16 the test rejects for ~X\\le2~ or ~X\\ge14~. How many integers remain outside the rejection region?",
  d,start(12,1,0),11,"Start at 3 and stop at 13.",
  "The remaining counts are 3 through 13 inclusive.",
  "Their number is ~13-3+1=11~.");
ask("Probability of non-rejection","Under the null, two disjoint critical tails have probabilities 0.014 and 0.019. Find the probability that the test does not reject.",
  d,start(7,1,1),"967/1000","First calculate the actual rejection probability.",
  "The two tails total ~0.014+0.019=0.033~.",
  "The complementary probability is ~1-0.033=0.967~.");
ask("Explain acceptance","A result lies in the acceptance region for a test of whether attendance has risen. What should be reported?",
  d,start(6,0,1),"There is insufficient evidence of a rise","Identify the alternative that required evidence.",
  "A rise would need an outcome in the upper rejection region. The observed value is outside it.",
  "There is insufficient evidence for a rise at the chosen level. The true rate remains uncertain.",["Attendance has certainly stayed fixed","There is insufficient evidence of a rise","The attendance rate is now zero"]);

section("Put the decision into context",undefined,12,[21,22,24,26],
  "Read the claim and identify the count, exposure and reference probability. State the rejection rule before comparing it with the observed count. Report evidence for the specified direction at the chosen level. A result in the opposite direction cannot justify switching the alternative after inspection.",
  ["A quality inspection","A process has a reference fault probability of 0.25. For 16 independent parts test for an increase at 5 percent. Upper probabilities from counts 7 and 8 are about 0.07956 and 0.02713. Thus reject at 8 or more. Observing 7 does not give sufficient evidence that the fault probability has risen."]);
ask("The statistic","A technician counts faulty parts among 16 independent parts. Under the reference model each part is faulty with probability 0.25. Find the expected fault count under the null.",
  e,start(0,0,0),4,"Multiply the number of trials by the reference probability.",
  "The null distribution is ~\\mathrm B(16,0.25)~.",
  "The mean is ~16(0.25)=4~ faults.");
ask("Decide at the cutoff","An upper 5 percent test for a fault probability above 0.25 rejects at 8 or more faults in 16. Eight faults are observed. Which conclusion follows?",
  e,start(8,0,0),"There is evidence that the fault probability exceeds 0.25","Check whether the boundary is included.",
  "Eight is in the rejection region. Reject the reference model at the stated level.",
  "The data provide evidence of an increase above 0.25. The observed fraction alone does not give the exact population probability.",["The fault probability must equal 0.5","The process is proved unchanged","There is evidence that the fault probability exceeds 0.25"]);
ask("A different risk limit","For an upper fault test, null probabilities starting at 6 and 7 faults are 0.18965 and 0.07956. At level 0.10 find the smallest count giving rejection.",
  e,start(7,0,1),7,"Use the new level rather than a previous cutoff.",
  "The probability starting at 6 is above 0.10. Starting at 7 gives a probability below 0.10.",
  "Therefore the rejection region starts at 7.");
ask("A hoped-for improvement","A lower fault test has ~P(X=0)=0.01002~ and ~P(X\\le1)=0.06348~ under the null, to five places. At 5 percent what is the largest fault count giving rejection?",
  e,start(1,1,0),0,"A lower tail includes zero.",
  "Observing zero faults has small enough probability. Adding one fault takes the probability above 0.05.",
  "Only zero faults lead to rejection. The largest count in the region is 0.");
ask("Test an improvement at 10 percent","For an improvement test the region is ~X\\le1~ at 10 percent. One fault is observed. What does this indicate?",
  e,start(1,1,1),"Evidence that the fault probability has decreased","Compare the observed count with the lower region.",
  "One fault lies in the critical region, including its boundary.",
  "The result supports a lower population fault probability at 10 percent. It does not guarantee fault-free future production.",["Evidence that the fault probability has decreased","Proof that no faults will occur","Evidence that the fault probability has increased"]);
ask("The wrong tail again","A test specifically for fewer faults rejects only at zero. Nine faults are observed. Which conclusion answers the planned question?",
  e,start(9,1,0),"There is insufficient evidence for a reduction","Apply the planned region even if the observed count is surprising.",
  "Nine does not belong to the lower rejection region.",
  "There is insufficient evidence for fewer faults. A separate investigation could examine the high count.",["This proves a reduction","There is insufficient evidence for a reduction","Change the test to obtain a significant increase"]);
ask("Why a tail can be empty","A non-negative count has null probability 0.01002 of being zero. At a 1 percent level, how many outcomes can be included in a non-randomised lower critical tail?",
  e,start(15,0,1),0,"Start with the smallest possible outcome.",
  "Zero alone already has probability greater than 0.01. Any non-empty lower tail must include zero.",
  "No non-empty lower tail meets the bound, so zero outcomes can be included.");

section("Exit check",undefined,7,[28,29,30],
  "For a discrete statistic, check both the chosen boundary and the next outcome you would include. Use the complement for non-rejection and interpret the observation in the original context.",
  ["A queue of complaints","An increase is investigated at 5 percent. The null probabilities of at least 9 and at least 10 complaints are 0.064 and 0.032. The cutoff is 10 because 9 would be too common. At 10 complaints reject and report evidence of an increase. The actual size is 3.2 percent."]);
ask("Exit · lower boundary","A count test rejects for ~X<6~. What is the largest integer giving rejection?",
  a,start(6,1,0),5,"Strict inequality excludes the value 6.",
  "The integers below 6 end at 5.",
  "Hence ~X<6~ is equivalent to ~X\\le5~ for an integer count.");
ask("Exit · combined probability","Two critical tails have exact areas 0.016 and 0.021. What is the actual size as a probability?",
  c,start(8,0,0),"37/1000","The tails are disjoint.",
  "Their areas add to ~0.016+0.021=0.037~.",
  "As a fraction this is ~37/1000~.");
ask("Exit · conclusion","A test of any change in a defect rate rejects for ~X\\le2~ or ~X\\ge14~. If 13 defects are observed, what is the decision?",
  d,start(14,1,1),"Do not reject because 13 is outside both tails","Check both inequalities.",
  "The count 13 is larger than 2 and smaller than 14. It belongs to neither critical tail.",
  "There is insufficient evidence that the rate has changed at the specified level.",["Reject because 13 is above 2","Prove that the old rate is correct","Do not reject because 13 is outside both tails"]);

export const s2RegionsDeck=assemble(advancedLessons.find(l=>l.id==="s2Regions")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why can a test planned at 5 percent reject a true null in fewer than 5 percent of cases?",
  objective:"Construct critical and acceptance regions for counts and use them to give a decision in context.",
  success:"I can check the two neighbouring tail probabilities, include boundary counts correctly and explain the actual test size.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A centre tests for an increase in daily cancellations. Under the null the upper tails starting at 7, 8 and 9 have probabilities 0.082, 0.041 and 0.019. Determine the 5 percent critical region. State the actual size and the acceptance region. Interpret a count of eight cancellations.",
  examples,notes:[
    ["Region","Include every count specified by the inequalities."],
    ["Size","Sum the null probabilities of the rejection outcomes."],
    ["Two tails","For an equal-tail design allocate at most half the level to each tail."],
    ["Complement","Acceptance means that the evidence is insufficient to reject."],
    ["Report","Name the outcome, the chosen level and the direction of the claim."]
  ]
});
