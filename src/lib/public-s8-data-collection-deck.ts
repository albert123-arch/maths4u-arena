import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sampling";

section("Read the field before the number",reader,7,[1,3,5,7],"Decide whether a value names a group, counts items or measures a quantity. In the first three questions use 1 for categorical, 2 for discrete and 3 for continuous.",
  ["Three meanings of 12","Locker 12 is a label. Twelve keys is a count. A wait of 12 seconds is a measurement, even if the timer only shows whole seconds. For these three fields enter 1, 2, 3."]);
const code="Use 1 for categorical, 2 for discrete and 3 for continuous. ";
ask("Read a boarding slip",code+"Give the codes for bus route number, passengers boarding and actual waiting time, in that order.","s8Fields",[1,1],[1,2,3],
  "Would averaging two route numbers give a useful route?","A route number is a label (1). Boarding passengers are counted (2).","The actual wait is a duration (3), even when a clock rounds it.","ordered");
ask("Two kinds of digits",code+"Code a jump distance, a locker code and the number of lessons attended in that order.","s8Fields",[6,2],[3,1,2],
  "Think about what a small increase in each field would mean.","A jump can be measured more precisely (3). A locker code identifies a locker (1).","Attendance counts whole lessons (2).","ordered");
ask("One visit record",code+"Classify the number of visits, actual session duration recorded in whole minutes, and favourite activity.","s8Fields",[9,1],[2,3,1],
  "The recording precision may be coarser than the original quantity.","Visits are discrete (2). Time is continuous (3) even when recorded to the nearest minute.","Favourite activity is a category (1).","ordered");
ask("Two registers","A club register contains 38 members. A second contains 27 members. Nine people belong to both. How many distinct people are on at least one register?","peVenn",[29,9,18,0,1],56,
  "The nine shared members each occur twice in the total.","Adding the register sizes gives 65 entries.","Remove one extra entry for each of nine people. There are ~65-9=56~ distinct members.");
ask("Sixty attendance records","There are 60 records, one per person. Of 35 in group A, 21 walked. Of 25 in B, 10 walked. Give the total who walked and the total who did not.","dataCompare",[21,14,10,15],[31,29],
  "Read Yes as walked in each group.","The groups together contain ~21+10=31~ walkers.","The other ~60-31=29~ did not walk.","ordered");
ask("Sixty questionnaire rows","A team plans 60 rows, one for each person. Seven people leave the time blank. Four different people omit the category. Give the number of incomplete rows and the number with both fields present.","peVenn",[7,0,4,49,4],[11,49],
  "Use A for a missing time and B for a missing category. The omissions do not overlap.","There are ~7+4=11~ incomplete rows.","The other ~60-11=49~ contain both fields. Leave a missing time blank, as zero is a possible measured time.","ordered");
ask("One record per learner","You want to compare the number of books borrowed with the preferred genre of each learner in a class. What should one row represent?","s8Fields",[11,2],"One learner",
  "Both answers must belong to the same unit.","A row for each loan would give frequent borrowers more rows.","Use one row per learner with columns for count and genre. Include learners who borrowed zero books.",["One book","One loan","One learner"]);
ask("Read the printed map",code+"A journey study uses the route colour, measured line length on the map and number of marked stops. Code them in order.","dataField",[5],[1,3,2],
  "Which quantity would you find with a ruler?","Colour identifies a route group (1). Length is measured on a continuous scale (3).","Marked stops are counted (2).","ordered");

section("Turn predictions into questions",reader,10,[9,10,11,12,15],"Investigate whether a new activity centre reaches both year groups. Predict the pattern, decide which evidence to collect and choose a method for each field.",
  ["One investigation, two sources","A team predicts that older learners visit more often but wait longer. Use dated entry records for weekly visits. Time the wait from joining the queue to entering, at comparable sessions. Link both measures to the group with an anonymous code."]);
ask("Test the response boxes","A form asks on how many days last week someone visited the centre. The boxes are 0–3, 3–5 and 6–7, including endpoints. How many boxes fit a reply of 3, then a reply of 6?","s8PilotForm",[4,3],[2,1],
  "Try matching the same reply against every box.","Three belongs to both the first and the second box. Six belongs to the last box only.","The match counts are 2 and 1. Change the first box to 0–2 so each valid reply has one home.","ordered");
