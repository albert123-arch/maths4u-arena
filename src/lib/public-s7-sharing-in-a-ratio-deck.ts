import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-ratio-proportion";

section("Count the boxes",reader,8,[1,2,4,6],"Draw two bars and mark the amount that covers both of them.",
  ["Paint the gate","Share 56 minutes between cleaning and painting in the ratio ~3:5~. Draw 3 boxes and 5 boxes of the same size. Eight boxes take 56 minutes, so one takes 7. Cleaning takes 21 minutes and painting takes 35. Check both the sum and the ratio."]);
ask("A shorter repeat","A printer shares 42 cards between two trays A and B in the ratio ~4:8~. Give the two terms of the simplest ratio, then the cards in A and B.","s7WholeSets",[4,8,42,0],[1,2,14,28],
  "Can you use a smaller recipe before counting repeats?","Divide the ratio terms by 4 to get ~1:2~. Each repeat contains three cards.","Fourteen repeats give 14 and 28 cards. The ratio is unchanged.","ordered");
ask("Two ropes","Divide a 54 m rope into lengths in the ratio ~2:7~. Give the total number of parts, the length of one part in metres and the two lengths in order.","s7ShareClue",[2,7,54,1,0],[9,6,12,42],
  "Draw nine equal lengths.","Each part is ~54\\div9=6~ m.","Two parts measure 12 m and seven measure 42 m. Together they measure 54 m.","ordered");
ask("Orchestra seats","The 40 seats in a music room are divided between strings and wind in the ratio ~3:2~. Give the two numbers of seats in that order.","wrShare",[40,3,2,0,0],[24,16],
  "The strings need the longer bar.","Each of five parts contains eight seats.","Strings have 24 seats and wind has 16. Both counts divide by eight to recover the ratio.","ordered");
ask("A longer first visit","Maya spends 84 minutes on two museum floors. The times on the lower and upper floors are in the ratio ~5:2~. Give both times in minutes and their difference.","s7ShareClue",[5,2,84,1,0],[60,24,36],
  "First find seven equal parts. How many extra parts belong to the lower floor?","A part is 12 minutes, giving 60 minutes downstairs and 24 upstairs.","The extra three parts take 36 minutes.","ordered");
ask("Matching bundles","A stall has 72 tickets in two colours in the ratio ~6:6~. Give the size of one of the twelve parts and the ticket count for each colour.","wrShare",[72,6,6,0,0],[6,36,36],
  "Equal terms mean equal shares.","Dividing by twelve gives six tickets in each part.","Six parts per colour give 36 tickets each.","ordered");
ask("Fill the jars","Pour 450 ml of oil into jars P and Q in the ratio ~4:5~. Give both volumes and how much more Q holds, all in ml.","s7ShareClue",[4,5,450,1,0],[200,250,50],
  "The difference is one box.","Nine parts share 450 ml, so one part is 50 ml.","P takes 200 ml and Q takes 250 ml. Their difference is 50 ml.","ordered");

section("Check the units and the claim",reader,10,[7,9,11,12],"Change units when necessary. Test a proposed answer against two separate conditions.",
  ["A reply that adds up","For ~2:3~ and a total of 30, a friend offers 10 and 20. Their sum is right but the ratio is ~1:2~. Use five equal boxes of 6 to get 12 and 18. Dividing 12 by 2 and 18 by 3 gives the same box value."]);
ask("Clock first","A two-hour event uses time for practice and a show in the ratio ~7:3~. Give the minutes in one part and then in each activity.","wrShare",[120,7,3,0,0],[12,84,36],
  "Convert both hours to minutes before sharing.","Ten parts take 120 minutes. Each takes 12 minutes.","Seven take 84 minutes and three take 36 minutes.","ordered");
ask("Small payments","Split $9.60 in the ratio ~3:5~ between two helpers. Give each share in cents, smaller first.","wrShare",[960,3,5,0,0],[360,600],
  "Use 960 cents as the whole.","Eight parts give 120 cents each.","Three parts give 360 cents, and five give 600 cents.","ordered");
