import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-collecting-data",summary="lower-0862-s7-averages-range",tables="lower-0862-s7-sorting-tables";

section("Prepare a recording sheet",reader,10,[1,2,3,4],"Identify what one observation means before classifying it.",
  ["Field codes","Use code 1 for a category, code 2 for discrete numerical values and code 3 for a continuous measurement. A team name is a category. A win count is discrete. The length of a jump is continuous even when reported to the nearest centimetre."]);
ask("Identify a player","For a school sports tournament the team colour and the shirt number are recorded for each player. Enter the type code for each in order. Use 1 for categorical, 2 for discrete, 3 for continuous.","s7FieldCards",[5,2],[1,1],
  "Decide whether the shirt number measures an amount.","Team colours label groups. Shirt numbers identify players, even when printed as digits.","Both are categorical. Adding two shirt numbers says nothing about performance.","ordered");
ask("Count or measure","In the same tournament a recorder notes the number of successful throws and the distance of the longest throw. Classify each in order using 1 for categorical, 2 for discrete and 3 for continuous.","s7FieldCards",[11,1],[2,3],
  "Which quantity can fall between neighbouring whole numbers?","Successful throws increase in steps of one.","Distance is measured and can be given to greater precision, so the codes are 2 and 3.","ordered");
ask("Do the digits decide?","A sensor reports a runner's speed to the nearest whole m/s. A judge counts the number of completed laps. Enter the codes for the underlying speed and the lap count in order. Use 1 for categorical, 2 for discrete, 3 for continuous.","s7FieldCards",[12,2],[3,2],
  "Separate the instrument's display from what it measures.","Speed may lie between display values. It is continuous.","Completed laps are separate events, so their count is discrete.","ordered");
ask("Audit the six columns","A results sheet lists team colour, shirt number, successful throws, throw distance, speed and completed laps. Enter the numbers of categorical, discrete and continuous fields, in that order.","s7FieldCards",[5,1],[2,2,2],
  "Make three piles and explain one choice to a partner.","The colour and shirt number are labels. Throws and laps are counts.","Distance and speed are measurements. Each group contains two fields. All six have been included.","ordered");

section("Plan a fair trial",reader,11,[5,6,7],"Connect a testable prediction to a sampling method and a table.",
  ["State what better means","Choose a measure before seeing the results. To compare two teams, record successful throws out of an equal number of attempts under matched conditions. A separate question might compare their typical throw distances."]);
ask("A pair of predictions","You predict that Team Pine scores more successful throws per ten attempts and that its throws usually travel further than Team Elm's. Which fields are needed in each ten-throw trial?","s7FieldCards",[11,2],"Team label|Number of successful throws|Distance of each throw",
  "Identify the group and an observation for each prediction.","The team label separates the two groups. Each trial gives a count out of ten.","Record every distance in the same units so you can compare typical distances. Team uniform cost does not answer either question.",["Team label","Number of successful throws","Distance of each throw","Cost of uniforms"]);
ask("Choose a fair comparison","Pine and Elm each have 24 past training sessions on file. Which plan would test recent performance most fairly?","s7Poll",[20,1,4,0],"Sample comparable sessions at random from the same recent period",
  "Check the date range, task and selection method for each team.","Use a common time window and the same ten-throw task. Select sessions from each group by the same random procedure.","Comparing one team's best session with another team's latest one favours a particular result.",["Choose the best sessions for Pine","Sample comparable sessions at random from the same recent period","Use only sessions where Elm lost"]);
ask("Trial the recording rule","Warm-up times from 0 to 60 minutes are grouped in a table. Which pair of headings records 20 minutes only once and leaves no gaps?","s7TimeClasses",[20,1,1,20],"Under 20 and from 20 to 60 inclusive",
  "Try 19.9, 20 and 20.1 in your proposed table.","The first group excludes its upper boundary. The second includes it.","Every allowed time belongs to exactly one group, including both endpoints.",["Up to 20 inclusive and from 20 inclusive","Under 20 and over 20","Under 20 and from 20 to 60 inclusive"]);

