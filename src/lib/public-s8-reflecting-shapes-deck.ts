import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-translations-reflections";

const fold="s8MirrorGap",guess="s8GuessMirror",set="s8FourImages";
const point=(x:number,y:number)=>"("+x+", "+y+")";
const label=(i:number,k:number)=>["x="+k,"y="+k,"y=x","y=-x"][i];
function image(title:string,x:number,y:number,i:number,k:number,a:number,b:number){
  const gap=k-(i?y:x);
  const method=i<2?"The signed step to the mirror is ~"+gap+"~. Repeat that step on the other side, keeping the "+(i?"x":"y")+" coordinate fixed.":
    i===2?"The line ~y=x~ interchanges horizontal and vertical positions. Swap the coordinates.":"Swap the coordinates and change both signs. The midpoint of the join lies on ~y=-x~.";
  ask(title,"Reflect ~P"+point(x,y)+"~ in ~"+label(i,k)+"~. Give the image coordinates, x then y.",fold,[x,y,i,k,0,0],[a,b],
    "Start at P. Reach the mirror by the shortest route and continue the same distance beyond it.",
    method,"The image is ~P'"+point(a,b)+"~. The midpoint of the join is ~"+point((x+a)/2,(y+b)/2)+"~.","ordered");
}
section("Choose the perpendicular",reader,7,[1,3,5,8],
  "A reflection places each image the same perpendicular distance from the mirror as the original point. A point on the mirror stays fixed. A vertical mirror changes the horizontal coordinate and a horizontal mirror changes the vertical one.",
  ["Reflect in a vertical line","From ~(2,3)~ move three units right to ~x=5~ and three more to the image ~(8,3)~. The join is horizontal. Its midpoint ~(5,3)~ is on the mirror."]);
ask("Which way to travel?","A point lies above a horizontal mirror. Which direction gives the shortest route from the point to the mirror?",fold,[3,5,1,2,0,0],"Vertically down",
  "The shortest segment meets the mirror at a right angle.","A horizontal line is perpendicular to a vertical line.","The mirror is below the point, so move down.",["Vertically down","Horizontally left","Diagonally down"]);
image("Across the vertical axis",4,3,0,0,-4,3);
image("Across the horizontal axis",-2,6,1,0,-2,-6);
image("A mirror to the right",1,4,0,3,5,4);
image("Start beyond the mirror",7,-2,0,2,-3,-2);
image("Below the original",-4,3,1,-1,-4,-5);
image("A negative line value",-8,5,0,-3,2,5);
image("A fixed point on the line",-3,4,1,4,-3,4);
image("Use a half-unit",2.5,4,0,1,-.5,4);

section("Reflect the whole shape",reader,7,[10,12,14,16],
  "Label vertices around the original. Reflect each one in the same line. Join corresponding vertices in the same sequence and check the side lengths. A reflection reverses orientation.",
  ["A side on a mirror","If two corners lie on the line ~x=1~, both stay fixed. The joining side remains in place while the rest of the shape crosses to the other side."]);
const tri="Triangle ABC has A(−1, 1), B(3, 1), C(−1, 3). ";
function corner(i:number,x:number,y:number,a:number,b:number,line:number,k:number){
  const l="ABC"[i];
  ask("Triangle · "+l+" in "+label(line,k),tri+"Reflect it in ~"+label(line,k)+"~. Enter the image of "+l+", x then y.",fold,[-1,1,line,k,1,0],[a,b],
    "Locate "+l+" and mark a perpendicular to the mirror.",
    "The mirror cuts the join at ~"+point((a+x)/2,(b+y)/2)+"~. Continue the same distance.",
    "The image of ~"+l+point(x,y)+"~ is ~"+l+"'"+point(a,b)+"~.","ordered");
}
corner(0,-1,1,7,1,0,3);
corner(1,3,1,3,1,0,3);
corner(2,-1,3,7,3,0,3);
corner(0,-1,1,-1,-5,1,-2);
corner(1,3,1,3,-5,1,-2);
corner(2,-1,3,-1,-7,1,-2);
ask("Count fixed corners",tri+"How many vertices stay in their original positions when reflected in ~x=-1~?",fold,[-1,1,0,-1,1,1],2,
  "Check each vertex against the mirror equation.","Both A and C have x coordinate −1.","B has x coordinate 3, so only two vertices stay fixed.");