ask("Separate records and opinions","You predict that more learners came last month and that visitors prefer the new equipment. Which plan directly tests both claims?","dataMethod",[5,5],"Compare monthly entry counts and ask visitors about equipment",
  "Which evidence can tell you what visitors think?","Compare entry counts over matching periods, checking whether the counts cover visits or distinct people.","Ask a range of visitors a neutral question about equipment. An entry log cannot measure preference.",["Count equipment and opening hours","Compare monthly entry counts and ask visitors about equipment","Interview only the manager"]);
ask("Plan both groups","There are 120 learners in A and 80 in B. Select one in five in each group, randomly within groups. Give the sample sizes for A then B.","s8SamplePlan",[120,80,24,16],[24,16],
  "Take the same fraction of each group.","From A choose ~120/5=24~ learners.","From B choose ~80/5=16~. The total of 40 keeps the population mix.","ordered");
ask("Ask beyond the entrance","You predict that a lack of late buses stops some learners attending. Where should you select people for a survey of the whole school?","s8SamplePlan",[125,75,40,0],"From registers including people who never attend",
  "Who cannot appear in an entrance queue?","Visitors alone leave out learners who cannot get to the centre.","Use school registers and include attendees and non-attendees. Ask each group the same transport question.",["From the last session only","From registers including people who never attend","From the staff office only"]);
ask("Names and quantities",code+"To compare groups, record the learner’s year group as a label and count their visits last week. Classify the two fields in order.","s8Fields",[8,1],[1,2],
  "A year group can be printed with a numeral.","Year group is a category used for comparison (1).","The number of visits is a count (2). Keep zero as an available response.","ordered");
ask("Which queue is quicker?",code+"You record which entrance a visitor uses and the time from joining the queue to reaching the desk. Classify these two fields.","s8Fields",[3,3],[1,3],
  "One field identifies a group and one is timed.","Entrance is categorical (1).","Waiting time is continuous (3). Use the same start and end events at both entrances.","ordered");
ask("Crowding and time",code+"For each arrival record the number of people ahead and the wait in seconds. Give both codes in that order.","s8Fields",[2,2],[2,3],
  "Consider what the count and the clock measure.","The queue length in people is a discrete count (2).","Time is measured on a scale (3). Keep both values on the same arrival row.","ordered");
ask("Indoor conditions",code+"To investigate room comfort, record air temperature and the visitor’s choice of cool, comfortable or warm. Give the codes.","s8Fields",[12,1],[3,1],
  "A thermometer reading and an opinion are different types of evidence.","Temperature is measured continuously (3).","The comfort choices are ordered categories (1), even if represented by numbers.","ordered");
ask("Equipment use",code+"For each activity station collect its number as an identifier and its total use time. Which codes describe those fields?","s8Fields",[4,1],[1,3],
  "Station 8 is a name on the floor plan.","An identifier is categorical (1) even if all the characters are digits.","Duration is continuous (3). Use the same timing rule for every station.","ordered");
ask("What belongs together?",code+"A coach records session length, number of complete laps and the chosen lane colour for each swimmer. Enter three codes in order.","s8Fields",[9,1],[3,2,1],
  "Read the units before classifying.","Duration is continuous (3) and completed laps are discrete (2).","The lane colour is categorical (1). Use one row per swimmer per session.","ordered");

section("Repair the gym form",reader,6,[19,21,22],"Avoid steering a response. Use one question for each idea and make each answer fit exactly one option.",
  ["Check the endpoints","A list of visit counts with groups 1–2, 3–5 and 6–7 misses people who came on zero days. If all school members are eligible, include zero. Check that the number of days refers to one complete week."]);
ask("A loaded adjective","A gym asks ‘Do you enjoy our excellent gym?’ Which feature could push people towards a favourable reply?","s8PilotForm",[1,2],"The word excellent",
  "Identify the opinion already built into the question.","The adjective praises the gym before someone answers.","Use neutral wording such as ‘How would you rate the gym?’ with a balanced range of options and a way to report no visit.",["The word excellent","The short sentence","The use of a question mark"]);
