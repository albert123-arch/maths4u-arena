import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("What does the multiplier mean?",reader,7,[1,2,4,7,10],"Represent the original amount by 1. Show what is added or removed before calculating the final amount.",
  ["A longer path","A path becomes 14% longer. Each original metre becomes ~1+0.14=1.14~ metres. Multiply a length of 350 m by 1.14 to get 399 m. Only the extra 49 m is the increase."]);
const operator="s8Multiplier",base="s8ChooseBase",shop="s8ShopChoice",plot="s8FourChanges",water="s8WaterLevels";
const multiplier="Give the final percentage of the original and the decimal multiplier, in that order.";
ask("Bonus material","A roll contains 18% extra fabric. "+multiplier,operator,[50,18,1],[118,1.18],
  "Begin with 100%.","The new length is ~100+18=118~ per cent.","Divide 118 by 100 for the multiplier 1.18.","ordered");
ask("A reduced fare","A travel card reduces each fare by 6%. "+multiplier,operator,[50,6,2],[94,.94],
  "How much of each 100 is still paid?","Remove six parts to leave 94%.","The decimal multiplier is ~94/100=0.94~.","ordered");
ask("Commuters","At a stop, the count rises from 80 to 104. Give the ratio new to old as a decimal and the percentage rise.",base,[80,104,0],[1.3,30],
  "Divide by the old count.","~104/80=1.3~.","The part above 1 is 0.3, so the rise is 30%.","ordered");
ask("A smaller file","A file shrinks from 160 to 136 MB. Give the multiplier and the percentage reduction.",base,[160,136,0],[.85,15],
  "Compare 136 with 160.","~136/160=0.85~ remains.","The reduction is ~1-0.85=0.15~, or 15%.","ordered");
ask("A claim about doubling","A sign says ‘125% extra’. For an initial 12 tokens, give the correct multiplier and the final number of tokens.",operator,[12,125,1],[2.25,27],
  "The extra portion alone exceeds the original.","Add 1.25 to 1 to obtain 2.25.","The result is ~12\\times2.25=27~ tokens.","ordered");
function translate(title:string,p:number,up:boolean,pc:number,f:number){
  ask(title,(up?"Increase":"Decrease")+" a positive amount by "+p+"%. "+multiplier,operator,[200,p,up?1:2],[pc,f],
    "Represent the whole by 100 equal parts.","~100"+(up?"+":"-")+p+"="+pc+"~ per cent of the original remains in the result.",
    "Convert to a decimal by dividing by 100. The factor is "+f+".","ordered");
}
translate("One quarter more",25,true,125,1.25);
translate("A fine adjustment",2.5,false,97.5,.975);
translate("More than twice",140,true,240,2.4);
translate("Only a small part left",96,false,4,.04);
ask("Decode 1.08","Which instruction always has the same effect as multiplying a positive amount by 1.08?",operator,[150,8,1],"Increase by 8%",
  "Identify the part in excess of 1.","~1.08=1+0.08~ includes the whole original amount.","The extra 0.08 means an increase of 8%.",["Take 8%","Increase by 8%","Increase by 108%","Decrease by 8%"]);

section("Switch between change and factor",reader,8,[11,14,16,18,21,23],"Use a multiplier below 1 for a reduction of less than 100%. To undo the conversion, subtract 1 and convert the difference to a signed percentage.",
  ["A multiplier close to 1","A multiplier of 0.985 leaves 98.5% of the original. The signed change is ~100(0.985-1)=-1.5~ per cent. A 200 g sample would lose only 3 g."]);
translate("A half per cent more",.5,true,100.5,1.005);
translate("Three eighths removed",37.5,false,62.5,.625);
translate("A small tax",7.5,true,107.5,1.075);
translate("Everything removed",100,false,0,0);
translate("Triple the starting amount",200,true,300,3);
function decode(label:string,f:number,pc:number,signed:number){
  ask(label,"The multiplier is "+f+". Give the final percentage of the original, then the signed percentage change.",operator,[100,pc,0],[pc,signed],
    "Use 1 as the unchanged multiplier.","~"+f+"\\times100="+pc+"~ per cent of the original.",
    "Compare with 100%. The signed change is ~"+pc+"-100="+signed+"~ per cent.","ordered");
}
decode("Retain most",.92,92,-8);
decode("An exact half",.5,50,-50);
decode("A decimal trap",1.015,101.5,1.5);
decode("An unchanged quantity",1,100,0);
decode("A large increase",2.4,240,140);
decode("A narrow margin",.995,99.5,-.5);
decode("One eighth more",1.125,112.5,12.5);
decode("Almost all gone",.025,2.5,-97.5);