ask("Compare areas",tri+"Reflect it in ~y=4~. What is the area of the image in square units?",fold,[-1,1,1,4,1,1],4,
  "The perpendicular side lengths are unchanged.","AB has length 4 and AC has length 2.","The area stays ~4\\times2/2=4~.");

section("Measure to the mirror",reader,9,[18,20,22,25,27],
  "For a moving point the distance to its image is twice the perpendicular distance to the mirror. Use the midpoint of a pair to locate the crossing. A line passing through the crossing must also be perpendicular to the join.",
  ["Distance or whole gap?","A point at ~(6,1)~ reflected in ~x=2~ travels four units to the mirror and four more to its image. The total gap is 8 units."]);
ask("One side of the fold","P(−3, 4) is reflected in ~x=5~. Give the perpendicular distance to the mirror and the total distance to the image.",fold,[-3,4,0,5,0,1],[8,16],
  "The first gap is the difference of x coordinates.","From −3 to 5 is eight units.","The two equal parts give a total of 16 units.","ordered");
ask("A vertical gap","A point and its reflection in ~y=-3~ are 14 units apart. The original is above the mirror. What is its y coordinate?",fold,[1,4,1,-3,0,1],4,
  "Take half the given gap.","The original is seven units above −3.","Its y coordinate is ~-3+7=4~.");
ask("Two candidates","A point is 4 units from ~x=-1~. Which two x coordinates are possible? Enter the smaller first.",fold,[-5,2,0,-1,0,0],[-5,3],
  "The point may lie on either side.","Subtract four from −1 for the left side. Add four for the right side.","The possible values are −5 and 3.","ordered");
ask("A misplaced image","A pupil reflects (2, 5) in ~y=1~ and gets (2, −5). Give the corrected image coordinates.",fold,[2,5,1,1,0,0],[2,-3],
  "The mirror is one unit above the horizontal axis.","The point is four units above the mirror.","Four units below 1 is −3. Keep x equal to 2.","ordered");
ask("Find the foot","The point (2, 6) is reflected in ~y=x~. Find the point where the join to its image meets the mirror.",fold,[2,6,2,0,0,1],[4,4],
  "The image is obtained by swapping the coordinates.","The join runs from (2, 6) to (6, 2).","Its midpoint is (4, 4), on the diagonal.","ordered");
ask("Test the direction","A mirror has equation ~y=x~. Which movement from (2, 6) reaches it perpendicularly?",fold,[2,6,2,0,0,1],"2 right and 2 down",
  "A rising diagonal has a falling perpendicular.","Moving right and down by the same amount brings the coordinates together.","Two right and two down gives (4, 4).",["4 right","2 right and 2 down","2 left and 2 down"]);
image("Complete the diagonal crossing",2,6,2,0,6,2);
ask("A point on the diagonal","Which point stays fixed in the mirror ~y=x~?",fold,[-3,-3,2,0,0,1],"(-3, -3)",
  "A fixed point lies on the mirror.","The two coordinates must be equal.","Only (−3, −3) meets this condition.",["(-3, 3)","(-3, -3)","(3, 0)"]);
image("An axis point reflected",0,7,2,0,7,0);
image("Across the origin's diagonal",-5,1,2,0,1,-5);

section("Follow a diagonal through a shape",reader,6,[28,30,32,34],
  "Draw the mirror through points with equal coordinates. A join from a point to its image falls one square for each square it travels right. The halfway point has equal coordinates.",
  ["A sloping edge","Reflect (2, 1) and (6, 1) in ~y=x~. They become (1, 2) and (1, 6). A horizontal edge has become vertical and kept its length of four."]);
