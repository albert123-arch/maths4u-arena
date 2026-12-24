import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-ratio-proportion";

section("Name the quantities",reader,9,[1,2,3],"Write your answers first. Use the models to check which quantities you compared and which came first.",
  ["Which comes first?","A theatre has 18 seats in use and 12 empty. Empty to occupied is ~12:18=2:3~. Empty to all seats is ~12:30=2:5~. Swap the order of the labels and the ratio must reverse too."]);
ask("The badge table","A table holds 16 round badges and 28 square badges. Enter the largest number of identical packs using every badge, then the numbers of round and square badges per pack.","s7MakePacks",[16,28,1],[4,4,7],
  "A pack count must divide both numbers.","The highest common factor of 16 and 28 is four.","Each pack contains four round and seven square badges, so the simplest ratio is ~4:7~.","ordered");
ask("The other way round","A park has 45 tall trees and 63 short ones. Give the terms of the simplest ratio of short to tall, then of tall to all trees.","wrParts",[63,45,0],[7,5,5,12],
  "The second comparison uses 108 trees.","Divide both terms of ~63:45~ by 9 to get ~7:5~.","Tall to all is ~45:108=5:12~. The tall trees are counted in the whole.","ordered");
ask("A gap in the list","A list has 36 names. Fourteen pupils have returned a form. Give the number still to return it and the simplest ratio of returned to outstanding forms.","s7MakePacks",[14,22,1],[22,7,11],
  "Count the missing forms by subtraction.","There are ~36-14=22~ outstanding forms.","Divide both terms of ~14:22~ by two to obtain ~7:11~.","ordered");

section("Simplify and compare",reader,13,[4,5,6,7],"Convert first, then choose a common basis. Explain why your method works to a partner.",
  ["A fair taste test","Compare squash to water ratios ~1:4~ and ~2:7~. In 45 equal measures of each drink, the amounts of squash are ~45\\div5=9~ and ~45\\div9\\times2=10~. The second mixture has more squash in the same volume."]);
ask("A narrow ribbon","A red ribbon is 1.8 m long and a green ribbon is 75 cm long. Give the length of the red ribbon in cm, then the simplest ratio of red to green.","wrParts",[180,75,0],[180,12,5],
  "Both lengths must use the same unit.","Convert 1.8 m to 180 cm. The common factor is 15.","Dividing gives ~180:75=12:5~.","ordered");
ask("Mixing by mass","A packet combines 0.48 kg of seeds with 720 g of grain. Give the seed mass in grams, then the simplest ratio of seed mass to total mass.","wrParts",[480,1200,0],[480,2,5],
  "The second term includes both ingredients.","There are 480 g of seeds and 1200 g of mixture.","The ratio ~480:1200~ reduces to ~2:5~ after division by 240.","ordered");
ask("A slower clock","A workshop lasts one and a quarter hours. A second workshop lasts 105 minutes. Give the first duration in minutes and both terms of the simplest ratio of first to second duration.","wrParts",[75,105,0],[75,5,7],
  "How many minutes are in a quarter of an hour?","The first workshop lasts ~60+15=75~ minutes.","Divide ~75:105~ by 15 to get ~5:7~.","ordered");
ask("Compare the glazes","In glaze A the ratio of colour to clear base is ~5:7~. In glaze B it is ~7:11~. A painter says B is darker because 7 exceeds 5. For 144 ml of each, give the colour volumes in A and B and the difference in ml.","s7FairMix",[5,7,7,11,3,0],[60,56,4],
  "To compare colour shares use the same total amount of glaze.","In A each of 12 parts is 12 ml. In B each of 18 parts is 8 ml. The colour volumes are 60 and 56 ml.","A has 4 ml more colour for the same volume. The first terms alone do not settle the comparison.","ordered");

section("Mark the known amount",reader,15,[8,9,10,11],"Draw bars before dividing. Check the total and the ratio, then consider any restriction on whole objects.",
  ["Two possible brackets","The ratio is ~4:7~. If the total is 33, one part is ~33\\div11=3~. If the difference is 33, one part is ~33\\div3=11~. Label the known amount before choosing a divisor."]);
ask("Two work benches","A class has 132 wooden shapes. They are distributed to benches P and Q in the ratio ~5:6~. Give one part and the counts at P and Q.","s7ShareClue",[5,6,132,1,0],[12,60,72],
  "The label 132 covers both bars.","The 11 parts are worth 12 shapes each.","Five parts give 60 and six give 72. These add to 132.","ordered");
ask("An extra strip","Two fabric strips have widths in the ratio ~7:10~. The wider strip is 12 cm wider. Give both widths, narrower first, and their sum in cm.","s7ShareClue",[7,10,12,4,0],[28,40,68],
  "It is the difference that spans three parts.","One part is ~12\\div3=4~ cm. Seven parts measure 28 cm, ten measure 40 cm.","Their sum is 68 cm and their difference is 12 cm.","ordered");
ask("After a repair","A band has $260. After a repair costing $44, it splits the balance between instruments and travel in the ratio ~5:4~. Give the balance and the two allocations in dollars.","wrShare",[216,5,4,0,0],[216,120,96],
  "Remove the cost that is outside the ratio.","There are $216 left, so each of nine parts is $24.","Instruments get $120 and travel gets $96. Including the repair gives $260.","ordered");
