import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-collecting-data",summary="lower-0862-s7-averages-range",tables="lower-0862-s7-sorting-tables";

section("Getting started · who replied?",reader,6,[1,2,4,6],"Identify the group you want to describe and the smaller group you actually observed.",
  ["Three different counts","A club invites 40 members to vote. There are 17 yes and 13 no replies. The intended group has 40 members, the response count is 30 and 10 answers are unknown."]);
ask("A question for the club","A club sends a poll to its 48 members asking about a film night. There are 18 yes replies and 12 no replies. Which group do the replies describe directly?","dataReplies",[18,12,18,0],"The 30 members who replied",
  "Separate the group invited from the group observed.","The poll has ~18+12=30~ known answers.","Only these 30 members have expressed a view. We do not know the views of the other 18.",["All 48 members","The 30 members who replied","Only the 18 who said yes"]);
ask("Check the register","A different club invited 52 members to a poll. There were 21 yes and 19 no replies. Enter the number who replied, then the number who did not.","dataReplies",[21,19,12,0],[40,12],
  "Count both responses as replies.","There are ~21+19=40~ replies.","Subtracting from 52 leaves 12 unknown answers.","ordered");
ask("Choose a measurement","A class predicts that a cart goes faster on a smooth track. Which column should contain the sensor reading that tests speed directly?","s7Sensors",[72,66,0,0],"Speed in metres per second",
  "Choose an observation with a unit for speed.","The track surface labels the trial. The trial number identifies it.","Record the measured speed with its unit, for example 7.2 m/s.",["Trial number","Surface name","Speed in metres per second"]);
ask("Two speed readings","One sensor reads 7.2 m/s on the smooth track. Another trial gives 6.6 m/s on the rough track. What can you conclude from only this pair?","s7Sensors",[72,66,0,0],"The smooth trial was faster by 0.6 m/s",
  "Compare this pair before making any wider claim.","The observed difference is ~7.2-6.6=0.6~ m/s.","Repeat the test with the same cart, release point and sensor location. One pair does not establish a general rule.",["Smooth tracks are always faster","The smooth trial was faster by 0.6 m/s","Both readings must be wrong"]);
ask("Who was left out?","A librarian wants to predict the favourite reading format of all Stage 7 learners. Only members of a digital reading club were asked. What is the main weakness?","dataCompare",[15,5,8,12],"Club members may have different preferences",
  "Ask who had a chance to be selected.","Membership may be connected to the preference being studied.","Include learners outside the club, for example by selecting random names from each Stage 7 class.",["The question has no possible answers","Club members may have different preferences","All small studies must give the same result"]);
ask("A different sample","Two groups are asked if they prefer digital books. Group A gives 15 yes and 5 no. Group B gives 8 yes and 12 no. Enter the number of replies in each group, then the difference between the yes counts.","dataCompare",[15,5,8,12],[20,20,7],
  "Use row totals before comparing the counts.","Each group contains 20 responses. Group A has 15 yes answers and B has 8.","The difference is 7. The way the groups were selected may help explain it.","ordered");

section("Getting started · what changed?",summary,5,[8,10,13],"Check the effect of one changed value and decide how to compare two readings.",
  ["Look at the ends","Scores 4, 5, 6, 7 and 8 have range 4. Change 6 to 7 and the range stays 4. Change 8 to 12 and the range becomes 8."]);
ask("Correct one mark","Quiz scores are 6, 7, 8, 9 and 10. A teacher corrects 10 to 15. Find the range before and after the correction.","rngSpan",[6,7,8,9,10,0],[4,9],
  "Find largest minus smallest in each list.","The original range is ~10-6=4~.","The new range is ~15-6=9~.","ordered");
ask("Change the middle","The marks 5, 6, 7, 9 and 13 change when 7 becomes 8. Enter the new median and the new range.","rngSpan",[5,6,7,9,13,0],[8,8],
  "Order the corrected marks.","The corrected middle mark is 8.","The endpoints are still 5 and 13. The range is 8 too, for a different reason.","ordered");
