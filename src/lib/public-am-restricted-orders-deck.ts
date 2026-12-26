import {additionalLessons} from "./public-additional-lessons";
import type {AmRestrictedOrdersModel} from "./public-am-restricted-orders-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmRestrictedOrdersModel>();
const slot="amSlotBan",cases="amRoleCases",lead="amZeroLead",end="amLastDigit",cut="amFirstDifference";
const start=(...v:number[])=>[...v,0];

section("Read a restriction on one job",undefined,10,[1,3,4,5],
  "An ordered selection fills r different places from n distinct items. With no repeated item, ~{}^nP_r=n(n-1)\\cdots(n-r+1)~. Fill a restricted place first, even if it is in the middle. A person barred from that place can still fill a different one. Only remove the person from the whole pool if the wording requires it.",
  ["Five guides, two routes","Two different walks each need a different guide from five. If A must lead the second walk, there are four ways to fill the first. If A cannot lead the second walk, choose one of four other guides for it. Four people are still available for the first walk, giving ~4\\times4=16~. Check ~4+16={}^5P_2=20~."]);
ask("Assign three distinct duties","Seven volunteers are available. One will check tickets, another will guide visitors and a third will manage the lights. How many duty lists are possible?",slot,start(7,3,0,0),210,
  "Decide whether exchanging the ticket and lighting duties changes the list.","There are seven choices for tickets. The guide is a different person, leaving six choices. The lights then have five choices.",
  "The duties are different, so each such order counts. The product is ~7\\times6\\times5=210~.");
ask("Reserve the third place","From eight different storytellers, four perform once each in a fixed sequence of slots. Mira must tell the third story. How many programmes can be made?",slot,start(8,4,2,1),210,
  "Use A for Mira in the model and fill slot 3 before the others.","There is one choice for the third place. The other three slots can be filled in order from seven people.",
  "The count is ~{}^7P_3=7\\times6\\times5=210~. Mira has already been placed, so there is no extra factor of four.");
ask("Compare two bans","Eight skaters compete for gold, silver and bronze with no ties. A cannot receive gold. Count the possible results. Then count the results if A cannot receive any medal. Enter the counts in order.",slot,start(8,3,0,2),[294,210],
  "After giving gold to a different skater, check whether A may still receive silver.","With a gold ban, seven choices for gold leave seven eligible skaters for silver and six for bronze. This gives ~7\\times7\\times6=294~.",
  "A total ban leaves seven skaters for all three medals, giving ~7\\times6\\times5=210~. The difference of 84 counts results with A second or third.","ordered");
ask("Check the middle position","Use three of A, B, C, D and E to fill three different jobs in order, with no person used twice. A may not fill the second job. Select every permitted list.",slot,start(5,3,1,2),"ABC|DEA|CDB",
  "Check the second letter, then check for a repeated letter.","ABC starts with A and DEA ends with A. Neither has A in the second job. CDB also satisfies the rule because A may be absent.",
  "EAC has A in the second job. In DBD the same person is used twice. Reject both.",
  ["ABC","EAC","DEA","DBD","CDB"]);
ask("Subtract a forbidden award","Nine entrants compete for four different prizes. No one may win twice. A cannot receive the fourth prize. Enter the number of forbidden lists, then the number of permitted lists.",slot,start(9,4,3,2),[336,2688],
  "First count the lists where A does win the fourth prize.","Fix A in place 4 and fill the other three places in ~{}^8P_3=336~ ways. There are ~{}^9P_4=3024~ lists before the ban.",
  "Subtract to give ~3024-336=2688~. Filling the restricted job first checks this by ~8\\times8\\times7\\times6=2688~.","ordered");

section("Require someone somewhere",undefined,11,[6,8,9,10],
  "If A must appear once, choose A's place first and then fill the other jobs. Each order has exactly one place for A. A check is to subtract all orders omitting A from the unrestricted count. With two named people, separate both present, A alone, B alone and neither. Here ‘A alone’ means that A is included and B is absent.",
  ["A required speaker","Three of seven speakers fill three different time slots. If one named speaker must take part, choose one of three slots for that speaker. The other two have six then five choices. This gives ~3\\times6\\times5=90~. Check ~{}^7P_3-{}^6P_3=210-120=90~."]);