ask("No broken counters","A game uses black and white counters in the ratio ~9:15~. With at most 109 counters, give the largest usable total, the black count, the white count and the spare allowance.","s7WholeSets",[9,15,109,0],[104,39,65,5],
  "Try the smallest whole repeat before discarding too many.","The ratio reduces to ~3:5~. Each repeat uses eight counters. Thirteen repeats use 104 counters.","The counts are 39 and 65, with five places spare. A further repeat needs eight.","ordered");

section("Choose a rate",reader,15,[12,13,14,15],"Complete each order using the shortest exact route you can justify. Check one answer by a second method.",
  ["A helpful fraction","Five bags weigh 72 kg in total. For 15 identical bags, triple 72 to get 216 kg. For eight bags, multiply ~\\frac{72}{5}~ by eight. Direct scaling and going via one give the same answer."]);
ask("Water for a display","A fountain pumps 156 litres in 12 minutes at constant speed. Give the volume per minute, then the volumes after 7 and 25 minutes in litres.","s7RateRoute",[12,156,25,1,0],[13,91,325],
  "Look for a constant number of litres each minute.","The flow rate is ~156\\div12=13~ litres per minute.","For 7 minutes multiply by 7 to get 91 litres. For 25 minutes the volume is 325 litres.","ordered");
ask("One and a half batches","Eight lanterns need 300 g of paste and 180 g of paper. Give the masses of paste and paper for one lantern, then for twelve lanterns, in grams.","propMix",[8,12,300,180],[37.5,22.5,450,270],
  "For twelve lanterns add half a batch to the original eight.","For one lantern divide each mass by eight, giving 37.5 g and 22.5 g.","For twelve add 150 g and 90 g to the original amounts. The totals are 450 g and 270 g.","ordered");
ask("Cable on a drum","Four metres of cable cost 270 cents. Give the cost of one metre and of 14 metres in cents, then the metres that can be bought for 810 cents at the same rate.","s7RateRoute",[4,270,14,0,0],[67.5,945,12],
  "Do not round the price of one metre.","The unit rate is 67.5 cents. Fourteen metres cost 945 cents.","810 cents is three times the cost of 4 m. The length is 12 m.","ordered");
ask("Count the portions","A cook uses 144 g of nuts and 360 g of raisins for 12 equal servings. Give the number of servings possible with 240 g of nuts, the raisins required in grams and the combined mass in grams.","propMix",[12,20,144,360],[20,600,840],
  "Find how many grams of nuts go into one serving.","Each serving uses 12 g nuts and 30 g raisins. The nuts make ~240\\div12=20~ servings.","For twenty servings use 600 g raisins. The two masses total 840 g.","ordered");

section("Exit check",reader,8,[16,17,18],"Work alone, then explain how you checked a ratio, a split and a direct proportion.");
ask("Exit · trail markers","The route has 27 orange markers and 36 green markers. Give both terms of the simplest ratio of orange markers to all markers, then the fraction that are green.","wrParts",[27,63,0],[3,7,"4/7"],
  "Include all 63 markers in the whole.","Divide ~27:63~ by nine to get ~3:7~.","The remaining four of seven parts are green, a fraction of ~\\frac47~.","ordered");
ask("Exit · two speakers","Two speakers share 48 minutes in the ratio ~5:7~. Give both speaking times in minutes in order, then how many minutes the shorter talk would gain if they shared equally.","s7ShareClue",[5,7,48,1,0],[20,28,4],
  "Find the equal time separately.","Twelve parts share 48 minutes, so each is four minutes. The talks last 20 and 28 minutes.","Equal times would be 24 minutes each, four more for the shorter talk.","ordered");
ask("Exit · production line","A machine makes 95 caps in 5 minutes at a steady rate. Give the caps per minute, the minutes needed for 228 caps and the extra caps produced in 3 more minutes.","s7RateRoute",[5,95,12,0,0],[19,12,57],
  "The last part asks for extra caps only.","The rate is 19 per minute, so 228 caps take ~228\\div19=12~ minutes.","Three additional minutes give ~3\\times19=57~ extra caps.","ordered");

export const ratioReviewDeck=assemble(lowerLessons[62],groups,cards,{model:"s7MakePacks",seed:[16,28,1]},{
  hook:"Can a split have the right total and still be wrong? Give a counterexample and explain which second check would expose it.",
  objective:"Simplify and compare ratios, divide quantities from different clues and solve direct proportion problems independently.",
  success:"I can justify the quantity I divide by and use a second check to catch a plausible mistake.",
  codes:"7Nf.10 · 7Nf.11 · 7Nf.09 · TWM.07",
  homework:"Pick one problem from each section and write a plausible wrong answer. Explain the mistake, then design a quick test a classmate could use to catch it.",
  examples,notes:[
    ["Identify","Label each term and convert comparable measures to the same unit."],
    ["Compare","Use a common total, or match one ingredient and compare the amount of the other."],
    ["Split","The sum of the terms represents the total. Their difference represents the gap."],
    ["Whole objects","Reduce first. Test whether the total fits the smallest complete set."],
    ["Rate","Keep one quantity per unit of the other fixed. Check units when you reverse the calculation."]
  ]
});