section("Test a rating question",tables,12,[8,9,10],"Write a neutral question and use frequencies to judge the evidence.",
  ["Check both ends","If a scale runs from 0 to 4, explain every number. Let 0 mean very unclear and 4 very clear. Offer a separate way for someone who missed the instructions to say so."]);
ask("Replace a leading question","A pilot asks ‘How helpful were our excellent instructions?’ Which revision best tests how clear the instructions were?","frqRows",[1,2,3,6,4,0],"How clear were the instructions for today's throwing event?",
  "Remove words that suggest the expected opinion.","A neutral question names one feature, one event and a clear time.","Give everyone the same labelled scale. Combining clarity with enjoyment would make the result hard to interpret.",["Were the brilliant instructions helpful?","How clear were the instructions for today's throwing event?","Did you enjoy the day and understand the instructions?"]);
ask("Separate missing answers","A participant missed the instructions. How should that response be handled when finding a typical clarity rating?","dataReplies",[12,4,1,0],"Record it separately and report how many ratings were used",
  "A participant who heard nothing cannot rate the clarity of what was said.","A rating of zero would mean very unclear. Neutral would also be a real rating.","Keep a separate category for missing the instructions and give the number of valid ratings.",["Enter zero","Enter the neutral score","Record it separately and report how many ratings were used"]);
ask("Summarise the ratings","The scores 0, 1, 2, 3, 4 have respective frequencies 1, 2, 3, 6, 4. Make a tally table. Enter the number of ratings, the modal score, the median and the number scoring at least 3.","frqRows",[1,2,3,6,4,0],[16,3,3,10],
  "Find the two middle positions after adding the frequencies.","There are 16 ratings. Score 3 occurs six times, the largest frequency. Positions 7 to 12 are all score 3, including positions 8 and 9.","The median is 3. Six ratings of 3 and four of 4 give ten at least 3. These are responses from the rating group.","ordered");

section("Defend a survey design",reader,17,[11,12,13,14],"Critique who is represented, test a practical time budget and refine a plan with a partner.",
  ["Match the sample to the question","To estimate how many learners use the gym, include users and non-users. A survey at the gym door misses the very people who may never visit. A random sample across classes can include both groups."]);
ask("Who uses the gym?","A school wants the proportion of all Stage 7 learners who used the gym last week. The interviewer asks only people leaving the gym today. Which criticism matters most?","s7Poll",[12,0,1,0],"Frequent users are more likely to be included",
  "Who can be interviewed in that location?",
  "A person who never attends cannot be approached there. Frequent users have more opportunities to be selected.",
  "Select from the Stage 7 list and use the same seven-day period for everyone.",["Frequent users are more likely to be included","A survey needs every learner without exception","A yes or no response cannot be counted"]);
ask("Test the timetable","One interviewer has 18 minutes including 3 minutes for setup. Each reply takes 50 seconds. Which plan is possible without shortening the interviews? Explain how many people it leaves out of a year of 48.","s7SampleTime",[18,3,50],"18 interviews",
  "Convert the remaining minutes into seconds.",
  "There are ~15\\times60=900~ seconds available. Dividing by 50 gives 18 complete interviews.",
  "This leaves 30 learners outside the sample. A smaller sample is possible, but the larger options listed do not fit.",["18 interviews","20 interviews","24 interviews","48 interviews"]);
ask("Split the sample fairly","Four classes of twelve make up a year of 48. The survey now has time for 24 responses. Taking the same number at random from each class, enter the number per class, the percentage of the year sampled and the number left out.","s7Poll",[24,1,5,0],[6,50,24],
  "Allocate the 24 places across the four classes first.",
  "Select ~24\\div4=6~ learners per class. That is half of each class and 50% of the year.",
  "There are 24 learners left out. Compare with shuffling the entire list in the model. A single shuffle need not give six in every class.","ordered");