corner(0,-1,1,1,-1,2,0);
corner(1,3,1,1,3,2,0);
corner(2,-1,3,3,-1,2,0);
ask("Direction of the image side",tri+"After reflection in ~y=x~, which line contains A′B′?",fold,[-1,1,2,0,1,1],"x = 1",
  "The endpoints originally shared y coordinate 1.","A′ and B′ become (1, −1) and (1, 3).","Their vertical line has equation ~x=1~.",["x = 1","y = 1","x = −1"]);
ask("Length along the image",tri+"Reflect in ~y=x~. Give the lengths A′B′ and A′C′ in order.",fold,[-1,1,2,0,1,1],[4,2],
  "A reflection preserves distance.","AB spans four units horizontally and AC spans two vertically.","These become four vertically and two horizontally.","ordered");
ask("A midpoint check","P(−2, 6) reflects to (6, −2). Give the midpoint of the two points.",guess,[-2,6,6,-2,1],[2,2],
  "Average x and y separately.","The x mean is ~(-2+6)/2=2~.","The same sum gives y equal to 2.","ordered");
ask("Does the check suffice?","A point P(1, 2) is paired with (5, 4). Their midpoint (3, 3) lies on ~y=x~. Is this a reflection in that line?",guess,[1,2,5,4,1],"No, the join is not perpendicular",
  "Test the direction as well as the midpoint.","The join moves four right and two up. A perpendicular to the rising diagonal must fall.","The reflected point should be (2, 1). The midpoint test alone is insufficient.",["Yes, the midpoint lies on it","No, the join is not perpendicular","Yes, the join is short"]);

section("Compare the two diagonal rules",reader,9,[35,37,39,42,46,50],
  "For reflection in ~y=x~, swap the two coordinates. For reflection in ~y=-x~, swap them and reverse both signs. Use a fixed point on each diagonal to check which rule you have used.",
  ["One starting point, two images","From ~(3,-5)~, reflection in ~y=x~ gives ~(-5,3)~. Reflection in ~y=-x~ gives ~(5,-3)~. In the second case the join has midpoint ~(4,-4)~."]);
image("Rising mirror, two negatives",-8,-3,2,0,-3,-8);
image("Falling mirror, two negatives",-8,-3,3,0,3,8);
image("Falling mirror, mixed signs",2,-7,3,0,7,-2);
image("Falling mirror, a fixed point",-4,4,3,0,-4,4);
image("Move a point on the y-axis",0,-6,3,0,6,0);
image("A fractional corner",-1.5,3,3,0,-3,1.5);
image("Positive pair across a falling line",5,8,3,0,-8,-5);
ask("Check a diagonal shortcut","A pupil uses (−x, −y) for a reflection in ~y=-x~. What is the correct image of (3, 6)?",fold,[3,6,3,0,0,0],[-6,-3],
  "Swap the coordinates as well as changing signs.","Swapping gives (6, 3).","Negating both gives (−6, −3). The pupil's rule would give a half-turn.","ordered");
ask("Find the missing value","The reflection of ~(p,-3)~ in ~y=-x~ is ~(3,8)~. Find p.",fold,[-8,-3,3,0,0,1],-8,
  "The new y coordinate is the negative of the old x coordinate.","The image gives ~-p=8~.","Hence ~p=-8~.");
corner(0,-1,1,-1,1,3,0);
corner(1,3,1,-1,-3,3,0);
corner(2,-1,3,-3,1,3,0);
ask("A fixed triangle vertex",tri+"Which vertex is fixed under reflection in ~y=-x~?",fold,[-1,1,3,0,1,1],"A",
  "Look for opposite coordinates.","A has coordinates (−1, 1), which satisfy ~y=-x~.","Neither B nor C satisfies the equation, so only A is fixed.",["A","B","C","None"]);