ask("Include the sound engineer","Six people can run a live broadcast. Different people handle the camera, sound and captions. A trained engineer A must take one of these jobs. How many assignments are possible?",cases,start(6,3,0),60,
  "The engineer can do any one of the three jobs.","There are three positions for A. For each position five people remain available for two different jobs.",
  "The count is ~3\\times5\\times4=60~. Check ~{}^6P_3-{}^5P_3=120-60=60~.");
ask("Use the complement","An editor chooses four of nine different illustrations for four numbered pages, one per page. Enter the number of layouts that omit illustration A and the number that use it.",cases,start(9,4,1),[1680,1344],
  "Every layout either uses A once or omits it. Count the easier case first.","Omitting A gives ~{}^8P_4=1680~ layouts. The full count is ~{}^9P_4=3024~.",
  "The other ~3024-1680=1344~ layouts use A. Check by choosing its page first to obtain ~4\\times8\\times7\\times6=1344~.","ordered");
ask("Reserve places for both","Eight different runners can fill the four legs of a relay. Each runner runs at most one leg. A and B must both run. How many running orders are possible?",cases,start(8,4,2),360,
  "Place A first, then B in another leg. Now consider the other six runners.","A has four choices of leg and B has three. These 12 assignments distinguish their two positions.",
  "Fill the other two legs in ~6\\times5~ ways. The total is ~4\\times3\\times6\\times5=360~.");
ask("Use exactly one specialist","Seven people include two specialists A and B. Fill three different posts with three different people, using exactly one specialist. How many lists are possible?",cases,start(7,3,3),120,
  "After choosing which specialist to use, exclude the other one completely.","Choose the specialist in two ways and the specialist's place in three ways. Five people are outside this pair.",
  "The remaining posts have five then four choices. This gives ~2\\times3\\times5\\times4=120~.");
ask("Change exactly to at least","Seven students, including A and B, fill three named roles. Each role goes to a different student. Count lists with at least one of A or B, then lists with both.",cases,start(7,3,4),[150,30],
  "For the first number, subtract the lists containing neither. For the second, place both names.","There are ~{}^7P_3=210~ lists. Omitting both leaves ~{}^5P_3=60~. At least one appears in ~210-60=150~.",
  "Place A and B in ~3\\times2~ ways and fill the free role in five ways. This gives 30 lists containing both. The other 120 contain exactly one.","ordered");
ask("Avoid a double count","Five actors, including A and B, can play four distinct roles, each actor taking at most one role. A director adds the lists with A to the lists with B. How many lists are counted twice?",cases,start(5,4,2),72,
  "A list belongs to both counts when it contains both A and B.","Place A and B in ~4\\times3=12~ ways. The remaining roles have three then two choices.",
  "The overlap is ~12\\times3\\times2=72~ lists. Removing it once gives ~96+96-72=120~, the full count since four roles cannot be filled without either actor.");

section("Decide whether zero may start",undefined,9,[12,14,15],
  "A code can start with zero when the rules permit it. An integer written with exactly r digits, where ~r\\ge2~, must start with a nonzero digit. With n available digits including zero, a nonzero start leaves ~n-1~ unused digits, including zero. Throughout this lesson each digit may be used at most once.",
  ["A three-place display","Using digits 0 to 4, there are ~5\\times4\\times3=60~ distinct-digit codes of length three. Of these, ~4\\times3=12~ start with zero, such as 031. The others represent ~60-12=48~ three-digit integers. The leading choice gives the same answer, ~4\\times4\\times3=48~."]);
