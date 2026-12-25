import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-ratio-proportion";

section("The amount represented by one part",reader,9,[1,2,4,5,6,7],"Draw one bar for the total. Split it into equal parts before multiplying by the number of parts in each share. Check both the sum and the ratio.",
  ["Split 56 in the ratio 3 to 5","The total represents eight parts. One part is ~56/8=7~. Three parts give 21 and five give 35. Their sum is 56 and ~21:35=3:5~."]);
const bar="s8ShareBar",walk="s8RatioWalk",clue="s7ShareClue",fair="s8FairSplit";
ask("Start with a bar","Share 72 counters in the ratio ~4:5~. Give the number of parts and the number of counters per part.",bar,[72,4,5,0,1],[9,8],
  "Count all the sections.","There are ~4+5=9~ parts.","One part contains ~72/9=8~ counters.","ordered");
ask("Two trays","Split 72 counters into trays A and B in the ratio ~4:5~. Give both counts in order.",bar,[72,4,5,0,0],[32,40],
  "Use nine equal parts.","Each part is eight. A receives ~4(8)=32~.","B receives ~5(8)=40~. Their sum is 72.","ordered");
function split(title:string,question:string,total:number,weights:number[],one:number,out:number[]){
  const count=weights.reduce((n,w)=>n+w,0);
  ask(title,question+" Give the shares in the order of the ratio.",bar,[total,weights[0],weights[1],weights[2]??0,0],out,
    "The whole amount corresponds to the sum of the ratio terms.",
    "There are "+count+" parts. Each part is ~"+total+"/"+count+"="+one+"~.",
    "Multiply by "+weights.join(", ")+" respectively to obtain "+out.join(", ")+". Check the sum is "+total+".","ordered");
}
split("A long ribbon","Cut 126 cm of ribbon in the ratio ~2:7~. Use cm.",126,[2,7],14,[28,98]);
split("Prizes","Two winners share 195 credits in the ratio ~8:5~.",195,[8,5],15,[120,75]);
split("Fill two jugs","Split 960 ml in the ratio ~5:3~. Use ml.",960,[5,3],120,[600,360]);
split("Unequal training time","Split 105 minutes between two drills in the ratio ~4:3~. Use minutes.",105,[4,3],15,[60,45]);
split("Use a fractional part","Cut 55 m of cable in the ratio ~3:7~. Use metres.",55,[3,7],5.5,[16.5,38.5]);

section("Read what is known",reader,10,[8,10,11,12,13],"A given amount can be the whole, one person’s share or a difference. Label that part of the diagram first.",
  ["A difference is known","Two scores are in the ratio ~4:7~ and differ by 18. Three parts represent 18. One part is six and the scores are 24 and 42."]);
ask("A smaller share","A choir of 96 singers divides into groups in the ratio ~3:5~. How many sing in the smaller group?",bar,[96,3,5,0,0],36,
  "Identify the three-part group.","One part is ~96/8=12~.","Three parts contain 36 singers.");
ask("A larger share","Of 156 tokens shared in the ratio ~7:6~, how many more does the larger group receive?",bar,[156,7,6,0,1],12,
  "The gap represents exactly one part.","There are thirteen parts.","The difference is ~156/13=12~ tokens.");
ask("One share is known","Two balances are in the ratio ~3:8~. The smaller is 27 credits. Give the value of one part and the larger balance.",clue,[3,8,27,2,0],[9,72],
  "Only three parts make the known amount.","One part is ~27/3=9~ credits.","The larger balance is ~8(9)=72~ credits.","ordered");
ask("Known second share","A and B share in the ratio ~5:9~. B receives 117. Give A’s share and the total.",clue,[5,9,117,3,0],[65,182],
  "B’s nine parts amount to 117.","One part is 13 and A receives 65.","Together they receive ~65+117=182~.","ordered");
ask("Use a gap","Two heights are in the ratio ~7:10~ and differ by 21 cm. Give the heights in cm.",clue,[7,10,21,4,0],[49,70],
  "The difference is three parts.","One part is ~21/3=7~ cm.","Seven and ten parts give 49 and 70 cm.","ordered");
ask("Identify the denominator","A and B are in the ratio ~4:11~. Their difference is 56. By what number should 56 be divided to get one part?",clue,[4,11,56,4,0],7,
  "The total is not known.","The eleven-part bar extends seven parts beyond the four-part bar.","Divide by ~11-4=7~.");

section("Share in three or more parts",reader,10,[14,16,18,20,21],"Keep all terms in the stated order. Add the shares to check for missing parts. When the items cannot be divided, verify each share is whole.",
  ["Three study groups","Share 150 sheets in the ratio ~2:3:5~. Ten parts give 15 sheets each. The groups receive 30, 45 and 75 sheets."]);
