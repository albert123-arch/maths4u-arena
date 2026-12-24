import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sampling";

section("Who could be chosen?",reader,8,[1,2,3,5],"Name the population, give each sampling unit an identity and explain who could be missing.",
  ["Visit or visitor?","Four members come to a museum once each. A fifth comes three times. There are seven visits and five distinct visitors. A ticket draw represents visits. To sample people once each, first make a list with one entry per person."]);
ask("Count two populations","A gallery registers 24 distinct visitors on Monday and 31 on Tuesday. Nine came on both days and nobody visited twice in one day. Give the number of visits and the number of distinct visitors.","peVenn",[15,9,22,0,1],[55,46],
  "A return visit counts again in one total.","The two daily registers give ~24+31=55~ visits.","Nine people appear in both registers. Subtract one duplicate each to get 46 distinct visitors.","ordered");
ask("Choose the frame","A museum wants views from all visitors during a month, each person counted once. Which list best matches that population?","s8Museum",[1,1,0],"A monthly visitor list with repeat entries combined",
  "A sampling frame is the list used to select the sample.","Using individual tickets gives regular visitors more entries.","Keep one anonymous identifier per distinct visitor that month, then sample from the deduplicated list.",["Tickets from the busiest day","A monthly visitor list with repeat entries combined","Current annual pass holders only"]);
ask("Share the places","A day has 100 morning visits and 150 afternoon visits. A team samples 20% from each group. Give the two sample sizes in time order.","s8SamplePlan",[100,150,20,30],[20,30],
  "The groups contain different numbers of visits.","A fifth of 100 gives 20 morning visits.","A fifth of 150 gives 30 afternoon visits. Draw randomly within each period.","ordered");
ask("Name the method","Investigators use a random start among the first six tickets and then take every sixth ticket. What type of sampling is this?","s8Museum",[2,4,0],"Systematic",
  "After the start, the interval stays fixed.","The starting position is chosen at random and the following positions have a regular step.","This is systematic sampling. Check that there is no pattern repeating every six tickets.",["Convenience","Systematic","A census"]);
ask("What would a census need?","The team wants a census of all 30 visits in a short trial. Five ticket holders are selected and all five answer. How many visits still need a record?","s8Museum",[3,4,0],25,
  "A census covers every unit in the population.","The five replies provide data for five visits.","There are ~30-5=25~ visits left. A complete response from a sample is still a sample.");

section("Five museum visits",reader,8,[6,7,8],"Trial two selection rules on the same list. Compare the evidence and explain how repeating a trial can change an estimate.",
  ["Every sixth ticket","With 30 visits and five places, use interval ~30/5=6~. A start of 4 selects 4, 10, 16, 22 and 28. Check that every selected ticket occurs once and that ticket 34 would be beyond the end."]);
const visits="In arrival order, the 30 workshop replies are YYYYYN, YYNYNN, YNNYNY, NYNNYN and NNYNNN. Each block contains six visits. Y means yes. ";
ask("Two quick samples",visits+"Give the number of yes replies among the first five tickets and then among tickets 3, 9, 15, 21 and 27.","s8Museum",[2,3,0],[5,2],
  "Count the first five entries. For the other plan read the third entry of each block.","The first five visitors all answer yes.","The third entries are Y, N, N, N and Y. That sample has two yes replies.","ordered");
ask("A different start",visits+"Start at ticket 6 and take every sixth ticket. Give the number of yes replies and the percentage saying yes in that sample.","s8Museum",[2,6,1],[1,20],
  "Read the last reply of each block.","The five selected replies are N, N, Y, N and N. Only one is yes.","The sample percentage is ~1/5\\times100=20\\%~.","ordered");
ask("Compare with the whole list",visits+"The first five all say yes. How many of the full 30 visits actually give yes?","s8Museum",[1,1,1],14,
  "Count within each block, then combine.","The five blocks contain 5, 3, 3, 2 and 1 yes replies.","Together that gives 14. The first five overstate support in this list.");