ask("Switch from codes to numbers","Use digits 0 to 5 with no repetition. Enter the number of four-place codes if zero may start, then the number of four-digit integers.",lead,start(5,4,0,0),[360,300],
  "Look at the first position. Does the number of choices for the second position change?","The code has ~6\\times5\\times4\\times3=360~ possibilities. For an integer only five digits may start.",
  "There are still five unused digits for the next place. The integer count is ~5\\times5\\times4\\times3=300~.","ordered");
ask("Count the rejected strings","A display uses three distinct digits from 0 to 6. How many display strings fail to represent a three-digit integer because of their first digit?",lead,start(6,3,1,0),30,
  "Fix the digit which makes the string fail.","The first place must be zero. Six digits are left for the second place and five for the third.",
  "This excludes ~6\\times5=30~ strings. The check is ~{}^7P_3-6\\times6\\times5=210-180=30~.");
ask("Inspect the written digits","Which entries are four-digit integers made from different digits in the range 0 to 6? Select all that apply.",lead,start(6,4,1,1),"6013|2504",
  "Check the first digit, the range and whether a digit is used twice.","6013 and 2504 both have nonzero starts, four different digits and only digits from 0 to 6.",
  "0361 represents a three-digit integer. The digit 4 is repeated in 4140. The digit 7 in 2071 is outside the range.",
  ["0361","6013","4140","2504","2071"]);
ask("Use all ten digits as a pool","How many five-digit integers have no repeated digit when all digits from 0 to 9 are available?",lead,start(9,5,1,2),27216,
  "There are nine choices for the first digit. Which digit becomes available for the second?","Zero can now be used. The choices by place are 9, 9, 8, 7 and 6.",
  "Their product is ~9\\times9\\times8\\times7\\times6=27216~. Excluding the zero starts also gives ~{}^{10}P_5-{}^9P_4=30240-3024=27216~.");
ask("Use every digit once","Form a four-digit integer using each of 0, 1, 2 and 3 exactly once. How many different integers are there?",lead,start(3,4,1,0),18,
  "All four digits must appear. How many orders begin with zero?","There are ~4!=24~ orders, including ~3!=6~ with zero first.",
  "The remaining ~24-6=18~ are four-digit integers. Equivalently there are three starts and six endings for each.");

section("Separate the possible endings",undefined,12,[17,18,20,21],
  "For an even or odd integer, choose the last digit first. An ending of zero leaves every nonzero digit available for the start. A nonzero ending removes one possible start. After fixing both ends, the unused digits can fill the middle in order. An empty middle has one possible filling.",
  ["Even hundreds","Use digits 0 to 4 once at most to form a three-digit even integer. With ending 0 there are four starts and three middle choices, giving 12. With ending 2 or 4, each ending allows three starts and three middle choices. These give ~2\\times3\\times3=18~. The total is ~12+18=30~."]);
ask("Split an even count","Use three distinct digits from 0 to 5. For three-digit even integers, enter the count ending in zero, the count ending in a nonzero digit and the total.",end,start(5,3,0),[20,32,52],
  "Separate ending 0 from endings 2 and 4. Fill the hundreds place next.","With ending 0, choose the hundreds digit in five ways and the tens digit in four ways. This gives 20.",
  "With ending 2 or 4, four nonzero starts remain, then four tens digits. These give ~2\\times4\\times4=32~. The sum is 52.","ordered");
ask("Use odd endings","How many four-digit odd integers can be written with distinct digits from 0 to 6?",end,start(6,4,1),300,
  "Choose from 1, 3 and 5 at the end. Leave zero available for the middle.","Each odd ending leaves five nonzero starts. After both ends are filled, five unused digits remain for the first middle place.",
  "There are four choices for the next place. Thus ~3\\times5\\times5\\times4=300~ integers are possible.");
ask("Check both parities","Form three-digit integers with distinct digits from 0 to 6. Enter the even count, then the odd count.",end,start(6,3,0),[105,75],
  "There are three nonzero even endings and three odd endings. Their counts match before adding the zero case.","The zero ending gives ~6\\times5=30~. Each of the other six endings gives ~5\\times5=25~.",
  "The even count is ~30+3\\times25=105~. The odd count is ~3\\times25=75~. Check ~105+75=6\\times6\\times5=180~.","ordered");