split("Three art tables","Share 144 sheets of paper in the ratio ~2:3:4~.",144,[2,3,4],16,[32,48,64]);
split("A savings plan","Allocate 330 credits to three goals in the ratio ~5:2:4~.",330,[5,2,4],30,[150,60,120]);
split("A drink recipe","Mix 720 ml from three ingredients in the ratio ~1:3:5~. Give ml.",720,[1,3,5],80,[80,240,400]);
split("Angles of a triangle","A triangle has angles in the ratio ~2:3:7~. Calculate the three angles in degrees.",180,[2,3,7],15,[30,45,105]);
split("Equal amounts at the ends","Split 119 kg between three orders in the ratio ~2:3:2~. Use kg.",119,[2,3,2],17,[34,51,34]);
split("Three sections of a rail","Cut 63 m of rail into lengths in the ratio ~3:4:7~. Use m.",63,[3,4,7],4.5,[13.5,18,31.5]);
split("Unreduced weights","Share 45 badges in the ratio ~4:6:8~. Each badge must stay whole.",45,[4,6,8],2.5,[10,15,20]);
ask("Add two shares","Three clubs divide 264 credits in the ratio ~3:4:5~. Give the combined amount for the first two clubs and the amount for the third.",bar,[264,3,4,5,1],[154,110],
  "Combine the first two weights.","There are 12 parts of 22 credits. Seven parts give 154 credits.","Five parts give 110 credits. The sum is 264.","ordered");

section("Decide what to share",reader,8,[22,23,25,26,27],"Identify the distributable amount. Subtract a fixed expense first if necessary. For indivisible objects, simplify the weights and test whether whole shares are possible.",
  ["Share the proceeds","From 210 credits pay 30 for materials. Dividing the 180 remaining in the ratio ~1:2~ gives 60 and 120. The shares plus costs must total 210."]);
ask("Reserve a payment","A team receives 385 credits and pays a fee of 35. Split the remaining credits in the ratio ~3:4~.",bar,[350,3,4,0,0],[150,200],
  "Subtract before sharing.","~385-35=350~ credits give seven parts of 50.","The shares are 150 and 200. Adding 35 restores 385.","ordered");
ask("A prize plus equal gifts","Two winners divide 240 credits in the ratio ~5:7~. Each also gets 15 credits from a sponsor. Give their final receipts in order.",bar,[240,5,7,0,0],[115,155],
  "The gifts come after the split.","The main shares are 100 and 140 credits.","Add 15 to each to obtain 115 and 155.","ordered");
ask("Convert a total first","A jug contains 1.8 L. Share the contents in the ratio ~7:5~. Give both volumes in millilitres.",bar,[1800,7,5,0,0],[1050,750],
  "One litre is 1000 ml.","One part is ~1800/12=150~ ml.","Seven parts give 1050 ml and five give 750 ml.","ordered");
ask("A spare allowance","Allow 12 minutes for setup in a 90-minute workshop. Split the remaining time in the ratio ~4:9~. Give the two durations in minutes.",bar,[78,4,9,0,0],[24,54],
  "Work out the usable minutes.","~90-12=78~ minutes give 13 parts of six.","The durations are 24 and 54 minutes.","ordered");
ask("Whole school kits","Which total can be divided in the ratio ~6:9~ into two whole numbers of kits?",bar,[35,6,9,0,1],"35",
  "Reduce the weights before testing the total.","The simplified ratio is ~2:3~. A total must be a multiple of five.","Only 35 works, giving 14 and 21 kits.",["32","35","39"]);
ask("When a split fails","A club has 74 indivisible tickets and wants a ~3:5~ split. Give the nearest smaller and nearest larger totals that would work.",bar,[74,3,5,0,0],[72,80],
  "The ratio is already in simplest form.","The total must be a multiple of eight.","The neighbouring multiples are 72 and 80.","ordered");

section("Walk the perimeter",reader,9,[28,29,30,31,32],"Trace a full circuit and count copies of each length. For triangles, make sure two shorter sides together exceed the longest side.",
  ["A repeated pair","A rectangle of perimeter 80 cm has adjacent sides in the ratio ~3:5~. Two copies of each make 16 parts, so each part is 5 cm. The sides are 15 and 25 cm."]);
ask("A triangular garden","A triangle has perimeter 84 cm and sides in the ratio ~3:4:5~. Find the three lengths in cm.",walk,[84,3,4,5,1],[21,28,35],
  "Count the three sides once each.","Twelve parts give 7 cm each.","The sides are 21, 28 and 35 cm. Their sum is 84 cm.","ordered");
ask("A rectangular frame","A rectangle has perimeter 112 cm. Its width to length ratio is ~3:5~. Find width and length in cm.",walk,[112,3,5,0,1],[21,35],
  "The width plus length is half the perimeter.","~112/2=56~ cm represents eight parts. Each part is 7 cm.","The dimensions are 21 cm and 35 cm. Check ~2(21+35)=112~.","ordered");
ask("A triangle that cannot close","Can a triangle with perimeter 60 cm have side ratio ~2:3:5~?",walk,[60,2,3,5,0],"No, the two shorter lengths sum to the longest",
  "Check the lengths as well as their sum.","The calculated lengths are 12, 18 and 30 cm.","Since ~12+18=30~, the sides lie flat. They cannot enclose a triangle.",["Yes, the perimeter is 60","No, the two shorter lengths sum to the longest","No, the parts are fractional"]);
