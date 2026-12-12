import type { AuthoredCheck, AuthoredLesson } from "./authored-study";
import finish from "../../content/original/0862/stage8-finish.json";

type Entry = [label:string, value:string|number, ...options:string[]];
type Activity = [name:string, title:string, problem:string, entries:Entry[], hint:string, explanation:string];

// Use the same labelled givens for a different investigation, never a solution image.
function source(lesson:string, example:number){
  const key = ("lower-0862-s8-"+lesson) as keyof typeof finish.examples;
  const img = finish.examples[key][example-1]?.match(/<img [^>]+>/)?.[0];
  if(!img) throw Error("Missing Stage 8 source figure for "+lesson+" "+example);
  return "</p><p>"+img+"</p><p>";
}
function table(head:(string|number)[],rows:(string|number)[][]){
  return "</p><table><thead><tr>"+head.map(h=>'<th scope="col">'+h+"</th>").join("")+
    "</tr></thead><tbody>"+rows.map(row=>"<tr>"+row.map(cell=>"<td>"+cell+"</td>").join("")+"</tr>").join("")+"</tbody></table><p>";
}

const tasks:Record<string,Activity[]>={
  expressions:[
    ["museum","A museum pass","A group buys one £8 pass. Each person also pays £3 for a workshop. Write a rule in x for the bill for x people. Someone suggests \\(x(8+3)\\). For what positive group size would that mistake go unnoticed?",
      [["Bill in pounds","3x+8"],["Group size",1]],"How often is the pass bought?",
      "The pass costs £8 once, so the bill is \\(8+3x\\). For one person both rules give £11. For two they give £14 and £22."],
    ["pieces","Same letters, different pieces",
      "A square has side x cm. A strip measures x cm by 1 cm.</p>"+finish.models.pieces+
      "<p>You have five squares and eight strips. Give away two squares and three strips. Find the area left in terms of x, then test it at x = 2.",
      [["Area in cm²","3x^2+5x"],["Area for x = 2 (cm²)",22]],
      "Sort the pieces by shape before combining their areas.",
      "Three squares contribute \\(3x^2\\). Five strips contribute \\(5x\\). At 2 cm each square has area 4 cm² and each strip has area 2 cm²."],
    ["repair","What did the expansion miss?",
      "Jia writes \\(3x(2x-5)=6x^2-5\\). Which part of the right side needs fixing? Write the corrected expansion. Find a non-zero whole number that disproves Jia’s claim and explain your test.",
      [["Incorrect part","B","First term","Second term","Both terms"],["Correct expression","6x^2-15x"]],
      "Check which terms have been multiplied by the outside factor.",
      "The second product is \\(-15x\\). For example at x = 1 the left side gives −9 and Jia’s right side gives 1. A single mismatch disproves the claim."],
    ["pack","Which factorisation is finished?",
      "Three pupils rewrite \\(12x^2+18x\\). Each expression has the same value for every x. Choose the fully factorised one and explain what is still shared inside each other pair of brackets.",
      [["Fully factorised","C","\\(3x(4x+6)\\)","\\(6(2x^2+3x)\\)","\\(6x(2x+3)\\)"]],
      "Look for both a numerical factor and a letter common to the terms.",
      "The first pair still shares 2 and the second shares x. In the third pair, 2x and 3 have no common factor other than 1."],
    ["box","Recover the missing expression",
      "A multiplier turns the missing expression into \\(8x^3-12x^2\\). The multiplier is \\(4x\\). Find the expression that works for every x. Check by expanding.",
      [["Inside the brackets","2x^2-3x"]],"Look for the two products separately.",
      "\\(4x(2x^2-3x)=8x^3-12x^2\\). Expanding also checks the identity when x is zero."],
  ],
  "equations-intervals":[
    ["lockers","Two locker plans",
      "Choose a plan for a whole number of days. Each fee is paid only once."+
      table(["Plan","Fee (£)","Each day (£)"],[["Sun",14,2],["Moon",2,5]])+
      "When do the plans cost the same? Which plan costs less for a whole week? Explain why the cheaper plan changes.",
      [["Days at equal cost",4],["Lower cost for 7 days","A","Sun","Moon"],["Saving for 7 days (£)",9]],
      "Build one expression for each plan. The daily rates differ by £3.",
      "Sun starts £12 higher but saves £3 each day. Both cost £22 at four days. At seven days compare £28 with £37."],
    ["parcel","Will both parcels fit?",
      "A lift accepts a total mass up to and including 40 kg. A trolley weighs 7 kg. It carries two identical boxes of mass x kg each. Write the inequality. Find the largest possible mass per box, then the largest whole number of kilograms per box.",
      [["Rule","B","\\(2(x+7)\\le40\\)","\\(2x+7\\le40\\)","\\(2x+7<40\\)"],["Limit per box (kg)",16.5],["Whole kilograms",16]],
      "Count the trolley only once. Is a total of exactly 40 kg allowed?",
      "After removing 7 kg the two boxes share at most 33 kg. At 16.5 kg each the total is exactly 40 kg. At 17 kg each it exceeds the limit."],
    ["reverse","Run the recipe backwards",
      "One jar holds \\((x+6)/4\\) grams of spice. Another holds \\(x-3\\) grams. Their masses match. Find x and the mass of one jar. Check both rules independently.",
      [["Value of x",6],["Mass per jar (g)",3]],
      "Multiply the mass of each jar by four. Keep the second expression together.",
      "\\(x+6=4x-12\\), so \\(3x=18\\). Both rules give 3 g when x = 6."],
    ["speed","Recover the input",
      "The time for a relay in seconds is \\(T=4r+6\\). Here r is the time for one equal leg. Select the rule for r. What time per leg gives a total of 57 seconds?",
      [["Inverse rule","A","\\((T-6)/4\\)","\\(T/4-6\\)","\\(4(T-6)\\)"],["Time per leg (s)",12.75]],
      "The 6 seconds belong to the whole relay.",
      "Subtract the 6 seconds before sharing 51 seconds equally. Four lots of 12.75 plus 6 restore the total."],
    ["boundary","A dot in the wrong place",
      "Leo drew this number line for \\(-3\\lt x\\le 2\\).</p>"+finish.models.boundary+
      "<p>Which dots must change? List and count the allowed integers on paper. Give an example of a non-integer in the interval.",
      [["Change","C","Left only","Right only","Both dots"],["Number of integers",5]],
      "Test the endpoints in the inequality itself.",
      "Exclude −3 and include 2. The integers are −2, −1, 0, 1 and 2. For example, −2.5 is also inside."],
  ],
  "test-a-pattern":[
    ["rivals","One match is not proof",
      "Two tile rules are \\(4n+3\\) and \\(3n+5\\). Both give 11 tiles in row 2. Test row 3. A pupil says that matching once proves the patterns identical. Explain the flaw.",
      [["First rule at 3",15],["Second rule at 3",14]],
      "Compare how many tiles each rule adds per row.",
      "One rule adds four per row and the other adds three. Row 3 alone disproves the claim."],
    ["gate","A gap in the fence",
      "A farmer uses 22 m of fence and a 2 m gate for a rectangular pen. There are no gaps. Draw two possible pens, one 4 m wide and the other 6 m wide. Compare their areas. Does the same boundary length force the same area?",
      [["Area at width 4 m (m²)",32],["Area at width 6 m (m²)",36]],
      "Include the gate when you find the whole boundary.",
      "Each width and length together give 12 m. The pens are 4 by 8 and 6 by 6. Their areas differ even though the perimeters agree."],
    ["price","Return to the old price",
      "A price rises from £60 to £75. A shopkeeper says that lowering the new price by the same percentage will restore £60. Find the percentage rise and the percentage cut actually needed. Explain the two different bases.",
      [["Increase (%)",25],["Required cut (%)",20]],
      "The same £15 change is measured against two different prices.",
      "The rise is 15 out of 60. The cut is 15 out of 75. Cutting £75 by 25% would give £56.25."],
    ["rule","Can the robot make it?",
      "Each badge needs a positive whole number of batches of four dots and one extra dot. Can the robot make a 33-dot badge? A 35-dot badge? Give a rule that decides without drawing every badge.",
      [["Possible","B","Both","33 only","35 only","Neither"],["Batches for the possible badge",8]],
      "Remove the single dot before checking complete batches.",
      "Subtract one. The result must be a positive multiple of four. This works for 32 but fails for 34."],
    ["parity","Repair an always statement",
      "Sam says the sum of two different odd numbers is always a multiple of four. Choose a pair that disproves the claim. Write a true replacement using the word even and justify it using pairs.",
      [["Counterexample","C","1 and 3","3 and 5","3 and 7"]],
      "A counterexample must meet the conditions and break the conclusion.",
      "3 and 7 are different and odd, but 10 is not a multiple of four. Two spare units make another pair, so the sum is always even."],
  ],

  "polygons-circles":[
    ["badge","A sign with a missing mark",
      "A regular sign has 21 sides. A sensor records one click whenever the next vertex reaches the top."+source("polygons-circles",3)+
      "Start with a vertex at the top. After seven clicks, how far has the sign turned? Would a half turn put a vertex at the top?",
      [["Angle turned (°)",120],["Half turn","B","Yes","No"]],"Compare seven steps with the total number in one turn.",
      "Seven steps make one third of a turn. A half turn would take 10.5 steps and would put an edge at the top."],
    ["cover","How much trim?",
      "A circular cover needs a strip along its entire edge."+source("polygons-circles",6)+
      "A roll holds 130 m. Is one roll enough? Use π ≈ 3.14. Find the extra length needed, or the length left over.",
      [["One roll","B","Enough","Too short"],["Difference (m)",1.88]],
      "Is the labelled length a radius or a diameter?",
      "The diameter is 42 m. The edge measures about 131.88 m, so another 1.88 m is needed."],
  ],
  "area-distance":[
    ["lean","A tempting shortcut",
      "A pupil multiplies the base by 5 to find the area."+source("area-distance",1)+
      "Explain the mistake. By how many square centimetres is the estimate too large? Which length would you use for the perimeter instead of the height?",
      [["Excess area (cm²)",16],["Length to pair with the base (cm)",5]],
      "Which line meets the base at a right angle?",
      "The actual area is 8 times 3. The incorrect area is 40 cm². The sloping 5 cm edge belongs to the boundary."],
    ["garden","Two flower beds",
      "Make a second copy of this trapezium. Turn it halfway and join the copies along matching sloping sides."+source("area-distance",3)+
      "What is the base of the new parallelogram? How many square metres would cover both beds?",
      [["Base (m)",16],["Area of both (m²)",80]],"Combine one long edge and one short edge.",
      "The base is 7 + 9 = 16 m. The height remains 5 m, so the area of both beds is 80 m²."],
  ],
  solids:[
    ["slice","One cut through a prism",
      "Cut the prism halfway along its 8 cm length, parallel to its triangular ends."+source("solids",3)+
      "What is the volume of each piece? How much extra surface is exposed across both pieces?",
      [["Each volume (cm³)",24],["New surface (cm²)",12]],"How many new triangular faces appear?",
      "Each end has area 6 cm². Each piece is 4 cm long. The two new faces together add 12 cm²."],
    ["lid","One face stays open",
      "The box stands on its 9 cm by 2 cm base."+source("solids",5)+
      "Draw a net without the lid. Find the area of card needed with no overlap and the capacity of the box.",
      [["Card (cm²)",84],["Capacity (cm³)",54]],"Keep the base, two long sides and two short sides.",
      "The base uses 18 cm². The four sides use 54 + 12 cm². The capacity is 18 times 3 cubic centimetres."],
  ],
  "angles-bearings":[
    ["walk","A wrong return direction",
      "From M the gate is 45° east of north."+source("angles-bearings",5)+
      "A walker gives 315° as the return bearing. Draw north at the gate. In which quadrant is M, and what is the correct return bearing?",
      [["Quadrant","B","North-west","South-west","South-east"],["Bearing (°)",225]],
      "A return journey reverses the direction along the same path.",
      "The outward direction is 045°. A half turn gives 225°, towards the south-west. The suggested 315° points north-west."],
    ["outside","Read the extension",
      "A pupil marks 95° on the exterior arc."+source("angles-bearings",3)+
      "Which angle at C is actually 95°? Correct the marked value and check using the straight line.",
      [["95° belongs","A","Inside","Outside"],["Exterior (°)",85]],
      "The three interior angles add to 180°.","The two remote angles total 85°. The interior angle is 95° and its neighbour is 85°."],
  ],
  "constructions-midpoints":[
    ["beyond","Continue the same move",
      "P (−5, −2) and Q (7, 6) are joined. Extend PQ beyond Q until Q is the midpoint of PR."+source("constructions-midpoints",1)+
      "Read the given coordinates. Find R without measuring on screen. Check using the midpoint of P and R.",
      [["x of R",19],["y of R",14]],"Repeat the move from P to Q once more.",
      "From (−5, −2) to (7, 6) the change is (12, 8). Repeating gives (19, 14). The averages recover (7, 6)."],
    ["compass","How many triangles?",
      "Use a ruler and compasses on paper. AB is 13 cm. Set one radius to 7 cm and the other to 10 cm."+source("constructions-midpoints",3)+
      "Count both sides of AB. How many positions for C are possible? What if the second radius is reduced to 5 cm?",
      [["Positions with 10 cm",2],["Positions with 5 cm",0]],"Compare the sum of the radii with AB.",
      "The first circles cross above and below AB. With radii 7 cm and 5 cm they cannot meet because 12 cm is less than 13 cm."],
  ],
  "translations-reflections":[
    ["undo","The robot moved backwards",
      "The robot finishes at A (−5, −6)."+source("translations-reflections",1)+
      "Its last command was two units right and three down. Find where it started. Explain why one axis alone cannot undo the command.",
      [["Start x",-7],["Start y",-3]],"Read A first. Undo the two changes separately.",
      "Move left two and up three from (−5, −6). Applying the original command to (−7, −3) returns to A."],
    ["mirror","A point that stays still",
      "Reflecting A (−6, −6) in a vertical line gives A′ (12, −6)."+source("translations-reflections",5)+
      "Find the x-coordinate of every fixed point. A new point B has coordinates (5, 2). Find the x-coordinate of its image.",
      [["Fixed x",3],["Image x",1]],"Find the midpoint of the horizontal segment between A and A′.",
      "The mirror is x = 3. B is two units to its right, so the image is at (1, 2)."],
  ],
  "rotations-enlargements":[
    ["centre","The wrong centre",
      "An enlargement with centre C (−1, 2) takes P (7, 6) to P′ (15, 10)."+source("rotations-enlargements",5)+
      "Tomas divides the x-coordinates of P′ and P to get the scale factor. Explain why this fails. Find the factor and the image of (−1, 5).",
      [["Scale factor",2],["Image y",8]],"Measure displacements from C, not from the origin.",
      "From C the displacements are (8, 4) and (16, 8). Double the 3 units above C to get (−1, 8)."],
    ["reverse-turn","Undo the turn",
      "Triangle ABC maps to A′B′C′."+'</p><p><img src="/assets/study/0862/stage-8/curriculum-recover-rotation.svg" width="330" height="330" alt="ABC has vertices (3,1), (5,1), (3,2). The image has vertices (1,3), (1,5), (0,3)."></p><p>'+
      "Trace the image back to the original. Give the shortest turn and the coordinates of its centre.",
      [["Turn","B","90° anticlockwise","90° clockwise","180°"],["Centre x",1],["Centre y",1]],
      "Compare a horizontal side with its vertical image. Use the perpendicular bisectors of two matching pairs.",
      "A is two units right of (1, 1). A′ is two above it. Turning the image 90° clockwise about (1, 1) restores the original."],
  ],

  "place-value-rounding":[
    ["timer","Two clocks disagree",
      "A timing screen shows 4.6 s to the nearest tenth. Which reading could it hide? Use the usual rule of rounding a 5 up. Explain why the upper boundary is excluded.",
      [["Possible reading","B","4.54 s","4.55 s","4.65 s"]],
      "Find the two halfway values on either side of 4.6.",
      "The readings run from 4.55 inclusive up to 4.65 exclusive. The latter rounds to 4.7."],
  ],
  "integer-calculations":[
    ["sign","A misplaced minus",
      "A pupil says \\(-3^2\\) and \\((-3)^2\\) must match because both contain the same digits. Write each value, then add brackets to \\(-2^4\\) to make the result positive.",
      [["First value",-9],["Second value",9],["Positive result",16]],"Underline exactly what is being raised to the power.",
      "In the first expression the minus is outside the power. In the second, two negative factors give a positive product. \\((-2)^4=16\\)."],
  ],
  "factors-multiples":[
    ["code","Crack a two-digit code",
      "The code is a two-digit multiple of both 6 and 8. Its digits add to 12. List the candidates and show that only one fits.",
      [["Code",48]],"Start at the least common multiple. Stop before 100.",
      "The possibilities are 24, 48, 72 and 96. Only 48 has digit sum 12."],
  ],
  "fraction-calculations":[
    ["tape","The part that remains",
      "A maker uses one third of a roll, then half of what is left. The last 8 m are untouched. Draw a strip and find the original length. Why would adding one third and one half give the wrong model?",
      [["Original length (m)",24]],"The two halves of the remainder are equal.",
      "The 8 m left is half of 16 m. That 16 m is two thirds of the original, so the full roll had length 24 m."],
  ],
  "decimals-percentages":[
    ["ticket","Pick the better voucher",
      "One voucher saves £6. The other saves 15% of the ticket price. Only one can be used. At what price are they equal? Which saves more on a £48 ticket?",
      [["Equal savings at (£)",40],["Better for £48","B","£6 off","15% off"],["Extra saving (£)",1.2]],
      "Look for a price whose 15% is £6.",
      "At £40 both save £6. At £48 the percentage saves £7.20, which is £1.20 more."],
  ],
  "ratio-proportion":[
    ["paint","Keep the shade",
      "A paint mix needs blue and white in the ratio 3 to 5 by mass. The pot contains 0.45 kg of blue and 600 g of white. Only white paint can be added. Find the amount needed and the new total.",
      [["White to add (g)",150],["New total (kg)",1.2]],"Change to a common unit. The blue mass represents three parts.",
      "One part weighs 150 g. Five parts of white weigh 750 g, so add 150 g. The total is 1200 g."],
  ],
  "probability-models":[
    ["fair","Two sums, one prize",
      "Spin two independent fair spinners. Each has four equal sectors labelled 1, 2, 3 and 4. A wins if the sum is 4. B wins if the sum is 5. Other sums give no prize. Make an outcome table. Are the chances equal?",
      [["More likely","B","A","B","They tie"],["Chance of no prize","9/16"]],
      "Keep the two spinners in order. Count each of the sixteen cells once.",
      "Three cells give 4 and four cells give 5. Nine cells give no prize."],
  ],
  sequences:[
    ["seats","Is there room for 80?",
      "The first three rows of a theatre have 11, 15 and 19 seats. The same increase continues. Find a rule for row n, starting at 1. Does any row contain exactly 80 seats? Find the first row with more than 80.",
      [["Exactly 80","B","Yes","No"],["First row above 80",19]],
      "Check what is left after subtracting four times the row number.",
      "The rule is \\(4n+7\\). The counts are always odd. Row 18 has 79 seats and row 19 has 83."],
  ],
  "linear-functions":[
    ["fault","Find the faulty reading",
      "One output was copied incorrectly. The correct outputs follow a straight-line rule."+
      table(["Input","−1","0","1","2"],[["Output",1,4,8,10]])+
      "Find the input with the error. Replace its output and write the corrected rule in x.",
      [["Input",1],["Correct output",7],["Rule","3x+4"]],"Compare the changes between successive outputs.",
      "The line through (−1, 1), (0, 4) and (2, 10) adds three per step. The missing value is 7."],
  ],
  "straight-lines":[
    ["chasers","Will they meet?",
      "Two carts start at the same time on one straight track. A starts 10 m ahead and moves at 2 m/s. B starts at zero and moves at 4 m/s in the same direction. Sketch both position graphs on the same axes. Find their meeting point. Would they meet if B also moved at 2 m/s?",
      [["Time (s)",5],["Position from zero (m)",20],["At equal speeds","B","Yes","No"]],
      "How quickly does the gap close?",
      "B gains 2 m each second and closes the gap in 5 seconds. At equal speeds the lines are parallel."],
  ],
  sampling:[
    ["voices","Who was left out?",
      "A school wants to know whether to start breakfast earlier. A survey of 120 early arrivals finds strong support. Which change best improves the sample? Identify one group left out and explain why asking more early arrivals may keep the bias.",
      [["Next survey","C","Ask 240 early arrivals","Ask only breakfast club members","Choose random pupils from every year group"]],
      "Could the arrival time affect the answer?",
      "Include pupils arriving later as well. More observations from one selected group do not remove the selection problem."],
  ],
  "tables-charts":[
    ["sector","A missing category",
      "A pie chart represents 60 pupils. Music takes 144° and sport takes 126°. Everyone chose exactly one of music, sport and art. Sketch the missing sector and find the number who chose art.",
      [["Art angle (°)",90],["Pupils choosing art",15]],"How many degrees represent one pupil?",
      "The two known sectors total 270°. The remaining quarter of a turn represents one quarter of 60 pupils."],
  ],
  "data-graphs":[
    ["trend","Can a graph prove a cause?",
      "Plot these pairs. Each column after the label is one pupil."+
      table(["Practice (min)",5,10,15,20],[[ "Score",6,8,7,10]])+
      "A coach says every extra five minutes guarantees a higher score. Which two adjacent practice times contradict this? Explain what the overall pattern can and cannot show.",
      [["Earlier time (min)",10],["Later time (min)",15]],
      "Look for a higher practice time with a lower score.",
      "The score falls from 8 to 7 between 10 and 15 minutes. A general upward association does not prove that practice alone caused each score."],
  ],
  "compare-data":[
    ["reliable","Two delivery teams",
      "Times in minutes are shown below. Predict which team is more consistent."+
      table(["Team","Mon","Tue","Wed","Thu","Fri"],[["A",11,12,13,14,15],["B",8,11,13,15,18]])+
      "Check the prediction using the ranges. Could a comparison of medians alone settle it?",
      [["More consistent","A","A","B","Same spread"],["Difference in ranges (min)",6]],
      "Order the readings and compare the ends separately from the middle.",
      "Both medians are 13. The ranges are 4 and 10, so team A varies less in this sample."],
  ],
};

