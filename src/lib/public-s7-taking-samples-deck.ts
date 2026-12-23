import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-collecting-data",summary="lower-0862-s7-averages-range",tables="lower-0862-s7-sorting-tables";

section("Who gets a voice?",reader,9,[1,3,4,6,7,9],"Identify the population and critique a small convenience sample before designing a better one.",
  ["Fast and fair are different questions","A club of 80 asks its first eight arrivals about starting earlier. This is quick. Early arrivals may find early starts easier, so ask a wider selection from the full list. A sample should represent the people named in your question."]);
ask("Name the population","A school wants to know whether Stage 7 would like a gardening club. It has four Stage 7 classes of twelve. A team asks the first six names in class A. Who is the target population?","s7Poll",[6,0,1,0],"All 48 Stage 7 learners",
  "Look for the group the school wants to describe.","The six learners are the sample. Class A is only part of Stage 7.","All four classes form the target group of 48.",["Only the first six","Only class A","All 48 Stage 7 learners"]);
ask("How were they chosen?","A list groups each class together and puts volunteers first. What is wrong with choosing the first eight names for a school volunteering survey?","s7Poll",[8,0,1,0],"The order favours volunteers from one class",
  "Look at both the class order and the order within a class.","The first eight may all come from the same class and already be keen to volunteer.","Shuffling the complete list before selecting avoids deliberately favouring early entries.",["Eight is an even number","The order favours volunteers from one class","Nobody can use a sample"]);
ask("Make the method stronger","Which plan gives every member of the 48-person list the same chance of selection and avoids duplicates?","s7Poll",[12,1,2,0],"Shuffle all 48 names and take the first 12",
  "Check who can appear and whether anyone can appear twice.","A fair shuffle followed by twelve distinct positions gives each person the same chance.","A single draw can still miss a class. Compare several shuffled draws in the model.",["Choose a dozen friends","Shuffle all 48 names and take the first 12","Take every name from class A"]);
ask("Represent every class","Four classes each contain twelve people. Choose four at random from each class. Enter the total sample size, then the number left out of the sample.","s7Poll",[16,1,3,0],[16,32],
  "Draw a separate set of four names in each class.","The sample size is ~4\\times4=16~.","There are ~48-16=32~ others. Compare with a single shuffle of 16 from the whole list, which need not give exactly four per class.","ordered");
ask("Choose the right column","To find the most popular activity across Stage 7, which field should be recorded for each sampled learner?","s7FieldCards",[7,1],"One preferred activity",
  "Think about which column can be tallied by activity.","A preference is categorical. Offer the same options and allow another answer.","Count the categories and look for the most frequent. A room code alone cannot tell you a preference.",["Room code","One preferred activity","Total school enrolment"]);
ask("Unequal response groups","Two classes reply to a club poll. A has 9 yes and 6 no. B has 12 yes and 12 no. Enter the two yes percentages, then the difference in percentage points.","dataCompare",[9,6,12,12],[60,50,10],
  "Compare fractions of each class, not just numbers of supporters.","In A the fraction is ~9/15=60\\%~. In B it is ~12/24=50\\%~.","A leads by 10 percentage points even though fewer people said yes.","ordered");
ask("Three friends agree","In a year of 48 learners, three friends all support a longer lunch. Enter the percentage supporting the idea among the three, then the number of people whose opinions are still unknown. Critique this method.","s7Poll",[3,0,1,0],[100,45],
  "Do not treat a small group of friends as the whole year.","Three out of three gives 100% of the sample. That leaves 45 unknown views.","Friends may share habits. Ask a larger random sample across the year using a neutral question.","ordered");
ask("A bigger group, same problem","A leader changes from asking three team members to asking every member of the same team about a sports day. Which weakness remains?","s7Poll",[12,0,1,0],"Non-members still have no chance of selection",
  "Bigger samples and better coverage are separate improvements.","The leader has more answers but still selects from just one team.","Use the whole year list if the decision is meant to represent the whole year.",["A larger sample never helps","Non-members still have no chance of selection","Team members cannot answer surveys"]);