ask("A second rectangle","The shorter and longer sides of a rectangle are in the ratio ~2:7~. The perimeter is 135 cm. Give the two dimensions in cm.",walk,[135,2,7,0,1],[15,52.5],
  "Count eighteen parts around the rectangle.","Each part is ~135/18=7.5~ cm.","The dimensions are 15 cm and 52.5 cm.","ordered");
ask("Check the area","A rectangle has perimeter 72 cm and adjacent sides in the ratio ~4:5~. What is its area in square centimetres?",walk,[72,4,5,0,1],320,
  "First find the dimensions.","Nine parts make the half-perimeter of 36 cm, giving sides of 16 and 20 cm.","The area is ~16\\times20=320~ square centimetres.");

section("Compare rules for a fair split",reader,9,[33,34,35,36,37],"Agree on the purpose of the allocation before choosing the weights. Equal shares, rewards for contributions and support for shortfalls answer different questions.",
  ["Two possible goals","Two workers contribute two and four hours. Sharing 90 credits equally gives 45 each. Paying in proportion to time gives 30 and 60. State the agreed goal before choosing."]);
ask("Age as a weight","Three siblings aged 8, 10 and 12 share 180 credits in proportion to their ages. How many credits does the oldest receive?",fair,[180,8,10,12,1],72,
  "Add the ages.","The age total is 30. Each year carries six credits.","The oldest receives ~12(6)=72~ credits.");
ask("After a birthday","Two siblings aged 6 and 9 divide 240 tokens in proportion to their ages. The younger turns seven, the other stays nine. Give the younger child’s share before and after the birthday.",bar,[240,7,9,0,0],[96,105],
  "The total number of parts changes.","First the share is ~240(6/15)=96~.","After the birthday it is ~240(7/16)=105~.","ordered");
ask("Reward time worked","Three helpers work for 4, 6 and 8 hours. Divide 270 credits in proportion to hours worked.",fair,[270,4,6,8,1],[60,90,120],
  "One hour carries one equal share of the pay.","There are 18 hours, so the rate is 15 credits per hour.","The payments are 60, 90 and 120 credits.","ordered");
ask("Choose a criterion","Three rooms have 4, 7 and 9 working lamps. The school wants to give most of a grant to the room furthest below a target of ten lamps. Which weights match this aim?",fair,[100,4,7,9,2],"6 to 3 to 1",
  "Calculate the shortfall for each room.","Subtract the three current counts from ten.","The shortfalls are 6, 3 and 1. The biggest share goes to the room with four lamps.",["4 to 7 to 9","1 to 1 to 1","6 to 3 to 1"]);
ask("Explain the outcome","Three rooms have 4, 7 and 9 lamps. Divide 150 credits in proportion to their shortfalls from ten lamps. Give all three shares.",fair,[150,4,7,9,2],[90,45,15],
  "Use missing lamps as weights.","The ratio is ~6:3:1~. Each of ten parts is 15 credits.","Multiply by the weights to obtain 90, 45 and 15 credits.","ordered");

section("Exit · identify the whole",reader,5,[38,39,40],"Check a three-part split, a given difference and a repeated boundary.");
split("Exit · workshop supplies","Divide 210 sheets between three groups in the ratio ~3:5:6~.",210,[3,5,6],15,[45,75,90]);
ask("Exit · a stated gap","Two prizes have ratio ~4:7~ and differ by 36 credits. Give the two awards.",clue,[4,7,36,4,0],[48,84],
  "The gap corresponds to three parts.","One part is twelve credits.","The awards are ~4(12)=48~ and ~7(12)=84~ credits.","ordered");
ask("Exit · a wire loop","A 126 cm wire forms a rectangle with adjacent lengths in the ratio ~2:5~. Find the shorter and longer lengths in cm.",walk,[126,2,5,0,0],[18,45],
  "Count both pairs of sides.","There are fourteen parts of 9 cm.","The dimensions are 18 cm and 45 cm, giving a full circuit of 126 cm.","ordered");

export const shareRatios8Deck=assemble(lowerLessons[144],groups,cards,{model:bar,seed:[72,4,5,0,1]},{
  hook:"Can 45 whole badges be split in the ratio 4 to 6 to 8 even though 45 is not a multiple of 18? Show how a bar diagram resolves this.",
  objective:"Divide amounts into two or more shares. Interpret totals, differences and perimeters, and justify the rule chosen for a fair allocation.",
  success:"I can find one part, check a proposed split and explain why the chosen weights suit the situation.",
  codes:"8Nf.11",
  homework:"Design a rectangle and a triangle with the same perimeter and integer side lengths. Give only the perimeter and side ratios to a partner. Recover the dimensions and check that the triangle closes. Explain two possible ways to share a prize among three helpers.",
  examples,notes:[
    ["Total","Divide the distributable amount by the sum of the weights."],
    ["Other clues","One share uses its own weight. A difference uses the difference in weights."],
    ["Counts","Reduce the ratio before testing whether a total allows whole shares."],
    ["Perimeter","Count every side. In a rectangle each adjacent length appears twice."],
    ["Fairness","State what the weights measure, then check each share and the total."]
  ]
});
