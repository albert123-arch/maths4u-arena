import {additionalLessons} from "./public-additional-lessons";
import type {AmCombinationsModel} from "./public-am-combinations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCombinationsModel>();
const blocks="amChoiceBlocks",reduce="amChoiceReduce",flip="amChoiceFlip",bars="amChoiceBars",split="amChoiceSplit";
const start=(...v:number[])=>[...v,0];

section("Why are there two factorials?",undefined,10,[1,2,4,5],
  "Write ~{}^nC_r~ for the number of groups of r objects chosen from n distinct objects, with no repeats and no positions. In a full row of n objects take the first r as the group. The chosen objects have ~r!~ internal orders and the unused ones have ~(n-r)!~. These two choices of order are independent, so each group appears ~r!(n-r)!~ times. Hence ~{}^nC_r=\\frac{n!}{r!(n-r)!}~.",
  ["Two names from five","There are ~5!=120~ full rows. For the group AB the first two names can be AB or BA. The three unused names have six orders. This gives ~2!\\times3!=12~ full rows per group. Therefore ~{}^5C_2=120/12=10~."]);
ask("Identify the two blocks","A full row of six cards records a pair by its first two cards. For one fixed pair, how many orders of the chosen cards and how many orders of the unused cards are possible? Give the counts in order.",blocks,start(6,2,0),[2,24],
  "Separate the two chosen cards from the four remaining cards. Each block can change order independently.","The two chosen cards have ~2!=2~ orders. The four unused cards have ~4!=24~.",
  "For each chosen order there are 24 endings. Together these account for ~2\\times24=48~ full rows representing that pair.","ordered");
ask("Recognise the same membership","A row uses A to G exactly once. Its first three cards specify a group. Select every row giving the same group as ABCDEFG.",blocks,start(7,3,0),"CBADFEG|BACGFED",
  "Only the set of the first three letters matters. Ignore their order and the order of the other four.","CBADFEG begins CBA and BACGFED begins BAC. Each starts with exactly A, B and C.",
  "ABDCFEG replaces C by D. AECBDFG replaces B by E. Both change the selected group.",
  ["CBADFEG","ABDCFEG","BACGFED","AECBDFG"]);
ask("Write the counting expression","Seven different exhibits are available. A curator selects three for storage, with no assigned positions. Which expression counts the selections?",blocks,start(7,3,2),"~\\frac{7!}{3!\\,4!}~",
  "Make a row of all seven exhibits. Consider every order of the selected three and every order of the other four.","The first block has ~3!~ orders and the second has ~4!~. The number of copies per group is ~3!\\times4!~.",
  "Dividing ~7!~ by both factors gives ~\\frac{7!}{3!\\,4!}=35~ different selections.",
  ["~\\frac{7!}{3!}~","~\\frac{7!}{4!}~","~\\frac{7!}{3!\\,4!}~","~\\frac{7!}{3!+4!}~"]);
ask("Count copies before dividing","Eight different cards are written in a row. The first four identify a chosen group. Enter the number of full rows for one fixed group, then the number of groups.",blocks,start(8,4,1),[576,70],
  "Each block has four cards. Multiply the numbers of internal orders.","The chosen four have ~4!=24~ orders and so do the unused four. A fixed group therefore occurs in ~24^2=576~ rows.",
  "The number of groups is ~8!/576=40320/576=70~. An exchange across the boundary changes the group.","ordered");
ask("Repair a partial calculation","A student uses ~7!/3!=840~ to count groups of four from seven. By what extra factor must 840 be divided, and what is the corrected count? Enter both in order.",blocks,start(7,4,1),[24,35],
  "The student has removed the orders of the unused cards only.","The four chosen members still occur in ~4!=24~ orders. They all represent the same group.",
  "Divide by the missing factor 24. The correct number of groups is ~840/24=35~.","ordered");