ask("A gym log",code+"Classify the number of completed exercise sets and the actual length of a training session in order.","s8Fields",[9,3],[2,3],
  "Decide whether a fraction of the recorded unit is meaningful.","Completed sets form a discrete count (2).","Session duration varies continuously (3), even if shown to the nearest minute.","ordered");
ask("Two facilities","The gym form asks for one yes or no to ‘Do you like the pool and the gym?’ What should the designer change?","s8PilotForm",[2,1],"Ask about each facility separately",
  "Imagine someone who enjoys the pool but dislikes the gym.","A single answer cannot show which facility earned the opinion.","Provide a separate question for each facility and allow ‘Have not used it’.",["Add the word really","Ask about each facility separately","Ask only people who like both"]);
ask("Include every possible count","A survey of all members records the number of days each used the gym last week. Which boxes cover all valid replies without overlap?","s8PilotForm",[5,0],"0–2, 3–5, 6–7",
  "Check zero, then check each boundary.","Valid counts are the whole numbers from 0 to 7.","The groups 0–2, 3–5 and 6–7 contain each exactly once. Test the options on the form.",["1–2, 3–5, 6–7","0–3, 3–5, 6–7","0–2, 3–5, 6–7"]);

section("Compare cinema samples",reader,7,[23,25,26,28],"Name the population, identify who can be reached and defend the sample design.",
  ["Compare fractions","An early film sells 80 tickets and a later one sells 120. Interviewing 12 from each samples 15% early and 10% late. If you want equal sampling fractions, draw 8 early and 12 late for a 10% sample."]);
ask("A Saturday audience","A cinema needs views from visitors at all Saturday screenings. Which plan gives every screening a chance to contribute?","s8SamplePlan",[100,100,20,0],"Draw random ticket numbers within every screening",
  "A sample from one time may miss different age groups or preferences.","A single screening excludes all visitors who attend at other times.","Sample tickets across all screenings and invite the selected visitors. Track non-response by time.",["Ask the first twenty arrivals","Draw random ticket numbers within every screening","Survey one late film"]);
ask("Count the right unit","The cinema wants to know the fraction of visits that include a snack. One guest attends three times. How many eligible visits does that guest contribute?","s8Fields",[8,2],3,
  "Is the population a list of visits or a list of visitors?","Each visit creates a separate opportunity to buy a snack.","All three visits are eligible. A survey of distinct people would count the guest once.");
ask("Match the prediction","The manager predicts that a larger fraction of late visitors buy snacks. What must the team record for each sampled visit to compare fractions?","dataCompare",[8,12,11,19],"Screening time group and whether a snack was bought",
  "A fraction needs a denominator as well as a count.","Record the time group on the same row as the yes or no purchase response.","Keeping non-buyers allows a fraction for each time. Spending totals alone do not count buyers.",["Only the money spent","Screening time group and whether a snack was bought","Only the titles of the films"]);
ask("Represent both sessions","There are 90 tickets for an early screening and 150 for a late one. Randomly sample one third of the tickets from each. How many early and late tickets should be selected?","s8SamplePlan",[90,150,30,50],[30,50],
  "Use each session’s own ticket count.","For the early session ~90/3=30~.","For the late session ~150/3=50~. Both have the same sampling fraction.","ordered");
ask("Why a large poll can fail","A cinema posts a link on its loyal customers’ page. Nine hundred people reply. What limits a claim about all cinema visitors?","s8SamplePlan",[150,150,60,0],"Visitors outside that page may have no chance to reply",
  "Separate the number of replies from how respondents were reached.","The link can attract loyal customers with particularly strong opinions.","A large response does not restore missing groups. Sample across times and ticket types.",["Visitors outside that page may have no chance to reply","Only a full census can give useful evidence","Online answers cannot be counted as data"]);