ask("Watch the mean","Five scores are 4, 5, 6, 7 and 8. Replace 8 with 13. Enter the mean before and after the change.","rngSpan",[4,5,6,7,8,0],[6,7],
  "How does increasing one value by 5 affect the total?","The original total is 30. The new total is 35.","Divide each by five to get 6 then 7.","ordered");
ask("Can a majority be lost?","Among 50 invitees, 24 say yes, 16 say no and 10 have not answered. Is a yes majority among all 50 already certain?","dataReplies",[24,16,10,0],"No, all ten could say no",
  "A majority needs more than half of all 50.","There are 24 confirmed yes answers. A majority requires at least 26.","If all ten missing replies are no, the result is 24 yes and 26 no.",["Yes, 24 exceeds 16","No, all ten could say no","Yes, silence counts as agreement"]);
ask("Make it testable","Which prediction could a single yes or no question test in a class poll about reading yesterday?","dataReplies",[16,9,0,0],"More than half read for at least 20 minutes",
  "Use a clear time window and a precise threshold.","Ask each learner whether they read for at least 20 minutes yesterday.","Count both responses and check the number missing before comparing with half the class.",["Reading is wonderful","More than half read for at least 20 minutes","Everyone should read more"]);
ask("Check the scale","A cart sensor changes from 8.4 m/s to 9.7 m/s. Enter the increase in m/s, then the number of steps of 0.1 m/s.","s7Sensors",[84,97,0,0],[1.3,13],
  "Use the readings in tenths.","The change is ~97-84=13~ tenths.","That is 1.3 m/s, or 13 scale steps.","ordered");
ask("Synchronise two devices","At the same instant speed sensors A and B read 5.8 and 6.1 m/s. One tick later B reads 6.7 m/s. Enter the simultaneous gap and the gap if A is incorrectly compared with the later B, in m/s.","s7Sensors",[58,61,0,0],[.3,.9],
  "Keep the time label with each measurement.","The simultaneous gap is ~6.1-5.8=0.3~ m/s.","With the later reading it appears to be 0.9 m/s. The cart may have changed speed in between.","ordered");

section("Design the investigation",reader,7,[14,15,17],"Ask related questions, make predictions and choose a sample and a recording method.",
  ["Ask, collect, organise, interpret","Ask which device is most common for watching clips and whether users of that device watch for longer. Predict the answers. Select learners across classes, trial a short form and record device and duration for the same day. Tabulate replies and compare them with both predictions."]);
ask("Plan the columns","Predict that tablet users watch more clips and spend longer watching than laptop users. Which fields do you need for each anonymous record from the same day?","s7FieldCards",[1,1],"Device|Number of clips|Minutes watching",
  "One field identifies the group. Two fields measure different outcomes.","Use device to form groups, clip count to compare numbers and time to compare duration.","One row per user and device for the same day links the measurements. Names are unnecessary.",["Device","Number of clips","Minutes watching","Full name"]);
ask("Two groups on the same scale","A trial asks whether a learner watched a clip yesterday. In group A, 12 of 20 did. In group B, 15 of 30 did. Enter the percentages for A and B. Which group has the greater proportion?","dataCompare",[12,8,15,15],[60,50],
  "Use the correct group total as the denominator.","A has ~12/20=60\\%~ and B has ~15/30=50\\%~.","A has the higher proportion even though B has more yes replies.","ordered");
ask("Trial before sending","A pilot reaches 36 learners. Sixteen say yes and 14 say no. Enter the number who responded and the number whose answers are unknown. Suggest one change before using the form again.","dataReplies",[16,14,6,0],[30,6],
  "Responses include both yes and no.","There are 30 answers and 6 missing responses.","Ask the pilot group whether the question or its time period was unclear. Revise the wording before the main study.","ordered");
ask("Choose comparable groups","A survey finds 18 yes and 12 no in Group A, and 8 yes and 12 no in Group B. Enter the yes percentage in A, the yes percentage in B and their gap in percentage points. How could you reduce selection bias?","dataCompare",[18,12,8,12],[60,40,20],
  "Use 30 as the first total and 20 as the second.","A has 60% yes. B has 40% yes. The difference is 20 percentage points.","Choose a random sample within each group using the same method and ask the same question.","ordered");

