import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-ratio-proportion";

section("Compare shapes and equal wholes",reader,9,[1,2,3,4,5],"Direct proportion scales two quantities by the same factor. In a mixture, identify the total number of parts before deciding the fraction supplied by one ingredient.",
  ["Two sizes of a flag","A flag 12 cm wide and 8 cm high has width to height ~3:2~. A similar flag 30 cm wide is 20 cm high. Height is always two thirds of width."]);
const bars="s8WholeBars",rect="s8OverlayRects",scale="s8RatioScale",batch="s8BatchTest",parts="s8ShareBar";
ask("Equal wholes","Concentrate to water is ~1:3~ in A and ~2:5~ in B. Which contains more concentrate in equal glasses?",bars,[1,3,2,5,0],"B",
  "Compare the fractions of the whole.","A contains ~1/4~ concentrate while B contains ~2/7~.","These are ~7/28~ and ~8/28~, so B contains more.",["A","B","Equal"]);
ask("Same colour","Paint to water is ~2:3~ in A and ~6:9~ in B. Give the two paint fractions of the total in simplest form.",bars,[2,3,6,9,0],["2/5","2/5"],
  "Use five and fifteen total parts.","A has ~2/5~ paint.","B has ~6/15=2/5~ paint. The colour strength matches.","ordered");
ask("Equal volumes","Syrup to water is ~2:7~ and ~3:7~ in two jugs. Give the syrup in ml for 450 ml of each drink.",bars,[2,7,3,7,0],[100,135],
  "Use the fraction of each jug occupied by syrup.","The first has ~450(2/9)=100~ ml.","The other has ~450(3/10)=135~ ml.","ordered");
ask("Superimpose the rectangles","Stack similar rectangles of width to height ~3:5~. Give the heights in cm at widths 6 cm and 15 cm.",rect,[3,5,5,1],[10,25],
  "Each width is a multiple of three.","At width six, double both dimensions to get height ten.","At width fifteen the factor is five, giving height 25.","ordered");
ask("Measure in one unit","A poster is 1.05 m wide and 70 cm high. Give its simplest width to height ratio. Test a second rectangle by doubling both sides.",rect,[3,2,2,1],[3,2],
  "Use 105 cm for the width.","~105:70=3:2~ after cancelling 35.","The doubled dimensions 210 cm and 140 cm give the same ratio.","ordered");

section("From part ratios to fractions",reader,10,[6,7,9,10,12,13],"For a ratio a to b the first share of the whole is a divided by the sum of the two terms. To reverse a share fraction, compare the numerator with the denominator minus the numerator.",
  ["From fraction to ratio","If ~3/8~ of a collection is blue, then ~5/8~ is not blue. The ratio of blue to all other items is ~3:5~."]);
function fractions(title:string,a:number,b:number,x:string,y:string){
  ask(title,"Two colours occur in the ratio ~"+a+":"+b+"~. Give their fractions of the total in order.",scale,[a,b,2,1],[x,y],
    "The denominator counts both colours.","There are "+(a+b)+" equal parts in all.",
    "The shares are ~"+a+"/"+(a+b)+"="+x+"~ and ~"+b+"/"+(a+b)+"="+y+"~. Together they make one.","ordered");
}
fractions("Two inks",4,7,"4/11","7/11");
fractions("A reducible split",6,10,"3/8","5/8");
fractions("Equal shares",9,9,"1/2","1/2");
ask("Return to a part ratio","Exactly ~7/12~ of the tiles are plain. Give plain to patterned in simplest form if every other tile is patterned.",scale,[7,5,1,0],[7,5],
  "The denominator represents the whole.","The remaining fraction is ~5/12~.","Compare the numerators to obtain ~7:5~.","ordered");
ask("A percentage as a ratio","Exactly 35% of the bulbs are lit. Give the ratio lit to unlit in simplest form.",scale,[7,13,5,1],[7,13],
  "Think of 100 bulbs.","There are 35 lit for every 65 unlit.","Divide both by five for ~7:13~.","ordered");