export function stage8Version(lesson:string){
  if(["expressions","equations-intervals","test-a-pattern"].includes(lesson))return "1.1.0";
  if(["fraction-calculations","decimals-percentages","ratio-proportion","sequences","linear-functions","straight-lines"].includes(lesson))return "1.2.1";
  return "1.1.1";
}

function toCheck([name,title,problem,entries,hint,explanation]:Activity):AuthoredCheck{
  return {
    kind:"check",id:"s8-transfer-"+name,title,workspace:{kind:"form"},
    prompt:"<p>"+problem+"</p>",hint:"<p>"+hint+"</p>",solution:"<p>"+explanation+"</p>",
    fields:entries.map(([label,value,...options],i)=>({
      key:"part"+(i+1),label,expected:String(value),
      ...(options.length?{type:"choice",options:Object.fromEntries(options.map((text,j)=>[String.fromCharCode(65+j),text]))}
        :String(value).includes("x")?{type:"polynomial",variables:["x"]}
        :{type:"number",answer_requirement:{kind:"exact-value" as const}}),
    })),
  };
}
export function stage8Extension(id:string,version?:string):AuthoredLesson["sections"][number]|undefined{
  if(!id.startsWith("lower-0862-s8-"))return;
  const key=id.slice(14);
  if(!Object.hasOwn(tasks,key)||version!==stage8Version(key))return;
  const blocks=tasks[key].map(toCheck);
  return {
    id:"s8-transfer",label:"Try a different problem",title:"Can you choose a method?",
    level:"core",requirementStatus:"optional",minutes:blocks.length*3,
    intro:"<p>Choose a challenge. Try it on paper before opening a hint. The check covers your entries. Explain your reasoning to a partner or teacher.</p>",
    blocks,studyLinks:[{title:"Continue to practice",href:"#practice"}],
  };
}