ask("Compare repeated draws","Shuffle the 48 names in the model. Try several samples of six and then samples of 36. What should you generally expect from the larger random samples?","s7Poll",[6,1,3,0],"Their yes proportions usually vary less",
  "Compare the fractions of yes votes. Reveal the population after trying several draws.","Each large sample includes most of the population. A single response has less effect on its fraction.","Variation usually falls, although any one draw may still miss the population proportion.",["Every draw gives exactly half yes","Their yes proportions usually vary less","They always have a smaller yes fraction"]);

section("Make counts comparable",tables,10,[10,12,14,16,17],"Check class boundaries, build a frequency table and decide how secure a lead is.",
  ["A fragile lead","A survey gives 8 votes to red and 7 to blue. Another blue vote would tie them. The most popular category in a small sample need not be the most popular in the population."]);
ask("Time on a form","For visits of up to 60 minutes, the choices are ‘0 to 30 inclusive’ and ‘30 to 60 inclusive’. How should the form change?","s7TimeClasses",[30,1,1,30],"Use less than 30, then 30 to 60 inclusive",
  "Try a visit of exactly half an hour.","At present 30 minutes belongs to both groups.","Give 30 to only the second group. Keep 0 and 60 in the form.",["Leave it as it is","Use less than 30, then 30 to 60 inclusive","Exclude 30 from both groups"]);
ask("Turn frequencies into bars","In a sample the number of weekly club visits is 0, 1, 2, 3 or 4. The respective frequencies are 4, 8, 10, 6 and 2. A bar chart uses two learners per grid step. Enter the total sample size and the height in steps of the bar for two visits.","frqRows",[4,8,10,6,2,0],[30,5],
  "Add frequencies, then apply the vertical scale.","The frequencies sum to 30. The bar for two visits represents 10 learners.","With two per step that bar rises five steps.","ordered");
ask("Exactly two hours","Recorded whole hours online yesterday were 0, 1, 2, 3 or 4, with frequencies 3, 5, 9, 6 and 2. Enter the number reporting exactly two hours and the number reporting at least two hours.","frqRows",[3,5,9,6,2,0],[9,17],
  "Which rows are included by each phrase?","Exactly two uses just the frequency 9.","At least two also includes three and four hours, so the count is ~9+6+2=17~.","ordered");
ask("Choose a wider sample","A study of all school events uses only dates from the music calendar. Which change would improve coverage?","s7Poll",[12,0,5,0],"Sample from a list of all school events",
  "The population contains more than concerts.","A complete list allows sport, drama and other events to be included.","Select entries across the year rather than using one department.",["Use more concerts","Sample from a list of all school events","Select only the next event"]);
ask("Name the categories","A log gives the month of each school event. Which method best finds the most frequent month?","s7Month",[8,0],"Tally the twelve named months",
  "The names identify categories.","Give each event one tally in its month's row.","The row with most tallies gives a mode. Averaging month numbers does not find the busiest month.",["Tally the twelve named months","Average the month numbers","Keep only the first and last months"]);
ask("Read twelve records","A trial lists Apr, Sep, Feb, Oct, Apr, Feb, Aug, Apr, Nov, Jan, Sep, Jun. Enter the frequencies for April, September and February in that order.","s7Month",[12,0],[3,2,2],
  "Make one tally for each item, even if it repeats.","April is at positions 1, 5 and 8. September is at 2 and 11.","February is at 3 and 6. The requested counts are 3, 2 and 2.","ordered");
ask("Watch a lead change","After 12 events, April leads September by 3 to 2. Twelve more events include one in April and three in September. Enter the final frequencies of April and September, then the new lead in events.","s7Month",[24,1],[4,5,1],
  "Add new tallies to the original categories.","April reaches 4 and September reaches 5.","September now leads by one event. A larger sample changed the leading category.","ordered");
ask("How strong is the lead?","In 24 records September has 5 events, April has 4 and no other month has more than 3. Suppose all new records are for April. How many extra records would make a tie and how many in total would make April the sole leader?","s7Month",[24,1],[1,2],
  "Treat a tie and an outright lead separately.","One more April record raises its frequency to 5 for a tie.","Two extra April records raise it to 6. A lead of one is sensitive to a small change.","ordered");

