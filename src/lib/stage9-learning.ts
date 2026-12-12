import type {AuthoredLesson,AuthoredCheck} from "./authored-study";
import {stage9View} from "./stage9-visuals";

type Field=[label:string,expected:number|string,...options:string[]];
type Challenge=[key:string,title:string,question:string,fields:Field[],hint:string,explanation:string];

function model(slug:string,index:number){
  const html=stage9View("lower-0862-s9-"+slug)?.examples[index-1];
  const img=html?.match(/<img [^>]*>/)?.[0];
  if(!img)throw Error("Missing source diagram "+slug+" "+index);
  return "</p><p>"+img+"</p><p>";
}
function records(head:string[],...rows:(string|number)[][]){
  return '</p><table><thead><tr>'+head.map(t=>'<th scope="col">'+t+'</th>').join("")+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join("")+'</tr>').join("")+'</tbody></table><p>';
}
const tasks:Record<string,Challenge[]>={
  indices:[
    ["password","Lost exponent","A lock opens when \\(3^n\\times 3^{-2}=27\\). A pupil chooses 1 because 3 minus 2 is 1. Find n. Test both values in the original equation.",
      [["Exponent",5]],"Write 27 as a power of 3.","The exponents give \\(n-2=3\\). At 5 the product is 27. At 1 it is only one third."],
    ["zero","One step further","Write \\(4^2,4^1,4^0,4^{-1}\\) as ordinary numbers. Which number follows 1? Explain the repeated operation.",
      [["Next number","1/4"],["Operation","B","Subtract four","Divide by four","Multiply by four"]],"Compare 16 with 4.","Divide by four each time. The next two values after 4 are 1 and one quarter."],
  ],
  "standard-form":[
    ["grain","A missing power","A camera records a grain as 0.00042 m wide. Its label says \\(4.2\\times10^{-5}\\) m. Correct the exponent and find how many times as wide the grain is as the label suggests.",
      [["Exponent",-4],["Factor",10]],"Shift the decimal point back to check the label.","The label means 0.000042 m. The measured width is ten times this, so use −4."],
  ],
  "number-types":[
    ["tiles","Can the border be exact?","A square has area 72 cm². A pupil offers a strip exactly 34 cm long for its perimeter. Will it reach all the way round? Give the largest whole number less than the side length. Explain without rounding the side first.",
      [["Side length rounded down (cm)",8],["Strip","A","Long enough","Too short","Exactly the perimeter"]],"Compare the areas for side lengths 8 cm and 8.5 cm.","The areas are 64 and 72.25. The side is between 8 and 8.5, so the perimeter is below 34 cm."],
  ],
  expressions:[
    ["frame","What was left out?","A square has side \\(x+2\\) cm. Lee writes \\(x^2+4\\) for the area."+model("expressions",3)+
      "Which parts are missing? Write the complete expansion. How many square centimetres did Lee miss when x is 5?",
      [["Complete area","x^2+4x+4"],["Missing area (cm²)",20]],"Read across both rows of the diagram.","Both strips are missing. Together they contribute \\(2x+2x=4x\\). At x = 5 the areas are 49 and 29 cm²."],
    ["missing","Recover the hidden length","A rectangle has area \\(x^2+9x+20\\) square units. Its width is \\(x+4\\). Find its length in terms of x. Check your expression when x is 3.",
      [["Length","x+5"],["Area at 3",56]],"Which number pairs with 4 to give a product of 20 and a sum of 9?","Expanding \\((x+4)(x+5)\\) restores all three terms. At 3 the area is 7 times 8."],
    ["cancel","A cancellation that goes too far","Priya crosses out x in \\(\\frac{6x^2+9x}{3x}\\) and writes \\(2x+9\\). For non-zero x, correct the result. Can the original fraction be used at zero?",
      [["Simplified rule","2x+3"],["At zero","B","Yes","No"]],"Divide both terms by the whole denominator.","The two quotients are 2x and 3. At zero the original denominator would be zero."],
    ["order","Match the machine","A machine squares the input after adding 3. Another adds 3 after squaring. Show why the machines do not always agree. Find the input where they do agree.",
      [["First rule expanded","x^2+6x+9"],["Input",-1]],"Compare the two outputs at 0, then set the rules equal.","At 0 the outputs are 9 and 3. When the outputs match, \\(6x+9=3\\), giving −1. Both outputs are then 4."],
  ],
  formulae:[
    ["pump","When does the clock start?","An emptying tank follows \\(V=90-6t\\). V is in litres and t is in minutes. Choose the rule for t. When are 27 litres left?",
      [["Time rule","C","\\(90-V/6\\)","\\((V-90)/6\\)","\\((90-V)/6\\)"],["Minutes",10.5]],"How much water has left the tank?","Subtract the remaining volume from 90, then divide by 6. Losing 63 litres takes 10.5 minutes."],
    ["fabric","Two matching panels","Two equal square panels and a 12 cm² label use 110 cm² of cloth. Select the formula for the side of each panel if total area is A. Find the side for this order.",
      [["Side","B","\\(\\sqrt{A-12}/2\\)","\\(\\sqrt{(A-12)/2}\\)","\\(\\sqrt{A/2}-12\\)"],["Side (cm)",7]],"Remove the label before sharing the area.","The panels share 98 cm². Each has area 49 cm² and side 7 cm."],
    ["crate","A cubic rule","Eight identical cubes fill a crate exactly. Their total volume is 216 cm³. What is one edge length? If each edge doubles, how many times as large is the new total volume?",
      [["Edge (cm)",3],["Volume factor",8]],"Find the volume of one cube first.","Each cube occupies 27 cm³. Doubling the edge multiplies each of three dimensions by 2."],
  ],
  "equations-limits":[
    ["round","Which bottle passes?","A bottle is labelled 1.5 L to the nearest 0.1 L. Halfway values round up. Select the possible volume. Give the excluded upper endpoint in millilitres.",
      [["Possible volume","B","1449 mL","1450 mL","1550 mL"],["Upper endpoint (mL)",1550]],"Mark the halfway values around 1500 mL.","The interval starts at 1450 mL and stops just before 1550 mL. The latter would round to 1.6 L."],
    ["rides","Keep the bus fare","You have £26. Entry costs £5, each ride costs £3 and you must keep £2 for the bus. How many rides can you afford? How much remains after the rides and the bus?",
      [["Maximum rides",6],["Money left (£)",1]],"Reserve both fixed payments.","There is £19 for rides. Six cost £18. A seventh would cost more than the remaining budget."],
    ["share","Unexpected guests","Sharing 48 stickers equally would give each person 8 stickers if two more people joined. How many people are here now? How many stickers each if nobody else joins?",
      [["People now",4],["Stickers each now",12]],"Eight stickers is the share in the larger group.","The larger group has six people. The current group has four, so each gets 12."],
  ],
  "linear-systems":[
    ["cafe","Rebuild the menu","Each item has one fixed price."+records(["Soup","Rolls","Bill (£)"],[2,1,11],[1,2,10])+"Find each price. Then price a tray of three soups and two rolls.",
      [["Soup (£)",4],["Roll (£)",3],["Tray (£)",18]],"Compare the two orders. Which item costs £1 more?","One soup costs £1 more than one roll. Two soups and a roll give three roll prices plus £2. A roll costs £3 and a soup £4."],
    ["parallel","Why no meeting point?","Two pupils solve \\(2x+y=8\\) and \\(4x+2y=18\\). One predicts a single point. Double the first equation. How many common points are there? Which right-hand side in the second equation would give the same line?",
      [["Common points",0],["Replacement number",16]],"Compare the left sides after doubling.","The same expression cannot equal 16 and 18. With 16 both equations describe one line."],
    ["race","Catch the leader","One runner has a 12 m head start and runs at 3 m/s. Another starts at the line at the same time and runs at 5 m/s. When and where do they meet? Draw both graphs to check.",
      [["Seconds",6],["Distance from line (m)",30]],"How much of the lead disappears each second?","The gap shrinks by 2 m each second. After six seconds both distances are 30 m."],
  ],
  "circles-compound":[
    ["track","Two lanes","The inner circular track has diameter 12 m."+model("circles-compound",1)+"An outer track is 1 m farther from the centre all the way round. Use 3.14 for π. How much farther does a runner travel in three laps on the outer track?",
      [["Extra distance (m)",18.84]],"The radius increases on both sides of a diameter.","The diameters differ by 2 m. Three extra circumferences of 2π metres give 18.84 m."],
  ],
  "units-volume":[
    ["pour","Transfer the water","A full cylinder has radius 12 cm and height 5 cm."+model("units-volume",5)+"Pour all the water into a cylinder of radius 6 cm. How deep is the water? Would a height of 18 cm be enough?",
      [["Depth (cm)",20],["Capacity","B","Enough","Too small"]],"Compare the areas of the circular bases.","Halving the radius quarters the base area. The same volume needs four times the depth, or 20 cm."],
  ],
  "surface-symmetry":[
    ["join","Hidden faces","Glue two copies of this 5 cm by 3 cm by 4 cm cuboid along their 5 cm by 4 cm faces."+model("surface-symmetry",1)+"How much surface disappears? What is the outside area now?",
      [["Hidden (cm²)",40],["Outside (cm²)",148]],"Count both faces covered by glue.","Each cuboid has area 94 cm². Two 20 cm² faces disappear, leaving 148 cm²."],
  ],
  pythagoras:[
    ["shortcut","Is the shortcut worth it?","Lia walks 12 m east and 16 m north."+model("pythagoras",1)+"She can walk at 2 m/s along the two paths or 1 m/s across the direct muddy shortcut. Which is faster and by how many seconds?",
      [["Faster","A","Two paths","Shortcut","Same time"],["Seconds saved",6]],"Find both distances first.","The paths take 28 divided by 2, or 14 seconds. The 20 m diagonal takes 20 seconds."],
  ],
  "fraction-sums":[
    ["tank","What is left to fill?","A tank is one third full. Add one quarter of its total capacity. It still needs 25 litres to fill it. What fraction is empty, and what is its capacity?",
      [["Empty fraction","5/12"],["Capacity (L)",60]],"Both fractions refer to the whole tank.","Seven twelfths is full. Five twelfths holds 25 L, so each twelfth is 5 L."],
  ],
  "products-and-decimals":[
    ["cups","A fair serving","You have 2.4 L of juice. Each full cup holds three eighths of a litre. Find the number of full cups and the leftover amount in millilitres.",
      [["Full cups",6],["Left (mL)",150]],"How many millilitres are in one full cup?","Six cups use 2250 mL. The remaining 150 mL cannot fill a seventh cup."],
  ],
  "mixed-calculations":[
    ["brackets","Move the brackets","Use 1.5, 2 and 4 in that order with addition then multiplication. Find the larger of the two possible results with brackets. How much larger is it?",
      [["Larger value",14],["Difference",4.5]],"Compare adding first with multiplying first.","The results are 14 and 9.5. The extra three copies of 1.5 account for the difference."],
  ],
  "compound-percentages":[
    ["undo","Reverse the sale","A shop cuts a price by 20% and then adds 20% to the sale price. The final price is £72. What was the original price? What percentage increase would have undone the discount exactly?",
      [["Original (£)",75],["Increase (%)",25]],"Work backwards through both multipliers.","The combined multiplier is 0.96. Dividing 72 by it gives 75. Restoring £60 to £75 requires a 25% rise."],
  ],
  "ratio-models":[
    ["printers","One printer breaks","Three equal printers can finish an order in 20 minutes. All three work for 5 minutes, then one stops. How many minutes are needed from the start? Assume the work can be shared equally.",
      [["Total minutes",27.5]],"Count the work in printer-minutes.","The order takes 60 printer-minutes. After 15 are done, two printers need 22.5 more minutes. Add the first 5 minutes."],
  ],
  outcomes:[
    ["mix","Does replacement matter?","A bag contains 2 red and 3 blue discs. Draw two at random. Find the chance of different colours without replacement and then with replacement. Show both orders on a tree.",
      [["Without","3/5"],["With","12/25"]],"Count red then blue and blue then red.","Without replacement each order gives 6 out of 20. With replacement each gives 6 out of 25."],
  ],
  "expected-frequency":[
    ["runs","More hits or better aim?","One player hits 12 targets in 15 tries. Another hits 36 in 50. Who has the higher hit rate? If that rate continues, how many hits would you expect from that player in 75 tries?",
      [["Higher rate","A","First","Second","Equal"],["Expected hits",60]],"Compare fractions, then scale up.","The rates are 80% and 72%. Four fifths of 75 is 60. This is a prediction, not a guarantee."],
  ],
  "polygons-angles":[
    ["robot","Turn the other way","A robot follows a regular 90-sided polygon."+model("polygons-angles",3)+"At one corner it turns right instead of left by the same exterior angle. What angle now separates its direction from the intended direction?",
      [["Difference (°)",8]],"Compare the two possible turns from straight ahead.","Each exterior turn is 4°. The two directions are on opposite sides of straight ahead, so the difference is 8°."],
  ],
  "bearings-construction":[
    ["return","A wrong return bearing","Q is on a bearing of 063° from P."+model("bearings-construction",1)+"A pupil says the return bearing is 297°. Find the actual bearing from Q to P. Then turn clockwise 30° from that return direction. Give the new bearing.",
      [["Return (°)",243],["After turning (°)",273]],"Reversing the route means a half turn.","Adding 180° gives 243°. A clockwise turn adds 30°. Subtracting 63° from 360° reflects the route instead."],
  ],
  sequencing:[
    ["steps","Two possible rules","The sequence starts 2, 4, 8. Rule A doubles each term. Rule B adds successive even numbers starting at 2. Give the next term for each rule. Could the first three terms alone settle which rule was used?",
      [["Next A",16],["Next B",14],["Unique","B","Yes","No"]],"Write down the first two gaps.","The next gap under B is 6. Both rules fit the start but give different fourth terms."],
    ["stairs","The missing row","A tile staircase has 3 tiles in row 1. Each new row has 4 more tiles than the last. One row has 75 tiles. Write a rule in x for row x. Which row has 75 tiles?",
      [["Rule","4x-1"],["Row",19]],"There are x minus one jumps.","The rule is \\(3+4(x-1)=4x-1\\). Solving \\(4x-1=75\\) gives row 19."],
  ],
  "inputs-and-rules":[
    ["twins","Two inputs, one output","A machine subtracts 3 then squares the result. It displays 16. Find both inputs, smaller first. What is the only output that has just one real input?",
      [["Smaller",-1],["Larger",7],["Unique output",0]],"Both 4 and −4 have the same square.","Add 3 to each possible intermediate number. Zero is the only square with just one real square root."],
  ],
  "draw-and-read-lines":[
    ["intercept","Where does it start?","A line goes through (0, 2) and (5, 6)."+model("draw-and-read-lines",5)+"A student divides 6 by 5 to find the gradient. Explain the mistake. Give the correct gradient and the y-coordinate at x = 15.",
      [["Gradient","4/5"],["Height",14]],"What was the height at x = 0?","The rise is 4 over a run of 5. Three such rises add 12 to the starting height of 2."],
    ["parallel-line","Slide a line","A line parallel to \\(y=3x-5\\) passes through (2, 9). Give its equation by entering the expression for y. How far up has the line moved?",
      [["Expression for y","3x+3"],["Vertical shift",8]],"The slope stays the same.","At 2 the original height is 1. Adding 8 to the old intercept gives 3."],
  ],
  "compound-rates":[
    ["pace","The average speed trap","A cyclist covers 6 km at 12 km/h and another 6 km at 24 km/h. A friend predicts 18 km/h overall. Find the total time and the correct average speed. Explain the mistake.",
      [["Time (min)",45],["Speed (km/h)",16]],"How long did each half take?","The slower half takes 30 minutes and the faster half 15. Covering 12 km in three quarters of an hour gives 16 km/h."],
  ],
  "rigid-moves":[
    ["order-test","Same moves in reverse","P starts at (5, 4)."+model("rigid-moves",3)+"Reflect in the y-axis, then move 2 right. Now restart at P and reverse the order. Give the two final x-coordinates and the distance between the images.",
      [["Reflect first",-3],["Move first",-7],["Distance",4]],"Reflection changes the sign of the current x-coordinate.","The results are −5 + 2 and −(5 + 2). Both heights remain 4, so the images are four units apart."],
  ],
  "scale-and-area":[
    ["centre-check","Where was the centre?","A positive enlargement sends P (9, 6) to P′ (13, 10) with centre (7, 4)."+model("scale-and-area",3)+"A pupil says that areas triple. Check the length factor, then give the area of the image of a 5 cm² shape.",
      [["Length factor",3],["Image area (cm²)",45]],"Compare the horizontal changes from the centre.","The displacements grow from (2, 2) to (6, 6). Each length triples, so the area is multiplied by nine."],
  ],
  "data-collection":[
    ["survey","A fairer sample","A school has 240 younger and 160 older pupils. Choose 50 pupils in the same proportions. How many older pupils are needed? Which selection method within each age group reduces bias?",
      [["Older pupils",20],["Method","C","First to arrive","Volunteers","Random names"]],"Keep the fraction of older pupils the same.","Two fifths of 50 is 20. Draw names at random within each group to avoid favouring early arrivals or volunteers."],
  ],
  "categorical-displays":[
    ["clubs","The register disagrees","In a class of 24 the club lists look like this."+model("categorical-displays",1)+"Two pupils who belong only to A also join B. Nobody leaves. How many now belong to both? How many still belong to neither?",
      [["Both",6],["Neither",12]],"Move two names between regions. Does anyone enter the circles from outside?","There are now 3 in A only, 3 in B only and 6 in both. The union remains 12."],
  ],
  "chart-choices":[
    ["cooling","Did the room recover?","The logger recorded 4°C at minute 6, 9°C at minute 11 and 7°C at minute 16."+model("chart-choices",1)+"A pupil says the room cooled overall because the last segment slopes down. Find the change from first to last and the mean change per minute.",
      [["Overall change (°C)",3],["Rate (°C per min)","3/10"]],"Compare the first and last readings over the full time interval.","The final reading is 3°C higher. Ten minutes elapsed, giving 0.3°C per minute."],
  ],
  "compare-and-question":[
    ["headline","A dramatic headline","A poster claims the score doubled."+model("compare-and-question",5)+"The axis starts at 43. By how many points did the score rise? What would the second score have to be for the headline to be true?",
      [["Increase",3],["Required score",92]],"Read the scores, then compare them with the heights of the coloured bars.","The rise from 46 to 49 is only 3. Twice 46 is 92. The shortened axis makes the bar heights look like 3 and 6."],
  ],
  "checkpoint-no-calculator":[
    ["paper","Without a calculator","A theatre sells three fifths of its seats. Then half the remaining seats are sold. There are 36 empty seats. Find the total capacity and the number sold in the second sale. Draw a bar to justify your answer.",
      [["Seats",180],["Second sale",36]],"Split a bar into five equal parts.","After the first sale two fifths remain. One fifth is sold later and one fifth stays empty. Five lots of 36 give 180."],
  ],
  "checkpoint-calculator":[
    ["meter","A price per kilometre","A taxi charges £2.80 plus £1.35 per kilometre. A second taxi charges £5 plus £1.10 per kilometre. Both charge for the exact distance. Find the break-even distance and how much the cheaper taxi saves on 14 km.",
      [["Distance (km)",8.8],["Saving (£)",1.3]],"Compare the extra starting cost with the difference per kilometre.","The second taxi recovers £2.20 at £0.25 per kilometre. At 14 km the prices are £21.70 and £20.40."],
  ],
  "test-a-claim":[
    ["weight","Averages of averages","A teacher averages the two group means and gets 7."+records(["Group","Size","Mean score"],["A",6,4],["B",18,10])+"Find the actual class mean. How many extra pupils scoring 4 would make the overall mean exactly 7?",
      [["Class mean",8.5],["Extra pupils",12]],"Recover each group total. When would both means have equal weight?","The groups scored 24 and 180 points. Dividing 204 by 24 gives 8.5. Adding 12 scores of 4 balances the group sizes."],
    ["proof","Always, sometimes or never?","A pupil says the square of every odd positive integer leaves remainder 1 on division by 8. Test 7 and 9. Which argument proves the claim for every odd positive integer?",
      [["Remainder for 7",1],["Remainder for 9",1],["Proof","C","Two examples agree","Every odd square is odd","Write the square as \\(4n(n+1)+1\\). One of n and n + 1 is even."]],
      "Express an odd number as twice a whole number plus one.","The square of \\(2n+1\\) is \\(4n(n+1)+1\\). Consecutive numbers include an even number, so the first part is a multiple of 8."],
  ],
};