ask("A limitation of five","One sample of five gives one yes. A different sample of five gives three. Which conclusion is justified?","s8Museum",[2,1,1],"The result can change substantially with the chosen five",
  "One response in five is worth twenty percentage points.","The two sample percentages are 20% and 60%. Both can occur on the same day.","Small samples can vary. Try more starts and use a larger representative sample before drawing a firm conclusion.",["The population must have changed","The result can change substantially with the chosen five","Every random sample is exact"]);

section("A hundred-word story",reader,12,[10,11,12,14],"Read the harbour story. Predict how many words have six or more letters. Compare two samples of fifty and check against the complete population.",
  ["Agree on the counting rule","Use each occurrence as a separate word. Ignore punctuation. In ‘A yellow flag moved slowly’, yellow and slowly qualify. The unit is a word position and two of the five positions qualify."]);
ask("A repeated word","The harbour story has 100 word positions. Count each occurrence, including repeats. If a word appears twice, how many positions does it contribute to the sampling frame?","s8Story",[1,1,6],2,
  "Decide whether the study is about occurrences or distinct spellings.","Number the words in reading order from 1 to 100. Each occurrence has a separate position.","A word that occurs twice contributes two positions, even though the spelling is identical.");
ask("Trial both halves of the grid","Take the odd word positions, then the even ones. Underline words with at least six letters. Across ten rows the odd-position counts are 1, 2, 1, 2, 0, 3, 3, 3, 2, 3. The even counts are 4, 1, 2, 4, 3, 2, 3, 1, 2, 3. Give the two totals in order.","s8Story",[1,1,6],[20,25],
  "Each row has ten words and contributes five positions to each sample.","The first five odd counts total 6 and the last five total 14. This gives 20.","Even positions give 14 in the first half and 11 in the second. That makes 25. Switch the selection rule to compare.","ordered");
ask("Estimate from the odd positions","Twenty of the fifty odd positions contain words of at least six letters. What percentage does this sample suggest for the story?","s8Story",[1,1,6],40,
  "Use the sample size for the denominator.","The observed fraction is ~20/50~.","The estimate is 40%. This describes a sample, so check another selection.");
ask("Combine with care","The fifty odd positions contain 20 qualifying words. The fifty even positions contain 25. What is the exact percentage of qualifying words among the 100 occurrences?","s8Story",[2,1,6],45,
  "Do these samples overlap or miss any position?","Every position occurs in exactly one sample. The counts add to 45.","The fraction is ~45/100~, giving 45%. Two separately drawn random samples of 50 could overlap.");
ask("Try a third method","A learner proposes choosing the first 50 words because they are easy to count. Which alternative gives every position a chance and guarantees 50 distinct positions?","s8Story",[3,1,6],"Draw 50 positions at random without replacement",
  "Can the same position be selected twice?","Repeated random draws with replacement can reuse a position. Taking the first half excludes the ending.","Draw from all 100 positions and remove each selected number before the next draw. Try several example draws.",["Take the first five sentences","Draw 50 positions at random without replacement","Draw 50 times with replacement"]);

section("Allocate fifty places",reader,6,[15,16,17],"Decide whether the aim is to compare two groups or to reflect their shares of a population.",
  ["Proportional selection","With 80 juniors and 120 seniors, a sample of 50 uses a quarter of each group. Draw 20 juniors and 30 seniors at random from their lists. Check the total before sending invitations."]);
ask("Two year groups","A school has 60 learners in group A and 140 in B. Allocate 50 places in proportion to those sizes. Enter A then B.","s8SamplePlan",[60,140,15,35],[15,35],
  "Find the common sampling fraction.","The fraction is ~50/(60+140)=1/4~.","Select 15 in A and 35 in B. Their sum is 50.","ordered");
ask("An advantage with a cost","A team draws 25 at random from each of two differently sized year groups. What is one advantage for a direct comparison?","s8SamplePlan",[60,140,25,25],"Both groups contribute the same number of observations",
  "Consider a comparison between groups separately from a whole-school estimate.","The smaller group has 25 observations too. It cannot disappear from the comparison.","Pooling the results without adjustment would give that smaller group too much weight in a whole-school estimate.",["The overall sample automatically matches the school proportions","Both groups contribute the same number of observations","All sources of bias are removed"]);