section("Cancel before multiplying",undefined,12,[6,7,9,11],
  "First cancel the factorial of the unused number. The numerator becomes a product of r descending factors. Divide by ~r!~ to remove the internal orders. Cancel common factors before multiplying. A divisor may be split across more than one numerator factor. Each step must preserve the value of the entire fraction.",
  ["Three from nine","For ~{}^9C_3=\\frac{9!}{3!\\,6!}~, cancel ~6!~ to get ~\\frac{9\\times8\\times7}{3\\times2\\times1}~. Divide 9 by 3 and 8 by 2. The product left is ~3\\times4\\times7=84~."]);
ask("Shorten the factorial quotient","Evaluate ~{}^{10}C_3~.",reduce,start(10,3,0),120,
  "Expand ~10!~ just as far as ~7!~. Keep the other denominator factor.","After cancelling ~7!~, we have ~\\frac{10\\times9\\times8}{3\\times2\\times1}~.",
  "Divide 10 by 2 and 9 by 3. This gives ~5\\times3\\times8=120~.");
ask("Use four numerator factors","A scientist selects four of twelve distinct sensors for a test. All selected sensors perform the same task. How many groups are possible?",reduce,start(12,4,0),495,
  "The four factors in the numerator run from 12 down to 9. The remaining divisor is ~4!~.","Write ~{}^{12}C_4=\\frac{12\\times11\\times10\\times9}{24}~. Divide numerator and denominator by 12.",
  "The remaining 2 in the denominator divides 10. The count is ~11\\times5\\times9=495~.");
ask("Explain a factor of two","A museum selects two of eleven distinct manuscripts. A list of ordered choices contains 110 entries. How many different pairs of manuscripts are on that list?",reduce,start(11,2,0),55,
  "Keep the same two manuscripts and reverse their order. Does the pair change?","Each unordered pair has ~2!=2~ orders. Cancelling ~9!~ in the combination formula gives ~\\frac{11\\times10}{2}~.",
  "The number of pairs is ~110/2=55~. Each can be matched to exactly two listed entries.");
ask("Split the divisor","Find ~{}^{15}C_4~ without evaluating ~15!~.",reduce,start(15,4,0),1365,
  "Use the factors 12 and 14 to remove the divisor 24.","Cancelling ~11!~ leaves ~\\frac{15\\times14\\times13\\times12}{24}~. The factor 12 reduces the divisor to 2.",
  "Halve 14 to leave ~15\\times7\\times13=1365~.");
ask("Keep track of five factors","A planner selects five of sixteen distinct sites for identical monitoring equipment. How many selections can be made?",reduce,start(16,5,0),4368,
  "Remove ~11!~ first. Look for two remaining factors whose product contains ~5!=120~.","The quotient is ~\\frac{16\\times15\\times14\\times13\\times12}{120}~. The factors 15 and 16 together give ~240=2\\times120~.",
  "After cancellation the product is ~2\\times14\\times13\\times12=4368~.");
ask("Spot equivalent calculations","Select every expression equal to ~{}^{13}C_3~.",reduce,start(13,3,0),"~\\frac{13\\times12\\times11}{6}~|~13\\times2\\times11~",
  "The ordered product counts every group six times. Look for an equivalent simplified product.","Cancelling ~10!~ gives ~\\frac{13\\times12\\times11}{6}~. Dividing 12 by 6 gives ~13\\times2\\times11=286~.",
  "The undivided product is six times too large. Dividing by 3 alone still leaves two copies of each group.",
  ["~13\\times12\\times11~","~\\frac{13\\times12\\times11}{6}~","~13\\times2\\times11~","~\\frac{13\\times12\\times11}{3}~"]);

section("Choose the side that is shorter",undefined,9,[12,14,15],
  "Every selection determines exactly one set of omitted objects. Exchanging the two sets twice recovers the original selection. This gives ~{}^nC_r={}^nC_{n-r}~. The formula confirms the symmetry because the denominator factors exchange places. Use the smaller of r and ~n-r~ for a shorter calculation.",
  ["An eight-person list","Choosing eight people from ten is equivalent to naming the two left out. Thus ~{}^{10}C_8={}^{10}C_2=10\\times9/2=45~. The two people left out identify exactly one group of eight."]);
