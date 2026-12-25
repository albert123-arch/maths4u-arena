import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-data-collection";

const shelf="s9ReadingList",pilot="s9JourneyPilot",field="s8Fields",draft="s8PilotForm",strata="s8SamplePlan",story="s8Story",clock="s8PilotClock";
section("Make a question measurable",reader,11,[1,2,3,4,6],
  "Define the population, the comparison and the variable. A prediction states what pattern you expect. A category names a group, a discrete variable counts and a continuous variable measures.",
  ["A reading comparison","Predict that information books use longer words than fiction books. Compare the mean number of letters per word and the proportion of words with eight or more letters. State how you will choose titles and pages."]);
ask("A testable question","A class wants to compare two shelves of books. Which question defines a quantity and a comparison?",shelf,[1,2,1,0],"Do sampled fiction pages have fewer words on average than sampled information pages?",
  "Ask what you could count on each selected page.","Page word counts give numbers. Shelf labels identify two groups.","Compare the two means using the same page selection rule.",["Is fiction better?","Do sampled fiction pages have fewer words on average than sampled information pages?","Why are all information books difficult?"]);
ask("Two related questions","You already ask how many books each learner completed last month. Which second question lets you compare that count by reading format?",field,[11,2],"Which format did you use most last month?",
  "Use the same learners and reference period.","Classify the main format, allowing a tie and no reading as options.","This gives a category to compare with each monthly count.",["Which format did you use most last month?","What colour is the library door?","What is your name?"]);
ask("Find the source","A class needs last term’s total loans, including returns already completed. Which source gives the most direct evidence?",shelf,[2,3,2,1],"Complete loan records for the term",
  "A shelf count today misses loans that have ended.","A complete transaction log records each checkout in the period.","Use anonymous loan records and count checkouts only.",["Complete loan records for the term","A count of books missing today","A poll of visitors this afternoon"]);
const kinds=["Categorical","Discrete","Continuous"];
ask("A numeric label","A library assigns each book a numeric shelf code. What type of data is the code?",field,[4,2],"Categorical",
  "Would averaging two codes describe a shelf?","The digits identify a group.","The variable is categorical, even when the labels are numerals.",kinds);
ask("Measure a duration","A stopwatch records time to read a page, rounded to a second. What type is the underlying duration?",field,[9,3],"Continuous",
  "Distinguish measurement from recording precision.","The true time can fall between two whole seconds.","Time is continuous even when rounded.",kinds);
ask("Build a comparison","Which two variables are needed to compare the number of words per page between fiction and information books?",shelf,[4,3,3,0],"Shelf category|Word count for each sampled page",
  "One variable labels the two groups and one measures the outcome.","Shelf category is qualitative. Word count is quantitative and discrete.","Collect both fields on each sampled page.",["Shelf category","Word count for each sampled page","Reader’s full name","Colour of the cover"]);
section("Test a draft form",reader,7,[7,8,9],
  "Ask one neutral question at a time. Define the period and the unit. Check that all reasonable answers, including zero, have exactly one place to go.",
  ["A neutral count","Replace ‘How often do you enjoy our amazing library?’ with ‘On how many days in the past seven days did you enter the library?’ Accept integers from 0 to 7."]);
ask("Remove pressure","Which question is least likely to encourage a positive response?",draft,[1,3],"How would you rate the new reading space?",
  "Look for words that praise the space or suggest agreement.","A neutral rating question can include negative, neutral and positive options as well as ‘not used’.","Avoid calling the space fantastic or suggesting everyone likes it.",["How would you rate the new reading space?","Do you love the fantastic space?","Everyone likes it, don’t you?"]);
ask("Separate decisions","‘Are the opening hours and the range of books suitable?’ What is the main defect?",draft,[2,4],"Two opinions share one answer",
  "Imagine liking the books but needing longer opening hours.","One response cannot distinguish those views.","Ask one question about hours and one about the range.",["Two opinions share one answer","It requests a measurement","It asks for too many digits"]);
ask("Cover zero","The possible counts are 0 to 7 visits. A form offers 1–2, 3–5, 6–7. Which count has no box?",draft,[5,0],0,
  "Test the smallest possible count.","All the integers from 1 through 7 are covered.","Zero visits needs an option.");