section("Sort the recording cards",reader,8,[18,20,22,25,28,29],"Characterise and classify data as labels, counts or measurements.",
  ["What does the number mean?","For this card sort enter 1 for categorical labels, 2 for discrete counts or separate allowed values, and 3 for continuous measurements. A locker number is a label. The number of lockers is a count. A locker's height is measured."]);
ask("Device used","A form records tablet, laptop or another device. Enter its type code. Use 1 for categorical, 2 for discrete and 3 for continuous.","s7FieldCards",[1,2],1,
  "Can you add two device names?","The entries identify groups.","The data are categorical, code 1.");
ask("Clips opened","Enter a code for the number of clips opened in one day. Use 1 for categorical, 2 for discrete and 3 for continuous.","s7FieldCards",[2,1],2,
  "Think about the jump from four opened clips to five.","This is a count of separate events.","The data are discrete, code 2. Watching only part of a clip still counts as opening it.");
ask("Minutes watching","The form records viewing duration rounded to the nearest minute. Classify the underlying duration. Use 1 for categorical, 2 for discrete and 3 for continuous.","s7FieldCards",[3,2],3,
  "Could a more precise timer measure a fraction of a minute?","Viewing can last 4.2 minutes or 4.25 minutes.","Duration is continuous, code 3. Rounding limits only what is recorded.");
ask("Width of a screen","The width of a screen is measured in centimetres. Enter 1 for categorical, 2 for discrete or 3 for continuous.","s7FieldCards",[4,1],3,
  "Consider a width between 22 and 23 cm.","Length is a measurement that can lie between stated scale marks.","Screen width is continuous, code 3.");
ask("Room 214","A room code such as 214 or 308 identifies where a film was shown. Enter 1 for categorical, 2 for discrete or 3 for continuous.","s7FieldCards",[5,2],1,
  "Would an average room code describe a useful amount?","The digits label a location. The number is not a count of rooms.","This is categorical, code 1.");
ask("Count interruptions","Classify the number of times a learner pressed pause. Use 1 for categorical, 2 for discrete and 3 for continuous.","s7FieldCards",[6,3],2,
  "Separate a number of pauses from their lengths.","Each press adds one to the total.","The number of pauses is discrete, code 2.");
ask("Genre choice","Each learner chooses one film type such as comedy or adventure. Enter 1 for categorical, 2 for discrete or 3 for continuous.","s7FieldCards",[7,2],1,
  "The responses are names of groups.","One type does not measure more than another.","These are categorical data, code 1. Frequencies of the choices would be counts.");
ask("A pair of cards","Classify distance to the screen and number of days a device was used last week, in that order. Enter 1 for categorical, 2 for discrete and 3 for continuous.","s7FieldCards",[8,1],[3,2],
  "Compare a measured length with a count from zero to seven.","Distance can be measured to greater precision, so it is continuous.","The number of days is discrete. The codes are 3 and 2.","ordered");
ask("Collect a measurement","Which method gives the most direct record of the time spent watching one clip, including pauses?","s7FieldCards",[3,3],"Time from opening the clip to closing it",
  "Decide whether the timer should stop during a pause.","Measure elapsed time from opening to closing for every participant.","Counting pauses does not tell you their lengths. The running time alone excludes pauses.",["Ask for a favourite device","Count pauses","Time from opening the clip to closing it","Copy the running time printed on the clip"]);
ask("Choose counts","Select all discrete counts in a media room investigation.","s7FieldCards",[11,1],"Whole points on a quiz|Number of seats occupied",
  "Which responses go up one whole unit at a time?","Quiz points when only whole points are allowed and the number of occupied seats are discrete.","A preferred language is a category. The duration of a film is continuous.",["Preferred language","Whole points on a quiz","Number of seats occupied","Duration of a film"]);
ask("Trial the question","A form says ‘How often do you use a screen?’ Two people interpret it differently. Which replacement gives a count over a clear interval?","s7FieldCards",[9,1],"On how many of the last seven days did you use a screen?",
  "Specify the period and the thing to count.","The seven-day question gives a count from zero to seven.","Try the improved wording with two people before collecting the full sample.",["Do you use it a lot?","On how many of the last seven days did you use a screen?","Are screens useful?"]);
