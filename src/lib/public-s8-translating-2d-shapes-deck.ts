import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-translations-reflections";

const trace="s8VectorTrace",audit="s8ImageTest",chain="s7SlideChain";
const col=(a:number,b:number)=>"~\\begin{pmatrix}"+a+"\\\\"+b+"\\end{pmatrix}~";
const pt=(x:number,y:number)=>"("+x+", "+y+")";
function move(title:string,label:string,x:number,y:number,a:number,b:number,shape=0){
  ask(title,"Translate ~"+label+pt(x,y)+"~ by "+col(a,b)+". Give the coordinates of its image, x then y.",trace,[x,y,a,b,shape,0,1],[x+a,y+b],
    "Read across from the top entry and up from the lower one.",
    "Add the horizontal change ~"+a+"~ to ~"+x+"~ and the vertical change ~"+b+"~ to ~"+y+"~.",
    "The image is ~"+label+"'"+pt(x+a,y+b)+"~. The displacement is the same at every point.","ordered");
}
function find(title:string,x:number,y:number,u:number,v:number){
  ask(title,"A translation takes ~P"+pt(x,y)+"~ to ~P'"+pt(u,v)+"~. Find the vector. Give the top entry first.",trace,[x,y,u-x,v-y,0,100,1],[u-x,v-y],
    "Use image minus object, coordinate by coordinate.",
    "The horizontal change is ~"+u+"-("+x+")="+(u-x)+"~. The vertical change is ~"+v+"-("+y+")="+(v-y)+"~.",
    "The translation vector is "+col(u-x,v-y)+".","ordered");
}
section("Read a column vector",reader,9,[1,2,3,6],
  "A translation slides every point by the same distance in the same direction. The top entry of a column vector gives the horizontal change, positive to the right. The lower entry gives the vertical change, positive upwards.",
  ["Reading a vector","The vector "+col(-3,5)+" moves each point three units left and five up. For ~A(4,-2)~ this gives ~A'(1,3)~. The prime marks the image of A."]);
ask("Read both signs","Which move is shown by "+col(6,-2)+"?",trace,[0,0,6,-2,0,50,1],"6 right and 2 down",
  "Read the top sign before the bottom sign.","The top 6 means six right.","The lower −2 means two down.",["2 left and 6 up","6 right and 2 down","6 left and 2 up"]);
ask("Record a displacement","A label slides three squares left and seven squares down. Give its column vector, top entry first.",trace,[2,5,-3,-7,0,50,1],[-3,-7],
  "Left and down are both negative.","Three left gives a horizontal change of −3.","Seven down gives a vertical change of −7. Write "+col(-3,-7)+".","ordered");
move("Move the origin","O",0,0,-4,6);
move("Cross the vertical axis","A",-2,1,5,3);
move("Move directly down","P",5,2,0,-7);
move("Finish on an axis","S",4,-3,-4,-2);

section("Translate every vertex",reader,10,[7,8,10,12,15],
  "Label corresponding corners. Use the same two additions for every vertex, then join the image points in the original order. Use All traces to compare the moves.",
  ["The edge stays parallel","A side from ~(1,2)~ to ~(5,2)~ moves by "+col(2,-3)+". Its endpoints become ~(3,-1)~ and ~(7,-1)~. It is still horizontal and four units long."]);
find("From corner to corner",-3,5,2,-1);
const tri="Triangle ABC has A(−3, 5), B(1, 5) and C(−3, 7). Translate it by "+col(5,-6)+". ";
const t=[-3,5,5,-6,1,50,1];
ask("First image vertex",tri+"Give the image of A, x then y.",trace,t,[2,-1],
  "Start with A.","The new x coordinate is ~-3+5=2~.","The new y coordinate is ~5-6=-1~.","ordered");
ask("Second image vertex",tri+"Give the image of B, x then y.",trace,t,[6,-1],
  "Use the same vector again.","The new x is ~1+5=6~.","The new y is ~5-6=-1~.","ordered");
ask("Third image vertex",tri+"Give the image of C, x then y.",trace,t,[2,1],
  "The side AC was vertical.","The translated side remains vertical at ~x=2~.","The new y is ~7-6=1~.","ordered");
ask("Length check",tri+"What is the length of the image of AB in grid units?",trace,[-3,5,5,-6,1,100,1],4,
  "Translation preserves every length.","Originally ~AB=1-(-3)=4~ units.","The translated endpoints have x coordinates 2 and 6. Their separation is still 4.");