ask("Choose by omission","A studio selects seven of nine different tracks. Enter the number left out and the number of possible selections, in that order.",flip,start(9,7,0,0),[2,36],
  "The two omitted tracks determine the whole selection.","The omitted number is ~9-7=2~. Every pair left out identifies a different set of seven.",
  "Thus ~{}^9C_7={}^9C_2=9\\times8/2=36~.","ordered");
ask("Use a smaller index","Evaluate ~{}^{11}C_8~ using symmetry.",flip,start(11,8,2,0),165,
  "Name the number omitted before expanding any factorials.","Since ~11-8=3~, use ~{}^{11}C_8={}^{11}C_3~.",
  "The calculation is ~\\frac{11\\times10\\times9}{6}=11\\times5\\times3=165~.");
ask("Leave out a single member","A group contains thirteen of fourteen distinct names. How many different groups are possible?",flip,start(14,13,3,0),14,
  "Specify just the missing name.","The omitted set contains one of fourteen people. Each possible omission gives a different group of thirteen.",
  "The count is ~{}^{14}C_{13}={}^{14}C_1=14~.");
ask("Check the two endpoints","From nine distinct objects, how many selections have sizes 0, 9 and 10? Enter the counts in order.",flip,start(9,0,0,0),[1,1,0],
  "The empty selection is one possible outcome. Check whether each requested size fits the pool.","We have ~{}^9C_0={}^9C_9=9!/(0!\\,9!)=1~ because ~0!=1~.",
  "Selecting ten different objects from nine is impossible. There are zero ways and the factorial formula does not apply to that request.","ordered");
ask("Find another group size","Twelve objects are available. Which size other than 8 is paired with size 8 by symmetry? Enter that size, then the common number of selections.",flip,start(12,8,4,0),[4,495],
  "The two complementary sizes add to 12.","A group of eight leaves ~12-8=4~ objects. Exchanging selected and omitted groups gives ~{}^{12}C_8={}^{12}C_4~.",
  "The common count is ~12\\times11\\times10\\times9/24=495~.","ordered");

section("Compare neighbouring group sizes",undefined,10,[17,18,20],
  "Compare the factors in the two counts. Going from r to ~r+1~ adds one numerator factor ~n-r~ and one denominator factor ~r+1~. For ~0\\le r<n~, the next count equals the current count multiplied by ~\\frac{n-r}{r+1}~. You can also check each count directly with the factorial formula.",
  ["From pairs to triples","There are ~{}^8C_2=28~ pairs. To obtain ~{}^8C_3~, the new factor above the fraction bar is 6 and the new one below is 3. The next count is ~28\\times6/3=56~. Check ~8\\times7\\times6/6=56~."]);
ask("Read two bars","For six distinct cards, calculate the number of groups of two and the number of groups of three, in order.",bars,start(6,2),[15,20],
  "Begin with the pair count. Check what factor changes when a third card is added.","The pair count is ~{}^6C_2=6\\times5/2=15~.",
  "The triple count is ~15\\times4/3=20~. Directly, ~6\\times5\\times4/6=20~.","ordered");
ask("Locate the two peaks","Among all group sizes from zero to seven for seven distinct cards, two sizes give the largest number of groups. Enter the smaller size, the larger size and their common count.",bars,start(7,3),[3,4,35],
  "Find where the factor ~\\frac{7-r}{r+1}~ equals 1. Compare sizes either side.","We have ~7-r=r+1~ at ~r=3~. The counts increase up to size 3, stay equal at sizes 3 and 4, then decrease.",
  "The common peak is ~{}^7C_3=7\\times6\\times5/6=35~. Complement symmetry confirms the count for size 4.","ordered");