section("Rate the survey itself",reader,6,[18,20,21],"Use neutral wording and explain what the replies can support.",
  ["A scale with a middle","On a five-point scale, 0 could mean very dissatisfied, 1 dissatisfied, 2 neutral, 3 satisfied and 4 very satisfied. Record no reply separately from a neutral answer."]);
ask("Choose a neutral question","Which question gives a fair start to a rating survey of a school performance?","frqRows",[1,2,5,7,5,0],"How satisfied were you with the performance?",
  "Look for wording that allows an unfavourable opinion.","Describing the show as wonderful or disappointing can influence replies.","A neutral question with a balanced scale lets each person choose a rating.",["Was our wonderful show brilliant?","How satisfied were you with the performance?","How disappointing was the show?"]);
ask("Handle a blank","A visitor leaves the rating box blank. What should the survey team record?","dataReplies",[12,8,1,0],"No response",
  "A missing answer gives no rating.","Zero may mean a very poor rating and the middle value may mean neutral.","Keep the blank as no response. Report it separately.",["A score of zero","A neutral score","No response"]);
ask("Ask both audiences","There are separate afternoon and evening performances. A survey is meant to represent all visitors. Which plan is strongest?","s7Poll",[20,1,9,0],"Randomly select ticket numbers from both performances",
  "Consider who is missing from each plan.","Using both ticket lists gives both audiences a chance of inclusion.","Choose the same sampling fraction in each if the audience sizes differ. Use the same questions.",["Ask the first afternoon row","Ask the evening performers","Randomly select ticket numbers from both performances"]);
ask("Check the satisfaction claim","Scores 0 through 4 have frequencies 1, 2, 5, 7 and 5. A score of 3 or 4 counts as satisfied. Enter the sample size, the satisfied count and the percentage satisfied.","frqRows",[1,2,5,7,5,0],[20,12,60],
  "Add the two qualifying frequencies.","The five frequencies total 20. Scores 3 and 4 account for 12 visitors.","~12/20=60\\%~ of the respondents were satisfied. This does not establish the exact figure for all visitors.","ordered");

section("Turn the page",summary,8,[22,24,26,27],"Explore variation between samples and explain the danger of using just one page.",
  ["Count consistently","Decide whether headings, captions and short final lines belong in the study. Apply the same rule on every selected page and divide the number of words by the number of included lines."]);
ask("Select a page","Which sample would best represent ordinary lines of text in a long story with both dialogue and description?","s7Pages",[1,1,0],"Random pages from throughout the story with a fixed rule for choosing lines",
  "Different kinds of writing use different line lengths.","A single conversation or one full paragraph can give a distorted result.","Choose pages across the story and use the same line rule. Avoid picking pages by the result you expect.",["The first conversation only","Only pages with long words","Random pages from throughout the story with a fixed rule for choosing lines"]);
ask("Define the unit","You want the mean number of words per complete line. Which is the unit being sampled for each count?","s7Pages",[2,1,0],"One complete line",
  "Finish the phrase ‘words per ...’.","Each recorded value should count words in one complete line.","The book is the source and a page contains several units. Keep the definition of a complete line fixed.",["One word","One complete line","The whole book"]);
ask("Contrast two pages","Five counts on page 1 are 5, 8, 7, 6, 4. Page 2 gives 10, 12, 11, 15, 12. Enter each page's total words in order and the difference between the totals.","s7Pages",[1,2,0],[30,60,30],
  "Add the five counts for each page separately.","Page 1 totals 30. Page 2 totals 60.","The gap is 30 words over the same number of lines.","ordered");
ask("Spot the overclaim","One sampled page has twice the mean words per line of another. Which conclusion is justified?","s7Pages",[1,2,1],"The choice of page can affect the estimate",
  "Think about what two pages can tell you about the rest.","These two sets of lines give different averages.","A wider selection would help estimate the whole book. The two pages do not determine every page.",["All even pages have twice as many words","The choice of page can affect the estimate","One of the counts must be wrong"]);
