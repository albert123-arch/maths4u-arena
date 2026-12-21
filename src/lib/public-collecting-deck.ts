import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {CollectingModel} from "./public-collecting-tools";

const {groups,cards,examples,section,ask}=lessonCards<CollectingModel>();
const data="statistics-data-and-tables",freq="statistics-frequency-tables";
const types=["Categorical","Discrete numerical","Continuous numerical"];
const sources=["Primary","Secondary"];
const methods=["Survey","Observation","Measurement","Experiment","Existing records"];

// 1–6
section("Decide what to record",data,4,[1,5],"Separate a research question, an individual and the variable recorded for that individual.",
  ["One row per item","A baker wants to compare baking times. Each row of the log is one loaf. The oven setting and the time in minutes are variables. A time of 34 minutes is a value."]);
ask("A transport question","A school wants to find the most common way pupils travel to school. What should be recorded once for each pupil on the survey day?","dataField",[1],"Main travel mode",
  "The question asks how pupils travel.","A distance or a time describes a journey but does not identify the means of travel.","Record the main travel mode and count how often each mode occurs.",["Pupil number","Main travel mode","Distance in km","Departure time"]);
ask("What is an observation?","In the travel model one record describes one journey. What does the entry Cycle for record C represent?","dataField",[1],"One observed value",
  "Distinguish a variable from an entry in its column.","The field is travel mode. Its possible values include Walk, Cycle and Bus.","Cycle is one observed value for journey C.",["The total sample size","One observed value","A unit of length","The whole population"]);
ask("Count the records","The travel table has records A to E. Each records five fields. How many journeys are represented?","dataField",[4],5,
  "Switching fields keeps the same records.","A, B, C, D and E each represent a single journey.","There are five journeys. Five fields do not turn one journey into five journeys.");
ask("Individual or summary?","Which item is a summary of several journeys rather than a single observation?","dataField",[5],"The mean distance of the five journeys",
  "Look for a value that needs more than one record.","A single record can give a route code, a time or the number of bags for that journey.","A mean distance uses all five distances and is a summary.",["Route code for A","Number of bags for D","The mean distance of the five journeys","Duration for B"]);
ask("Fix the unit of observation","A cycle club wants to analyse time per lap. Six riders each complete four laps. One row describes one lap. How many rows should the complete file contain?","dataField",[4],24,
  "Each rider can contribute several observations.","Every rider supplies four lap times.","There are ~6\\times4=24~ rows. These describe 24 laps from six riders.");
ask("Choose a unit","A pupil records how long each bus journey takes. Which column heading gives a variable and a suitable unit?","dataField",[4],"Journey duration in minutes",
  "Name the quantity being measured and how it is measured.","Duration is a quantity of time.","A heading specifying minutes lets another reader interpret each number.",["Journey duration in minutes","Distance in minutes","Bus number in minutes","Journey"]);

// 7–12
section("Codes and categories",data,4,[7,11],"Identify categorical data even when the labels contain digits.",
  ["Numeric labels","A locker numbered 42 is not twice as large as locker 21. These numbers identify lockers. They do not measure the lockers."]);
ask("The zero at the front","The travel survey includes route codes 07, 19 and 42. Classify the route code.","dataField",[2],"Categorical",
  "Would adding two route codes describe anything about a journey?","The digits identify routes. A change from 07 to 19 is a change of route.","The code is a category. Keep the leading zero if it belongs to the identifier.",types);
ask("Two kinds of number","Select every field whose number is used only as a label.","dataField",[2],"Bus service number|Library card number",
  "Can a difference between values measure a difference in quantity?","Passenger numbers and books borrowed count items.","Bus service and library card numbers identify a service or a card. They are labels.",["Bus service number","Number of passengers","Library card number","Number of books borrowed"]);
ask("A rating with an order","Visitors choose Poor, Fair, Good or Excellent. Which description is most precise?","surveyEdit",[1,0],"Ordered categories",
  "Can you put the responses in order? Is the gap between adjacent labels measured?","The four labels have a natural order.","They are ordered categories. There is no stated numerical distance between Fair and Good.",["Ordered categories","Continuous measurements","Unordered categories","Counts of visitors"]);
ask("A frequency is different","Twenty-one visitors choose Blue as their preferred colour. Which type describes the value Blue?","collectExperiment",[3,2,1],"Categorical",
  "Separate the response from the number of people giving it.","Blue is a name for a colour.","The response is categorical. The frequency 21 is a discrete count.",types);
