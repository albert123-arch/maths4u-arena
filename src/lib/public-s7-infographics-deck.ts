import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data";

section("Read a headline carefully",reader,9,[1,2,3,4,5],"Identify the group, time and whole behind a percentage. Use the fictional records to check a headline.",
  ["Read the small print","A poster says 70% enjoyed the visit. If 50 visitors answered, 35 gave that reply. A subtitle such as ‘50 visitors interviewed on Saturday’ tells us who the result describes."]);
ask("What is missing?","A poster says 75% read for fun. Which extra detail is most useful for judging that claim?","s7EvidencePoster",[1,1,0,0],"Who answered, how many replied and when",
  "Decide who the word readers describes.","The percentage may describe a selected group.","A source, the size of that group and the date let a reader judge how far the claim applies.",
  ["A larger book picture","Who answered, how many replied and when","A brighter heading"]);
ask("Reading at ten","In a May poll, 30 of 40 ten-year-olds read for fun. Give the percentage who do and the number who do not.","s7EvidencePoster",[1,0,1,1],[75,10],
  "Use the total for this age only.","Three quarters of the group read for fun, which is 75%.","Subtract 30 from 40 for ten who do not.","ordered");
ask("Compare by age","Of 60 eleven-year-olds, 36 read for fun. Of 100 twelve-year-olds, 50 do. Give the two percentages in age order and the gap in percentage points.","s7EvidencePoster",[1,0,1,1],[60,50,10],
  "Use one denominator for each age.","The ratios 36 out of 60 and 50 out of 100 give 60% and 50%.","Subtract the percentages to obtain ten percentage points.","ordered");
ask("Rank counts and rates","The numbers reading for fun at ages 10, 11 and 12 are 30 of 40, 36 of 60 and 50 of 100. Give the age with the largest count, the age with the highest percentage and that percentage.","s7EvidencePoster",[1,0,1,0],[12,10,75],
  "Use the switch between counts and rates.","The largest count of 50 is at age 12. The rates are 75%, 60% and 50%.","Age 10 has the greatest rate at 75%.","ordered");
ask("Combine the groups","In the same poll, 30 of 40, 36 of 60 and 50 of 100 read for fun. Give the total readers, all respondents and the percentage reading for fun across the poll.","s7EvidencePoster",[1,1,1,1],[116,200,58],
  "Add the counts before calculating a combined percentage.","The reader total is 116 out of 200 replies.","The overall share is 58%. Averaging the three percentages would ignore the different group sizes.","ordered");

section("Decode symbols and units",reader,13,[6,7,9,11,12,14],"Use the key to turn repeated symbols and parts of symbols into quantities.",
  ["A quarter symbol","If a full symbol represents 12 deliveries, each of four equal strips represents 3. Two symbols and one strip represent 27 deliveries. Keep the units from the legend."]);
ask("Harbour freight","In a fictional freight poster one ship stands for 4 million tonnes. Harbour A has three ships and B has two and a half. Give their totals and difference in million tonnes.","chartIcons",[4,12,10,8],[12,10,2],
  "A half symbol here means two million tonnes.","A shows 12 and B shows 10 million tonnes.","The difference is two million tonnes.","ordered");
ask("A quarter of a ship","A new key gives 8 million tonnes per ship. Give the value of a quarter ship, then the amount for three and a quarter ships, both in million tonnes.","chartIcons",[8,13,8,4],[2,26],
  "Divide the key into four equal parts.","A quarter ship represents two million tonnes.","Three whole ships and a quarter represent 24 plus two, or 26 million tonnes.","ordered");
ask("Restore a freight key","Four full symbols represent 48 million tonnes. Give the value of one symbol and the amount for two and three quarter symbols, in million tonnes.","chartIcons",[12,16,11,4],[12,33],
  "Find the whole key from the complete symbols.","Divide 48 by four to get 12 per symbol.","Two symbols give 24 and three quarters add nine, making 33 million tonnes.","ordered");
ask("Parts of a load","A poster divides 60 million tonnes into 24 by rail, 21 by road and the rest by river. Give the river amount in million tonnes and the rail percentage.","s7WafflePie",[24,21,15,0,1,0],[15,40],
  "All routes together account for 60.","Subtract 45 from 60 to get 15 by river.","The rail share is 24 out of 60, or 40%.","ordered");
ask("A sector on the freight poster","Road takes 21 out of 60 equal cells on a freight poster. Give the road percentage and matching angle in degrees.","s7WafflePie",[24,21,15,1,1,0],[35,126],
  "Use the same fraction of 100 and of 360.","Divide 21 by 60 to obtain 0.35.","The share is 35% and the sector measures 126°.","ordered");
