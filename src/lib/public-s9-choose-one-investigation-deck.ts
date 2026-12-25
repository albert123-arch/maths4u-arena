import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-data-collection";

const trial="s9PilotProject",books="s9ReadingList",travel="s9JourneyPilot";
section("Plan A · Words in print",reader,7,[1,2,3],
  "Explore the five short pilots and choose one for a full investigation. Start a page with your prediction, two related questions, the population and a recording rule. All pilot data are simulated. You can complete the investigation with the model alone.",
  ["Two questions","Do captions have shorter words than articles? Is the proportion with at least six letters also lower? One observation is one occurrence of a word. Count letters, leaving out punctuation."]);
ask("Choose the pages","You want to compare words in captions and articles across a year of magazines. Which plan gives the broadest coverage?",trial,[1,2,1,1,0],"Sample issues across the year and draw words from each type in each issue.",
  "Consider both season and kind of text.","One favourite issue could have an unusual topic.","Spread the issues across the year and include both text types.",["Use one caption from the latest issue.","Sample issues across the year and draw words from each type in each issue.","Use the first article only."]);
ask("Record two means","The sampled word lengths are 3, 5, 4, 4, 6, 2 for captions and 5, 8, 5, 7, 6, 5 for articles. Calculate the mean lengths, captions first.",trial,[1,6,1,1,0],[4,6],
  "Check that both groups contain six records.","There are 24 caption letters and 36 article letters.","Divide each by 6 to get 4 and 6 letters.","ordered");
ask("Follow up the comparison","There are 3 words of at least six letters in a sample of 6 article words. What percentage of the article sample is this?",trial,[1,6,1,2,0],50,
  "Use the sample size of the article group alone.","The fraction is ~3/6=1/2~.","This is 50%. Test the threshold on the caption group too.");
section("Plan B · Unclaimed items",reader,6,[4,5,6],
  "Do fewer items remain unclaimed after new signs appear? Compare counts at the same time on matched days. Also ask whether the spread of the daily counts changes.",
  ["Match the recording rule","Decide whether a pair of gloves counts as one item or two. Apply the same rule before and after the change. Record a genuine zero separately from a missed observation."]);
ask("Define the unit","An observer counts unclaimed objects at 16:00 each school day. What type of variable is the daily count?",trial,[2,2,1,1,0],"Discrete quantitative",
  "Think about the possible daily values.","The count changes by whole objects and includes zero.","It is a discrete quantitative variable.",["Continuous quantitative","Discrete quantitative","Categorical"]);
ask("Compare matched periods","The daily totals before the signs were 6, 3, 8, 5, 4, 4. Afterwards they were 4, 1, 5, 3, 3, 2. By how many items did the mean daily count fall?",trial,[2,6,1,1,0],2,
  "Use the same denominator for both totals.","The means are ~30/6=5~ and ~18/6=3~.","The mean fell by 2 items.");
ask("Avoid overclaiming","The mean was lower after the signs appeared. What conclusion is justified from this pilot alone?",trial,[2,6,1,1,1],"The observed means differ. Other changes could matter.",
  "Could attendance or the day of the week have changed too?","A before-and-after comparison may combine several effects.","Report the observed difference and investigate possible alternatives.",["The signs caused every change.","The observed means differ. Other changes could matter.","The signs will work at every school."]);
section("Plan C · Paper sliders",reader,7,[7,8,9],
  "Compare the distances travelled by two paper slider designs. Use the same ramp and release point. Predict which design travels further and ask which gives more consistent results.",
  ["Pilot a release","Make one release of each type. If pupils push the slider, change to a gate that lifts without a push. Measure from the same start line to the same part of the slider."]);
ask("A fair trial","Select both changes that reduce bias in a comparison of wide and narrow sliders.",trial,[3,2,1,1,0],"Alternate the designs in the run order.|Use the same release point for both designs.",
  "Look for an unfair advantage from the starting position or order.","Alternating the designs helps spread changes in conditions across groups.",
  "A consistent release point removes a second possible cause of the distance difference.",["Alternate the designs in the run order.","Launch the wide design higher.","Use the same release point for both designs.","Keep only the longest run."]);