ask("Two different denominators","A group contains 15 adults and 25 children. Give adults as a fraction of children and adults as a fraction of everyone.",scale,[3,5,5,0],["3/5","3/8"],
  "Name the whole separately each time.","Compared with the children, ~15/25=3/5~.","Compared with everyone, ~15/40=3/8~.","ordered");
ask("Find one part","A 204 ml mixture contains two liquids in the ratio ~5:7~. How many ml is a single ratio part?",parts,[204,5,7,0,1],17,
  "Use the total number of parts.","There are twelve equal parts.","Each is ~204/12=17~ ml.");
ask("A common mistake","A basket has green to red apples in the ratio ~5:8~. Which fraction is green?",scale,[5,8,1,1],"5/13",
  "Green apples belong in the total too.","There are 13 parts, five green.","The fraction is ~5/13~. The quotient ~5/8~ compares green with red.",["5/8","5/13","8/13"]);

section("Scale quantities and test possible totals",reader,12,[14,15,17,18,19,20,21],"Multiply both amounts by a shared scale factor. For whole objects, simplify the ratio first. The total must be a multiple of the sum of the reduced terms.",
  ["Can there be 42?","A ratio of ~6:10~ reduces to ~3:5~. Each smallest whole batch has eight items. A total of 42 will not work, but 40 and 48 will."]);
ask("Change the batch size","A mixture uses 8 g of powder and 14 g of binder. Multiply the entire recipe by 2.5. Give the new masses in grams.",scale,[8,14,2.5,1],[20,35],
  "Use the same factor twice.","~8(2.5)=20~ g.","~14(2.5)=35~ g. Both ratios reduce to ~4:7~.","ordered");
ask("One amount fixes both","A model uses rods and joints in ratio ~7:4~. If there are 84 rods, give the number of joints and the total number of pieces.",scale,[7,4,12,0],[48,132],
  "The scale factor is ~84/7~.","Twelve copies of four give 48 joints.","Together there are ~84+48=132~ pieces.","ordered");
ask("Scale down","A sample contains 42 g of A and 30 g of B. A smaller sample has the same proportions and 21 g of A. Give the mass of B and total mass in g.",scale,[42,30,.5,1],[15,36],
  "A is halved.","Halve B as well to obtain 15 g.","The smaller sample weighs ~21+15=36~ g.","ordered");
ask("Find both dimensions","A banner’s height to width is ~4:9~. The width is 63 cm. Give its height and perimeter in cm.",scale,[4,9,7,1],[28,182],
  "Match 63 to the nine-part side.","Each part is seven, so the height is 28 cm.","The perimeter is ~2(28+63)=182~ cm.","ordered");
ask("Identify direct proportion","Which rule makes y directly proportional to x?",scale,[1,6,3,1],"y = 6x",
  "Check whether doubling a positive input always doubles the result.","In ~y=6x~, the quotient ~y/x~ always equals 6 for positive x.","An added constant breaks this property. An inverse rule halves the output when the input doubles.",["y = 6x + 2","y = 6x","y = 6/x"]);
ask("Test a target","Badges have ratio ~4:7~. Give the nearest possible whole totals below and above 80.",batch,[4,7,80],[77,88],
  "The smallest batch contains eleven.","Seven batches have 77 badges.","Eight have 88, so 80 lies between.","ordered");
ask("Reduce before deciding","In the ratio ~8:12~, give the smallest positive whole total and the number of these smallest batches in a total of 65 objects.",batch,[8,12,65],[5,13],
  "Reduce the weights to ~2:3~.","Each smallest batch contains five.","There are ~65/5=13~ such batches.","ordered");
ask("Try a possible total","A collection has white to black pieces in the ratio ~6:15~. It contains 91 pieces. Give the two counts.",batch,[6,15,91],[26,65],
  "Use the simplest ratio.","Cancel three to get ~2:5~. The total is thirteen batches of seven.","There are 26 white and 65 black pieces.","ordered");