ask("Complete ten cards","Sort these ten fields into categorical, discrete and continuous groups. Use device, clips opened, time watching, screen width, room code, pauses counted, film type, distance to screen, days used in a week and preferred language. Enter the three group sizes in that order.","s7FieldCards",[1,1],[4,3,3],
  "Try cards 1 to 10. Make a pile for labels, one for counts and one for measured quantities.","Device, room code, film type and language are four labels. Clips, pauses and days give three counts.","Time, width and distance are three measurements. The counts add to ten.","ordered");

section("Pilot a questionnaire",reader,8,[30,31,33,36,37],"Label a rating scale and test each interval at its boundary.",
  ["Try the awkward value","A survey uses 0 to 20 and 20 to 60 minutes. Someone answering 20 fits both if both endpoints are included. Use less than 20 in the first group and at least 20 in the second. Check zero and 60 too."]);
ask("Give the scale meaning","A class scores the clarity of a questionnaire from 0 to 4. What change would make ratings easier to compare?","frqRows",[1,2,3,4,2,0],"Describe what each score means",
  "One person may use a number differently from another.","Give the same descriptions to everyone. For instance 0 could mean very unclear and 4 very clear.","Use neutral wording and trial the scale. A larger number of choices alone would not settle their meanings.",["Tell everyone that 4 is best for the teacher","Describe what each score means","Remove the question and leave only numbers"]);
ask("Read a trial scale","Scores from 0 to 4 have frequencies 1, 2, 3, 4 and 2 respectively. Enter the total number of replies and the modal score.","frqRows",[1,2,3,4,2,0],[12,3],
  "The tallest bar gives a frequency. Read the value underneath it.","The counts total ~1+2+3+4+2=12~.","Score 3 occurs four times, more than any other score. The mode is 3.","ordered");
ask("Find the middle rating","A second form has ratings 0, 1, 2, 3, 4 with frequencies 1, 2, 4, 3, 1. Enter the median rating and the number of ratings of at least 3.","frqRows",[1,2,4,3,1,0],[2,4],
  "Use the middle position of eleven and include score 3 in the final count.","Positions 4 through 7 are score 2. The sixth response in order is the median, 2.","There are three scores of 3 and one of 4, giving four at least 3.","ordered");
ask("Two boxes for one reply","A viewing trial can last 0 to 60 minutes. The form offers ‘0 to 25 inclusive’ or ‘25 to 60 inclusive’. What happens at exactly 25 minutes?","s7TimeClasses",[25,1,1,25],"It fits both groups",
  "An inclusive endpoint is allowed.","The first group includes 25 and the second starts at 25.","One reply fits two groups. Exclude that boundary from exactly one group.",["It fits both groups","It fits neither","It fits only the second group"]);
ask("A missing value","The options now read ‘under 25 minutes’ and ‘over 25 minutes’. Which value between 0 and 60 cannot be classified?","s7TimeClasses",[25,0,0,24],"25 minutes",
  "Test the exact dividing point.","Under means strictly less. Over means strictly greater.","Neither group takes 25 minutes.",["24 minutes","25 minutes","25.5 minutes"]);
ask("Check non-response","A pilot reaches 34 people. The 20 replies contain 12 yes and 8 no. Which claim is justified?","dataReplies",[12,8,14,0],"Most respondents said yes",
  "Distinguish the reply group from all invitees.","Twelve exceeds half of 20. The sample of replies has a yes majority.","Fourteen views are missing. The figures do not guarantee a majority among all 34.",["Most respondents said yes","Most invitees certainly agree","All non-respondents disagree"]);
ask("Repair the options","Which pair covers every duration from 0 to 60 minutes exactly once? Include 60 whenever it is named as the upper limit.","s7TimeClasses",[30,0,1,30],"Under 30 and from 30 to 60",
  "Test 29.9, 30 and 30.1 minutes.","Under 30 excludes 30. From 30 includes it.","There is no gap or overlap and both 0 and 60 are included.",["Under 30 and over 30","Up to and including 30 and from 30 to 60","Under 30 and from 30 to 60"]);