ask("Same count, different share","A sample includes 20 of 50 weekday ticket holders and 20 of 100 weekend ticket holders. Which group is over-represented in the combined sample?","s8SamplePlan",[50,100,20,20],"Weekday ticket holders",
  "Find two sampling fractions.","Weekdays contribute ~20/50=40\\%~ of their ticket holders. Weekends contribute ~20/100=20\\%~.","Weekday ticket holders are selected at twice the rate, even though both samples contain 20 people.",["Weekday ticket holders","Weekend ticket holders","Neither group"]);

section("Pilot a school survey",reader,10,[29,30,32,35,37],"Run a small trial, identify a failure and explain how you would test the improvement.",
  ["Measure before revising","With a 60-second limit, pilot times of 49, 60, 61 and 64 seconds give two completions. The endpoint counts. Ask the slower participants which item was unclear, revise it and run a fresh pilot."]);
const pilot="Eight trial times in seconds are 36, 42, 45, 49, 53, 60, 63 and 72. Reaching the limit exactly counts as completing. ";
ask("Finish or time out?",pilot+"The limit is 50 seconds. Give the number who finish and the number who time out.","s8PilotClock",[50,0],[4,4],
  "Compare each reading with 50 seconds.","The first four times are at most 50 seconds.","The remaining four exceed the limit, so four finish and four time out.","ordered");
ask("A shorter form",pilot+"The new limit is 60 seconds. If a revision saves five seconds per person, how many now finish?","s8PilotClock",[60,0],7,
  "Reduce every recorded time by five seconds.","The 63-second reply drops to 58 seconds. The 72-second reply still needs 67 seconds.","Seven of the eight now finish. Try the shorter version with a new group to check the assumption.");
ask("Make a prediction testable","A school predicts that most learners use the library on at least two days a week. Which question produces a count that can test this for last week?","surveyEdit",[4,2],"On how many days last week did you use the library?",
  "Look for a fixed period and a count of days.","A reply such as ‘often’ can mean different things to different people.","Collect exact counts from 0 to 7. Compare the number at or above two with half the valid responses.",["Do you enjoy reading?","On how many days last week did you use the library?","Do you go often?"]);
ask("Spot the overlap","A pilot uses the integer groups 0–2, 2–4 and 4–7 days. Which two values can be recorded in more than one group?","surveyEdit",[2,4],[2,4],
  "Both endpoints in each box are included.","The value 2 fits the first and second boxes.","The value 4 fits the second and third boxes. Use 0–2, 3–4 and 5–7 instead.");
ask("Keep zero separate","A pupil reports zero visits. Another pupil skips the question. How should the team store the two responses?","s8PilotForm",[6,0],"Record zero and missing separately",
  "One person has supplied information.","Zero is a valid count. A blank tells us nothing about how often the person visited.","Mark the blank as missing so a later calculation can identify its denominator.",["Enter zero for both","Discard every zero","Record zero and missing separately"]);
ask("What did the pilot teach?","Three volunteers each interpreted ‘a visit’ differently. Which next step best tests a repair?","s8PilotForm",[3,2],"Define a visit and pilot the revised question again",
  "A larger sample will still face the same unclear wording.","Agree a rule, for example one visit per entry regardless of how many books are read.","Test the definition with a fresh pilot. Ask participants to describe how they counted.",["Collect the same answers from more people","Remove the three volunteers’ replies only","Define a visit and pilot the revised question again"]);
ask("Check who replied","A survey invites 40 pupils from each of two groups. Replies arrive from 30 in the first group and 24 in the second. Give the two response rates as percentages.","s8SamplePlan",[40,40,30,24],[75,60],
  "The denominator for each rate is the number invited in that group.","The first rate is ~30/40\\times100=75\\%~.","The second rate is ~24/40\\times100=60\\%~. Equal invitations did not produce equal response rates.","ordered");
ask("Protect a fair comparison","One group is surveyed anonymously. The other must read its views out loud to a teacher. What is the best improvement before comparing opinions?","dataMethod",[1,1],"Use the same anonymous method with both groups",
  "Consider whether the situation could change an answer.","Speaking in public can discourage unwelcome opinions.","Use identical questions and the same private response method so the collection conditions match.",["Ask the louder group first","Use the same anonymous method with both groups","Use different wording for each group"]);