section("Calculate in one multiplication",reader,7,[24,26,29,31,33],"Write the multiplier first. Check that the result is on the correct side of the starting amount. Then find the change in the original units.",
  ["A lighter parcel","A 360 g parcel is 15% lighter after repacking. It now weighs ~360\\times0.85=306~ g. The absolute change is ~360-306=54~ g."]);
function apply(title:string,question:string,a:number,p:number,f:number,end:number){
  ask(title,question+" Give the multiplier followed by the final amount in the stated units.",operator,[a,Math.abs(p),p>0?1:2],[f,end],
    "Use the size of the change to decide how far the multiplier lies from 1.",
    "The multiplier is ~1"+(p>0?"+":"-")+Math.abs(p)+"/100="+f+"~.",
    "Applying this to the original gives ~"+a+"\\times"+f+"="+end+"~.","ordered");
}
apply("A longer platform","A platform of length 65 m is extended by 40%.",65,40,1.4,91);
apply("Museum tickets","Tickets costing 48 credits are discounted by 18%.",48,-18,.82,39.36);
apply("A new greenhouse","A growing area of 240 square metres increases by 12.5%.",240,12.5,1.125,270);
apply("Wasted grain","Processing reduces a mass of 860 kg by 5%.",860,-5,.95,817);
apply("Salty water","A sample of 750 ml loses 2% of its volume.",750,-2,.98,735);
apply("Weekend downloads","The number of downloads in a day rises by 160% from 85.",85,160,2.6,221);
const finalAndGap="Give the final amount and the absolute change in the stated units.";
ask("Lighting time","The running time of a lamp increases by 7.5% from 320 hours. "+finalAndGap,operator,[320,7.5,1],[344,24],
  "Keep 107.5% of the old time.","The new time is ~320\\times1.075=344~ hours.","The increase is ~344-320=24~ hours.","ordered");
ask("A better route","The distance of a delivery route falls by 22% from 95 km. "+finalAndGap,operator,[95,22,2],[74.1,20.9],
  "Identify what remains after a 22% decrease.","The new distance is ~95\\times0.78=74.1~ km.","The saving is ~95-74.1=20.9~ km.","ordered");
ask("Battery test","A test reduces a stored charge of 5400 units by 0.5%. "+finalAndGap,operator,[5400,.5,2],[5373,27],
  "Half of one per cent is 0.005 of the original.","Charge left is ~5400\\times0.995=5373~ units.","The change has size ~5400-5373=27~ units.","ordered");
ask("Harvest mass","The mass harvested increases by 112.5% from 72 tonnes. "+finalAndGap,operator,[72,112.5,1],[153,81],
  "The new mass is more than double.","~72\\times2.125=153~ tonnes.","The extra mass is ~153-72=81~ tonnes.","ordered");

section("Before and after · choose between offers",reader,8,[34,36,38,39,40,41],"Compare final amounts. Decide whether you want the lowest price or the most product. Check the change from each starting value too.",
  ["Should the bigger discount win?","An 80 credit jacket at 30% off costs 56 credits, a saving of 24. A 65 credit jacket at 20% off costs 52, a saving of 13. The second is cheaper even though its discount is smaller."]);
const measure="Give the multiplier and the signed percentage change.";
ask("Read a counter","A bicycle counter shows 640 trips one week and 688 the next. "+measure,base,[640,688,0],[1.075,7.5],
  "Compare the later total to 640.","~688/640=1.075~.","The fraction added is 0.075, a rise of 7.5%.","ordered");
ask("Freight","A box weighed 450 kg and now weighs 351 kg. "+measure,base,[450,351,0],[.78,-22],
  "Find the fraction of the old mass that remains.","~351/450=0.78~.","The new mass is 78% of the old one, a change of ~-22~ per cent.","ordered");