ask("Keep the unit","An infographic labels a value as 2.5 million tonnes. Which number of tonnes is equivalent?","chartIcons",[4,10,4,2],"2 500 000",
  "A million is a thousand thousands.","Two million plus half a million gives 2 500 000.","A key of four lots of 250 000 tonnes per icon would use two and a half icons.",
  ["2500","250 000","2 500 000","25 000 000"]);
ask("Visitors at an exhibition","A person symbol represents 20 visitors. Morning shows four and a half symbols and afternoon shows three and a quarter. Give the two counts and the total.","chartIcons",[20,18,13,0],[90,65,155],
  "A quarter symbol stands for five people.","Morning has 90 people and afternoon has 65.","The combined count is 155.","ordered");
ask("How many symbols?","A festival poster uses a full symbol for 16 people. Give the numbers of whole or partial symbols needed for 40 and 68 people.","chartIcons",[16,10,17,4],[2.5,4.25],
  "Divide each count by the key.","Forty people make two and a half symbols.","Sixty-eight make four and a quarter symbols.","ordered");
ask("The wrong legend","A row contains five symbols. A draft key says 8 people per symbol but the correct key is 12. Give the incorrect count, correct count and difference.","chartIcons",[8,20,12,8],[40,60,20],
  "Keep the row fixed and change the key.","Five times eight gives 40. Five times twelve gives 60.","The count rises by 20 when the key is corrected.","ordered");

section("Compare parts and rates",reader,13,[15,16,18,19,20,21,22],"Change counts into comparable shares. Distinguish a rate per thousand from the total count.",
  ["A fair rate","A town has 120 bicycles for 600 residents. To compare towns, divide 120 by 600 and multiply by 1000. This is 200 bicycles per 1000 residents. It is a rate, even if the town is smaller than 1000 people."]);
ask("Panel of one hundred","A display has 100 squares. Forty-five show buses, 35 show trains and the rest show cycling. Give the cycling percentage and the combined bus and train percentage.","s7WafflePie",[45,35,20,2,1,0],[20,80],
  "The whole panel means 100%.","Bus and train together occupy 80 cells.","The remaining twenty cells give 20% cycling.","ordered");
ask("From cells to people","A travel poll shows cycling in 20 of 100 cells. Each cell stands for 5 pupils. Give the total pupils and cyclists.","s7WafflePie",[45,35,20,2,1,0],[500,100],
  "Use the same key for every cell.","One hundred groups of five represent 500 pupils.","Twenty such groups represent 100 cyclists.","ordered");
ask("A transport pie","A 90° sector represents rail travel in a poll of 320 people. Give the rail percentage and count.","s7WafflePie",[40,20,20,0,0,0],[25,80],
  "The model uses one part for every four people.","A right angle is one quarter of a circle, or 25%.","One quarter of 320 is 80 people.","ordered");
ask("A smaller share of a larger poll","A poster compares 60% of 80 with 45% of 120. Give both counts and the difference.","chartShares",[80,60,120,45],[48,54,6],
  "A lower percentage can represent more people.","The counts are ~0.60\\times80=48~ and ~0.45\\times120=54~.","The smaller share represents six more people.","ordered");
ask("Before and after","A fruit scheme reaches 25% of 160 pupils at first and 40% of 200 later. Give the counts in order, then the increase in percentage points.","chartShares",[160,25,200,40],[40,80,15],
  "Use a fresh total for the second period.","The counts rise from 40 to 80.","The rate changes by 40 minus 25, or 15 percentage points.","ordered");
ask("Cars in two towns","Pine has 360 cars for 2000 residents. Hill has 450 cars for 3000 residents. Give cars per 1000 for Pine and Hill, then the difference in the rates.","s7EvidencePoster",[2,0,1,1],[180,150,30],
  "Find the number of groups of one thousand.","Pine has two groups and Hill has three. Divide to get 180 and 150 cars per 1000.","Pine's rate is higher by 30 cars per 1000 despite the lower count.","ordered");
ask("Rebuild the count","Lake has 240 cars per 1000 residents and a population of 4000. Give the number of thousand-person groups, then the number of cars.","s7EvidencePoster",[2,1,1,0],[4,960],
  "Check the rate label before multiplying.","There are four groups of one thousand residents.","Four times 240 gives 960 cars.","ordered");