ask("Trace the evidence","Use 1 for primary and 2 for secondary data from your team’s perspective. Your team times pupils entering a room, then uses last term’s existing entry records compiled by the school. Classify the two sources in order.","dataOrigin",[2],[1,2],
  "Ask who collected each set of data for its original purpose.","Your team collects the timings directly, so they are primary (1).","The school compiled the earlier records for another purpose. Your team reuses secondary data (2). Check that both sources use comparable definitions.","ordered");

section("Pilot the recording sheet",reader,6,[38,39,40],"Write a rule for the unit, the time window and the category before recording any observations.",
  ["A crossing rule","Count each vehicle as its front wheel passes a fixed marker in one direction. Use consecutive time intervals that include the start and exclude the end. Test the rule by comparing two independent tallies for one short interval."]);
const trafficLog="The crossing log in order is car, van, car, bus, car, van, cycle, car, bus, car, van, cycle. ";
ask("One car, one mark","Two observers each count every car in the same lane over the same ten minutes. Both report five cars. What count should be recorded after matching the observations?","s8Observation",[0,1,1,12],5,
  "The two observers monitored the same vehicles.","The second tally checks the first. Adding the counts would record the same traffic twice.","Keep the checked count of five and note the agreement.");
ask("Read the traffic log",trafficLog+"Give the number of cars and the number of vehicles in all other categories together.","s8Observation",[0,1,1,12],[5,7],
  "Count each position once. Read the entries in rows from left to right.","Cars occur at positions 1, 3, 5, 8 and 10.","That gives five cars and ~12-5=7~ other vehicles. The totals match the number of crossings.","ordered");
ask("A shared boundary","Sheet A covers times from 8:00 up to but excluding 8:10. Sheet B covers 8:10 up to but excluding 8:20. Where does a car at exactly 8:10 belong?","s7TimeClasses",[10,0,1,10],"Sheet B only",
  "Think of 8:10 as ten minutes after the start.","The first interval ends just before the boundary value and the second begins on it.","Record the car once on B. The two observers should practise this case in the pilot.",["Sheet A only","Sheet B only","Both sheets","Neither sheet"]);

section("Does the starting point matter?",reader,9,[41,43,45,46,48],"Try the same step from different starting points. Use the results to challenge a conclusion and improve the plan.",
  ["A repeating pattern","Suppose short and long sentences alternate. Starting at the first and taking every second sentence may give only short sentences. Shift the start by one to reveal the pattern. A random sample of distinct positions can avoid locking onto that cycle."]);
const passage="The twelve sentence lengths in words are 6, 13, 8, 15, 7, 12, 9, 16, 5, 11, 8, 10. A long sentence has at least ten words. ";
ask("Define the unit","You want to estimate the proportion of long sentences in a story. What should one row of the recording sheet describe?","s8Observation",[1,1,1,4],"One sampled sentence",
  "A long page can contain many short sentences.","The population is the set of sentences. The unit is one sentence.","Record the position and word count of each selected sentence. Agree how punctuation marks the end.",["One sampled sentence","One randomly chosen word","One illustration"]);
ask("A length at the boundary",passage+"How many of all twelve sentences are long?","s8Observation",[1,1,1,12],6,
  "Include a length of exactly ten.","The long entries are 13, 15, 12, 16, 11 and 10.","There are six. Excluding ten would change the definition.");
ask("Sample alternate sentences",passage+"Start at sentence 1 and take every second sentence to the end. Give the number sampled and how many of them are long.","s8Observation",[1,1,2,12],[6,0],
  "Write the selected positions first.","Positions 1, 3, 5, 7, 9 and 11 give six lengths of 6, 8, 7, 9, 5 and 8 words.","All six are below ten, so the long count is zero.","ordered");
ask("Shift the start",passage+"Start at sentence 2 and take every second sentence. What percentage of this sample is long?","s8Observation",[1,2,2,12],100,
  "Use the even positions as the denominator.","Each of the six even positions contains a sentence of at least ten words.","All six qualify, giving ~6/6\\times100=100\\%~. This differs from the complete passage.");