ask("Rebuild a missing price","After a reduction of 15%, a price is 51 credits. Give the multiplier used and the original price.",operator,[60,15,2],[.85,60],
  "Which amount was multiplied by the factor?","The sale price is 85% of the original, so the factor was 0.85.","Divide the new price by that factor. ~51/0.85=60~ credits.","ordered");
ask("An enlarged map","A line measures 77 mm after a 10% enlargement. Give the original length and the extra length in mm.",operator,[70,10,1],[70,7],
  "The new length represents 110%.","~77/1.10=70~ mm at first.","The line has grown by ~77-70=7~ mm.","ordered");
ask("Restore the count","A group falls from 250 members to 200. Give the multiplier for the fall, then the multiplier needed to return to 250.",base,[250,200,0],[.8,1.25],
  "Divide the two counts in both directions.","~200/250=0.8~.","To restore the old count use ~250/200=1.25~. Their product is 1.","ordered");
ask("Same helmet, different prices","A asks 90 credits with 24% off. B asks 84 credits with 18% off. Give the two amounts paid in A, B order. Say which you would take.",shop,[90,-24,84,-18,0],[68.4,68.88],
  "The better price is the smaller final amount.","A costs ~90\\times0.76=68.40~, saving 21.60.","B costs ~84\\times0.82=68.88~, saving 15.12. A costs 0.48 less.","ordered");
ask("Equal price, different packets","A contains 450 g with 12% extra. B contains 420 g with 25% extra. For the same cost, give the two final masses in A, B order in grams. Choose the better value.",shop,[450,12,420,25,1],[504,525],
  "Prefer the greater mass.","A gives ~450\\times1.12=504~ g, a gain of 54 g.","B gives ~420\\times1.25=525~ g, a gain of 105 g. B gives 21 g more.","ordered");
ask("Create a close contest","A lists an item at 150 credits with 20% off. B lists it at 160 credits. Which discount at B makes a tie? Try one rate either side to make your own comparison.",shop,[150,-20,160,-20,0],25,
  "First decide the price B must reach.","A costs ~150\\times0.8=120~. B must save 40 credits.","~40/160=25\\%~. At 24% B costs 121.60 and at 26% it costs 118.40.");
ask("Compare both ways","A film lasts 96 minutes and a shorter edit lasts 72. Give the shorter time as a percentage of the longer time and its percentage reduction.",base,[96,72,0],[75,25],
  "Both parts use 96 minutes as the whole.","~72/96=0.75~ means 75%.","Removing 24 minutes reduces the time by ~24/96=25\\%~.","ordered");
ask("Two training distances","Training increases from 8 to 14 km. Give the new distance as a percentage of the original, then the percentage increase.",base,[8,14,0],[175,75],
  "Use eight as the reference distance.","~14/8=1.75~ means 175%.","Subtract 100 percentage points. The increase is 75%.","ordered");
ask("A repeated reduction","A stock of 800 tiles falls by 10% and then by 15%. Give the two successive stock counts.","s8ChangeChain",[800,-10,-15,0,0],[720,612],
  "Multiply the updated stock by the second factor.","First ~800\\times0.9=720~.","Next ~720\\times0.85=612~. Do not reuse the initial 800.","ordered");

section("Investigation · four intervals",reader,7,[45,46,48,49,52],"Record a multiplier for each interval separately. Compare the two end readings to describe the entire period.",
  ["Step along a time line","From 300 to 330 the increase is 10%. From 330 to 363 it is again 10%. The two gains are 30 and 33. Across the whole period the factor is ~363/300=1.21~."]);
const readings=[400,480,360,450,405];
const record="A theatre records 400, 480, 360, 450 and 405 visitors over five weeks. ";
function step(interval:number,factor:number,rate:number){
  const a=readings[interval-1],b=readings[interval];
  ask("Week "+interval+" to week "+(interval+1),record+"For interval "+interval+" from "+a+" to "+b+", give the multiplier and signed percentage change.",plot,[...readings,interval],[factor,rate],
    "Use the first reading in the chosen interval as your reference.","Divide to get ~"+b+"/"+a+"="+factor+"~.",
    "The signed change is ~100("+factor+"-1)="+rate+"~ per cent.","ordered");
}
step(1,1.2,20);
step(2,.75,-25);
step(3,1.25,25);
step(4,.9,-10);
ask("A single factor",record+"What single multiplier connects the first count to the last?",plot,[...readings,4],1.0125,
  "Compare the two endpoints.","The difference is only 5 visitors on a base of 400.","~405/400=1.0125~. The four successive factors multiply to the same result.");