ask("A code changes","A survey stores Walk as 1, Cycle as 2 and Bus as 3. Tomorrow the codes will be 10, 20 and 30. Which quantity is guaranteed to stay the same for the same responses?","dataField",[1],"Frequency of each mode",
  "Relabelling leaves every journey with its original travel mode.","Every Walk response still belongs to Walk. The same reasoning applies to Cycle and Bus.","All three frequencies stay the same. The arithmetic sum of the codes changes.",["Sum of the codes","Mean of the codes","Frequency of each mode","Largest code"]);
ask("A code and a count","Inspect the five travel records. How many journeys use route code 19?","dataField",[2],2,
  "Count records with the exact label. Do not add the codes.","The route field is 07, 19, 42, 19, 07.","Records B and D have code 19, so its frequency is 2.");

// 13–19
section("Counts and fixed steps",data,4,[13,17],"Identify a discrete variable by the set of values it can take.",
  ["Discrete need not mean whole","A puzzle awards 0, 0.5 or 1 point for each answer. Only fixed steps are allowed. The total score is discrete even though a score can contain a decimal."]);
ask("Bags on a journey","Classify the number of bags carried on one journey.","dataField",[3],"Discrete numerical",
  "Think about the possible answers at the small end.","A pupil may carry zero, one, two or more whole bags.","The values form separate steps. The variable is a discrete numerical count.",types);
ask("A combined count","Use the Bags field in the model. How many bags altogether are recorded across journeys A to E?","dataField",[3],6,
  "Keep the zero entry in its proper place.","The bag counts are 1, 0, 2, 1 and 2.","Adding gives ~1+0+2+1+2=6~ bags.");
ask("A zero value","One trip has a confirmed bag count of zero. What should be entered in the count field?","dataField",[3],"0",
  "Is a known absence the same as an unknown response?","The observer knows that there were no bags.","Record 0 as a valid observation. A blank might mean that no observation was made.",["0","Leave it blank","Delete the row","Use the journey code"]);
ask("Points in a contest","A score increases only in steps of 0.25 points. Classify the total score.","dataSteps",[3,4],"Discrete numerical",
  "Could a score of 0.13 be reached from zero?","Allowed scores begin 0, 0.25, 0.50, 0.75 and 1.","The gaps are fixed. Decimal notation does not make the score continuous.",types);
ask("List every possible score","A quiz has four items. Each earns 0, 0.5 or 1 point. How many different total scores are possible, including zero?","dataSteps",[4,2],9,
  "Count the endpoints as well as the half-point intervals.","The possible scores are 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5 and 4.","Eight half-point steps give nine possible totals including zero.");
ask("A small average","Four shelves contain 2, 2, 3 and 4 boxes. Their mean is 2.75. What type of variable is the number of boxes on an individual shelf?","dataScale",[1,28],"Discrete numerical",
  "Classify the original observation, not the summary.","Each shelf contains a whole number of boxes.","The counts are discrete. Their mean can be a decimal.",types);
ask("How many have two?","Use the travel model. What fraction of the five journeys have exactly two bags?","dataField",[3],"2/5",
  "Find the frequency first.","C and E each show two bags, so there are two matching journeys.","Out of five journeys, the fraction is ~2/5~.");

// 20–25
section("Measurement and precision",data,5,[20,23],"Separate a continuous quantity from the precision of its recorded value.",
  ["A whole-number recording","A balance might display a mass of 210 g to the nearest gram. The actual mass could be 210.2 g. The mass being measured is continuous."]);
ask("Time on a clock","A device records journey duration to the nearest minute. Classify the actual time spent travelling.","dataField",[4],"Continuous numerical",
  "Could two journeys differ by less than a minute?","Duration can take intermediate values, including fractions of a second.","The actual duration is continuous. The display has rounded the measurement.",types);
ask("A measured distance","A route length appears in the survey as 3.2 km. Which field is continuous before rounding?","dataField",[5],"Distance travelled",
  "Decide which item requires measurement of a physical quantity.","Route and journey identifiers are labels. Bags are counted.","The distance travelled can take intermediate values. Its unit here is the kilometre.",["Route code","Number of bags","Distance travelled","Journey identifier"]);
ask("What was rounded?","A width is 4.6 cm. The recording form accepts measurements to the nearest centimetre only. Which number should be entered?","dataScale",[2,46],5,
  "Find the nearest whole centimetre.","The reading is 0.4 cm from 5 cm and 0.6 cm from 4 cm.","Enter 5. The original width is still a continuous quantity.");