ask("Twelve and a half minutes","A survey of durations from 0 to 60 minutes uses groups ‘0 to 12 inclusive’ and ‘13 to 60 inclusive’. Why is this unsuitable for unrounded times?","s7TimeClasses",[12,1,0,12],"A duration of 12.5 minutes fits neither",
  "A duration need not be a whole number.","A duration between 12 and 13 falls outside both groups.","Start the second group just above 12. Test the new boundary using the model.",["Every duration is a whole number","A duration of 12.5 minutes fits neither","The value 12 occurs twice"]);

section("Make a fair comparison",summary,7,[38,40,42,43],"Plan a trial so both groups work under the same conditions and explain a suitable summary.",
  ["Compare errors","The true count is 24. Two estimates, 21 and 27, miss by three each. Their average is exactly 24, but neither guess is exact. Use the size of each miss to compare accuracy."]);
ask("Which estimate is closer?","A tray holds 36 counters. Four guesses are 29, 40, 35 and 39. Which guess is closest?","s7EstimateTrial",[36,29,40,35,39],"35",
  "Compare distances from 36.","The distances are 7, 4, 1 and 3 counters.","The estimate 35 is only one away.",["29","40","35","39"]);
ask("Avoid a clue","A class estimates the number of counters in a sealed jar. Which plan stops later guesses being influenced by earlier ones?","s7EstimateTrial",[52,45,48,54,58],"Write estimates privately before revealing any",
  "Keep all guesses independent of the other guesses.","Everyone should see the same jar for the same time before recording an estimate.","Reveal the guesses and the count only after the estimates are collected.",["Read out each answer immediately","Write estimates privately before revealing any","Announce the true count first"]);
ask("Measure the misses","A tray holds 50 counters. Estimates are 44, 48, 53 and 55. Enter the total absolute error and the mean absolute error in counters. Explain why finding the mean estimate alone could mislead.","s7EstimateTrial",[50,44,48,53,55],[16,4],
  "Treat a miss in either direction as a positive distance.","The four distances are 6, 2, 3 and 5. Together they make 16.","The mean miss is 4. The estimates average 50 because low and high guesses cancel, even though no one was exact.","ordered");
ask("A fair trial","You predict that more viewing time improves estimates. Which comparison isolates viewing time best?","s7EstimateTrial",[46,40,41,44,47],"Random groups, same jar, different viewing times",
  "Decide which single condition you want to vary.","Use the same jar and instructions. Randomly allocate volunteers to the viewing times.","Compare mean absolute errors. Using different jars would introduce another possible explanation.",["Different jars and different times","Random groups, same jar, different viewing times","Tell one group the correct count"]);
ask("Avoid comparing counts alone","Group A had 10 close guesses among 20 trials. Group B had 12 among 30 trials. Which statement uses a fair comparison?","dataCompare",[10,10,12,18],"A had the greater fraction of close guesses",
  "A close guess is a yes response in the model.","A achieved 50% and B achieved 40%.","The larger count in B came from more attempts. The proportion was higher in A.",["B was better because 12 exceeds 10","They achieved the same fraction","A had the greater fraction of close guesses"]);
ask("Check the prediction","A close guess is within 3 counters of the true count, including exactly 3 away. After a short look, 9 of 20 were close. After a long look, 15 of 25 were close. Enter the percentages in order and the increase in percentage points.","dataCompare",[9,11,15,10],[45,60,15],
  "Calculate a percentage within each viewing group.","Nine out of 20 is 45%. Fifteen out of 25 is 60%.","The increase is 15 percentage points. This sample favours a longer look. Repeat the trial to check variation.","ordered");

section("Test competing predictions",tables,8,[44,46,47,48],"Tally repeated observations and compare the pattern with a list of possible outcomes.",
  ["One trial, one tally","For totals 4, 6, 6, 9, 6 the frequencies are 1 for 4, 3 for 6 and 1 for 9. The frequency sum of 5 checks the number of trials. Further trials could change the mode."]);