ask("Largest movement",record+"Which interval has the greatest absolute change?",plot,[...readings,1],"Interval 2",
  "Take the size of each change in visitors.","The four changes have sizes 80, 120, 90 and 45.","The largest is the drop of 120 in interval 2.",["Interval 1","Interval 2","Interval 3","Interval 4"]);
ask("Two rates with equal size",record+"Do the second and third percentage changes cancel?",plot,[...readings,2],"No, the third ends below 480",
  "Compare the bases of the fall and the rise.","A quarter of 480 is 120. A quarter of 360 is 90.","After the fall and rise the count is 450, still 30 short of 480.",["Yes, the third ends at 480","No, the third ends below 480","No, the third ends above 480"]);
ask("Test an alternative",record+"Replace the last count by 495. Give the new last percentage increase and overall percentage increase.",plot,[400,480,360,450,495,4],[10,23.75],
  "Use 450 for the last interval and 400 for the whole period.","A gain of 45 on 450 is 10%.","Overall it is ~95/400\\times100=23.75~ per cent.","ordered");

section("Relate size to rate",reader,6,[53,56,58,59,60],"Make fair comparisons across different starting values. A larger absolute change can have a smaller percentage change.",
  ["Equal gains, unequal growth","Gains of 18 in two groups of 60 and 90 give multipliers ~78/60=1.3~ and ~108/90=1.2~. The first group grows by 30% and the other by 20%."]);
ask("Reading clubs","Club A grows from 40 to 54. Club B grows from 60 to 78. Give the percentage gains in A, B order.",base,[40,54,0],[35,30],
  "Calculate the increase in members as a fraction of each old count.","A grows by ~14/40=35\\%~.","B grows by ~18/60=30\\%~. B gains more people, A grows faster in percentage terms.","ordered");
ask("A rental charge","A charge of 225 credits rises to 243. Give the amount added and the multiplier.",base,[225,243,0],[18,1.08],
  "Subtract first and divide second.","The extra charge is ~243-225=18~.","The new charge is ~243/225=1.08~ times the original.","ordered");
ask("Compare shrinking stocks","Stock A drops from 360 to 306 units. Stock B drops from 200 to 164 units. Give the percentage decreases in order.",base,[360,306,0],[15,18],
  "Use the original stock of each item.","A loses ~54/360=15\\%~.","B loses ~36/200=18\\%~. The smaller loss in units represents the larger percentage.","ordered");
ask("Faster journeys","A 50 minute journey takes 41 minutes after a change. A 75 minute journey takes 63. Give the percentage time saved on each.",base,[75,63,0],[18,16],
  "Each reduction is measured against the earlier journey.","~9/50=18\\%~.","~12/75=16\\%~. A saving of 12 minutes can be the smaller percentage.","ordered");
ask("Rates in reverse","A crate holds 125 bottles and a box holds 100. By what percentage is the crate larger than the box, and the box smaller than the crate?",base,[100,125,0],[25,20],
  "Use each comparison word to identify its reference.","The additional 25 bottles are 25% of 100.","The missing 25 bottles are 20% of 125.","ordered");
ask("Equal rates, unequal changes","Plot A of area 160 square metres and plot B of area 280 square metres both increase by 15%. Give the two absolute changes in square metres.",shop,[160,15,280,15,1],[24,42],
  "Focus on the extra area.","A gains ~160\\times0.15=24~ square metres.","B gains ~280\\times0.15=42~ square metres.","ordered");
const census=[5000,6000,6600,5940,6237];
const towns="A town has 5000, 6000, 6600, 5940 and 6237 residents at successive ten-year counts. ";
ask("A decade of decline",towns+"Give the absolute loss and the percentage decrease in the third decade.",plot,[...census,3],[660,10],
  "The third interval joins 6600 to 5940.","~6600-5940=660~ people.","~660/6600=10\\%~.","ordered");