ask("Try a different step",passage+"Start at sentence 2 and take every third sentence to the end. Give the number of words in total and then the number of long sentences selected.","s8Observation",[1,2,3,12],[44,2],
  "Advance three positions at a time.","Positions 2, 5, 8 and 11 give 13, 7, 16 and 8 words. These sum to 44.","The lengths 13 and 16 qualify. There are two long sentences.","ordered");
ask("Challenge the report",passage+"A reporter sampled positions 1, 3, 5, 7, 9 and 11 and wrote ‘There are no long sentences’. What explains the faulty conclusion?","s8Observation",[1,1,2,12],"The step matches the alternating pattern",
  "Compare the selected and missed positions.","The chosen start and step miss every even position, where all six long sentences occur.","A regular step can track a repeated pattern. Test another start or sample distinct positions at random.",["The step matches the alternating pattern","The threshold should be changed after sampling","Six observations always guarantee a fair result"]);
ask("Audit the car tally",trafficLog+"A second observer sampled positions 2, 5, 8 and 11. How many cars did that observer record?","s8Observation",[0,2,3,4],2,
  "Write down the four vehicle types in order.","The selected observations are van, car, car and van.","Two are cars. This count applies to the sample of four vehicles.");
ask("Improve the reading study","You want a picture of an entire story. The introduction is unusually short and repetitive. Which plan is easiest to defend?","s8Observation",[1,1,2,6],"Randomly sample sentence positions across the full story",
  "Every part of the story should have a chance of inclusion.","Sampling only the introduction risks missing the style in later sections.","Number sentences across the whole story and select distinct random positions. Pilot the counting rule before collecting the sample.",["Take only the opening paragraph","Randomly sample sentence positions across the full story","Choose the longest-looking sentences"]);

section("Exit · defend the evidence",reader,5,[49,50,51],"Classify a field, test an option and interpret a pilot result.");
ask("Exit · a numbered label","A sports hall records a numbered court such as Court 4 for each booking. What type of data is the court identifier?","s8Fields",[4,2],"Categorical",
  "Would the mean court number describe a meaningful amount?","The number identifies which court was booked.","It names a category, even when stored using digits.",["Discrete","Continuous","Categorical"]);
ask("Exit · the missing response","A form records the number of days last week a learner visited a club. It offers 1–2, 3–5 and 6–7. Which valid count is missing?","s8PilotForm",[5,1],0,
  "Consider somebody who was away all week.","A learner can visit on any whole number of days from zero to seven.","Zero is omitted. Extend the first group to 0–2 and try all eight counts.");
ask("Exit · is the form ready?",pilot+"At a limit of 60 seconds, how many of the original eight forms time out? Suggest what you would investigate before the full survey.","s8PilotClock",[60,0],2,
  "Only values strictly greater than 60 time out.","The 63-second and 72-second forms exceed the limit. That makes two.","Ask which item slowed respondents, revise the form and check completion again in a fresh pilot.");

export const planCollectionDeck=assemble(lowerLessons[114],groups,cards,{model:"s8Fields",seed:[1,1]},{
  hook:"A record shows 17. Is that a bus route, a count of passengers or a wait in minutes? What should the recording sheet tell you?",
  objective:"Choose, trial and justify methods for related statistical questions. Use categorical, discrete and continuous data and test who your plan might miss.",
  success:"I can link each prediction to evidence, find a flaw by piloting a form and defend a change to the method or sample.",
  codes:"8Ss.01 · 8Ss.02",
  homework:"Plan two related questions about a school activity. Predict two outcomes. Draft an anonymous recording sheet and try it with four invented records, including a zero and a missing value. Revise one field and explain who the sample might miss.",
  examples,notes:[
    ["Variable","A category names a group. A count is discrete. Time and length vary continuously, even when rounded."],
    ["Source","Check who collected the data, when, for what purpose and with which definitions."],
    ["Coverage","Define the population and the unit. Choose a way to reach every group relevant to the prediction."],
    ["Pilot","Try zero, endpoints, unusual replies and missing answers. Revise and test again."],
    ["Evidence","Compare fractions on the right denominators and limit conclusions to what the sample supports."]
  ]
});