const rect="Rectangle PQRS has P(2, −1), Q(5, −1), R(5, 1) and S(2, 1). Translate it by "+col(-6,3)+". ";
for(const [i,[x,y]] of [[2,-1],[5,-1],[5,1],[2,1]].entries()){
  const label="PQRS"[i];
  ask("Rectangle · corner "+label,rect+"Give the image of "+label+", x then y.",trace,[2,-1,-6,3,2,50,1],[x-6,y+3],
    "Keep the vector fixed while the starting corner changes.",
    "Subtract 6 from "+x+" to get "+(x-6)+". Add 3 to "+y+" to get "+(y+3)+".",
    "Mark ~"+label+"'"+pt(x-6,y+3)+"~ and join corresponding vertices in order.","ordered");
}

section("Undo and combine translations",reader,9,[16,18,20,22],
  "To undo a translation, reverse both components. To follow two translations, add their horizontal entries and then their vertical entries.",
  ["A two-stage move","Move four right and two down, then seven left and one up. The combined change is three left and one down. Its inverse is "+col(3,1)+"."]);
ask("Undo both entries","Find the vector that undoes "+col(7,-4)+". Enter top then bottom.",chain,[0,0,7,-4,-7,4,1,0],[-7,4],
  "The two changes must add to zero.","Seven right is undone by seven left. Four down is undone by four up.","The inverse is "+col(-7,4)+".","ordered");
ask("Reverse a pure slide","A rectangle slides nine units left without changing height. Give the inverse vector, top then bottom.",trace,[0,0,-9,0,2,100,1],[9,0],
  "Only the horizontal entry changes.","The outward vector is "+col(-9,0)+".","The reverse vector is "+col(9,0)+".","ordered");
find("Image back to object",6,-5,-3,2);
const undo="A triangle was translated by "+col(5,-4)+". ";
for(const [i,[x,y]] of [[3,-3],[7,-3],[3,-1]].entries()){
  const letter="ABC"[i];
  ask("Recover vertex "+letter,undo+"The image vertex is ~"+letter+"'"+pt(x,y)+"~. Find the original coordinates, x then y.",trace,[-2,1,5,-4,1,100,1],[x-5,y+4],
    "Reverse both entries before moving.",
    "The inverse is "+col(-5,4)+". Add it to ~"+pt(x,y)+"~.",
    "The original vertex is ~"+letter+pt(x-5,y+4)+"~.","ordered");
}
ask("Do two moves at once","A logo moves by "+col(3,-5)+" then by "+col(-8,6)+". Give one equivalent vector, top then bottom.",chain,[0,0,3,-5,-8,6,2,1],[-5,1],
  "Combine the two horizontal changes and the two vertical changes.","Horizontally, ~3-8=-5~. Vertically, ~-5+6=1~.","The single vector is "+col(-5,1)+".","ordered");

section("Test congruence",reader,10,[23,25,26,27,28],
  "Congruent shapes have the same size and shape. A translation also keeps the direction of every edge. Compare the displacement of each pair of corresponding vertices before naming the transformation.",
  ["One matching corner","If A moves two right and B moves three right, a single translation cannot explain both. Even when all side lengths agree, check the movement of each labelled corner."]);
ask("Area after a slide","A right triangle has perpendicular sides 4 and 2 units. After a translation by "+col(-7,3)+", what is its area in square units?",trace,[2,0,-7,3,1,100,1],4,
  "The base and height stay fixed.","The area is ~4\\times2/2=4~.","Sliding leaves both dimensions unchanged, so the area is 4.");
ask("What happens to the angles?","A rectangle is translated by "+col(-2,-3)+". How many of its image angles are right angles?",trace,[2,2,-2,-3,2,100,1],4,
  "All vertices move together.","The directions of horizontal and vertical edges are unchanged.","All four angles remain right angles.");
ask("A small copying error","A triangle has C(−2, 3). It moves by "+col(5,-4)+". The copied image has C′(4, −1). Give the corrected C′ coordinates.","s7RepairSlide",[-2,1,5,-4,3,1],[3,-1],
  "Recalculate from C, not from the copied point.","Add five to −2 and subtract four from 3.","The corrected point is ~(3,-1)~. Move the copy one unit left.","ordered");