ask("Compare distances","Wide sliders travel 19, 24, 22, 20, 21, 26 cm. Narrow sliders travel 21, 18, 20, 17, 19, 19 cm. Find their means in cm, wide first.",trial,[3,6,1,1,0],[22,19],
  "Add all six trials from each design.","The totals are 132 cm and 114 cm.","Divide by six to find 22 cm and 19 cm.","ordered");
ask("Consistency of a design","For the wide design the shortest and longest runs are 19 and 26 cm. For the narrow design they are 17 and 21 cm. How much smaller in cm is the narrow design’s range?",trial,[3,6,1,3,0],3,
  "Range is largest minus smallest.","The ranges are 7 cm and 4 cm.","The narrow range is 3 cm smaller. More trials would help assess consistency.");
section("Plan D · Leaf lengths",reader,6,[10,11,12],
  "Compare leaves in shade and sun. A length is continuous even if recorded to the nearest millimetre. Define where the blade starts and ends. Ask whether similar averages hide different variation.",
  ["Select several plants","Choose several plants of the same kind in each setting, then sample leaves by an agreed rule. Taking all leaves from one plant confuses the setting with that plant’s own characteristics."]);
ask("Avoid an easy sample","Which plan best represents a garden with shaded and sunny areas?",trial,[4,2,1,1,0],"Randomly select plants in each area and sample leaves on each.",
  "The first plant beside a path may be unusual.","Sampling in both areas makes the comparison possible.","Selecting several plants within each area reduces reliance on any single plant.",["Take the six largest leaves.","Randomly select plants in each area and sample leaves on each.","Pick from one plant beside the gate."]);
ask("A surprising equality","Shade lengths in mm are 33, 36, 28, 39, 34, 40. Sun lengths are 25, 48, 20, 37, 40, 40. Both groups have the same mean. Find it in mm.",trial,[4,6,1,1,0],35,
  "Use all six measurements in either group.","Each group totals 210 mm.","The mean is ~210/6=35~ mm.");
ask("Compare the spreads","The shaded leaves span 28 to 40 mm and the sunny leaves span 20 to 48 mm. Give the two ranges in mm, shade first.",trial,[4,6,1,3,0],[12,28],
  "Use both endpoints in each setting.","The shade range is ~40-28=12~ mm.","The sun range is ~48-20=28~ mm. These pilots differ in spread.","ordered");

section("Plan E · Journey times",reader,6,[13,14,15],
  "Investigate whether one route is typically faster. Define endpoints, departure window and time unit. Compare medians and ask how often each route takes over 20 minutes. Use simulated times without collecting anyone’s home address.",
  ["Matched journeys","Match weekday and starting time on the two routes. If the first pilot includes waiting on only one route, agree a consistent rule and repeat both trials."]);
ask("A fair comparison","West journeys were measured at rush hour and East journeys at midday. Which factor is mixed up with the route?",trial,[5,3,1,1,0],"Time of day",
  "Look for a second feature that changed along with the route.","Traffic can depend on the time window.","Compare the two routes at matched times of day.",["Colour of the chart","Time of day","Number of digits in the label"]);
ask("Use the middle pair","West times in minutes are 10, 12, 13, 15, 18, 22. East times are 8, 10, 12, 14, 16, 30. Find the two median times in minutes, West first.",trial,[5,6,1,2,0],[14,13],
  "The readings are in order. There are six in each group.","The middle pair for West gives ~(13+15)/2=14~.","The middle pair for East gives ~(12+14)/2=13~.","ordered");