ask("A narrow offcut","Two strips cut from 2.1 m of fabric have lengths in the ratio ~1:5~. Use all the fabric. Give the short length, long length and difference in cm.","s7ShareClue",[1,5,210,1,0],[35,175,140],
  "The metre length represents 210 cm.","The smaller strip is one of six parts, so its length is ~210\\div6=35~ cm.","The longer strip is 175 cm. Subtraction gives 140 cm.","ordered");
ask("A decimal mass","Divide 13.5 kg in the ratio ~4:5~. Give the mass of a single part, the smaller share and the larger share, in kg.","wrShare",[1350,4,5,0,0],[1.5,6,7.5],
  "The model uses units of 10 g. You can also divide in kilograms.","Nine parts weigh 13.5 kg, so each part weighs 1.5 kg.","Four parts weigh 6 kg and five weigh 7.5 kg. Their sum is 13.5 kg.","ordered");
ask("Does it pass both checks?","A club needs to split 63 badges in the ratio ~2:5~. A pupil suggests 21 and 42. Select every true statement.","s7ShareClue",[2,5,63,1,0],"The two numbers add to 63|The suggested ratio simplifies to 1 to 2|The required split is 18 and 45",
  "Test the total and the ratio separately.","The total is correct, but dividing both proposed counts by 21 gives ~1:2~.","Each of the seven equal parts should contain nine. This gives 18 and 45.",
  ["The two numbers add to 63","Both the sum and the ratio are correct","The suggested ratio simplifies to 1 to 2","The required split is 18 and 45"]);
ask("Which plans work?","Choose all the valid ways to find the first share of 48 in the ratio ~3:5~.","wrShare",[48,3,5,0,0],"Divide 48 by 8 and multiply by 3|Take three eighths of 48|Subtract five eighths of 48 from 48",
  "Count the parts in both shares.","The first share takes 3 of the 8 parts. Each part is 6, so the answer is 18.","The other share takes five eighths, or 30. Removing it also leaves 18.",
  ["Divide 48 by 8 and multiply by 3","Take three eighths of 48","Divide 48 by 5 and multiply by 3","Subtract five eighths of 48 from 48"]);

section("Locate the clue",reader,9,[13,15,16,17],"Decide whether the known quantity is the whole, a share or the difference.",
  ["The missing stack","Two stacks have heights in the ratio ~5:3~. The taller stack is 14 cm higher. The exposed two boxes are worth 14 cm, so one box is 7 cm. The heights are 35 cm and 21 cm. The 14 cm was a gap between the bars."]);
ask("One box of nails","The numbers of nails and screws in a kit are in the ratio ~3:8~. There are 27 nails. Give the value of one part, the number of screws and the total number of pieces.","s7ShareClue",[3,8,27,2,0],[9,72,99],
  "Only the first bar is labelled 27.","Three parts are 27, so a part is nine.","There are 72 screws. With the nails that makes 99 pieces.","ordered");
ask("The marked jug","In a drink the ratio of juice to water is ~2:9~. There is 360 ml of water. Give the juice volume and the total volume in ml.","s7ShareClue",[2,9,360,3,0],[80,440],
  "Which ingredient occupies nine parts?","Nine parts of water give 40 ml per part.","The juice takes 80 ml. Both ingredients fill 440 ml in all.","ordered");
ask("Winning margin","The scores of teams A and B are in the ratio ~7:4~. A leads by 18 points. Give one part, both scores in order and the total.","s7ShareClue",[7,4,18,4,0],[6,42,24,66],
  "Look at the unmatched end of the longer bar.","The three extra parts are worth 18 points, so one part is six.","The scores are 42 and 24. Their total is 66 and the difference is 18.","ordered");