ask("A third group","A competition has 72 entrants in A, 48 in B and 80 in C. Share 50 places proportionally. How many belong to group C?","s8SamplePlan",[120,80,30,20],20,
  "Combine A and B in the first bar of the model.","There are 200 entrants. Group C contributes ~80/200~ of them.","Allocate ~50\\times80/200=20~ places to C. The other groups receive 18 and 12.");

section("Compare two surveys",reader,11,[18,19,21,23,25],"Use frequencies to check claims about proportions. State the limits of the evidence before recommending a change.",
  ["Give the denominator","One sample gives 15 yes replies among 25 responses. Another gives 18 among 36. Although the second count is larger, the first percentage is 60% and the second is 50%. Check that the same question and selection rule were used."]);
ask("Read the response counts","Group A gives 18 yes and 6 no replies. Group B gives 21 yes and 14 no. Find the total number of replies in A and then B.","dataCompare",[18,6,21,14],[24,35],
  "Each reply belongs to one of two categories.","Group A has ~18+6=24~ replies.","Group B has ~21+14=35~ replies. These are the two denominators.","ordered");
ask("Look past the larger count","In A, 18 of 24 say yes. In B, 21 of 35 say yes. Which group has the higher percentage of yes replies?","dataCompare",[18,6,21,14],"Group A",
  "Compare 18 divided by 24 with 21 divided by 35.","The percentage in A is 75%. In B it is 60%.","Group A leads by 15 percentage points even though the number saying yes is smaller.",["Group A","Group B","Equal percentages"]);
ask("A tie in proportion","A gives 12 yes and 8 no replies. B gives 18 yes and 12 no. What percentage say yes in each group? Enter the common percentage.","dataCompare",[12,8,18,12],60,
  "Reduce each fraction.","The fractions ~12/20~ and ~18/30~ both reduce to ~3/5~.","The common percentage is 60%. The samples have different sizes.");
ask("One wording for both groups","One group is asked about a ‘much-needed’ shelter. Another group is simply asked about a shelter. Which change would make the comparison fairer?","s8PilotForm",[1,2],"Use the same neutral question in both groups",
  "Which words already express a view?","The phrase ‘much-needed’ can encourage support.","Ask both groups the same neutral question. Keep the answer options and the collection conditions consistent.",["Use more positive adjectives in both","Use the same neutral question in both groups","Ask only supporters in both groups"]);
ask("Volunteers at a meeting","A town survey of playgrounds takes the first 30 volunteers at a sports meeting. What is the main risk when using it to describe all residents?","s8SamplePlan",[100,150,30,0],"People who missed the meeting have no route into the sample",
  "Trace the steps required for inclusion.","Residents must attend and volunteer early. Those with strong interests may be more willing to reply.","Many residents are excluded. Consider a wider list with random selection across neighbourhoods.",["The sample contains exactly 30","People who missed the meeting have no route into the sample","Every resident had an equal chance"]);
ask("Missing opinions","A survey of 50 selected people receives 22 yes replies and 13 no replies. The remaining people do not reply. Give the smallest and largest possible numbers who support the proposal among all 50.","dataReplies",[22,13,15,0],[22,37],
  "Try both extreme assumptions about the missing replies.","There are ~50-22-13=15~ unknown opinions. If none support the proposal the total is 22.","If all 15 support it, the total is ~22+15=37~. Neither extreme is established by the data.","ordered");
ask("Can you claim a majority?","Of 50 people, 22 say yes, 13 say no and 15 do not reply. Does this prove a majority of the 50 support the proposal?","dataReplies",[22,13,15,1],"There is insufficient evidence",
  "A majority of 50 needs at least 26.","Support could be as low as 22 or as high as 37.","The possible range crosses the majority threshold. A majority among respondents alone does not settle the question.",["A majority is certain","A majority is impossible","There is insufficient evidence"]);