ask("Increase the group size","There are 84 ways to choose three of nine students. Enter the exact multiplier that gives the number of groups of four, then the new total.",bars,start(9,3),["3/2",126],
  "The extra factor on top is ~9-3~. The divisor gains a factor of 4.","The multiplier is ~6/4=3/2~. It is greater than 1, so the number increases.",
  "The new count is ~84\\times3/2=126~. Check ~{}^9C_4=9\\times8\\times7\\times6/24=126~.","ordered");
ask("Explain a falling count","There are 210 groups of six from ten people. Give the multiplier to obtain the number of groups of seven, then that number.",bars,start(10,6),["4/7",120],
  "Four objects remain when six have been selected. The new group size is seven.","The multiplier is ~\\frac{10-6}{6+1}=4/7~. Since it is below 1 the count falls.",
  "We have ~210\\times4/7=120~. This equals ~{}^{10}C_3~ because choosing seven leaves three.","ordered");
ask("Find the largest count","Twelve different beads are available. Each selection is a set of beads. Enter the size giving the largest number of selections, then the number of selections of that size.",bars,start(12,5),[6,924],
  "Compare the multiplier for moving from five to six with the one from six to seven.","Up to size six the count increases, with last multiplier ~7/6~. From six to seven the multiplier is ~6/7~ and it keeps decreasing.",
  "The maximum is at size 6. Its value is ~{}^{12}C_6=\\frac{12\\times11\\times10\\times9\\times8\\times7}{720}=924~.","ordered");

section("Check the count with one new card",undefined,12,[22,24,26,27],
  "Mark the newest card. Every group either includes it or omits it, so the two counts add. If it is included, choose ~r-1~ further cards from the other ~n-1~. If it is omitted, choose all r cards from those ~n-1~. At an endpoint one case may be impossible. Use this split to check a factorial calculation.",
  ["Add a sixth sample","Five samples are joined by a new one, F. A group of three containing F requires two of the old five, giving ~{}^5C_2=10~ groups. A group without F uses three of the old five, giving ~{}^5C_3=10~ groups. Thus ~{}^6C_3=10+10=20~."]);
ask("A new member joins","A club grows from six people to seven when Gia joins. Two people are selected as equal delegates. Enter the counts including Gia, excluding Gia and in total.",split,start(7,2),[6,15,21],
  "If Gia is in the pair, choose only her partner.","There are six possible partners for Gia. Without her there are ~{}^6C_2=15~ pairs.",
  "The cases are disjoint. Their sum is ~6+15=21~, in agreement with ~{}^7C_2~.","ordered");
ask("Choose the correct split","Eight distinct cards include a new card H. Which sum counts all groups of three by separating those with H from those without H?",split,start(8,3),"~{}^7C_2+{}^7C_3~",
  "Once H is included, there are still two cards to choose. When H is excluded, all three must be chosen elsewhere.","Including H gives ~{}^7C_2~ groups. Omitting H gives ~{}^7C_3~ groups.",
  "Add to obtain ~21+35=56~. Multiplying would pair one group from each case instead of counting the groups.",
  ["~{}^7C_3+{}^7C_3~","~{}^7C_2\\times{}^7C_3~","~{}^7C_2+{}^7C_3~","~{}^8C_2+{}^7C_3~"]);
ask("Check a four-person panel","Nine people include a new volunteer. A panel has four equal members. Enter the counts with the new volunteer, without the volunteer and altogether.",split,start(9,4),[56,70,126],
  "Draw four empty spaces for the panel. Fill one with the volunteer only in the first case.","Including the volunteer leaves ~{}^8C_3=56~ choices. Excluding the volunteer gives ~{}^8C_4=70~.",
  "The total is ~56+70=126~. This matches ~{}^9C_4~.","ordered");
ask("Measure the increase","Nine distinct books give 84 possible sets of three. One new book is added. Enter the number of additional sets of three, then the new total.",split,start(10,3),[36,120],
  "An additional set must contain the new book. All the old sets remain available.","The new book needs two companions from nine books. There are ~{}^9C_2=36~ choices.",
  "The total is ~84+36=120~. Directly, ~{}^{10}C_3=120~.","ordered");