ask("A claim about owners","A poster states 180 cars per 1000 residents. Does this prove that 18% of residents each own a car?","s7EvidencePoster",[2,1,1,0],"No, one owner can have more than one car.",
  "A count of cars is different from a count of owners.","The rate counts cars per resident group.","Several cars can belong to one owner, so a separate survey of owners is needed.",
  ["Yes, 180 divided by 1000 equals 0.18.","No, one owner can have more than one car."]);

section("Repair a misleading graphic",reader,10,[23,24,25,27,28],"Compare the change in a count with the change in the area of its symbol. Check the direction of the measure.",
  ["One side or two?","The number of buses rises from 10 to 30. Trebling the width and height of a bus symbol multiplies its area by nine. Three equal icons, or a bar three times as long with fixed width, show the factor of three more fairly."]);
ask("A giant book","A poster compares 14 and 28 books. The second book drawing has twice the width and twice the height. Give the factor in book count and the factor in picture area.","s7IconScale",[14,2,1],[2,4],
  "The picture changes in two directions.","The count doubles from 14 to 28.","The area factor is ~2\\times2=4~, exaggerating the change.","ordered");
ask("Repair a square logo","A club grows from 12 members to 48. Its square logo is drawn four times as wide and four times as high. Give the count factor, the drawn area factor and the correct area factor to represent the count.","s7IconScale",[12,4,1],[4,16,4],
  "Try keeping the width fixed in the model.","The number of members is multiplied by four. Scaling two sides gives an area factor of 16.","An area factor of four would match the count.","ordered");
ask("Which picture is fair?","A total rises from 15 to 45. Which representations grow in area by the same factor as the total?","s7IconScale",[15,3,1],"Three identical icons instead of one|A fixed-width bar three times as high",
  "The count factor is three.","Three copies have three times the area. A fixed width with triple height also gives three times the area.","Tripling both sides gives nine times the area.",
  ["Three identical icons instead of one","A square with both sides tripled","A fixed-width bar three times as high"]);
ask("A cropped axis","A poster compares 48 and 52 visits using bars that begin at 40. Why can the picture mislead?","chartAxis",[48,52,40],"It shows lengths 8 and 12, making the gap look large compared with the counts.",
  "Compare the lengths above 40 with the values above zero.","The drawn lengths have ratio 8 to 12. The counts are much closer than that.","For a bar comparison use a zero baseline so lengths represent the counts.",
  ["It shows lengths 8 and 12, making the gap look large compared with the counts.","It changes the actual difference from four to twelve.","The higher bar should be shorter."]);
ask("Percentage points","Club absence rises from 10% to 15%. What is the increase in percentage points?","s7EvidencePoster",[4,1,1,0],5,
  "Use the difference of the displayed percentages.","Subtract ten from fifteen.","The change is five percentage points. The percentage increase relative to ten would be 50%.");
ask("Missed or attended?","East missed 5 of 50 sessions, West 12 of 80 and South 6 of 30. Which club attended the greatest percentage of its sessions?","s7EvidencePoster",[4,0,1,1],"East",
  "A lower missed percentage means a higher attended percentage.","The missed rates are 10%, 15% and 20%.","The attendance rates are 90%, 85% and 80%. East leads.",["East","West","South"]);

section("Design a defensible poster",collect,10,[29,30,31,32,34,35],"Build a short infographic from a class survey. Include a key, the sample size and a conclusion that fits the source.",
  ["A precise caption","In a club poll of 30 members, 12 chose running. ‘Running received 40% of this club's votes’ identifies the sample. A claim that the whole town prefers running would go beyond the data."]);
ask("Choose a headline","In a class poll of 40 single votes, running gets 20, swimming 12 and cycling 8. Which headline is accurate?","s7EvidencePoster",[3,0,0,1],"Half of this class chose running.",
  "State the group and the share.","Twenty out of forty is exactly half.","The result is for this class. Half is not more than half.",
  ["A majority of the school chose running.","Half of this class chose running.","Cycling is the favourite of half the class."]);
ask("Choose the key","A favourite-sport chart has 20, 12 and 8 votes. Which key produces only whole symbols for every category and uses the fewest symbols among the possible keys?","chartIcons",[4,20,12,8],"One symbol for 4 votes",
  "Try dividing each count by the key.","A key of five cannot represent 12 as a whole number of symbols.","Four votes per symbol gives five, three and two. A key of two works but needs more symbols.",
  ["One symbol for 2 votes","One symbol for 4 votes","One symbol for 5 votes"]);