ask("Pool equal samples","Five lines on one page have 30 words and five on another have 60. Enter the two mean counts in order, then the pooled mean per line.","s7Pages",[1,2,1],[6,12,9],
  "Use the number of lines belonging to each total.","Divide 30 and 60 by five to get means 6 and 12.","Together there are 90 words in ten lines, so the pooled mean is 9.","ordered");
ask("Two more pages","Page 3 has line counts 8, 7, 11, 9, 10. Page 4 has 6, 5, 5, 9, 10. Combine the ten counts and enter the mean, median and range in order.","s7Pages",[3,2,0],[8,8.5,6],
  "Sort all ten counts together. Use both middle positions.","The total is ~45+35=80~, giving mean 8. The sorted list is 5, 5, 6, 7, 8, 9, 9, 10, 10, 11.","The middle pair gives 8.5 and the range is ~11-5=6~.","ordered");
ask("An unusual chapter","A sample includes only lines from a glossary. What improvement tackles the main problem?","s7Pages",[1,4,0],"Choose lines from several ordinary chapters as well",
  "A longer list from the same section may still be unrepresentative.","Glossary entries may differ from story paragraphs.","Spread the sample across the types of text you wish to describe.",["Keep adding glossary lines only","Choose lines from several ordinary chapters as well","Ignore short lines after seeing the counts"]);

section("Judge a die experiment",tables,7,[29,31,32,33],"Compare counts with equal shares and recognise what a small sample cannot settle.",
  ["An equal share is a benchmark","In 30 throws of a fair die an equal share is 5 per face. A particular experiment need not have six counts of 5. Compare results over more trials before making a judgement."]);
ask("Twelve throws","The six faces occurred 1, 2, 0, 3, 1 and 5 times in a small trial. Enter the total throws, the equal share per face and the largest frequency.","s7Face",[1,0],[12,2,5],
  "Add the six counts. Divide by the number of faces.","The sum is 12. An equal split gives 2 per face.","Face 6 appeared five times. A single small trial can vary considerably.","ordered");
ask("A larger batch","A new batch gives frequencies 9, 8, 13, 11, 9, 10. Enter the total throws, then the smallest and largest frequencies.","s7Face",[2,1],[60,8,13],
  "Read frequencies, not face labels.","The six counts sum to 60.","The smallest frequency is 8 and the largest is 13.","ordered");
ask("Compare ranges","The counts from 12 throws range from 0 to 5. From 60 throws they range from 8 to 13. Enter each range of counts, then the factor by which the sample size grew.","s7Face",[2,0],[5,5,5],
  "Subtract the smallest from the largest in each case.","The two ranges are 5 and 5. The sample grew by ~60\\div12=5~.","A difference of 5 out of 60 is a much smaller fraction of the sample than 5 out of 12.","ordered");
ask("A close comparison","In 600 throws a die gives counts 103, 96, 101, 98, 97 and 105. Enter the equal share, the greatest absolute difference from it and the range of counts.","s7Face",[4,1],[100,5,9],
  "Compare both extremes with one sixth of 600.","An equal share is 100. The largest frequency is 5 above it and the smallest is 4 below.","The largest miss is 5. The range is ~105-96=9~.","ordered");
ask("A fair verdict","A die gave no threes in twelve throws. What should a careful investigator do before declaring the die biased?","s7Face",[1,0],"Repeat many throws under the same conditions and record every face",
  "A small sample can miss a possible result.","A fair die need not show every face in just twelve throws.","A larger consistent investigation gives stronger evidence. Do not discard inconvenient results.",["Declare the die biased immediately","Discard all throws except threes","Repeat many throws under the same conditions and record every face"]);

section("Plan with a partner",reader,7,[34,35,37,38],"Fit a sample to the available time and decide how to report an unusual wait.",
  ["Budget for the whole survey","If you have 18 minutes but need 3 to explain the task, 15 remain. At 50 seconds per reply you can complete ~900\\div50=18~ replies. Allow for delays when setting a target."]);
ask("Critique and improve","One partner wants to measure waiting times by asking just the first friends to arrive. What is the best change if the target is everyone using the counter during lunch?","s7Poll",[8,0,2,0],"Sample customers across the whole lunch period",
  "Pay attention to the time when a queue might be longest.","Friends who arrive early might avoid the busiest period.","Spread observations across lunch and use a clear rule for choosing people within each time slot.",["Ask more early friends","Sample customers across the whole lunch period","Ask only people with long waits"]);