ask("Two different lengths","In the length model compare 4.2 cm with 4.4 cm. Could both be entered as 4 cm to the nearest centimetre?","dataScale",[2,42],"Yes, both round to 4 cm",
  "Change the marker by two tenths. Compare the recorded and original values.","Both lengths are between 4 cm and 4.5 cm.","Both round to 4 cm. Identical recorded values can hide different actual lengths.",["Yes, both round to 4 cm","No, 4.4 rounds to 5 cm","No, lengths must be whole numbers"]);
ask("Two temperature columns","A log contains the actual outdoor temperature and the number of days below zero in a month. Choose the types in that order.","dataScale",[2,73],"Continuous then discrete",
  "Which quantity is measured and which counts days?","Temperature can vary continuously.","The number of days is a whole-number count. The order is continuous then discrete.",["Continuous then discrete","Discrete then continuous","Both continuous","Both categorical"]);
ask("Count the continuous variables","A table contains a package code, its actual mass, its actual width, its delivery time in minutes and the number of items inside. How many variables are continuous before rounding?","dataField",[5],3,
  "Separate codes and counts from measurements.","Mass, width and the duration of delivery are measured quantities.","The code is categorical and the item count is discrete, leaving three continuous variables.");

// 26–32
section("Write a question people can answer",data,5,[26,30],"Specify a time window, keep wording neutral and make categories cover every allowed response once.",
  ["A precise request","How many days did you walk to school last school week? This asks about one action over a defined period. If there were five school days, possible counts run from 0 to 5."]);
ask("Spot a vague question","A survey asks, “Do you use the library often?” Which revision gives a comparable count?","surveyEdit",[1,4],"On how many days did you visit the library last week?",
  "Specify a period and ask about one observable action.","Often can have different meanings for different respondents.","A count of days in the same week makes responses comparable.",["Is the library useful?","On how many days did you visit the library last week?","Do you read a lot?","Is the library your favourite place?"]);
ask("Where does two belong?","A form offers 0–2, 2–4 and 4–7 days. Endpoints are included. How many boxes could someone who visited on two days tick?","surveyEdit",[2,2],2,
  "Test the upper end of one group and the lower end of the next.","Two belongs to 0–2 and 2–4.","It fits two boxes. The categories overlap.");
ask("Repair an omission","A library is open every day. Its survey offers 1–2, 3–4 and 5–7 days visited last week. Which possible count is missing?","surveyEdit",[3,0],0,
  "Consider someone who did not visit.","All positive whole-number counts from one to seven are covered.","Add 0 or change the first group to 0–2.");
ask("How many ambiguous counts?","The endpoint-inclusive groups 0–2, 2–4 and 4–7 describe visits in days. How many different day counts have more than one group?","surveyEdit",[2,4],2,
  "Check each boundary between groups.","Both 2 and 4 are shared by neighbouring intervals.","There are two ambiguous counts.");
ask("A complete set","Select the one set of groups that assigns every whole number of days from 0 to 7 to exactly one group.","surveyEdit",[2,0],"0–2, 3–4, 5–7",
  "Check zero, seven and the joins between the groups.","A valid grouping has no missing values or repeated endpoints.","The groups 0–2, 3–4 and 5–7 cover every integer exactly once.",["0–2, 2–4, 5–7","1–2, 3–4, 5–7","0–2, 3–4, 5–7","0–2, 3–5, 7"]);
ask("Neutral language","Which feature of “Would you agree that our wonderful library needs longer hours?” could push people towards a particular answer?","surveyEdit",[5,3],"It praises the library before asking",
  "Look for a value judgement in the wording.","The adjective wonderful signals approval before the question is answered.","Remove the praise and ask neutrally whether opening hours should increase, decrease or stay the same.",["It praises the library before asking","It asks for a measurement","It names no building","It uses a numerical scale"]);
ask("Split a double question","A form asks whether a library should open earlier and close later. A visitor wants an earlier opening only. What is the best repair?","surveyEdit",[6,2],"Ask two separate questions",
  "Could someone agree with one change and disagree with the other?","One yes or no response cannot distinguish the two proposals.","Ask about the opening time and closing time separately.",["Ask two separate questions","Remove the no option","Ask only early visitors","Count one yes twice"]);