ask("Follow the change","A library has 90 books in two boxes in the ratio ~2:3~. Give the original number in each box, then how many books to transfer from the second to make the numbers equal.","s7ShareClue",[2,3,90,1,0],[36,54,9],
  "Moving one book reduces the gap by two.","Five parts of 18 give 36 and 54 books.","The equal target is 45 per box. Moving 9 books gives 45 in each.","ordered");
ask("Two different brackets","Red to blue tiles are in the ratio ~3:5~. In tray I the total is 64. In tray II the gap between counts is 64. Give the red and blue counts for tray I, then for tray II.","s7ShareClue",[3,5,64,1,0],[24,40,96,160],
  "Move the bracket from total to gap without changing 64.","For tray I a part is ~64\\div8=8~, giving 24 and 40.","For tray II a part is ~64\\div2=32~, giving 96 and 160.","ordered");

section("Fractions of one total",reader,8,[18,20,21,22],"Translate a comparison into a fraction of the whole and go back again.",
  ["An order matters","If blue to green is ~3:7~, there are ten parts in all. Blue is ~\\frac{3}{10}~ of the whole but ~\\frac{3}{7}~ of the green amount. Identify the reference group before choosing the denominator."]);
ask("Pages with drawings","Illustrated and plain pages are in the ratio ~5:7~. Give the fractions of all pages that are illustrated and plain, in order. Then give the illustrated page count out of 84.","wrShare",[84,5,7,0,0],["5/12","7/12",35],
  "The two fractions should add to one.","The whole book has twelve parts. The two fractions are ~\\frac5{12}~ and ~\\frac7{12}~.","Each part contains 7 pages, so 35 have drawings.","ordered");
ask("The rest of the rack","Three eighths of the 96 hats on a rack are striped. All others are plain. Give the simplest ratio of striped to plain and the number of plain hats.","eqSplit",[3,5,1],[3,5,60],
  "Count the unshaded parts.","Three striped parts leave five plain parts, so the ratio is ~3:5~.","One eighth is twelve hats. Five eighths is 60 hats.","ordered");
ask("A different denominator","A garden contains irises and lilies only, in the ratio ~4:9~. Select every true claim.","eqSplit",[4,9,1],"Four thirteenths of the plants are irises|The iris count is four ninths of the lily count|There are five more lilies per thirteen plants",
  "Compare irises with lilies and then with the whole garden.","Of thirteen plants in one repeat, four are irises and nine are lilies.","The difference is five. Comparing four directly with nine gives four ninths.",
  ["Four thirteenths of the plants are irises","Four ninths of all the plants are irises","The iris count is four ninths of the lily count","There are five more lilies per thirteen plants"]);
ask("Keep one part aside","A team has $180. It saves $36 and shares the rest between travel and food in the ratio ~5:3~. Give the amount shared, the travel cost and the food cost in dollars.","wrShare",[144,5,3,0,0],[144,90,54],
  "The savings are outside the two bars.","The total available is ~180-36=144~. Eight parts are worth $18 each.","Travel takes $90 and food $54. These and the savings add to $180.","ordered");
ask("Build a strip from a fraction","The shorter piece of a cable measures 28 cm and is two sevenths of the whole cable. Give the simplest ratio of shorter to longer piece, the whole length and the longer length in cm.","s7ShareClue",[2,5,28,2,0],[2,5,98,70],
  "Two boxes are known. There are seven in all.","The other piece takes five parts. The ratio is ~2:5~. One part is 14 cm.","Seven parts give 98 cm and five give 70 cm.","ordered");

section("Build it backwards",reader,8,[23,24,26],"Choose a total that fits and test whether a large repeat can be reduced.",
  ["Four equal packs or two?","A ratio of ~6:10~ can be written as ~3:5~. There are eight objects in the smallest repeat. For a total of 24 objects, use three such repeats. The counts 9 and 15 fit exactly, even though 24 is not divisible by 16."]);