function toCheck([name,title,question,entries,hint,reason]:Challenge):AuthoredCheck{
  return {
    id:"s9-transfer-"+name,kind:"check",workspace:{kind:"form"},title,
    prompt:"<p>"+question+"</p>",hint:"<p>"+hint+"</p>",solution:"<p>"+reason+"</p>",
    fields:entries.map(([label,value,...options],j)=>({
      key:"part"+(j+1),label,expected:String(value),
      ...(options.length?{type:"choice",options:Object.fromEntries(options.map((option,k)=>[String.fromCharCode(65+k),option]))}
        :String(value).includes("x")?{type:"polynomial",variables:["x"]}
        :{type:"number",answer_requirement:{kind:"exact-value" as const}}),
    })),
  };
}

export function stage9Lesson(id:string,version:string|undefined,lesson:AuthoredLesson):AuthoredLesson{
  const view=stage9View(id);
  if(!view||view.version!==version)return lesson;
  const blocks=tasks[id.slice(14)].map(toCheck);
  return {
    ...lesson,updatedOn:"2026-12-12",
    examples:lesson.examples.map((example,i)=>{
      const final=view.solutions[i];
      return {...example,question:view.examples[i],solution:final?
        example.solution.map((step,j)=>j===example.solution.length-1?step+final:step):example.solution};
    }),
    sections:[...lesson.sections.filter(s=>s.id!=="checkpoint-written-practice"),{
      id:"s9-transfer",label:"Try a different problem",title:"Can you justify your answer?",
      level:"core",requirementStatus:"optional",minutes:blocks.length*3,
      intro:"<p>Choose a challenge. Try it on paper. The check marks your entries. Explain your reasoning to a partner or teacher.</p>",
      blocks,studyLinks:[{title:"Continue to practice",href:"#practice"}],
    },...lesson.sections.filter(s=>s.id==="checkpoint-written-practice")],
  };
}