ask("How many replies fit?","A team has 25 minutes, including 4 minutes for setup. Each response takes 45 seconds. Enter the available seconds and the maximum number of complete responses.","s7SampleTime",[25,4,45],[1260,28],
  "Subtract setup time before changing units.","The team has 21 minutes, which is 1260 seconds.","~1260\\div45=28~ complete responses fit.","ordered");
ask("One unusual wait","Five waiting times are 3, 4, 4, 5 and 24 minutes. Which average is the middle observation and is less affected by the very long wait than the mean?","rngSpan",[3,4,4,5,24,0],"Median",
  "Keep the values in order and identify the middle position.","The third observation is 4 minutes. One extreme value pulls the mean upward.","Use the median to describe the middle wait and report the unusual value too.",["Mean","Median","Range"]);
ask("Explain the difference","For waits of 3, 4, 4, 5 and 24 minutes, enter the mean, median and range in minutes. Which helps show the spread?","rngSpan",[3,4,4,5,24,1],[8,4,21],
  "Use the total, the middle and the two ends.","The total is 40 so the mean is 8. The median is 4.","The range is ~24-3=21~ minutes. This describes the spread between the extremes.","ordered");
ask("Investigate before removing","One wait of 24 minutes looks unusual. What should your partner do first?","rngSpan",[3,4,4,5,24,0],"Check the time record and keep it if accurate",
  "An unusual value may be genuine.","Compare the start and finish records. Correct only an established error.","If accurate, report the long wait and explain how it affects the mean.",["Replace it with the median","Check the time record and keep it if accurate","Delete it to reduce the range"]);

section("Improve the evidence",summary,8,[39,41,42,44,45],"Design a comparison across performances, check variation and revise your survey plan.",
  ["One question, two sessions","Asking the same neutral question at the same point after each performance removes a difference in method. Report the response counts as well as the percentages."]);
ask("Choose a design","The school wants to compare afternoon and evening visitors' opinions of the sound. Which plan makes the comparison most meaningful?","dataCompare",[18,12,16,4],"Use the same question with random samples from each session",
  "Change the performance time but keep the question fixed.","Use the same rating scale, method and time after each performance.","Sampling both sessions allows a comparison. Record missing replies too.",["Ask only the front row in the afternoon","Use the same question with random samples from each session","Change the rating scale between sessions"]);
ask("Question the wording","Which single question should both teams ask about sound quality?","frqRows",[2,2,6,8,4,0],"How clearly could you hear the speakers?",
  "Separate the feature being studied from other aspects of the show.","The clear-hearing question focuses on one feature without suggesting a preferred answer.","Use a common labelled scale. A combined question about sound and lighting would be ambiguous.",["Was the excellent sound perfect?","How clearly could you hear the speakers?","Did you like the sound and lighting?"]);
ask("Check the response pattern","Afternoon visitors were surveyed throughout the hall. Only front-row evening visitors replied. Why might the evening ratings be higher?","dataCompare",[18,12,16,4],"Seat location may affect what people hear",
  "Which other difference might explain the responses?","Seat position differs systematically between the responding groups.","Improve coverage across the hall before attributing the difference to performance time.",["Evenings must improve all sound","Seat location may affect what people hear","Percentages remove every source of bias"]);
ask("Report the proportions","In the afternoon, 18 visitors said they heard clearly and 12 did not. In the evening the counts were 16 and 4. Enter the two clear-hearing percentages and their gap in percentage points.","dataCompare",[18,12,16,4],[60,80,20],
  "Divide by the number who replied in each session.","Afternoon is 18 out of 30, or 60%. Evening is 16 out of 20, or 80%.","The gap is 20 percentage points among respondents. Check seat coverage before making a wider claim.","ordered");
ask("Response coverage","A team invites 48 people. There are 18 favourable responses, 12 unfavourable responses and 18 missing. Enter the number of replies, then the smallest and largest possible totals of favourable responses after following up everyone.","dataReplies",[18,12,18,0],[30,18,36],
  "The missing people could all disagree or all agree.","There are 30 replies. The minimum favourable total stays at 18.","If all 18 remaining people agree, the total becomes 36.","ordered");
