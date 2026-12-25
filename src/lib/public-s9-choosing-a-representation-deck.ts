import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-categorical-displays";

const graphs="lower-0862-s9-chart-choices",sets="s9ClubSets",compare="s9PollCompare",daily="s9DailyRecords",pattern="s9PointCloud";
const data="In Class A, 12 pupils join only art, 6 join both art and science, 4 join only science and 8 join neither. ";
const pair="Art attracts 18 out of 30 pupils in A and 20 out of 40 in B. ";
const week="Science club visits from Monday to Friday are 8, 11, 9, 14 and 13. ";
section("Record choices without double counting",reader,13,[1,2],
  "Start with the question. Overlapping categories need separate counts for the overlap and the two parts outside it. A Venn diagram makes the overlap visible. A two-way table records the same four regions. For repeated observations, group tally marks in fives.",
  ["A smaller survey","Of 15 pupils, 7 like chess, 6 like drawing and 2 like both. A Venn diagram has 5 for chess only, 2 for both and 4 for drawing only. The remaining 4 prefer neither."]);
ask("From Venn to table",data+"Draw a Venn diagram, then a two-way table. Enter the number who join at least one club and the number who do not join science, in that order.",sets,[1,0,0],[22,20],
  "Use one region per pupil. Count the overlap once.","At least one means ~12+6+4=22~ pupils.","No science includes art only and neither. This gives ~12+8=20~ pupils.","ordered");
ask("At the club door",week+"Draw a tally chart. For Thursday, enter the number of full groups of five and the number of loose marks, in that order.",daily,[4,0,13],[2,4],
  "Check the fourth entry in the list.","Thursday has 14 visits. Two groups of five account for ten.","The remaining four marks complete the tally.","ordered");

section("Compare classes of different sizes",reader,14,[3,4],
  "Use counts to plan seats. To compare popularity across different class sizes, put the counts over their own totals. A pie chart needs a single whole split into non-overlapping parts. Try the three displays and explain why the ranking can change.",
  ["Seats or popularity?","A club has 9 of 12 pupils in one group and 10 of 20 in another. The second group sends more people. The first has the larger share because 75% exceeds 50%."]);
ask("Check the organiser’s claim",pair+"The organiser calls art more popular in B because 20 exceeds 18. Which comparison answers a question about the share of each class?",compare,[0,0,0],"Percentage bars with a common zero",
  "Use the size of each class as its own denominator.","Class A has 60% taking art. Class B has 50%.","Percentage bars show that A has the higher share, though B needs two more seats.",["Bars of pupil counts","Percentage bars with a common zero","A time graph in alphabetical order"]);
ask("A sector that means something",data+"A pie chart for the whole class has just two sectors, art members and everyone else. What angle in degrees is needed for the art sector?",compare,[0,2,0],216,
  "Include those who chose both clubs in the art count.","There are 18 art members among 30 pupils.","The angle is ~360^\\circ\\times18/30=216^\\circ~. This two-part split counts no one twice.");

section("Choose axes to match a question",graphs,14,[5,6],
  "Time belongs on the horizontal axis when the order of events matters. For two numerical measurements on each person, plot each person as a point. A graph can suggest an association or a question for follow-up without explaining the cause.",
  ["Match the evidence","The number of loans recorded each week for six weeks calls for a time graph. For six readers’ ages and numbers of loans last week, use a scatter diagram with one point per reader."]);
ask("A change over time",week+"Plot the visits in order. What is the largest increase between consecutive days?",daily,[3,1,13],5,
  "Compare adjacent readings, rather than the highest and lowest values in the week.","The changes are +3, −2, +5 and −1.","The largest rise is 5 visits, from Wednesday to Thursday.");
ask("Check a connection","Eight pupils report the numbers of club sessions they attended and the scores they earned on a quiz. Which diagram best tests whether higher attendance tends to go with higher scores?",pattern,[2,3,8,0],"Scatter diagram",
  "Preserve the two numbers belonging to each pupil.","Each pupil gives one pair. Put attendance on one axis and score on the other.","A scatter diagram shows the relationship without imposing a time order.",["Pie chart of all scores","Scatter diagram","Two separate tally charts"]);

section("Test and improve a prediction",reader,12,[7],
  "State the comparison before looking at the answer. Test the claim on the original groups, find the change needed to make it true and check it in another display. Record what stayed fixed. A class survey need not describe the entire school.",
  ["Moving one response","In a group of 20, one extra yes raises the share by 5 percentage points. In a group of 40 the same change adds 2.5 points. A move within a group leaves its total fixed."]);
ask("Find the turning point",pair+"A pupil predicts that moving three pupils in B from neither club to both would give B a strictly higher art percentage than A. Find the smallest whole number of such moves needed. Test one fewer move as well.",compare,[3,1,0],5,
  "Class A stays at 60%. Class B still contains 40 pupils.","Four moves give ~24/40=60\\%~, a tie. Three are insufficient.","Five moves give 25 out of 40, or 62.5%. This is the first higher percentage.");

section("Exit check",reader,7,[8,9,10],"Translate between displays, identify a fair denominator and distinguish a time pattern from an association.");
ask("Exit · Reclassify",data+"Two pupils who had joined neither now join both clubs. How many pupils now belong to science?",sets,[1,2,0],12,
  "Keep all four science-only members.","The overlap grows from 6 to 8.","Science now has ~4+8=12~ pupils.");
ask("Exit · A pooled group",pair+"What fraction of all 70 pupils join art? Give a fraction in lowest terms.",compare,[0,1,0],"19/35",
  "Use the combined number of members and the combined class size.","There are 38 art members among 70 pupils.","Divide numerator and denominator by 2. The fraction is ~19/35~.","reduced");
ask("Exit · Visits and visitors",week+"Which claim is justified by these records alone?",daily,[5,1,13],"There were 55 visits in total",
  "One pupil may appear on more than one day.","Adding the five counts gives 55 visits.","We cannot identify distinct visitors or guarantee an increase next week.",["There were 55 different visitors","There were 55 visits in total","Next Monday must exceed 13 visits"]);

export const chooseDisplay9Deck=assemble(lowerLessons[190],groups,cards,{model:sets,seed:[1,0,0]},{
  hook:"A school needs both a seating plan and a fair popularity comparison. Can the same set of club responses support two different rankings?",
  objective:"Choose and improve representations for overlapping categories, proportions, time records and paired observations.",
  success:"I can justify a display, test a prediction at the boundary and avoid confusing a count with a proportion.",
  codes:"9Ss.03 · 9Ss.05",
  homework:"Design a one-page report for two clubs with overlapping membership. Invent counts for two classes of different sizes. Give a diagram for the overlap and a second display to compare membership rates. Explain why the display for ordering chairs could be different.",
  examples,notes:[
    ["Overlap","Venn diagrams and two-way tables can describe the same four categories."],
    ["Tally","A closing stroke records the fifth observation in a bundle."],
    ["Proportion","Use the relevant total as the denominator. Pie sectors must not double count."],
    ["Axes","Use a time graph for ordered observations and a scatter diagram for numerical pairs."],
    ["Evidence","Test a prediction at the first case that works and the last case that fails."]
  ]
});