ask("Arrange the two middle digits","How many four-digit even integers can be made from digits 0 to 7 without repetition?",end,start(7,4,0),750,
  "After choosing two different end digits, how many ways are there to fill the two middle places?","Six then five choices give 30 middles. Ending 0 gives seven starts, contributing ~7\\times30=210~.",
  "Endings 2, 4 and 6 each have six starts, giving ~3\\times6\\times30=540~. The total is ~210+540=750~.");
ask("Handle an empty middle","Use distinct decimal digits to write a two-digit even integer. Which expression counts every possibility once?",end,start(9,2,0),"~9+4\\times8~",
  "For two digits the end and start fill the whole number.","Ending 0 permits any of nine nonzero starts. Each of 2, 4, 6 and 8 leaves eight starts.",
  "The count is ~9+4\\times8=41~. There is one empty middle, so no extra factor is needed.",
  ["~5\\times9~","~9+4\\times8~","~5\\times8~","~9+4\\times9~"]);
ask("Forbid the zero ending","Use digits 0 to 8 at most once each. How many five-digit even integers have a nonzero last digit?",end,start(8,5,3),5880,
  "Identify the allowed endings. Zero may still appear in the middle.","The four possible endings are 2, 4, 6 and 8. There are seven nonzero starts for each.",
  "Seven unused digits remain for three middle places. The result is ~4\\times7\\times7\\times6\\times5=5880~.");

section("Beat a boundary digit by digit",undefined,11,[23,25,26],
  "Compare equal-length integers from the left. At the first place that differs, the larger digit decides the result. Count the branches with a larger hundreds digit, then an equal hundreds digit and a larger tens digit, then two matching digits and a larger unit. Skip any prefix that uses an unavailable or repeated digit. Add equality only if it is allowed and possible.",
  ["Above 241","Use three different digits from 0 to 5. A start of 3, 4 or 5 gives ~3\\times5\\times4=60~ numbers above 241. After 2, only tens digit 5 beats 4, giving four endings. After 24, only 3 and 5 beat 1. The total is ~60+4+2=66~. Allowing 241 itself gives 67."]);
ask("Separate three branches","Use different digits from 0 to 5 to form three-digit integers greater than 320. Enter the counts for a larger hundreds digit, prefix 3 with a larger tens digit, and prefix 32 with a larger unit.",cut,start(5,3,2,0,0),[40,8,3],
  "In the second branch the digit 3 has already been used. In the last branch both 3 and 2 have been used.","Starts 4 and 5 give ~2\\times5\\times4=40~. After 3, a tens digit of 4 or 5 leaves four units, giving eight.",
  "After 32, only 1, 4 and 5 beat zero. These give three more. The branches sum to ~40+8+3=51~.","ordered");
ask("Keep the inequality strict","How many three-digit integers greater than 431 have distinct digits drawn from 0 to 6?",cut,start(6,4,3,1,0),73,
  "Take all numbers starting above 4. Then inspect the possible tens digits after 4 and the units after 43.","Starts 5 and 6 give ~2\\times6\\times5=60~. After 4, the tens digit can beat 3 using 5 or 6, leaving five units for each.",
  "After 43 the units 2, 5 and 6 are available and greater than 1. The count is ~60+10+3=73~. Exclude 431.");
ask("Stop at a repeated prefix","Use three distinct digits from 0 to 7. Count integers greater than 550, then integers greater than or equal to 550.",cut,start(7,5,5,0,0),[96,96],
  "Check whether the prefix 55 can occur in an allowed integer.","Starts 6 and 7 give ~2\\times7\\times6=84~. After 5, a tens digit of 6 or 7 gives ~2\\times6=12~ numbers.",
  "The prefix 55 repeats a digit. No such number or equality case is possible. Both counts are ~84+12=96~.","ordered");
