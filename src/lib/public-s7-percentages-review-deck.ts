import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links";

section("Show the same amount",reader,12,[1,2,3,4],"Use a model, then switch to a different representation to check your calculation.",
  ["Read across a board","If 56 equal cells out of 100 are shaded, the shaded fraction is ~56/100=14/25~. Each cell represents 1%, so the shaded share is also 56% or 0.56."]);
ask("Corner tiles","A ten by ten floor has four identical square patterns, one in each corner. Each pattern fills a three by three block. Give the percentage covered by the patterns, the decimal share and the fraction of the floor outside the patterns.","s7ColourHundred",[36,0,1,0],[36,.36,"16/25"],
  "The model collects the marked tiles together. Count before rearranging.","Four blocks cover ~4\\times3^2=36~ equal tiles. This is 36% or 0.36.","There are 64 tiles left. The fraction ~64/100~ reduces to ~16/25~.","ordered");
ask("Faint shading","On a second hundred square a designer covers one cell completely and just half of the next. Give the percentage covered, the decimal value and the number of half-cells still uncovered.","s7ZoomCell",[5,100,0],[1.5,.015,197],
  "Look closely at the second cell. Count half-cells on the whole board.","One full cell and half a cell represent 1.5% or 0.015.","Three half-cells are covered out of 200, so 197 are still clear.","ordered");
ask("Sharing display space","A display has 384 spaces. Five eighths are reserved for photos. Give the percentage reserved, the photo spaces and the spaces for other items.","s7EightShares",[5,384,0],[62.5,240,144],
  "Work out the percentage and the number of spaces in one eighth.","An eighth is 12.5% and contains 48 spaces. Five eighths give 62.5% and 240 spaces.","The remaining three eighths hold 144 items.","ordered");
ask("Enough for a second panel?","A panel takes 80 cm of fabric. A piece has 185% of that length. Express the length in panels as a whole number and a reduced fractional part, then give the extra centimetres needed for two full panels.","s7ExtraGrid",[185,80,0],[1,"17/20",12],
  "Compare 185% with 100% and 200%.","After one panel the remaining ~85/100=17/20~ of a panel is available.","A further 15% of 80 cm is needed, which is 12 cm.","ordered");

section("Choose a reference",reader,12,[5,6,7,8],"Decide which quantity acts as 100% and test whether an answer is sensible.",
  ["Changing direction","One bag weighs 500 g and another weighs 400 g. The lighter one is 80% of the heavier. In the other direction, 500 g is 125% of 400 g. Write the reference underneath the fraction bar each time."]);
ask("A second attempt","A robot moves 48 cm, then 84 cm on another attempt. Give the second distance as a percentage of the first and the gain as a percentage of the first.","pcChange",[48,84],[175,75],
  "Use the first distance for both calculations.","Dividing 84 by 48 gives ~7/4~, which is 175%.","The 36 cm gain is ~36/48=3/4~, which gives 75%.","ordered");
ask("Two stacks","The green stack has 42 tiles and the orange stack has 56. Give the green count as a percentage of the orange count, then the number of extra green tiles needed to equal 125% of the current orange count.","pcShare",[42,56],[75,28],
  "First name the target total, then subtract the green tiles already present.","The fraction ~42/56=3/4~ gives 75%. A quarter of 56 is 14, so the new target is 70.","An extra ~70-42=28~ green tiles are needed.","ordered");
ask("Reversing a discount","A $75 price falls to $60. Give the dollar reduction, the percentage decrease and the percentage rise from $60 that would undo it.","pcChange",[75,60],[15,20,25],
  "Keep the same difference for both percentages.","The $15 decrease is ~15/75=20\\%~ of the starting price.","A $15 rise on $60 is ~15/60=25\\%~.","ordered");
ask("Check a small concentration","A solution of 1250 ml contains 0.4% colouring. Give the volume of 1% in ml, the volume of colouring in ml and the remaining volume in ml.","s7ZoomCell",[4,1250,1],[12.5,5,1245],
  "The whole mixture, including the colouring, is 1250 ml.","One per cent is 12.5 ml. Four tenths of 12.5 ml give 5 ml.","Subtract 5 ml to leave 1245 ml.","ordered");

section("Keep the whole fixed",reader,11,[9,10,11,12],"Combine amounts only after checking that their bases match.",
  ["Two routes to a complement","On a journey of 600 km, 35% is 210 km. The rest is 390 km. Check using 65% of 600 km directly."]);
ask("Weekly training","A runner plans 240 minutes this week. They run 35% of the plan on Tuesday and 22.5% of the same plan on Thursday. Give each time in order and the time left, in minutes.","pcAmount",[240,22.5],[84,54,102],
  "Compute both shares of 240 minutes.","Tuesday uses ~0.35\\times240=84~ minutes. Thursday uses ~0.225\\times240=54~ minutes.","The remainder is ~240-84-54=102~ minutes.","ordered");
ask("Look for the constant","A tray holds 160 samples. Two estimates of the damaged share are 6.5% and 7.5%. Find each estimated count in order, then give the only estimate that could be an exact whole-sample count, as a percentage.","pcAmount",[160,6.5],[10.4,12,7.5],
  "Use 1.6 samples for one per cent in the calculation.","The first estimate gives ~6.5\\times1.6=10.4~ and the second gives ~7.5\\times1.6=12~.","Only the second, 7.5%, produces a whole number of samples.","ordered");
ask("A common unit","Using 2 kg as the whole, express 350 g and 1.25 kg as percentages in order. If these are separate portions, give the remaining mass in grams.","pcShare",[350,2000],[17.5,62.5,400],
  "Express every mass in grams.","One per cent is 20 g. The two shares are ~350/20=17.5~ per cent and ~1250/20=62.5~ per cent.","Together they use 1600 g, leaving 400 g.","ordered");