const patch="A tile corner is at (2, 5). Always start with this original corner. ";
for(const [i,[x,y]] of [[-6,5],[2,1],[5,2],[-5,-2]].entries()){
  const line=label(i,[-2,3,0,0][i]);
  ask("Pattern · "+line,patch+"Give the image in ~"+line+"~, x then y.",set,[2,5,-2,3,i,0],[x,y],
    "Use the active mirror. Restart at (2, 5) for each pattern.",
    ["Move four left to the line and four more.","Move two down to the line and two more.","Swap the coordinates.","Swap the coordinates and change both signs."][i],
    "The image is ~"+point(x,y)+"~. Check the midpoint ~"+point((2+x)/2,(5+y)/2)+"~ against the mirror.","ordered");
}

section("Recover the mirror from a pair",reader,11,[52,54,56,59,61,64,66],
  "Join a point to its corresponding image. If the point has moved, the mirror is the perpendicular bisector of this segment. Check a second pair to confirm the same line works for the whole shape.",
  ["The unknown mirror","A is (−5, 7) and A′ is (3, 7). The join is horizontal and its midpoint is (−1, 7). The perpendicular mirror is the vertical line ~x=-1~."]);
function recover(title:string,x:number,y:number,u:number,v:number,i:number,k:number){
  const l=label(i,k),axis=i===0?"vertical":i===1?"horizontal":i===2?"rising diagonal":"falling diagonal";
  const options=["x="+k,"y="+k,"y=x","y=-x"].map(s=>s.replace("="," = ").replace("-","−"));
  ask(title,"A reflection maps ~"+point(x,y)+"~ to ~"+point(u,v)+"~. Identify the mirror.",guess,[x,y,u,v,0],options[i],
    "Take the midpoint of the join and check the perpendicular direction.",
    "The midpoint is ~"+point((x+u)/2,(y+v)/2)+"~. The perpendicular is a "+axis+" line.",
    "The mirror through it has equation ~"+l+"~.",options);
}
recover("Gallery · equal heights",-4,3,4,3,0,0);
recover("Gallery · opposite heights",6,2,6,-2,1,0);
recover("Gallery · a swapped pair",-1,5,5,-1,2,0);
recover("Gallery · negative swap",3,7,-7,-3,3,0);
recover("Gallery · left of the axis",-7,4,1,4,0,-3);
recover("Gallery · above the axis",-3,8,-3,2,1,5);
recover("Gallery · negative entries",-6,-2,-2,-6,2,0);
recover("Gallery · one coordinate zero",0,4,-4,0,3,0);
recover("Gallery · between grid lines",2,-1,9,-1,0,5.5);
recover("Gallery · fractional height",-5,1,-5,-6,1,-2.5);
ask("Does one fixed point identify the line?","A point (2, 2) stays in place. Select all possible mirrors among these four.",guess,[2,2,2,2,1],"x = 2|y = 2|y = x",
  "Every mirror containing this point will keep it fixed.","The point lies on ~x=2~, ~y=2~ and ~y=x~.","It does not lie on ~y=-x~. More than one line is possible.",["x = 2","y = 2","y = x","y = −x"]);
ask("Test a second pair","A(1, 3) maps to (5, 3) and B(2, 6) maps to (4, 6). Give the value of k for the common mirror ~x=k~.",guess,[1,3,5,3,1],3,
  "Take the mean x coordinate of each pair.","The first mean is ~6/2=3~. The second is also 3.","Both joins are horizontal, so ~x=3~ works.");
ask("Audit the copied vertex","A(1, 3) maps to (5, 3). A pupil says B(2, 6) maps to (3, 6) by the same reflection. Enter the corrected image of B.",fold,[2,6,0,3,0,1],[4,6],
  "Find the mirror from A first.","The mirror is ~x=3~. Point B is one unit to its left.","The image is one unit to its right, at (4, 6).","ordered");
ask("A reflection or a slide?","A labelled segment has A(1, 1) and B(3, 1). Its image has A′(4, 1) and B′(6, 1). Can a single reflection give both labelled pairs?",guess,[1,1,4,1,1],"No, the bisectors are different",
  "The two joins are horizontal. Compare their midpoints.","The first pair requires ~x=2.5~, the second ~x=4.5~.","There is no common mirror. A translation three right gives both pairs.",["Yes, the lengths agree","No, the bisectors are different","Yes, the mirror is y = 1"]);