ask("Use the remaining time","A team has 20 minutes including 3 minutes of setup. Each interview takes 55 seconds. Enter the number of complete interviews and the seconds left. Could another full interview fit?","s7SampleTime",[20,3,55],[18,30],
  "Divide the available seconds and keep the remainder.","Seventeen minutes give 1020 seconds. Eighteen interviews use 990 seconds.","Thirty seconds remain. That is too short for another full interview.","ordered");
ask("Two measures of performance","Two teams complete the same five timed tasks. A takes 5, 6, 6, 6, 7 minutes and B takes 3, 4, 6, 8, 9. Enter the means for A and B, then the ranges for A and B. Which team is more consistent by range?","rngSpan",[3,4,6,8,9,1],[6,6,2,6],
  "Compare both a measure of centre and a measure of spread.","Both totals are 30, so both means are 6 minutes. A has range ~7-5=2~.","B has range ~9-3=6~. A is more consistent by this measure. More trials could help confirm the pattern.","ordered");

section("Exit check",reader,5,[46,47,48],"Explain a sampling choice and check two numerical summaries.");
ask("Exit · a large biased sample","A large online poll of sports-club members is used to describe all learners. Which change addresses the most important weakness?","s7Poll",[24,0,1,0],"Include learners outside the club using a full school list",
  "Who cannot appear in the current sample?","Learners outside the club have no chance of selection.","Sample from the full school list. Increasing the number of club members alone cannot correct the omission.",["Ask the same members again","Include learners outside the club using a full school list","Round the results to whole percentages"]);
ask("Exit · fit the sample","Allow 30 minutes with 5 minutes for setup. Interviews take 70 seconds each. Enter the maximum number of full interviews and the time left in seconds.","s7SampleTime",[30,5,70],[21,30],
  "Convert 25 minutes to seconds.","There are 1500 seconds. Twenty-one interviews need 1470 seconds.","There are 30 seconds left, too few to fit one more 70-second interview.","ordered");
ask("Exit · more than a mean","One group waits 2, 3, 4, 5 and 16 minutes. Enter the mean and median in minutes. State which describes the middle wait more directly.","rngSpan",[2,3,4,5,16,0],[6,4],
  "Check how much influence the 16-minute wait has.","The total is 30 minutes, giving mean 6. The middle value is 4.","The median gives the middle wait directly. The longer wait increases the mean.","ordered");

export const takingSamplesDeck=assemble(lowerLessons[30],groups,cards,{model:"s7Poll",seed:[6,0,1,0]},{
  hook:"Three friends give the same answer. How much does that tell you about 48 people, and how would you spend twenty minutes finding out more?",
  objective:"Select and critique a sample, assess the effects of size and selection, and use frequencies, averages and spread to qualify conclusions.",
  success:"I can explain who is missing, compare repeated samples and propose a practical improvement supported by numbers.",
  codes:"7Ss.01 · 7Ss.02 · 7Ss.03 · 7Ss.04 · 7Ss.05 · TWM.05 · TWM.06 · TWM.07 · TWM.08",
  homework:"Plan a survey about a school activity with a partner. Name the population, list the sampling steps, estimate how many replies fit in 15 minutes and trial the wording. Swap plans. Identify one bias and one practical improvement. Record the revised plan and explain the change.",
  examples,notes:[
    ["Population","Name the whole group you want to describe. A sample is the part you observe."],
    ["Selection","Use a complete list when possible. Random selection gives each person a chance. Check whether important groups have been missed."],
    ["Size","Larger random samples usually vary less. A larger biased sample can still give a misleading answer."],
    ["Evidence","Show counts and denominators. Compare proportions for groups of unequal sizes. Distinguish a missing reply from a negative one."],
    ["Summary","Use the mode for a popular category. Compare the mean and median for numerical data. The range describes the distance between extremes."],
    ["Improve","Trial the method, check wording and coverage, then refine the plan. Explain the limits of what your sample supports."]
  ]
});