ask("Start a tally","Two dice give totals 5, 8, 6, 7, 4, 7, 9, 5, 10, 7. Make a frequency table from 2 to 12. Enter the frequencies of 5 and 7, then the sum of all frequencies.","s7RollLog",[10,7,0,0],[2,3,10],
  "Make one tally in the correct row for each total.","There are two 5s and three 7s.","The sum of the frequencies is 10. Rows for totals not seen have frequency zero.","ordered");
ask("A second batch","A second batch gives 8, 4, 6, 7, 11, 3, 8, 5, 9, 7. The first batch contained one 8 and three 7s. Enter the new combined frequencies of 8 and 7 in that order.","s7RollLog",[20,8,0,1],[3,5],
  "Add the extra tally marks to the original counts.","The second batch has two 8s and two 7s.","The combined counts are ~1+2=3~ and ~3+2=5~.","ordered");
ask("Check a forecast","In 20 trials the frequencies for totals 2 through 12 in order are 0, 1, 2, 3, 2, 5, 3, 2, 1, 1, 0. One group predicted 6 would be most frequent and another predicted 7. Enter the modal total and how many more times it occurred than 6.","s7RollLog",[20,7,0,1],[7,3],
  "The first entry belongs to 2. Label the columns before comparing.","The largest frequency is 5, attached to total 7. Total 6 occurred twice.","Seven won by 3 in this sample. Another set of 20 throws need not have the same mode.","ordered");
ask("List sums of two dice","Use two fair six-sided dice numbered 1 to 6, one red and one blue. Make a grid with one row for each red result. Enter the number of ordered pairs giving 6, then the number giving 7.","psGrid",[6,6,1,6],[5,6],
  "For each red result, look for one possible blue partner.","For a total of 6 the red result can be 1 to 5. A red 6 would need a blue 0.","For 7 each red result from 1 to 6 works. There are six pairs, one more than for 6.","ordered");
ask("Another prediction","Two fair six-sided dice are rolled independently. Count the ordered pairs giving totals 2, 8 and 12, in that order. Which total among these three would you predict most often over many trials?","psGrid",[6,6,1,8],[1,5,1],
  "Check both ends of the addition grid.","The only pair for 2 is (1, 1). The only pair for 12 is (6, 6).","For 8 the first die can be 2, 3, 4, 5 or 6. The five pairs make 8 the strongest prediction of these three.","ordered");

section("Interpret and report",tables,6,[49,51,53],"Apply a threshold consistently and explain whether a prediction survives a new comparison.",
  ["Read the exact words","For 6, 7, 7, 9 there are three totals at least 7 but just one more than 7. Decide which question you are answering before you count."]);
ask("Does seven count?","You predicted that at least 7 would occur on more than half the throws. Which recorded totals count as successes?","s7RollLog",[20,7,0,1],"7 through 12",
  "At least includes the stated boundary.","All totals equal to 7 or greater are successes.","Use the rows for 7 through 12. Count the successes before comparing with half the sample.",["8 through 12","Only 7","7 through 12","2 through 7"]);
ask("Agree before collecting","Two teams use ‘more than 7’ and ‘at least 7’ for the same study. Which action gives them comparable results?","s7RollLog",[10,7,1,0],"Agree on one rule and retain each original total",
  "A single word can change which rows are counted.","Write the event down first and store the totals, so both rules can be tested if needed.","A list of yes or no responses alone may hide which throws were exactly 7.",["Let each team decide afterwards","Agree on one rule and retain each original total","Remove every 7 from the record"]);
ask("One word changes the verdict","From 20 throws the frequencies for 7, 8, 9, 10, 11 and 12 were 5, 3, 2, 1, 1 and 0. Enter the counts for at least 7 and for more than 7, then the percentage of all throws that were at least 7.","s7RollLog",[20,7,0,1],[12,7,60],
  "Only one row differs between the two counts.","Adding all six frequencies gives 12. Removing the five 7s leaves 7.","Twelve out of twenty is 60%. Only the inclusive rule gives more than half in this trial.","ordered");