ask("A decade of recovery",towns+"What percentage increase occurred in the fourth decade?",plot,[...census,4],5,
  "The last decade begins at 5940.","~6237-5940=297~ extra people.","~297/5940=0.05~, or 5%. The town is still below its earlier peak.");
ask("Build another example","A village has 800 people. A city of 9000 grows by 450. Which gain in the village would give the same percentage increase? Try changing the village size.",base,[9000,9450,0],40,
  "Find the rate in the larger population.","A gain of ~450/9000~ represents 5%.","Five per cent of 800 is 40. Doubling the village would double the gain needed.");

section("Read the instruction · of, to or by",reader,7,[62,64,66,68],"The percentage after ‘of’ or ‘to’ describes the result. The percentage after ‘by’ describes the change.",
  ["Two printer settings","From 120 mm, reducing to 30% gives ~0.30\\times120=36~ mm. Reducing by 30% leaves 70%, so the result is ~0.70\\times120=84~ mm."]);
ask("How much ribbon?","Give 35% of 260 cm, then the length after decreasing 260 cm by 35%. Use cm for both.",operator,[260,35,0],[91,169],
  "The part removed and the remainder add to 260.","~260\\times0.35=91~ cm.","~260\\times0.65=169~ cm.","ordered");
ask("A contrast in labels","A 140 g bag has a new size of 120% of the old mass. Another 140 g bag increases by 120%. Give the two new masses in grams.",operator,[140,120,1],[168,308],
  "Only the second instruction adds another whole.","The first gives ~140\\times1.2=168~ g.","The second gives ~140\\times2.2=308~ g.","ordered");
ask("Compare the headlines","A count rises from 720 to 900. Complete ‘rose to …%’ and ‘rose by …%’ in order, relative to the original.",base,[720,900,0],[125,25],
  "The first statement includes the original count.","~900/720=1.25~ gives 125%.","~180/720=0.25~ gives 25%.","ordered");
ask("Production falls","A daily count falls from 1250 to 875. Give the percentage it fell to and the percentage it fell by.",base,[1250,875,0],[70,30],
  "The two percentages sum to 100%.","~875/1250=70\\%~ remains.","The loss is ~375/1250=30\\%~.","ordered");
ask("Half as much again","A jar held 320 ml. It now holds half as much again. Give the multiplier and the new volume in ml.",operator,[320,50,1],[1.5,480],
  "Keep one whole and add a half.","This is a multiplier of ~1+0.5=1.5~.","~320\\times1.5=480~ ml.","ordered");
ask("A coincidence","Two machines start with 640 g each. One reduces its mass to 50%, the other by 50%. Give the final masses in grams.",operator,[640,50,2],[320,320],
  "Compare the fraction kept with the fraction removed.","Half of 640 is 320.","Taking away half also leaves 320 g. Try another rate to test whether this always happens.","ordered");
ask("Find the original","A panel is reduced to 80% of its previous width and now measures 132 cm. Give the original width and the width lost, in cm.",operator,[165,80,0],[165,33],
  "Work backwards from the amount left.","The multiplier is 0.8, so the original is ~132/0.8=165~ cm.","The panel lost ~165-132=33~ cm.","ordered");

section("Water levels and forecasts",reader,5,[69,70,72,75],"Compare a level with the capacity and also with an earlier reading. State which quantity is your whole before making a forecast.",
  ["Filling a tank","A 500 L tank moves from 40% to 60% full. This is a rise of 20 percentage points. Its contents increase from 200 L to 300 L, a rise of 50% of the earlier water volume."]);
ask("Read two scales","An 800 L tank moves from 30% to 45% full. Give the two amounts of water in litres.",water,[800,30,45,0],[240,360],
  "Use the entire tank capacity twice.","~800\\times0.30=240~ L.","~800\\times0.45=360~ L.","ordered");
ask("Two descriptions of a rise","An 800 L tank goes from 30% to 45% full. Give the rise in percentage points and then the percentage increase in the amount of water.",water,[800,30,45,1],[15,50],
  "Measure the same gain against two different references.","The readings differ by ~45-30=15~ percentage points.","There are 120 L more than the initial 240 L, so the increase is 50%.","ordered");