ask("Same displacement","A triangle has A(0, 0), B(4, 0), C(0, 2). The image has A′(3, 2), B′(7, 2), C′(3, 4). What transformation is shown?",audit,[0,0,3,2,0,1],"A translation",
  "Subtract each original vertex from its image.","Every move is three right and two up.","The same displacement takes the entire triangle to its image.",["A translation","A change in size","A quarter-turn"]);
ask("Congruent with a turn","A horizontal edge of length 4 becomes vertical, still length 4, in a quarter-turn of a triangle. Which conclusion is valid?",audit,[0,0,5,1,1,2],"Congruent but not a translation",
  "Think about both length and direction.","A rotation preserves side lengths and angles.","The direction of the edge changed, ruling out a translation.",["Congruent but not a translation","A translation","Different sizes"]);
ask("Same area, different shape","The points (0, 0), (4, 0), (0, 2) are changed to (2, 3), (6, 3), (3, 5). Can this be a translation?",audit,[0,0,2,3,4,3],"No, the third move is different",
  "The original and new triangles have the same base and height. Compare the moves too.","The first two points move by "+col(2,3)+". The third moves by "+col(3,3)+".","The displacement is not constant, so this is not a translation.",["Yes, the areas agree","Yes, the bases agree","No, the third move is different"]);

section("Compare a gallery of images",reader,8,[29,31,33,34],
  "Read each pair from the original to the image. For a triangle, the three corresponding changes must match. Reversing the order changes the signs.",
  ["Compare two triangles","If the three corresponding changes are (4, 1), (4, 1) and (4, 1), the translation vector is "+col(4,1)+". The reverse is "+col(-4,-1)+"."]);
const gallery="The object has A(0, 0), B(4, 0), C(0, 2). ";
ask("Panel one · read the move",gallery+"Its image has A′(−6, 4), B′(−2, 4), C′(−6, 6). Find the translation vector, top entry first.",audit,[0,0,-6,4,0,1],[-6,4],
  "A is the origin, so A′ gives a possible vector.","B moves from 4 to −2 horizontally and from 0 to 4 vertically.","C has the same displacement. The vector is "+col(-6,4)+".","ordered");
ask("Panel two · a rotated edge",gallery+"A′ is (5, 1), B′ is (5, 5), C′ is (3, 1). Give the two components of the displacement of B.",audit,[0,0,5,1,1,2],[1,5],
  "Use B and B′, ignoring the move of A.","Subtract B from B′ to get ~5-4=1~ and ~5-0=5~.","The move is "+col(1,5)+". A moves by a different vector.","ordered");
ask("Panel three · reversed order",gallery+"A′ is (8, 3), B′ is (4, 3), C′ is (8, 5). Do side lengths agree, and is it a translation?",audit,[0,0,8,3,2,2],"Same lengths, no translation",
  "Look at the direction from A′ to B′.","The perpendicular sides still have lengths 4 and 2. The third side is preserved by reflection.","AB points right and A′B′ points left, so a translation cannot produce this image.",["Same lengths, translation","Same lengths, no translation","Different lengths"]);
ask("Panel four · a stretch",gallery+"A′ is (−3, −4) and B′ is (5, −4). By how much has the length of the corresponding side increased?",audit,[0,0,-3,-4,3,2],4,
  "Measure horizontal lengths.","AB has length 4. A′B′ has length ~5-(-3)=8~.","The increase is ~8-4=4~ units.");
ask("Panel five · repair a slide",gallery+"A′ is (1, −5), B′ is (5, −5) and C′ is (2, −3). A′ and B′ are correct for a translation. Enter the required C′, x then y.",audit,[0,0,1,-5,4,3],[1,-3],
  "Use the move of A and B.","Both move by "+col(1,-5)+". Apply it to (0, 2).","The result is ~(1,-3)~.","ordered");
ask("Panel six · reverse the slide",gallery+"All three vertices move 7 left and 6 down. Give the translation vector from the image back to the object.",audit,[0,0,-7,-6,0,1],[7,6],
  "This question asks for the return.","The original vector was "+col(-7,-6)+".","Reverse both signs to get "+col(7,6)+".","ordered");

section("Recover the missing entries",reader,10,[35,37,39,42,44],
  "Image equals object plus vector. Subtract the vector to recover an object or subtract the original coordinates to recover the vector. Work one row at a time.",
  ["Two unknowns","If ~(p,2)~ moves by "+col(4,-3)+" to ~(1,q)~, then ~p+4=1~ and ~2-3=q~. Therefore ~p=-3~ and ~q=-1~."]);