ask("A surprising result","In a fresh sample of 20 throws a team gets more 6s than 7s. Which conclusion is reasonable?","psGrid",[6,6,1,7],"Samples can vary, so repeat and compare",
  "A prediction about many trials is not a promise about one small group.","Six ordered pairs give 7 and five give 6. The two counts of possible pairs are close.","A small group can favour 6. Repeat the experiment and keep all the results.",["The first table must be wrong","Samples can vary, so repeat and compare","The dice must be unfair"]);
ask("A change of destination","An earlier survey recorded a choice of an outdoor trip by 18 of 30 learners in spring and 14 of 20 in autumn. Build two bars on the same percentage scale. Enter the percentages in order and the change in percentage points. Does the smaller autumn count imply lower support?","dataCompare",[18,12,14,6],[60,70,10],
  "Use the numbers surveyed in each season. Treat outdoor as yes.","Spring support was 60%. Autumn support was 70%.","Support among respondents rose by 10 percentage points despite a lower count. The samples may differ, so the figures do not prove a seasonal effect.","ordered");

section("Exit check",reader,5,[54,55,56],"Check a data type, test a boundary and qualify a conclusion about a sample.");
ask("Exit · a code or a count?","A club assigns number 18 to a camera and records that it made 18 clips in an hour. Classify the identifier then the clip count. Enter 1 for categorical, 2 for discrete, 3 for continuous.","s7FieldCards",[5,1],[1,2],
  "The same digits can stand for a label and an amount.","The camera number names the device. It is categorical.","Clips are counted in whole numbers. The count is discrete.","ordered");
ask("Exit · check the endpoints","The two time groups are 0 up to but excluding 15 minutes, and 15 to 60 minutes inclusive. For readings of 0, 10, 15, 15, 19 and 60 minutes, enter the two group frequencies in order.","s7TimeClasses",[15,0,1,15],[2,4],
  "Put each 15 in exactly one group.","Only 0 and 10 belong in the first group.","Both 15s, 19 and 60 belong in the second. The frequencies add to six.","ordered");
ask("Exit · missing replies","Twenty-eight people are invited to a trial. There are 11 yes, 9 no and 8 missing answers. Enter the smallest and largest possible numbers of yes answers if all eight eventually reply. Is a majority certain?","dataReplies",[11,9,8,0],[11,19],
  "Try both extreme responses for the missing group.","If all say no the total stays at 11. If all say yes the total reaches 19.","A majority needs at least 15. The interval includes values below and above 15, so a majority is uncertain.","ordered");

export const investigationDeck=assemble(lowerLessons[29],groups,cards,{model:"s7FieldCards",seed:[1,1]},{
  hook:"A poll gets more yes replies in one group but a smaller percentage of support. Can both statements be true? How would you investigate fairly?",
  objective:"Plan and trial related statistical questions, distinguish labels, counts and measurements, organise frequencies and use the results to check predictions.",
  success:"I can choose whom to ask, test the wording and groups, and support a conclusion with data while explaining what remains uncertain.",
  codes:"7Ss.01 · 7Ss.03 · 7Ss.04 · 7Ss.05 · TWM.05 · TWM.06",
  homework:"Design a three-question form on device use during one specified day. Include one label, one count and one duration. State two related predictions. Trial it with three fictional responses including a boundary value. Improve the form, sketch a frequency table and explain how you would select a wider sample.",
  examples,notes:[
    ["Ask","Specify a population and a time period. A statistical question allows answers to vary. Write a prediction you can check."],
    ["Collect","Select a sample that includes the relevant groups. Trial neutral questions with clear units. Record missing answers separately."],
    ["Classify","Categorical data give labels. Discrete data take separate values such as counts. Continuous data measure quantities such as time or speed."],
    ["Organise","Use a table or chart with labelled scales. Include each response once. Check the sum of the frequencies."],
    ["Summarise","Use a mode for the most common response. For numerical amounts compare the mean, median and range. Use proportions for groups of different sizes."],
    ["Interpret","Compare the evidence with the prediction. Consider who was sampled, how measurements were made and how a new sample might differ."]
  ]
});