// 33–38
section("Record and count",freq,5,[33,36],"Run a short symbol experiment, record a tally and check the total against the number of trials.",
  ["Check the total","A list has four circles, three squares and two triangles. The frequencies add to nine. If there were ten observations, check for a missing record."]);
ask("Record a sequence","Begin with zero counts. Record these symbols in order using the tally buttons. Circle, Square, Circle, Triangle, Square, Circle, Square, Circle. Give the frequencies in order Circle, Square, Triangle.","collectExperiment",[0,0,0],[4,3,1],
  "Add one mark for each symbol as you read it.","Circles occur at positions 1, 3, 6 and 8. Squares occur at 2, 5 and 7.","Triangle occurs once at position 4. Check ~4+3+1=8~.","ordered");
ask("Read a group of five","An observer marks two complete groups of five and three more strokes for a symbol. Give its frequency.","collectExperiment",[13,2,3],13,
  "The crossing stroke is the fifth mark.","Two groups account for ten observations.","There are ~10+3=13~ observations of this symbol.");
ask("An incomplete count","Eighteen symbols were drawn. Six were circles and seven were triangles. The rest were squares. Find the square frequency.","collectExperiment",[6,0,7],5,
  "Each draw belongs to exactly one category.","The known frequencies account for ~6+7=13~ draws.","Squares account for ~18-13=5~.");
ask("Collect your own results","Use Draw at random exactly ten times from a zero tally. Record all three frequencies on paper. Whatever the outcomes, what must their sum be?","collectExperiment",[0,0,0],10,
  "Every click records one result.","A circle, a square or a triangle is recorded on each draw. The individual frequencies can vary.","With ten draws and no missing or double entries the total must be 10.");
ask("A misplaced mark","An observer records 6 circles, 4 squares and 5 triangles. One mark under Circle should be under Square. After correction, give the three frequencies in that same order.","collectExperiment",[6,4,5],[5,5,5],
  "Move a single observation without changing the total.","Circles decrease from six to five. Squares increase from four to five.","Triangles stay at five. The total remains fifteen.","ordered");
ask("Look beyond the tallest bar","One trial produces 8 circles, 5 squares and 7 triangles. Which statement is justified?","collectExperiment",[8,5,7],"Circle was the most frequent result in this trial",
  "Separate a description of observed results from a prediction.","The circle frequency of eight exceeds seven and five.","This describes one trial. It does not force the result of any future draw.",["Circle must occur next","Circle was the most frequent result in this trial","Triangle is impossible next time","Every trial gives the same frequencies"]);

// 39–45
section("Trace the source",data,4,[39,43],"Classify data relative to the person using it. Find who collected the original observations.",
  ["A change of user","A team times its races and studies its own records. These are primary data for that team. If a journalist later uses the team’s published times, the same data are secondary for the journalist."]);
ask("At the gate","You stand at a gate, count cyclists yourself and use those counts in your investigation. Are these data primary or secondary for you?","dataOrigin",[1],"Primary",
  "Who observed the cyclists?","You collected the counts directly for your own investigation.","They are primary data for you.",sources);
ask("The transport office","You download a table of traffic counts that the transport office collected last year. Classify these counts for your investigation.","dataOrigin",[2],"Secondary",
  "Downloading a file is different from making the original observations.","The transport office made the counts.","You are reusing its results, so these are secondary data for you.",sources);
ask("A class experiment","A class measures the heights of its own seedlings. The class analyses its measurements. Classify the source for the class.","dataOrigin",[3],"Primary",
  "The class is the unit carrying out the investigation.","Members of the class measured the seedlings themselves.","The observations are primary data for the class.",sources);
ask("One file, another group","A different class reuses the seedling heights from the first class. It calculates a new average. How should the second class classify the original heights?","dataOrigin",[4],"Secondary",
  "Who measured the plants?","The first class supplied the observations. The second class performed only a new calculation.","The original heights remain secondary data for the second class.",sources);
ask("Two correct descriptions","A museum times visits to an exhibition. It analyses the timings and publishes a table that a reporter uses. Choose the source types for the museum and the reporter, in that order.","dataOrigin",[5],"Primary, secondary",
  "Follow the same data from collection to reuse.","The museum timed the visits, so these are primary data for the museum.","The reporter reuses the museum’s timings, so they are secondary for the reporter.",["Primary, primary","Primary, secondary","Secondary, primary","Secondary, secondary"]);