ask("Pond survey","In a sample of 320 pond creatures, 15% are snails and 25% are beetles. Both groups are counted separately. Give the counts of snails and beetles, then the snails as a percentage of these two groups together.","pcAmount",[320,15],[48,80,37.5],
  "The last question restricts the whole to just two groups.","The groups contain 48 snails and 80 beetles. There are 128 in total.","The share ~48/128=3/8~ gives 37.5% of those two groups.","ordered");

section("Explain your method",reader,16,[13,14,15,16,17],"Check missing groups, possible double counting and the difference between an increase and a total.",
  ["Count each person once","In a class of 30, 12 sing, 10 dance and 4 do both. Adding gives 22, but four people have been counted twice. Exactly 18 take part and 12 do neither."]);
ask("A fraction of the budget","A group spends seven twentieths of a $460 budget. Give the percentage spent, the amount spent and the dollars left.","s7BarParts",[5,7,0],[35,161,299],
  "Find the percentage and price represented by one twentieth.","One twentieth means 5% or $23. Seven twentieths mean 35% or $161.","Subtract $161 from $460 to get $299.","ordered");
ask("A small sample with a big clue","A lab takes a 0.8% sample of a sack. The sample weighs 24 g. Give the mass represented by 0.1%, the whole mass in grams and the fraction of the original sack left.","s7ZoomCell",[8,1000,0],[3,3000,"124/125"],
  "The sample contains eight equal shares of 0.1%. Test your whole mass in the model.","Each tiny share is 3 g. One thousand such shares make 3000 g.","The sample is ~8/1000=1/125~, so the fraction left is ~124/125~.","ordered");
ask("The school stage","Of 200 pupils, 45% sing, 30% play an instrument and 12% do both. Give the percentage involved in at least one activity, the number involved and the number involved in neither.","s7ColourHundred",[45,18,4,0],[63,126,74],
  "In the model use one group for all singers and another for players who do not sing.","The combined share is ~45+30-12=63~ per cent. The overlap counts only once.","In a group of 200, 126 pupils take part, leaving 74 who do neither.","ordered");
ask("Parts of a shipment","Three fifths of a shipment is delivered by van and 32.5% by bicycle. The last 54 parcels go on foot. Give the percentage carried on foot, the total shipment and the number delivered by bicycle.","pcAmount",[720,32.5],[7.5,720,234],
  "Convert the van share before finding the remainder.","The van takes 60%, leaving ~100-60-32.5=7.5~ per cent on foot. That makes 1% equal to ~54/7.5=7.2~ parcels.","The shipment has 720 parcels. The cyclists deliver ~720\\times0.325=234~.","ordered");
ask("Which carton?","A regular carton contains 320 ml. Carton A offers 135% of the regular amount and carton B offers 35% more than regular. Give the volume in each carton in ml and the difference in ml.","s7ExtraGrid",[135,320,0],[432,432,0],
  "Translate each offer into a total percentage.","Both offers give 135%. An extra 35% is ~0.35\\times320=112~ ml.","Each carton holds 432 ml, so the difference is zero.","ordered");

section("Independent check",reader,9,[18,19,20],"Check a small share, an exact comparison and a reverse calculation without using the model first.");
ask("Exit · one tiny part","Of 2500 seedlings, 0.2% have not sprouted. Give that share as a fraction in lowest terms, the number that have not sprouted and the number that have.","s7ZoomCell",[2,2500,0],["1/500",5,2495],
  "Rewrite the percentage in thousandths.","Two thousandths simplify to ~1/500~. This gives 5 seedlings.","The other ~2500-5=2495~ seedlings have sprouted.","ordered");
ask("Exit · a rounded share","For 600 stamps, find the exact count represented by two thirds, the count obtained using 66.5% and the difference in stamps.","s7ThirdsLine",[2,6650,0],[400,399,1],
  "For the first count divide into three equal piles.","Two piles of 200 give 400 stamps. The other calculation gives ~600\\times0.665=399~.","The second result falls short by one stamp.","ordered");
ask("Exit · reconstruct the original","A club now has 126 members, 140% of its old membership. Give the original count, the increase in members and the percentage increase.","s7ExtraGrid",[140,100,0],[90,36,40],
  "Fourteen equal blocks of 10% make up the current membership.","Each block is ~126/14=9~ members, so ten blocks give 90 members.","There are ~126-90=36~ extra members, representing 40% of 90.","ordered");

export const percentagesReviewDeck=assemble(lowerLessons[52],groups,cards,{model:"s7ExtraGrid",seed:[135,100,0]},{
  hook:"What can 135% mean, and when would it be impossible? Compare the size of a new carton with a survey in which each person has one vote.",
  objective:"Choose a reference, represent a percentage as a fraction or decimal, calculate a share and judge whether a claim makes sense.",
  success:"I can explain a percentage with a diagram, check a result in a second way and point out a wrong base or a double count.",
  codes:"7Nf.01 · 7Nf.05",
  homework:"Set your own design challenge using a 200-square mosaic. Give three different shares that cover it exactly, including a half-per-cent share. Find the tile counts. Write a second plan using 125% as many tiles and explain which whole you used.",
  examples,notes:[
    ["Equal areas","Check the parts are equal before using counts for percentages."],
    ["Convert","Write the percentage number over 100. Cancel common factors or divide to get a decimal."],
    ["Reference","Write the amount for 100% next to each comparison. Check the units."],
    ["Parts","For a whole split into groups, include every part once. Take out any overlap that you counted twice."],
    ["Change","Find the extra amount separately. Add the original only if the question asks for the final amount."],
    ["Check","Keep fractions exact. A count of whole objects should be a whole number."]
  ]
});