ask("Choose the graphic","We want viewers to compare three sport counts quickly using length. Which option fits?","s7EvidencePoster",[3,0,1,0],"Three labelled bars of equal width starting at zero",
  "The picture should let people read the three counts directly.","Equal-width bars compare counts by length.","A common zero and labels help viewers check the comparison.",
  ["Three differently enlarged sports logos","Three labelled bars of equal width starting at zero","Three colours with no key"]);
ask("Complete the poster","For 40 votes split 20 running, 12 swimming, 8 cycling, give the percentages in that order. Sketch the poster and add a source line.","s7EvidencePoster",[3,0,0,1],[50,30,20],
  "Divide each count by 40 and multiply by 100.","The shares are one half, three tenths and one fifth.","The percentages 50%, 30% and 20% add to 100%. A suitable source is ‘One class, 40 votes’.","ordered");
ask("Use a caption","Which detail makes a sports chart easier to check even if all the bars have correct heights?","s7EvidencePoster",[3,0,0,0],"A label saying who voted and how many votes were counted",
  "Try adding the missing source to the model.","The title names the subject but does not identify the sample.","A group label and number of replies let readers check how far the result can apply.",
  ["An extra decorative border","A label saying who voted and how many votes were counted","A taller drawing for the winning sport"]);
ask("How stable is the result?","Two polls both report 50% running. One has 20 votes and the other has 200. In which poll would changing one vote away from running make a larger change in percentage points?","chartShares",[20,50,200,50],"The 20-vote poll",
  "Find what percentage one vote represents in each poll.","One vote in twenty moves the percentage by five points. One in two hundred moves it by half a point.","A single change matters more in the smaller sample.",
  ["The 20-vote poll","The 200-vote poll","The change is the same"]);
ask("Improve the sample","A sports poster is based only on answers from the running club. Which design would better estimate the whole school's preferences?","s7Poll",[15,0,1,0],"Select pupils randomly from each year in proportion to year size.",
  "Think about the pupils who were left out.","A running club can over-represent pupils who enjoy running. More runners alone cannot fix this.","Include pupils from all years and use one consistent question. A larger, well-chosen sample is less sensitive to individual answers.",
  ["Interview twice as many runners.","Select pupils randomly from each year in proportion to year size.","Ask only the three fastest runners."]);

section("Exit · check before sharing",collect,5,[36,37,38],"Check the key, scale and sample before approving a poster.");
ask("Exit · use a picture key","A full icon stands for 24 visitors. How many visitors do two and three quarter icons represent?","chartIcons",[24,11,4,8],66,
  "A quarter icon represents six visitors.","Two icons represent 48 visitors and three quarters add 18.","The total is 66 visitors.");
ask("Exit · a fair size","Two counts are 9 and 45. A designer keeps both bars the same width. By what factor should the second height exceed the first?","s7IconScale",[9,5,0],5,
  "Compare the counts by division.","The quotient of 45 and nine is five.","A fixed width and five times the height give five times the area.");
ask("Exit · name the population","A poll at a single class meeting found 12 of 40 pupils chose swimming. Which caption is supported?","s7EvidencePoster",[3,1,1,0],"30% of the pupils in this poll chose swimming.",
  "Calculate the share and check the group described.","Twelve divided by 40 gives 30%.","The poll describes this class meeting. Other classes were not sampled.",
  ["30% of the pupils in this poll chose swimming.","30% of every year group chose swimming.","Only 12% of the school can swim."]);

export const postersDeck=assemble(lowerLessons[84],groups,cards,{model:"s7EvidencePoster",seed:[1,0,0,0]},{
  hook:"A headline says the oldest group reads most. Switch between counts and percentages. Can you write a more precise headline?",
  objective:"Read and design infographics using accurate scales, keys, units and sources. Evaluate how the sample affects a claim.",
  success:"I can check the data behind an image, choose a fair comparison and write a caption that says who was surveyed.",
  codes:"7Ss.03 · 7Ss.05 · 7Ss.01 · 7Ss.02",
  homework:"Design a poster for a fictional school travel poll. Include the sample, a key, a chart and one accurate comparison. Ask a partner to recover all the counts and identify one claim that needs more evidence.",
  examples,notes:[
    ["Headline","Name the group, the measure and the time period."],
    ["Key","Multiply the number of symbols by the amount each represents. Use equal parts for partial symbols."],
    ["Rates","Divide by the group total before multiplying by 100 or 1000."],
    ["Picture area","Doubling both width and height quadruples area. Use repeated symbols or a fixed bar width."],
    ["Sample","Who was asked matters as well as how many. Report limits on your conclusions."]
  ]
});