ask("Meet a digit outside the pool","How many three-digit integers greater than 371 can you make using distinct digits from 0 to 4?",cut,start(4,3,7,1,0),12,
  "Can a number beginning with 3 reach the boundary with these digits?","A start of 4 leaves four then three choices, giving ~4\\times3=12~ numbers.",
  "A start of 3 would need a tens digit of at least 7, which is unavailable. No smaller start works. The total stays 12.");
ask("Check a near maximum","Use three distinct digits from 0 to 6. Enter how many integers are strictly above 653, then how many are at least 653.",cut,start(6,6,5,3,1),[1,2],
  "After starting with 6, what is the largest unused tens digit?","No hundreds digit beats 6, and after 6 no tens digit beats 5. With prefix 65 only the unused digit 4 beats 3.",
  "The only larger integer is 654. Allowing equality adds 653 itself because all three digits are available and different.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Name the restricted place or first decisive digit. Keep each case separate and count what is left. Explain any zero case. Check that your result fits inside the unrestricted count.",
  ["A reserved job or a required person","Choose three people for different jobs from eight. If A must hold job 1, the count is ~7\\times6=42~. If A must be included anywhere, there are three choices of job for A and ~3\\times42=126~ lists. Of these, 84 include A outside job 1."]);
ask("Fill a committee with named posts","Ten candidates include A and B. Elect four different people as chair, deputy, treasurer and secretary. Exactly one of A and B must be elected. How many results are possible?",cases,start(10,4,3),2688,
  "Choose the person from the pair, then that person's job. Exclude the other member of the pair.","There are two choices of person and four choices of job. Eight other candidates can fill the three remaining jobs.",
  "Multiply to get ~2\\times4\\times8\\times7\\times6=2688~ results.");
ask("Check an even total","Use digits 0 to 8 without repetition to make four-digit even integers. Enter the count ending in 0, the count ending in 2, 4, 6 or 8 combined, and the total.",end,start(8,4,0),[336,1176,1512],
  "There are seven then six choices for the middle places after choosing both ends.","With a zero ending, eight starts and 42 middles give ~8\\times42=336~. With a nonzero even ending, each of four endings has seven starts.",
  "The second case gives ~4\\times7\\times42=1176~. Together there are ~336+1176=1512~ integers.","ordered");
ask("Verify the boundary cases","Use distinct digits from 0 to 7. How many three-digit integers are greater than 463?",cut,start(7,4,6,3,0),134,
  "Find the numbers whose first difference from 463 occurs at each of the three positions.","Starts 5, 6 and 7 give ~3\\times7\\times6=126~. After 4 the only tens digit above 6 is 7. This leaves six units.",
  "After 46, units 5 and 7 work. The total is ~126+6+2=134~. Do not include 463 itself.");

export const amRestrictedOrdersDeck=assemble(additionalLessons[38],groups,cards,{model:slot,seed:start(5,2,1,2)},{
  hook:"If a guide cannot lead the second walk, can that guide still lead the first? How much does the answer change the count?",
  objective:"Count ordered selections with a restricted position or a required member, then apply the same ideas to distinct-digit integers.",
  success:"I can choose a useful order for filling places, separate zero endings and justify all branches of a strict inequality.",
  codes:"0606 · 11.3 · Ordered selections with restrictions",
  homework:"From nine volunteers, give three named jobs to different people. Count lists if A cannot take the first job, then if A must appear anywhere. Separately, use distinct digits from 0 to 7 to count three-digit even integers. Finally count all three-digit integers from those digits greater than 374 and explain the change if equality is allowed.",
  examples,notes:[
    ["Ordered","Fill r different places with distinct items. With no restrictions use ~{}^nP_r~."],
    ["Required","If A must appear, choose its slot first. There are ~r\\times{}^{n-1}P_{r-1}~ orders."],
    ["Leading zero","A code can allow zero first. A multi-digit integer cannot start with zero."],
    ["Last digit","Separate a zero ending from nonzero even endings. Fill both ends before the middle."],
    ["Boundary","Count the first differing digit only. Check that every matching prefix is possible."]
  ]
});