ask("A digital form","You design a questionnaire for your own investigation. People reply directly through your online form. How should you classify the responses for your project?","dataOrigin",[1],"Primary",
  "Does the delivery method change who collected the replies?","The replies were obtained directly for your investigation.","They are primary data. Being stored digitally does not make them secondary.",sources);
ask("Two sources together","An investigator measures today’s rainfall and takes last year’s rainfall figure from an existing report written by another team. Which value is secondary for this investigator?","dataOrigin",[2],"Last year’s reported figure",
  "Focus on the collector rather than the date.","Today’s measurement was made directly. The earlier figure was collected by another team.","The earlier reported figure is secondary for this investigator.",["Today’s measurement","Last year’s reported figure","Both figures","Neither figure"]);

// 46–52
section("Match the collection method",data,4,[46,50],"Select a practical method that produces the variable you need.",
  ["Know what the method gives","Counting footsteps gives a number of steps. To obtain a journey duration, use a timer between fixed start and finish points."]);
ask("Ask about preferences","A club wants to know which of four music styles each member prefers. Choose the most direct method.","dataMethod",[1,2],"Survey",
  "The variable describes a personal preference.","Observation of the music played cannot tell you what every listener prefers.","Ask each member privately using the same choice list. This is a survey.",methods);
ask("Count passing cycles","You need the number of bicycles passing one marked point in the next ten minutes. Choose the direct method that leaves the traffic unchanged.","dataMethod",[2,1],"Observation",
  "Watch a real event without changing it.","Stand clear of the route and tally each crossing once in the fixed interval.","This is direct observation. It records crossings, so the same bicycle could be counted on a return trip.",methods);
ask("Check a panel width","A workshop wants the width in mm of each new panel. Which method directly provides this value?","dataMethod",[3,1],"Measurement",
  "The needed variable is a physical dimension.","Use a suitable calibrated ruler and a fixed position on each panel.","This is measurement. Record the same unit and precision for each panel.",methods);
ask("Investigate a slope","A class can change the slope of a ramp. It wants to find whether slope affects a ball’s travel time. Which study changes the slope deliberately while keeping other conditions fixed?","dataMethod",[4,3],"Experiment",
  "Distinguish measuring a time from choosing how to test a change.","Use the same ball, path length and release method, vary the slope and repeat trials.","The deliberate change makes this a controlled experiment. Timing is one measurement within it.",methods);
ask("Recover last year’s total","A librarian needs the exact number of loans recorded in the previous school year. The complete loan log is available. Which method is most suitable?","dataMethod",[5,2],"Existing records",
  "A new count would describe a different period.","The complete dated log contains transactions from the required year.","Filter those existing records by date. Asking pupils to remember every loan could miss transactions.",methods);
ask("Keep a fair comparison","When testing the effect of ramp slope on travel time, which two conditions should stay fixed? Select both.","dataMethod",[4,4],"Ball used|Distance from release to finish",
  "The slope is the factor being investigated.","Changing the ball or the travel distance could also change the time.","Keep the same ball and distance. Vary the slope and measure the resulting time.",["Ball used","Ramp slope","Distance from release to finish","Final recorded time"]);
ask("Plan the repeats","A ramp experiment uses four slopes. The class measures six separate runs at each slope. How many travel times should be recorded?","dataMethod",[4,4],24,
  "Each run gives one time.","There are four groups of six runs.","The planned number is ~4\\times6=24~ measurements.");

// 53–59
section("Who gets selected?",freq,4,[53,58],"Identify the population, the sample and a way a selection rule can distort a result.",
  ["A limited sample","A survey at the cycle rack may over-represent cyclists. Broaden the selection to include pupils arriving in other ways before drawing a conclusion about the school."]);
ask("Which population?","A study aims to describe all 24 households in the model. Eight near homes are selected. How many households are in the target population?","dataSample",[1,0],24,
  "The target population is the full group of interest.","Both the twelve near and twelve far households are in the study area.","The population size is 24. Eight is the sample size.");
ask("Sample fraction","An investigator selects eight of the 24 households. What fraction of households are selected?","dataSample",[3,2],"1/3",
  "Use the number selected as the numerator.","The sample contains eight of the twenty-four homes.","The fraction ~8/24~ simplifies to ~1/3~.");
ask("Near homes only","Select Near homes in the model. In the selected group of eight, six walk. What percentage of this sample walks?","dataSample",[1,0],75,
  "Use the eight selected homes as the denominator.","The walking proportion is ~6/8=3/4~.","Multiplying by 100 gives 75%.");