ask("Recover a diagonal from an edge","A(2, 1) goes to (1, 2) and B(5, 1) goes to (1, 5). Name the mirror.",guess,[5,1,1,5,0],"y = x",
  "Notice which entries change places.","Both pairs swap their coordinates.","The mirror is the rising diagonal ~y=x~.",["x = 1","y = 1","y = x","y = −x"]);

section("Connect two reflections",reader,6,[67,69,70],
  "For successive reflections, start the second one at the first image. If you are comparing independent images, start each one at the original point. State which operation you mean.",
  ["Two axes","Starting at ~(5,-2)~, reflect in the x-axis to get ~(5,2)~. Then reflect in the y-axis to get ~(-5,2)~. Both signs have changed, giving a half-turn about the origin."]);
ask("Two parallel folds","Reflect (1, 2) in ~x=3~ and then reflect its image in ~x=6~. Give the final coordinates.",fold,[5,2,0,6,0,1],[7,2],
  "The second reflection starts at the first image.","The first fold takes x from 1 to 5.","The second takes x from 5 to 7. The height stays 2.","ordered");
ask("Reverse the order","Reflect (1, 2) first in ~x=6~ and then in ~x=3~. Enter the final coordinates.",fold,[11,2,0,3,0,1],[-5,2],
  "Mark the first image before using the second line.","The first reflection takes x to 11.","The second takes it eight units past 3 to −5. The result is (−5, 2).","ordered");
ask("Two diagonal folds","Reflect ~(2,-5)~ in ~y=x~, then its image in ~y=-x~. Find the final coordinates.",fold,[-5,2,3,0,0,1],[-2,5],
  "Swap once, then swap and reverse signs.","The first result is (−5, 2).","The second is (−2, 5). The combined action changes both signs.","ordered");
ask("Four independent images","Reflect (1, 1) separately in ~x=1~, ~y=1~, ~y=x~ and ~y=-x~. How many distinct image positions occur?",set,[1,1,1,1,3,1],2,
  "Count positions, not the number of mirror lines.","The first three mirrors keep the point fixed. The last gives (−1, −1).","The distinct positions are (1, 1) and (−1, −1), so there are two.");

section("Exit · name the line and justify it",reader,5,[71,72,73],"Check distances perpendicularly and use a second corner to confirm your rule.");
image("Exit · horizontal mirror",-4,7,1,2,-4,-3);
image("Exit · a falling diagonal",3,-9,3,0,9,-3);
ask("Exit · mirror equation","A reflection sends (−6, 4) to (2, 4). Find k in the mirror equation ~x=k~.",guess,[-6,4,2,4,0],-2,
  "Use the mean of the x coordinates.","The x mean is ~(-6+2)/2=-2~.","The perpendicular bisector is ~x=-2~.");

export const reflecting8Deck=assemble(lowerLessons[154],groups,cards,{model:fold,seed:[-1,1,2,0,1,1]},{
  hook:"A line passes through the midpoint between a point and its image. What else must you check before calling it the mirror?",
  objective:"Reflect points and shapes in axis-parallel lines and the two diagonal mirrors, then recover the line from corresponding pairs.",
  success:"I can check equal perpendicular distances, explain fixed points and reject a mirror that works for only one corner.",
  codes:"8Gp.04 · TWM.02 · TWM.07",
  homework:"Draw a triangle with one vertex on a diagonal mirror. Reflect it first in that diagonal, then in a horizontal line. Label the intermediate image. Ask a partner to recover the two mirrors using midpoint and direction checks.",
  examples,notes:[
    ["Reflection","The mirror bisects every non-zero join at right angles."],
    ["Vertical","In ~x=k~, replace x by ~2k-x~."],
    ["Horizontal","In ~y=k~, replace y by ~2k-y~."],
    ["Rising diagonal","In ~y=x~, the image is ~(y,x)~."],
    ["Falling diagonal","In ~y=-x~, the image is ~(-y,-x)~."],
    ["Fixed point","A point on the mirror stays in place."]
  ]
});