ask("Drain the reservoir","A 1500 L reservoir falls from 80% full to 54% full. Give the loss in litres and the percentage decrease in its water volume.",water,[1500,80,54,0],[390,32.5],
  "Find both volumes before dividing.","The volumes are 1200 and 810 L. The difference is 390 L.","The percentage fall is ~390/1200\\times100=32.5~ per cent.","ordered");
ask("Select a forecast rule","A planning group expects the amount of water used per week to fall by 4%. What multiplier should it use each week?",operator,[750,4,2],.96,
  "Subtract the rate from one whole.","Use 96% of the previous week’s consumption.","The multiplier is 0.96.");
ask("Forecast a fortnight","A team now uses 750 L a week. If weekly use falls by 4% each week, what is the forecast for the second week after today, in litres?","s8ChangeChain",[750,-4,-4,0,0],691.2,
  "Apply the same multiplier twice.","Next week the forecast is ~750\\times0.96=720~ L.","A week later it is ~720\\times0.96=691.2~ L.");
ask("Fixed or proportional?","A team now uses 750 L a week. It plans to use 30 L less each week than in the preceding week. What is the forecast two weeks later in litres?",base,[750,690,0],690,
  "This rule specifies a fixed decrease.","After one week the forecast is 720 L.","After two it is ~720-30=690~ L.");
ask("Explain the gap","Weekly use starts at 750 L. After two weeks, which model predicts lower use, a 4% decrease each week or a decrease of 30 L each week?","s8ChangeChain",[750,-4,-4,0,1],"The fixed decrease",
  "Both models start with a fall of 30 L.","In week two, 4% of 720 is 28.8 L. This predicts 691.2 L left.","Subtracting 30 again gives 690 L, which is 1.2 L lower.",["The percentage decrease","The fixed decrease","They agree"]);

section("Exit · name the reference",reader,5,[76,77,78],"Decode a multiplier, compare offers and read a change in a tank.");
ask("Exit · a new weight","A package marked 960 g is multiplied in mass by 0.875. Give its new mass in grams and its signed percentage change.",operator,[960,87.5,0],[840,-12.5],
  "Use 0.875 as the fraction retained.","~960\\times0.875=840~ g.","The signed change is ~87.5-100=-12.5~ per cent.","ordered");
ask("Exit · cost of a lock","A sells a lock marked 125 credits with 16% off. B sells the same lock marked 132 with 20% off. Give the lower payment and the gap in credits.",shop,[125,-16,132,-20,0],[105,.6],
  "Compare the final prices before calculating their difference.","A costs ~125\\times0.84=105~. B costs ~132\\times0.8=105.60~.","A costs less at 105 credits, a saving of 0.60 compared with B.","ordered");
ask("Exit · refilling","A 600 L tank rises from 32% full to 40% full. Give the water added in litres and the percentage increase in the amount of water.",water,[600,32,40,0],[48,25],
  "The old water volume is the denominator for the rate.","The volume goes from 192 L to 240 L. The gain is 48 L.","~48/192=1/4~ so the increase is 25%.","ordered");

export const multiplier8Deck=assemble(lowerLessons[135],groups,cards,{model:operator,seed:[80,20,1]},{
  hook:"A shop offers 40% more. Another offers 140% of the original. How would you show that both promises mean the same thing?",
  objective:"Translate between percentage changes and decimal multipliers. Compare prices and quantities, interpret changing levels and evaluate forecasts.",
  success:"I can select a multiplier, explain my choice of reference amount and compare two offers using their final amounts and absolute changes.",
  codes:"8Nf.05",
  homework:"Design two offers for one product. Arrange for the bigger saving to give the higher price. Swap with a partner and compare both payments and savings. Then predict the price after another 5% reduction at each seller.",
  examples,notes:[
    ["New amount","Multiply the original amount by the decimal multiplier."],
    ["By","For a rise of ~p\\%~ use ~1+p/100~. For a decrease use ~1-p/100~."],
    ["Of or to","For ~p\\%~ of an amount use ~p/100~."],
    ["Rate","For positive original amounts the multiplier is new divided by original. Subtract 1 then multiply by 100 to get the signed percentage change."],
    ["Levels","A difference between two percentages is measured in percentage points. A percentage change uses the earlier level as its reference."]
  ]
});