ask("Far homes only","In a sample of eight far homes, two walk and the rest travel by bus. What percentage of this sample travels by bus?","dataSample",[2,1],75,
  "Calculate the number travelling by bus first.","Eight homes minus two walkers leaves six bus users.","The percentage is ~100\\times6/8=75~.");
ask("Include everyone","In the model, 9 of the 12 near homes and 3 of the 12 far homes walk. What percentage of all households walks?","dataSample",[4,0],50,
  "Combine the counts before calculating a percentage.","There are ~9+3=12~ walkers from ~12+12=24~ homes.","The whole-group percentage is ~100\\times12/24=50~.");
ask("Compare selection rules","In the model, choose eight near homes, then eight far homes. How many percentage points separate the two walking percentages?","dataSample",[1,3],50,
  "Find the percentage in each selected group, then subtract.","The two samples have 6 of 8 and 2 of 8 walkers. These are 75% and 25%.","The difference is ~75-25=50~ percentage points. The area selected matters.");
ask("A balanced sample","Which method guarantees that both areas are represented when selecting eight of the 24 households?","dataSample",[3,0],"Randomly select four from each area",
  "Both areas contain the same number of households.","Selecting from one area alone rules out the other area.","Randomly choosing four from each includes both areas. This improves coverage without guaranteeing the population result.",["Take eight near homes","Take eight far homes","Randomly select four from each area","Ask only households travelling by bus"]);

// 60–65
section("Separate responses from frequencies",data,5,[60,64],"Name the variable in a single row and the quantity in a frequency column.",
  ["A label and its count","If nine journeys use route 07, then 07 names the route and 9 is the frequency. The first is categorical and the second is a discrete number."]);
ask("Symbols and totals","Each draw gives a circle, a square or a triangle. A table lists the number of occurrences of each symbol. Classify the symbol and its frequency in that order.","collectExperiment",[4,6,3],"Categorical then discrete",
  "Imagine a single draw, then a complete tally.","The symbol names a category.","Its frequency counts occurrences. The pair is categorical then discrete numerical.",["Continuous then discrete","Categorical then discrete","Discrete then continuous","Both categorical"]);
ask("Count people, not categories","A lunch survey lists Soup 9, Salad 14 and Sandwich 17. Everyone chooses exactly one item. How many people replied?","dataField",[1],40,
  "Each response appears in one frequency only.","There are three categories but many more responses.","Add the counts to find ~9+14+17=40~ replies.");
ask("More ticks than people","Twelve people each select exactly two different sports. How many ticks are in the complete response table?","collectExperiment",[7,8,9],24,
  "A tick represents a sport selection, not a unique person.","Each of the twelve people contributes two selections.","There are 24 ticks. Adding these frequencies would double the number of people.");
ask("A missing category","An observer records 9 buses, 7 cars and 2 vans. What fraction of these vehicles are vans?","collectExperiment",[9,7,2],"1/9",
  "Use the number of vehicles as the total, not the number of vehicle types.","There are ~9+7+2=18~ vehicles.","The van fraction is ~2/18=1/9~.");
ask("Counts of counts","A table shows that 13 households each have two bicycles. How many bicycles belong to those 13 households altogether?","dataField",[3],26,
  "Two is the value and thirteen is the frequency.","Each of the thirteen households contributes two bicycles.","The total is ~2\\times13=26~ bicycles.");
ask("Do not add identifiers","A sorted list of routes reads 07, 07, 19, 19, 42. Which operation gives a meaningful summary?","dataField",[2],"Count journeys on each route",
  "The route number functions as an identifier.","A sum or average could change if the transport company renamed its routes.","Counting the entries in each category gives useful route frequencies.",["Add the route codes","Find the mean route code","Count journeys on each route","Subtract the lowest code from the highest"]);

// 66–72
section("Read two-way counts",data,6,[66,70],"Combine two classifications and check that row totals agree with column totals.",
  ["Find a missing entry","A morning session has 18 people. If 11 choose indoors and the only other choice is outdoors, the missing entry is ~18-11=7~. Every person belongs to exactly one cell."]);
ask("Follow the row and column","Each visitor chooses one session and one venue. In the model there are 12 morning visitors indoors, 8 morning outdoors, 6 afternoon indoors and 14 afternoon outdoors. How many visit in the afternoon and choose outdoors?","dataTwoWay",[12,8,6,14],14,
  "Use the intersection of the two conditions.","Go to the afternoon row, then the outdoor column.","The cell contains 14 people. The row total would include both venues.");