ask("Close the gap","Among 50 selected people, 22 have said yes, 13 have said no and 15 have yet to reply. How many extra yes replies would guarantee a strict majority of the 50?","dataReplies",[22,13,15,2],4,
  "Exactly half would be a tie.","A strict majority requires 26 people.","A further ~26-22=4~ yes replies secure it, whatever the other people decide.");

section("Select papers for a second check",reader,9,[26,27,28],"Write a reproducible selection rule. Look for a pattern in the list before using a fixed step.",
  ["Use a random start","To check eight of 80 papers at a regular interval, use step 10. Start at a random position from 1 to 10. With a start of 7, the last selection is ~7+7\\times10=77~. A repeated bundle pattern could affect this plan."]);
ask("Ten from a hundred","A teacher selects ten of 100 papers systematically. The random start is 6. Give the step and the final paper number.","s8Scripts",[1,6,0],[10,96],
  "Ten selections involve nine jumps after the start.","The interval is ~100/10=10~.","Starting with 6, the tenth is ~6+9\\times10=96~.","ordered");
ask("A repeated position","Every bundle contains ten papers arranged in the same order by question choice. A check selects papers 10, 20, 30 and so on. Which improvement still checks exactly one paper per bundle?","s8Scripts",[1,10,1],"Draw a position independently at random within each bundle",
  "Where in each bundle does the fixed step land?","It selects the last position every time, so one question choice could dominate.","Draw a random position separately in each bundle. Each bundle contributes once and positions can vary.",["Select the first paper of every bundle","Draw a position independently at random within each bundle","Draw ten papers from the first bundle"]);
ask("Check the coverage","A systematic sample uses papers 3, 13, 23 and so on, up to 100. How many selections fall in papers 1–40 and how many in 41–100?","s8Scripts",[1,3,1],[4,6],
  "Separate the papers into bundles of ten before counting.","Papers 3, 13, 23 and 33 are in the first 40.","The other six run from 43 to 93. Check ~4+6=10~.","ordered");

section("Exit · justify a sample",reader,6,[29,30,31],"Calculate a group allocation, test a claim about missing replies and check a selection interval.");
ask("Exit · match the population","A team has 80 younger and 120 older members. How many younger members belong in a proportional sample of 35?","s8SamplePlan",[80,120,14,21],14,
  "Find the younger fraction in the whole team.","The fraction is ~80/200=2/5~.","The younger group receives ~35\\times2/5=14~ places.");
ask("Exit · a silent group","A survey invites 40 people. Eighteen say yes and 12 say no. What is the largest possible number of supporters among all 40?","dataReplies",[18,12,10,2],28,
  "Only a recorded no rules out support in this model.","Ten opinions are unknown.","All ten might be yes. The upper limit is ~18+10=28~.");
ask("Exit · start at nine","From 100 numbered papers take every tenth, starting with 9. Which paper is the tenth selected?","s8Scripts",[1,9,0],99,
  "Count the start as the first selection.","There are nine intervals after paper 9.","The tenth selection is ~9+9\\times10=99~.");

export const sampleChoicesDeck=assemble(lowerLessons[115],groups,cards,{model:"s8Museum",seed:[1,1,0]},{
  hook:"Five visitors all want the workshop. The museum has thirty replies. How could the way you picked those five change your decision?",
  objective:"Compare sampling methods, test them on visits and word positions, and justify a plan that fits a question.",
  success:"I can identify the population, explain a selection rule, compare sample proportions and show how missing replies can affect a claim.",
  codes:"8Ss.02 · 8Ss.01",
  homework:"Number 100 positions. Draw two samples of ten using different rules. Explain who could be included, how a repeating pattern could affect each result and how to improve the plan. Give one reason for keeping each method.",
  examples,notes:[
    ["Population","Name the complete set and decide what counts as one unit. Use a list that reaches that population."],
    ["Simple random","Choose distinct units at random so every sample of the specified size has the same chance."],
    ["Systematic","Select a random start and use a fixed interval. Check for a repeating pattern in the order."],
    ["Stratified","Split the population into non-overlapping groups and sample randomly within each. A proportional plan uses the same fraction throughout."],
    ["Non-response","Report both the invitations and the replies. Try extreme assumptions before making claims about everyone."]
  ]
});