ask("Write the missing problem","You want a sharing problem whose answer is 18 red and 30 white counters. Select every set of information that gives exactly that answer. Each ratio is red to white.","s7ShareClue",[3,5,48,1,0],"Total 48 and ratio 3 to 5|Total 48 and ratio 6 to 10|White exceeds red by 12 and ratio 3 to 5",
  "Recover the total, gap and simplest ratio before comparing options.","The total is 48, the gap is 12 and the ratio reduces to ~3:5~.","Doubling both terms preserves the ratio. A gap of 12 spans two parts of six, also giving 18 and 30.",
  ["Total 48 and ratio 3 to 5","Total 48 and ratio 6 to 10","Total 48 and ratio 5 to 3","White exceeds red by 12 and ratio 3 to 5","Total 60 and ratio 3 to 5"]);
ask("Reduce before packing","Share 35 counters between A and B in the ratio ~6:8~. Give the two terms of the simplest ratio and the two counts.","s7WholeSets",[6,8,35,0],[3,4,15,20],
  "Find a smaller set than fourteen.","Reduce to ~3:4~. The smallest repeat uses seven counters.","Five repeats give 15 and 20. Multiplying the ratio terms by 5 gives these counts.","ordered");
ask("Two methods for ribbon","A 132 cm ribbon is divided in the ratio ~9:15~. Give the length of one part using the original ratio, one part using the simplest ratio, and the two pieces in cm.","s7ShareClue",[9,15,132,1,0],[5.5,16.5,49.5,82.5],
  "The two methods use different numbers of equal parts.","With 24 parts, each measures 5.5 cm. With ~3:5~, eight parts each measure 16.5 cm.","Either method gives ~3\\times16.5=49.5~ cm and ~5\\times16.5=82.5~ cm.","ordered");
ask("Whole buttons only","Share buttons between two pots in the ratio ~8:12~. Choose every total that can be used with no spare buttons.","s7WholeSets",[8,12,42,0],"15 buttons|25 buttons|60 buttons",
  "Test totals against the smallest repeat.","The ratio reduces to ~2:3~. Five whole buttons make one repeat.","15, 25 and 60 are multiples of five. The other totals leave spare buttons.",
  ["15 buttons","18 buttons","25 buttons","42 buttons","60 buttons"]);

section("Compare, change and generalise",reader,11,[27,29,30,32],"Compare two offers and write a rule that works for any number of repeats.",
  ["A ticket deal","Two deals divide 120 tickets between Kai and Liv. In ~3:5~, Kai gets ~\\frac38\\times120=45~. In ~4:8~, Kai gets 40. A larger first term alone cannot decide which deal wins. If there are ~8x~ tickets in the first deal, each part is ~x~ and Kai gets ~3x~."]);
ask("Which stall gets more?","Split 180 tokens between food and games. Plan A uses ~4:5~ and plan B uses ~5:7~ in that order. Give the food share in each plan and the advantage of the better food share.","s7FairMix",[4,5,5,7,3,0],[80,75,5],
  "Use both totals of parts before comparing.","A gives ~4\\times20=80~ to food. B gives ~5\\times15=75~.","Plan A gives five more tokens to food.","ordered");
ask("Comparing second shares","Two routes split 168 minutes between walking and resting. Route A uses ~5:2~, route B uses ~7:5~. Find both resting times in minutes, then how much walking time is lost by changing from A to B.","s7FairMix",[5,2,7,5,3,0],[48,70,22],
  "Rest is the second share on both routes.","Rest takes ~2\\times24=48~ minutes or ~5\\times14=70~ minutes.","The total is fixed. The extra 22 minutes of rest replace 22 minutes of walking.","ordered");
ask("Two birthdays","Two cousins have ages in the ratio ~3:5~ and together are 32 years old now. Give their ages now, younger first, and the two terms of their simplest age ratio four years from now.","s7ShareClue",[3,5,32,1,0],[12,20,2,3],
  "After four years add four to each age.","The current ages are 12 and 20. Four years later they will be 16 and 24.","Divide by eight to get ~2:3~. The age gap stays at eight years.","ordered");