ask("Find a row total","A workshop records 9 morning indoor choices, 13 morning outdoor choices, 8 afternoon indoor choices and 10 afternoon outdoor choices. Find the morning total.","dataTwoWay",[9,13,8,10],22,
  "Combine both venues in the morning row.","The morning counts are 9 and 13.","Their sum is ~9+13=22~.");
ask("Find a column total","At a festival the morning indoor and outdoor counts are 14 and 6. The afternoon counts are 11 and 9. How many visitors choose indoors?","dataTwoWay",[14,6,11,9],25,
  "Use the same venue in both rows.","Indoor visitors number 14 in the morning and 11 in the afternoon.","The column total is ~14+11=25~.");
ask("A missing outdoor entry","There are 37 visitors. Morning indoor and outdoor counts are 10 and 6. There are 13 afternoon indoor visitors. Find the afternoon outdoor count. Start the missing cell at zero in the model.","dataTwoWay",[10,6,13,0],8,
  "Subtract the three known cells from the total.","The three cells account for ~10+6+13=29~ people.","The remaining ~37-29=8~ visit outdoors in the afternoon.");
ask("An entry moves","Morning counts are 12 indoors and 8 outdoors. Afternoon counts are 6 indoors and 14 outdoors. One morning indoor booking moves to the afternoon, still indoors. Give the new morning and afternoon totals in order.","dataTwoWay",[12,8,6,14],[19,21],
  "Remove one from the original row and add one to the other row.","Both rows started at 20. The morning row loses one booking.","The new row totals are 19 and 21. The indoor column still totals 18 and the grand total stays 40.","ordered");
ask("A conditional share","In the afternoon, 9 visitors choose indoors and 15 choose outdoors. Another 16 people attend in the morning. What fraction of afternoon visitors choose indoors?","dataTwoWay",[8,8,9,15],"3/8",
  "Which group comes after the word of?","The denominator is the afternoon total ~9+15=24~.","The fraction is ~9/24=3/8~. The morning group does not enter this comparison.");
ask("A consistency check","An organiser gives row totals of 26 and 19 and column totals of 21 and 23. By how many visitors do the two proposed grand totals differ?","dataTwoWay",[14,12,7,12],1,
  "Add the two rows, then separately add the two columns.","The row total is ~26+19=45~ and the column total is ~21+23=44~.","They differ by one. Check the records before deciding which number should change.");

// 73–79
section("How far can the result travel?",freq,6,[73,78],"Compare proportions when sample sizes differ. State exactly which group the evidence describes.",
  ["Count and proportion","Group A has 12 yes replies out of 20. Group B has 15 out of 30. B has more yes replies, but A has a higher proportion because 60% exceeds 50%."]);
ask("A smaller count can win","Group A replies Yes 9, No 3. Group B replies Yes 12, No 8. Which group has the greater proportion of Yes replies?","dataCompare",[9,3,12,8],"A",
  "Use a different total for each group.","A gives ~9/12=75\\%~. B gives ~12/20=60\\%~.","The larger proportion belongs to A, despite its smaller count.",["A","B","Equal proportions"]);
ask("Equal support","Group A gives 6 yes and 4 no. Group B gives 15 yes and 10 no. Give the percentage saying yes in each group, A then B.","dataCompare",[6,4,15,10],[60,60],
  "Compare each yes count with the number of replies in its own group.","A has ~6/10=60\\%~. B has ~15/25=60\\%~.","The proportions match. Enter 60 in each box.","ordered");
ask("Percentage point gap","Group A records 14 yes and 6 no. Group B records 9 yes and 11 no. How many percentage points higher is A’s yes rate?","dataCompare",[14,6,9,11],25,
  "Both groups have twenty replies.","A’s rate is 70% and B’s rate is 45%.","The difference is ~70-45=25~ percentage points.");
ask("Combine the replies","Group A gives 4 yes and 6 no. Group B gives 21 yes and 19 no. What percentage of all respondents say yes?","dataCompare",[4,6,21,19],50,
  "Combine the counts before calculating the percentage.","There are 25 yes replies from 50 respondents.","The combined percentage is ~100\\times25/50=50~. A simple mean of the two group percentages would weight the groups equally.");