section("Reverse the comparison",reader,7,[22,23,24,25],"If one part is known as a fraction of the total, find the complementary fraction. If one quantity is a fraction of another, compare the two directly.",
  ["Watch the reference","A is three quarters of B means ~A:B=3:4~. If A is three quarters of the whole and B is the remainder, then ~A:B=3:1~."]);
ask("A fraction of another length","A rope is ~5/8~ as long as a cable. Give the rope and cable fractions of their combined length.",scale,[5,8,1,0],["5/13","8/13"],
  "Use 5 and 8 as the parts.","The combined length is thirteen parts.","The rope accounts for ~5/13~ and the cable for ~8/13~.","ordered");
ask("A fraction of a combined length","A rope forms ~5/8~ of a combined length. A cable forms the rest. Give the simplest rope to cable ratio.",scale,[5,3,1,0],[5,3],
  "This time eight is the total.","The cable forms ~3/8~.","The two lengths are in ratio ~5:3~.","ordered");
ask("A missing portion","In a class ~2/9~ walk to school and all others ride. There are 28 riders. Give the number who walk and the total.",scale,[2,7,4,1],[8,36],
  "Seven parts correspond to 28 riders.","One part is four, so eight walk.","Nine parts give 36 pupils.","ordered");
ask("A larger batch","Water is 65% of a 400 ml mixture. The recipe is doubled. Give the new amounts of water and the other ingredient in ml.",scale,[13,7,20,1],[520,280],
  "The full batch is now 800 ml.","~0.65(800)=520~ ml of water.","The other ingredient makes up ~800-520=280~ ml.","ordered");

section("Decide by exact comparison",reader,16,[26,27,29,31,32,34,35,36],"Use common totals or cross-products. Keep fractions exact until the comparison is settled. Check by drawing equal-length bars.",
  ["Close strengths","A first ingredient occurs in ratios ~4:9~ and ~5:11~. Its fractions are ~4/13~ and ~5/16~. Since ~4(16)=64~ and ~5(13)=65~, the second mixture has the larger proportion."]);
function compare(title:string,a:number,b:number,c:number,d:number,total:number,left:number,right:number){
  ask(title,"The first to second ingredient ratios are ~"+a+":"+b+"~ for A and ~"+c+":"+d+"~ for B. Each mixture weighs "+total+" g. Give the first ingredient masses in grams in A, B order.",bars,[a,b,c,d,0],[left,right],
    "Multiply the same total by each first-ingredient fraction.","A gives ~"+total+"\\times"+a+"/"+(a+b)+"="+left+"~ g.",
    "B gives ~"+total+"\\times"+c+"/"+(c+d)+"="+right+"~ g. "+(left===right?"The strengths match.":(left>right?"A":"B")+" has the larger first share."),"ordered");
}
compare("Compare two batches",3,4,5,7,84,36,35);
compare("Near one half",5,6,6,7,143,65,66);
compare("Test equality",3,8,9,24,132,36,36);
compare("Different total parts",7,3,11,5,160,112,110);
ask("Compare by products","Compare the first shares of ~7:9~ and ~8:11~ over denominator ~16\\times19~. Give the two numerators.",bars,[7,9,8,11,1],[133,128],
  "The fractions are ~7/16~ and ~8/19~.","Multiply seven by nineteen to get 133.","Multiply eight by sixteen to get 128. The first share is larger.","ordered");
ask("Very close fractions","Two recipes use ~9:10~ and ~10:11~. Give the first shares as numerators over a shared denominator of 399.",bars,[9,10,10,11,1],[189,190],
  "The totals are 19 and 21 parts.","~9(21)=189~ and ~10(19)=190~.","The second share is larger by just one part in 399.","ordered");