ask("A total with a letter","Share ~14x~ metres of ribbon in the ratio ~3:4~, where ~x~ is positive. Write an expression in ~x~ for the shorter length in metres.","wrShare",[28,3,4,0,0],"6x",
  "Use seven equal parts. Test the rule in the model with x equal to two.","One part measures ~14x\\div7=2x~ metres.","The shorter length is ~3\\times2x=6x~ metres. The longer is ~8x~ metres.","expression");
ask("Unknown gap","Team A and team B score in the ratio ~7:3~. A scores ~8x~ more points than B for some positive whole number ~x~. Write an expression in ~x~ for the combined score.","s7ShareClue",[7,3,24,4,0],"20x",
  "Use the difference of four parts first. The model starts with x equal to three.","Four parts give ~8x~, so one part gives ~2x~.","The ten parts together give ~20x~. Check by subtracting the scores ~14x-6x=8x~.","expression");
ask("A complete border","A border uses square and round tiles in the ratio ~5:7~. A maker can order at most 158 tiles. Give the largest total possible at that ratio, the two tile counts in order and the unused allowance.","s7WholeSets",[5,7,158,1],[156,65,91,2],
  "Find the largest multiple of twelve that fits.","Thirteen complete sets use 156 tiles. Another set would take the order to 168.","The counts are 65 and 91. There is room for two more tiles, too few for a full set.","ordered");

section("Exit check",reader,6,[33,34,35],"Check one total, one gap and one restriction on whole objects independently.");
ask("Exit · a design budget","A designer divides $154 between paper and ink in the ratio ~4:7~. Give the dollars for one part and the two amounts in order.","wrShare",[154,4,7,0,0],[14,56,98],
  "Add the ratio terms.","Eleven parts have value $154, so one is worth $14.","Paper costs $56 and ink $98. Their sum is $154.","ordered");
ask("Exit · a longer run","Two runners cover distances in the ratio ~5:8~. The longer distance is 21 km more than the shorter. Give both distances and their sum in km.","s7ShareClue",[5,8,21,4,0],[35,56,91],
  "Three extra parts represent the gap.","Each part represents 7 km, giving distances 35 and 56 km.","The sum is 91 km and the gap is 21 km.","ordered");
ask("Exit · next full order","A mosaic needs dark and light stones in the ratio ~6:10~. Starting with a planned order of 74 stones, give the smallest increase that works and the resulting numbers of dark and light stones.","s7WholeSets",[6,10,74,0],[6,30,50],
  "Find the next multiple of the smallest repeat size.","Reduce the ratio to ~3:5~. The next multiple of eight is 80, an increase of six.","Ten sets of eight give 30 dark and 50 light stones.","ordered");

export const ratioSharesDeck=assemble(lowerLessons[60],groups,cards,{model:"s7ShareClue",seed:[3,5,56,1,0]},{
  hook:"A team has 42 cards. Can they share all of them in the ratio 4 to 8 if a pack of twelve leaves cards over?",
  objective:"Divide an amount into two shares, use a known share or difference and explain when a split into whole objects is possible.",
  success:"I can identify the right number of equal parts, check the sum and ratio, and explain why a proposed split works or fails.",
  codes:"7Nf.11 · 7Nf.10 · TWM.07",
  homework:"Write three different clues for the same two shares in the ratio 4 to 7. Use a total, a single share and a difference. Ask a partner to recover the shares. Then change the ratio to 8 to 14 and explain why the answers stay the same.",
  examples,notes:[
    ["Whole","For a ratio ~a:b~, the total covers ~a+b~ equal parts."],
    ["Fraction","The first share takes ~\\frac{a}{a+b}~ of the whole. The second takes the rest."],
    ["Known amount","Mark its bracket. For a gap count only the extra parts in the longer bar."],
    ["Objects","Reduce the ratio. The total must be a multiple of the sum of the reduced terms for whole counts."],
    ["Checks","Rebuild the total and simplify the two shares. A correct sum alone cannot prove a correct ratio."]
  ]
});