ask("A non-response problem","A club has 80 members. Only 20 reply, of whom 16 support a proposal. Which conclusion is certain?","dataReplies",[16,4,60,0],"80% of respondents support it",
  "Whose views were actually recorded?","Of the 20 replies, ~16/20=80\\%~ support the proposal.","The remaining 60 members did not reply. Their views cannot be inferred with certainty.",["80% of respondents support it","80% of all members support it","All non-respondents oppose it","Exactly 16 members support it"]);
ask("Possible range of support","There are 80 club members. Of the 20 replies, 16 are yes and 4 are no. Find the least and greatest possible numbers of supporters among all 80 members, in that order.","dataReplies",[16,4,60,0],[16,76],
  "Test both extremes for the 60 people who did not reply.","If no other member supports the proposal, there are 16 supporters.","If all 60 non-respondents support it, the total is ~16+60=76~. These are bounds, not predictions.","ordered");
ask("A fair statement","A survey of passengers on one morning bus finds that 18 of 24 prefer an earlier departure. Which report accurately describes the evidence?","dataReplies",[18,6,0,0],"75% of the passengers surveyed prefer an earlier departure",
  "Compute the percentage and name the surveyed group.","The fraction ~18/24=3/4~ corresponds to 75%.","This describes the passengers surveyed on that bus. It need not describe every passenger on every service.",["75% of the passengers surveyed prefer an earlier departure","All morning passengers want an earlier bus","75% of local residents travel by bus","The change will increase passenger numbers"]);

// 80–82
section("Exit check",data,4,[80,81,82],"Distinguish an identifier from a measurement, recognise reused observations and find a frequency.");
ask("Exit · Two fields","A parcel label gives a tracking code made of digits and a measured mass in grams. Classify the code and the actual mass in that order.","dataField",[2],"Categorical then continuous",
  "Does the code measure a quantity?","The code is an identifier and the mass is measured.","The code is categorical and the actual mass is continuous.",["Categorical then continuous","Discrete then continuous","Continuous then categorical","Both discrete"]);
ask("Exit · A saved log","A researcher uses an existing weather archive maintained by another organisation. How should the observations be classified for this researcher?","dataOrigin",[2],"Secondary",
  "Identify who collected the observations.","The organisation recorded the weather before the researcher obtained the data.","The researcher reuses those data, so they are secondary for this investigation.",sources);
ask("Exit · Check the total","A single-choice poll collects 32 replies. There are 11 votes for A and 8 for B. All remaining votes are for C. What is the frequency of C?","collectExperiment",[11,8,0],13,
  "Every reply contributes once to the total.","The first two options account for ~11+8=19~ replies.","The remaining frequency is ~32-19=13~.");

export const collectingDeck=assemble(course[21],groups,cards,{model:"dataSample",seed:[1,0]},{
  hook:"Two groups each ask eight households how they travel. One reports 75% walk and the other reports 25%. Can both groups have counted correctly?",
  objective:"Plan a small investigation, distinguish categories, counts and measurements, choose a source and method, and describe what a sample can support.",
  success:"I can explain what a single observation means, spot gaps in a survey, identify who collected the data and use the correct denominator in a comparison.",
  codes:"C9.1 / E9.1 · C9.2 / E9.2 · C9.4 / E9.4",
  homework:"Choose a short passage. Record the number of letters in each of its first twenty words, ignoring punctuation. Make a tally and check the total. Repeat with a second passage and compare the proportions of words with at least six letters. Explain why this does not establish a rule about all writing.",
  examples,
  notes:[
    ["Plan the investigation","Specify a population, a variable, the unit where needed, the period and a method. Keep questions neutral. Check every valid response fits exactly one group when only one choice is allowed."],
    ["Categorical data","A category describes a property or a group. A numerical code may simply be a label. Some categories have a natural order."],
    ["Discrete and continuous","A discrete numerical variable has separate possible values. A continuous variable can take intermediate values. Rounding a measurement does not change the underlying quantity."],
    ["Source","Primary data are collected first-hand for the investigation. Secondary data reuse observations already collected for another purpose or by another source."],
    ["Method","Ask about opinions, observe events, measure physical quantities, run a controlled experiment or use a suitable existing record. Consider whom the selection rule might exclude."],
    ["Tabulate","Record one tally per observation and group marks in fives. Frequency counts responses. For a two-way table, row totals and column totals must give the same grand total."],
    ["Interpret","Compare proportions when group sizes differ. Specify the denominator and avoid generalising beyond what the sample and collection method justify."]
  ]
});