ask("How much stronger?","The fractions of concentrate are ~4/9~ and ~7/15~. Give the two concentrate volumes in equal 180 ml drinks.",bars,[4,5,7,8,0],[80,84],
  "The given fractions already refer to the total.","The first gives ~180(4/9)=80~ ml.","The second gives ~180(7/15)=84~ ml, four more.","ordered");
ask("Use an equal whole","Two groups have 13 successes out of 20 and 17 out of 25. Scale both results to 100 trials. Give the two expected counts at those rates.",bars,[13,7,17,8,0],[65,68],
  "For a rate comparison use a common trial count.","~13(5)=65~.","~17(4)=68~. The second proportion is higher.","ordered");
ask("Match a percentage","Which ratio of orange to white represents 40% orange?",bars,[2,3,4,10,0],"2 to 3",
  "Forty per cent is two fifths of the whole.","If two parts are orange and three white, two of the five are orange.","The answer is 2 to 3. A ratio of 2 to 5 would give two sevenths.",["2 to 5","2 to 3","4 to 10"]);
ask("Meet the target","A drink must contain 30% juice. There are 90 ml of juice. Give the total volume and the water needed in ml.",scale,[3,7,30,1],[300,210],
  "Ninety represents three tenths of the total.","A tenth is 30 ml and the whole is 300 ml.","Water supplies the other 210 ml.","ordered");
ask("Compare two targets","One 240 ml drink has juice to water ~3:5~. Another of equal size must have 40% juice. Give the two juice amounts in ml.",bars,[3,5,2,3,0],[90,96],
  "Compare three eighths with two fifths.","~240(3/8)=90~ ml.","~240(2/5)=96~ ml. The second drink uses 6 ml more juice.","ordered");

section("Exit · choose a common reference",reader,6,[37,38,39],"Recover a ratio, scale a quantity and compare two exact shares.");
ask("Exit · a fraction of the whole","Seven fifteenths of a mural is gold and the rest is silver. Give the simplest gold to silver ratio.",scale,[7,8,1,0],[7,8],
  "Count the remaining fifteenths.","The silver portion is ~15-7=8~ parts.","Gold to silver is ~7:8~.","ordered");
ask("Exit · proportional lengths","A rod and a strip have lengths in the ratio ~5:12~. The rod measures 35 cm. Give the strip length and the total length in cm.",scale,[5,12,7,1],[84,119],
  "Five parts measure 35 cm.","One part is seven, so twelve give 84 cm.","Together the lengths total 119 cm.","ordered");
ask("Exit · equal batches","Two 210 g recipes have salt to flour ratios ~1:6~ and ~2:13~. Give each salt mass in grams.",bars,[1,6,2,13,0],[30,28],
  "Use seven total parts and fifteen total parts.","The first uses ~210/7=30~ g.","The second uses ~210(2/15)=28~ g.","ordered");

export const ratioDirect8Deck=assemble(lowerLessons[145],groups,cards,{model:bars,seed:[1,3,2,5,0]},{
  hook:"One recipe has more concentrate and more water. How could you make a fair comparison before tasting either?",
  objective:"Use proportional scaling, connect ratios to fractions of a whole and compare mixtures without rounding.",
  success:"I can distinguish a part-to-part ratio from a fraction of the whole, find a possible total and explain an exact comparison.",
  codes:"8Nf.09 · 8Nf.10",
  homework:"Draw similar rectangles with width to height 4 to 7. Make a table containing one fractional scale factor. Explain the line through their corners. Then invent two mixtures with very close first shares and decide which is larger using exact products.",
  examples,notes:[
    ["Ratio","For ~a:b~, the first quantity is ~a/b~ of the second."],
    ["Whole","The first share of the whole is ~a/(a+b)~."],
    ["Scale","In direct proportion the same scale factor acts on both amounts."],
    ["Whole objects","Test multiples of the sum of the reduced terms."],
    ["Compare","Use equal totals or exact fractions with a shared denominator."]
  ]
});