section("Draw a sample",reader,14,[10,11,12,13,14,15],
  "A sampling frame is the list of eligible units. In a simple random sample each possible set of the required size is equally likely. For a proportional stratified sample split the list into groups, then sample randomly within each in proportion to its size.",
  ["Keep both groups","A class has 18 bus users and 12 walkers. For a proportional sample of 10, choose ~18/30\\times10=6~ bus users and 4 walkers, drawing randomly within each group."]);
ask("Proportional allocation","A collection has 36 fiction titles and 24 information titles. In a proportional sample of 15, how many of each should you draw, fiction first?",shelf,[4,3,1,0],[9,6],
  "Reduce the shelf ratio to 3 to 2.","Fiction supplies ~36/60\\times15=9~ titles.","Information supplies the remaining 6.","ordered");
ask("An ordered list","All 36 fiction titles come before all 24 information titles. How many information titles appear if you take just the first 20?",shelf,[1,4,1,0],0,
  "Find the first ID on the second shelf.","Information titles start at 37.","None of the first 20 is an information title.");
ask("A systematic draw","Choose 10 of 60 numbered titles at equal intervals, starting with 4. Enter the interval and the last selected ID, in that order.",shelf,[2,2,4,0],[6,58],
  "Ten chosen titles have nine gaps between them.","The interval is ~60/10=6~.","The last ID is ~4+9\\times6=58~.","ordered");
ask("No replacement","A mixed draw takes 15 distinct titles from 60. After 8 different titles have been drawn, how many remain eligible for the ninth draw?",shelf,[3,3,7,1],52,
  "Use the entire collection as the starting list.","Remove each of the eight chosen titles once.","There are ~60-8=52~ remaining.");
ask("A second population","A school has 90 learners in group A and 60 in B. A proportional sample includes 12 from B. How many from A are needed?",strata,[90,60,12,12],18,
  "Compare the selected fraction in group B.","The sample uses ~12/60=1/5~ of B.","Use the same fraction of 90, giving 18 from A.");
ask("Make every set possible","Which plan gives a simple random sample of ten distinct titles from a complete list of sixty?",shelf,[3,2,11,0],"Draw ten well-mixed identical slips with different IDs, without replacement.",
  "Every possible group of ten must be eligible.","A fixed interval cannot reach every possible subset. The first ten are fixed.","One equally likely slip per title and no replacement gives a simple random sample.",["Draw ten well-mixed identical slips with different IDs, without replacement.","Always choose the first ten.","Choose every sixth title from a random start."]);

section("Ask who is missing",reader,8,[16,17,18],
  "Balance the time available against the need for varied evidence. Extra responses from the same narrow group do little to correct selection bias. Give a reason for a sample size and state a limitation.",
  ["A page at a time","Taking one word from each of 50 selected pages covers more pages than taking the first 50 words on page one. Decide in advance whether captions and headings count."]);
ask("Compare word samples","A sample of 50 word occurrences contains 23 with at least six letters. What percentage of the sample has at least six letters?",story,[4,3,6],46,
  "Count repeated words each time they occur. Try another draw to compare.","The fraction is ~23/50~.","Double both numbers to get 46 per 100, or 46%.");
ask("A library-only survey","A survey asks about reading across the entire year group. Only lunchtime library visitors are interviewed. Select both improvements.",shelf,[1,3,1,0],"Draw from a list of the whole year.|Follow up sampled learners who were absent.",
  "Who has no chance of being interviewed at lunchtime in this location?","A complete list includes non-visitors. Following up absences reduces missing responses.",
  "Repeating a biased selection at the same desk will still miss non-visitors.",["Draw from a list of the whole year.","Ask more people at the same desk.","Follow up sampled learners who were absent.","Only interview weekly borrowers."]);
ask("Specify the precision","A class wants to compare five-minute journeys that often differ by about half a minute. Which recording rule can distinguish the times reasonably well?",pilot,[3,5,0],"Time each journey to the nearest second.",
  "The recording interval should be smaller than the variation of interest.","Half a minute is 30 seconds. Rounding to five or ten minutes could hide that difference.","Seconds are fine enough to record it.",["Round to the nearest ten minutes.","Time each journey to the nearest second.","Round to the nearest five minutes."]);
section("Pilot, diagnose and improve",reader,14,[19,20,21,22,23,24],
  "A pilot is a small trial of the planned procedure. Try zero, exact boundaries, unusual values and a time limit. Change one aspect and repeat the trial to check whether the problem is fixed.",
  ["A boundary check","The bands 0–5 and 5–10 overlap at 5 if both ends count. Using ~0\\le t<5~ and ~5\\le t<10~ assigns the value 5 to just the second band."]);