ask("Improve and justify","A pilot includes three friends who all used the gym. A partner says asking twenty more friends will solve every problem. Choose all useful improvements, then explain how you would trial the revised plan.","s7Poll",[3,0,1,0],"Sample at random across classes|Ask one neutral question about the same week|Record missing replies",
  "Separate the number of interviews from the way people are chosen.",
  "A wider random sample reduces reliance on one friendship group. Use a clear question such as ‘Did you visit the gym last Monday to Sunday?’ Include the dates.",
  "Trial the wording first and record missing replies separately. More friends can still share the same habits.",["Sample at random across classes","Ask one neutral question about the same week","Record missing replies","Count silence as a yes"]);

section("Exit check",summary,10,[15,16,17],"Check a field type, compare groups and identify the limits of a small sample.");
ask("Exit · which type?","A timer records the duration of a gym visit to the nearest minute. A counter records the number of visits. Enter their underlying types in order using 1 for categorical, 2 for discrete, 3 for continuous.","s7FieldCards",[3,1],[3,2],
  "Decide which observation can be measured more precisely.",
  "A visit could last 24.6 minutes even if a display shows 25. Duration is continuous.",
  "Visits occur as separate events. The number is discrete.","ordered");
ask("Exit · compare responses","In the first survey 12 of 16 learners used the gym. In the second 14 of 20 did. Enter the two percentages and the difference in percentage points. Which sample has the greater proportion?","dataCompare",[12,4,14,6],[75,70,5],
  "Use the denominator for each group.",
  "Twelve out of sixteen is 75%. Fourteen out of twenty is 70%.",
  "The first sample leads by 5 percentage points even though its count is smaller. Different selections might change the result.","ordered");
ask("Exit · one long visit","Five recorded visits last 4, 5, 5, 6 and 30 minutes. Enter the mean, median and range in minutes. Explain why these observations cannot establish the usual visit length for everyone.","rngSpan",[4,5,5,6,30,1],[10,5,26],
  "Find the total, the middle and the extremes.",
  "The total is 50 so the mean is 10. The median is 5. The range is ~30-4=26~ minutes.",
  "The long visit raises the mean. Five observations may not represent the whole group. Compare a wider sample taken at different times.","ordered");

export const collectingReviewDeck=assemble(lowerLessons[31],groups,cards,{model:"s7Poll",seed:[3,0,1,0]},{
  hook:"Three friends agree about the gym. What evidence would convince the school that their answer represents the whole year?",
  objective:"Defend a data collection plan, classify variables, trial a questionnaire and explain a conclusion using sample size, frequencies and appropriate summaries.",
  success:"I can identify an unfair comparison, improve how a sample is selected and qualify a conclusion with numerical evidence.",
  codes:"7Ss.01 · 7Ss.02 · 7Ss.03 · 7Ss.04 · 7Ss.05 · TWM.05 · TWM.06 · TWM.07 · TWM.08",
  homework:"Compare two imaginary sports teams. Write one prediction about scores and one about distances. Design a common recording table, choose a sample size and explain the selection method. Make six trial records for each team. Use a table and two summary measures to test a prediction, then improve the plan.",
  examples,notes:[
    ["Data","A category labels a group. Separate counts are discrete. Time, speed and distance are continuous even when reported to whole units."],
    ["Plan","Identify the population, make a prediction and choose a sampling method. Try the wording before the full study."],
    ["Coverage","A larger random sample usually gives less variation. Increasing the size of a biased sample can leave the same bias."],
    ["Records","Use clear units, one category per observation where required, and a separate record for missing responses."],
    ["Compare","Use rates or percentages with the relevant totals. Choose a mode, median or mean to match the question and check the spread."],
    ["Explain","State what the data support. Identify a weakness and show how a specific change could improve the next trial."]
  ]
});