find("Between two negative points",-9,-3,-2,-8);
find("Only the height changes",4,-7,4,4);
find("A westward vector",6,2,-5,2);
ask("A missing starting x","The point ~(a,3)~ moves by "+col(-5,4)+" to ~(-8,b)~. Find a and b.",trace,[-3,3,-5,4,0,100,1],[-3,7],
  "The first coordinate is unknown at the start. The second is unknown at the end.","Solve ~a-5=-8~ to get ~a=-3~.","Then ~b=3+4=7~.","ordered");
ask("A missing change","The point ~(5,-6)~ moves by "+col(-8,2)+" to ~(c,d)~. Enter c and d.",trace,[5,-6,-8,2,0,50,1],[-3,-4],
  "Use ordinary signed addition.","The first entry is ~5-8=-3~.","The second is ~-6+2=-4~.","ordered");
ask("Two labels to recover","The point ~(-2,p)~ moves by "+col(9,-3)+" to ~(q,-5)~. Find p and q.",trace,[-2,-2,9,-3,0,100,1],[-2,7],
  "Write the two separate equations.","Since ~p-3=-5~, the starting height is ~p=-2~.","The new x coordinate is ~q=-2+9=7~.","ordered");
ask("Identify the second vector","Two translations give a total movement of "+col(-4,7)+". The first is "+col(2,3)+". Give the second.",chain,[1,0,2,3,-6,4,2,0],[-6,4],
  "Subtract the first movement from the total.","The missing horizontal change is ~-4-2=-6~.","The vertical change is ~7-3=4~.","ordered");
ask("Recover the start of two moves","A point moves by "+col(3,-5)+" then "+col(4,1)+" to reach ~(2,-2)~. Find the starting point, x then y.",chain,[-5,2,3,-5,4,1,2,0],[-5,2],
  "Combine the movements first.","The total vector is "+col(7,-4)+".","Subtract it from the final point to get ~(2-7,-2+4)=(-5,2)~.","ordered");
ask("Repeated move","The same translation is applied three times. A point moves from ~(-5,4)~ to ~(7,-5)~ overall. Give the vector for one translation.",trace,[-5,4,4,-3,0,100,1],[4,-3],
  "Divide the total change in each coordinate by three.","The total change is twelve right and nine down.","Each equal step is four right and three down, giving "+col(4,-3)+".","ordered");
ask("A fixed point","A translation leaves one vertex where it started. Which column vector must have been used? Enter both entries.",trace,[2,2,0,0,1,100,1],[0,0],
  "Calculate the image minus the original for that vertex.","Neither coordinate has changed.","Both entries are zero. The whole shape must have stayed still.","ordered");

section("Exit · read, translate and check",reader,4,[45,46,47],"Give the displacement in the requested direction. Check it against a second vertex and explain what remains unchanged.");
move("Exit · locate the image","K",-6,4,9,-7);
find("Exit · name the translation",8,-2,1,6);
ask("Exit · two stages","A label first moves by "+col(-6,4)+" then by "+col(9,-5)+". Which vector returns it to the start? Enter its two entries.",chain,[0,0,-6,4,9,-5,2,2],[-3,1],
  "Undo the combined move.","The total movement is three right and one down.","Return three left and one up using "+col(-3,1)+".","ordered");

export const translateShapes8Deck=assemble(lowerLessons[153],groups,cards,{model:trace,seed:[-3,2,6,-5,1,50,1]},{
  hook:"Two triangles have equal areas. How would you test whether a slide alone could put one exactly onto the other?",
  objective:"Read and write column vectors, translate a complete shape and test congruence using corresponding vertices.",
  success:"I can recover a missing point or vector and explain why equal side lengths alone do not establish a translation.",
  codes:"8Gp.03 · TWM.04 · TWM.07",
  homework:"Draw a triangle in three quadrants and translate it twice. Record the component calculations for each vertex. Make a fourth image with one incorrect vertex and ask a partner to justify a repair.",
  examples,notes:[
    ["Vector","For "+col(3,-2)+" move three right and two down."],
    ["Translation","Use the same vector at every vertex."],
    ["Congruence","Side lengths and angles are preserved. A translation also preserves edge directions."],
    ["Inverse","Reverse the sign of each component."],
    ["Composition","Add corresponding components to combine translations."]
  ]
});