ask("Two descriptions of typical","Each route totals 90 minutes for six journeys. The medians are 14 minutes for West and 13 minutes for East. Which statement follows?",trial,[5,6,1,1,0],"The means agree but the East median is lower.",
  "A mean is the total divided by the number of journeys.","Both sample means are 15 minutes. The East median is one minute lower.","The conclusion depends on which measure describes typical time.",["Every East journey is shorter.","The means agree but the East median is lower.","The West mean is lower."]);
section("Run and present your investigation",reader,22,[16,17],
  "Choose one plan. Use 4 minutes to state a prediction and two questions, then 5 to trial two records per group and improve the method. In 8 minutes record all six per group, make a labelled display and calculate two comparisons. Use 5 minutes to present a finding, limitation and follow-up. In a pair, challenge one sampling decision each.",
  ["Evidence for a conclusion","Show the recorded values, include units and tell the reader exactly how you chose them. Compare the pilot with the full model. A difference in two small samples suggests a question for a larger trial."]);
ask("Keep the source clear","Your report uses the model’s six records per group. Which description should go with your chart?",books,[4,2,2,0],"Simulated observations, six per group",
  "Label how the records were obtained.","A model is a source of simulated data. Its readings do not come from your school.","State both the source and the group sizes.",["All learners in our year","Official school records","Simulated observations, six per group"]);
ask("Improve before presenting","A pilot groups journey times as 0–10, 10–20 and 20 or more with all endpoints included. What should a reviewer ask you to fix before presenting?",travel,[1,10,1],"Give each boundary reading exactly one group.",
  "Test the values 10 and 20.","Each value can be counted twice with the draft rule.","Include each lower endpoint and exclude each upper endpoint. Retest the groups.",["Change the chart colours.","Give each boundary reading exactly one group.","Remove all multiples of ten."]);
section("Exit check",reader,6,[18,19,20],"Explain how your data answer your questions. State what the pilot cannot establish.");
ask("Exit · A sampling frame","Which list supports a random sample of books currently held in the whole school library?",books,[3,2,4,0],"An up-to-date catalogue of all holdings",
  "Which books could be missed by a shelf inspection?","Borrowed books still belong to the collection.","Use the current complete catalogue.",["Books returned this week","An up-to-date catalogue of all holdings","Books visible by the door"]);
ask("Exit · A pilot fraction","Two records from each of two groups are used in a pilot. The final set contains six records per group, including those first records. What fraction of the final set formed the pilot?",trial,[2,2,2,1,0],"1/3",
  "Count both groups at each stage.","The pilot contains 4 records and the final set contains 12.","The fraction is ~4/12=1/3~.");
ask("Exit · Review your method","A second pair obtains a different result by starting the pilot at another record. Which two actions help you assess the difference?",trial,[4,2,3,1,0],"Compare the selection rules.|Try further samples and report the variation.",
  "A small sample may vary with the starting point.","Check whether the same method and units were used.",
  "Compare further samples and keep the different findings visible.",["Compare the selection rules.","Discard the other pair’s data.","Try further samples and report the variation.","Choose only results that fit the prediction."]);
export const investigation9Deck=assemble(lowerLessons[179],groups,cards,{model:trial,seed:[1,2,1,1,0]},{
  hook:"Two groups can have identical averages and very different results. Which evidence would you show to explain the difference?",
  objective:"Choose a statistical investigation, trial and improve a method, record simulated observations and defend a conclusion.",
  success:"I can connect a prediction to two questions, justify my sample, present evidence and propose a focused improvement.",
  codes:"9Ss.01 · 9Ss.02 · TWM.08",
  homework:"Finish your one-page report. Label the source, both groups and their units. Ask a partner to challenge your sample. Rewrite one step to reduce possible bias and explain how you would check the improvement.",
  examples,notes:[
    ["Plan","State the population, prediction, two questions and variables."],
    ["Pilot","Test the instructions, sampling rule and recording method on a few examples."],
    ["Record","Keep raw observations with units and a clear source label."],
    ["Compare","Use the same scale for both groups. Report a typical value and a measure of spread."],
    ["Improve","Name a limitation and propose a specific change for the next trial."]
  ]
});