const times="The pilot times in minutes are 0, 4, 7, 10, 10, 11, 17, 20, 23, 29, 30 and 42. ";
ask("Overlapping boxes",times+"The boxes are 0 to 10 inclusive, 10 to 20 inclusive and 20 or more. How many journeys match two boxes?",pilot,[1,10,0],3,
  "Look at each occurrence of 10 and 20.","The two 10s each match two boxes. The single 20 does too.","Three journeys would be counted twice.");
ask("An overcorrection",times+"Try ~0\\le t<10~, ~10<t<20~ and ~t>20~. How many journeys have no box?",pilot,[2,10,0],3,
  "Test the exact boundaries again.","Neither 10 nor 20 is included in a box.","The three boundary readings now have no box.");
ask("A complete draft",times+"Count the journeys in ~0\\le t<10~, ~10\\le t<20~ and ~t\\ge20~, in this order.",pilot,[3,10,0],[3,4,5],
  "The lower endpoint belongs to each new group.","There are three readings below 10 and four from 10 up to but excluding 20.","Five are at least 20. The frequencies add to 12.","ordered");
ask("Test the time limit","Eight pilot forms take 36, 42, 45, 49, 53, 60, 63 and 72 seconds. Each form is shortened by 5 seconds. How many now take at most one minute?",clock,[60,0],7,
  "Translate the new limit into an equivalent old time.","Any original time up to 65 seconds now fits.","Only 72 seconds fails, so seven fit.");
ask("A different journey","Investigators ask ‘How long is your journey?’ Some include the walk to the stop and others time just the bus. Which change makes answers comparable?",pilot,[3,15,1],"Specify the start, end and unit.",
  "The same journey needs the same start and finish rules.","For example, time from leaving home to reaching the school gate, including waiting, in minutes.","Agree those definitions and pilot again.",["Specify the start, end and unit.","Collect twice as many answers.","Drop every long journey."]);
ask("Ask a follow-up","Walkers answered a journey survey more often than bus users. Which further question directly checks the possible bias?",strata,[80,80,40,20],"Do response rates differ by travel mode?",
  "Compare responses with invitations for each group.","Raw totals can differ because different numbers were invited.","Compare the two response fractions, then try to reach missing groups.",["Do response rates differ by travel mode?","Which colour were the forms?","Should every short journey be deleted?"]);
section("Exit check",reader,6,[25,26,27],"Check the type of data, the sampling frame and the boundaries of the form.");
ask("Exit · A count","What type of variable is the number of pages a learner finished yesterday?",field,[11,2],"Discrete",
  "Count complete pages.","The count can be zero or a whole number.","This is discrete quantitative data.",kinds);
ask("Exit · Keep the mix","Of 60 titles, 24 are information books. How many information books belong in a proportional sample of 20?",shelf,[4,4,2,0],8,
  "The sample is one third of the collection.","Take one third of the 24 information titles.","Choose 8 information books.");
ask("Exit · Test a boundary","For non-negative times the boxes are ~t<15~, ~15\\le t<30~ and ~t\\ge30~. In which box does 30 minutes belong?",pilot,[3,15,0],"Third",
  "Check the equality signs.","The second interval ends strictly below 30.","The third interval includes 30.",["First","Second","Third","None"]);
export const dataSampling9Deck=assemble(lowerLessons[178],groups,cards,{model:shelf,seed:[4,3,1,0]},{
  hook:"Every reader you meet in the library borrowed a book this week. Would that tell you how often the whole school reads?",
  objective:"Plan related statistical questions, justify data types and sampling methods, then pilot and improve a form.",
  success:"I can test a prediction with suitable evidence, recognise selection or response bias and use a pilot to make a specific improvement.",
  codes:"9Ss.01 · 9Ss.02 · TWM.08",
  homework:"Plan a comparison of two kinds of book. Give a prediction and two related questions. Design a sample of titles, pages and words, justify its size, try the recording sheet with five invented records and describe one improvement.",
  examples,notes:[
    ["Prediction","State the groups and what you expect to observe."],
    ["Variable","A category is a label. A count is discrete. A measurement can vary continuously."],
    ["Sample","Select from the population of interest. Check who is missing."],
    ["Strata","For proportional sampling use the same fraction of each group."],
    ["Improve","Pilot the questions, definitions, boundaries and timing. Revise and retest."]
  ]
});