ask("Work backwards from a total","There are 330 ways to select seven of eleven runners for a team. Exactly 120 of the teams omit the newest runner. How many contain that runner?",split,start(11,7),210,
  "The teams that contain the runner and the teams that omit the runner account for the full list.","Subtract the number that omit the runner. This gives ~330-120=210~.",
  "Check by fixing the new runner and choosing six more from ten. We get ~{}^{10}C_6={}^{10}C_4=210~.");
ask("Check the full group","There are ten distinct cards, including the new card J. For selections of size ten, enter how many include J and how many omit J, in order.",split,start(10,10),[1,0],
  "Check how many cards would be available if J were omitted.","With J included, all nine other cards must also be taken. That gives ~{}^9C_9=1~ selection.",
  "Without J only nine cards are available. There are no selections of size ten in that case. The total is ~1+0=1~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Write what makes one selection different from another. Choose the shorter factorial expansion and check the result using symmetry, a nearby count or a split into two cases.",
  ["Use two checks","For a group of five from eight, the three omitted people give ~{}^8C_5={}^8C_3=56~. Choose one person to track. There are ~{}^7C_4=35~ groups including them and ~{}^7C_5=21~ omitting them. The sum is 56."]);
ask("Choose the smaller side","Fourteen different sketches are available. Eleven will be selected for a portfolio, with no order specified. How many selections are possible?",flip,start(14,11,1,0),364,
  "Record the three sketches left out.","The number is ~{}^{14}C_{11}={}^{14}C_3~.",
  "Cancel before multiplying to get ~14\\times13\\times12/6=14\\times13\\times2=364~.");
ask("Check the next size","Eleven cards are available. Calculate the numbers of selections of five and of six cards, in that order.",bars,start(11,5),[462,462],
  "The two sizes add to 11. Predict their relationship before calculating.","For five cards the count is ~{}^{11}C_5=11\\times10\\times9\\times8\\times7/120=462~.",
  "The size-six count is also 462. The multiplier is ~6/6=1~ and the two sizes are complementary.","ordered");
ask("Verify a final selection","Twelve different posters include one new design. Five are selected without ordering them. Enter the counts including the new design, omitting it and in total.",split,start(12,5),[330,462,792],
  "The new design takes one of the five places in just one case.","With the design, choose four of the other eleven, giving ~{}^{11}C_4=330~. Without it, choose five from eleven, giving ~{}^{11}C_5=462~.",
  "The two cases give ~330+462=792~ selections. Check ~{}^{12}C_5=12\\times11\\times10\\times9\\times8/120=792~.","ordered");

export const amCombinationsDeck=assemble(additionalLessons[36],groups,cards,{model:blocks,seed:start(5,2,1)},{
  hook:"How can the number of ways to choose eleven objects from fourteen be exactly the number of ways to choose three?",
  objective:"Derive the formula for unordered selections, evaluate combinations by cancellation and explain the symmetry of complementary choices.",
  success:"I can identify the two factorials, choose a shorter calculation and check the result by comparing group sizes or separating cases.",
  codes:"0606 · 11.2 · Combinations and symmetry",
  homework:"Choose four of thirteen distinct photographs. Count the selections by cancellation, then check your total by tracking one photograph. Next find how many ways there are to choose nine photographs from the same thirteen. Finally, explain why the counts for sizes six and seven are equal and calculate that common value.",
  examples,notes:[
    ["Group","Only membership is recorded. For ~0\\le r\\le n~, ~{}^nC_r=\\frac{n!}{r!(n-r)!}~."],
    ["Copies","Each group occurs in ~r!(n-r)!~ full rows. Both blocks can change order."],
    ["Symmetry","Choose r or leave out ~n-r~. These counts agree."],
    ["Endpoints","There is one empty selection and one complete selection. Use ~0!=1~."],
    ["Check","Track one object. Add the counts for including and omitting it."]
  ]
});
