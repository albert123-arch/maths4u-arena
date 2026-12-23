import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {add,subtract,times,showPoint as at,type Point} from "./public-simple-plane-transformations-tools";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const calc="tv-vector-arithmetic",slide="tv-translations",route="tv-vector-routes",size="tv-vector-magnitude",proof="tv-vector-proofs";
const vec=([x,y]:Point)=>"~\\begin{pmatrix}"+x+"\\\\"+y+"\\end{pmatrix}~";
const O:Point=[0,0];

section("A directed segment",calc,3,[1,4],"For the arrow from A to B, subtract A from B. Enter a column vector with its horizontal entry first, then its vertical entry.",
  ["Read the order","If A is (2, −1) and B is (−4, 3), then ~\\overrightarrow{AB}=\\begin{pmatrix}-6\\\\4\\end{pmatrix}~. The negative entry points left."]);
function displacement(title:string,a:Point,b:Point,reverse=false){
  const p=reverse?b:a,q=reverse?a:b,v=subtract(q,p);
  ask(title,"For A "+at(a)+" and B "+at(b)+", give the column entries of ~\\overrightarrow{"+(reverse?"BA":"AB")+"}~ in order.",
    "dvSegment",[...a,...b,Number(reverse)],v,"Identify the tail first. Read finish minus start.",
    "Horizontal change = "+q[0]+" − ("+p[0]+") = "+v[0]+". Vertical change = "+q[1]+" − ("+p[1]+") = "+v[1]+".",
    "The arrow is "+vec(v)+". Adding these entries to "+at(p)+" gives "+at(q)+".","ordered");
}
displacement("Read the top entry first",[1,-2],[6,5]);
displacement("From left to right",[-7,3],[2,3]);
displacement("Start above the endpoint",[1,8],[1,-3]);
displacement("Trace BA instead",[-3,2],[4,-6],true);
displacement("Between two negative points",[-6,-3],[-2,-8]);
displacement("A downward diagonal",[5,3],[-4,-1]);

section("Relate points to translations",slide,2,[7],"A vector gives a change in coordinates. It can be drawn from any starting point.",
  ["Same movement","The movement 2 right and 3 down sends (1, 6) to (3, 3) and sends (−4, 1) to (−2, −2)."]);
ask("Translate a label","A label at (−3, 6) moves by "+vec([8,-2])+". Find its new coordinates.",
  "pmShift",[-3,6,8,-2,0,1],[5,4],"Add the two signed entries.",
  "The new x-coordinate is ~-3+8=5~.","The new height is ~6-2=4~, giving (5, 4).","ordered");
ask("Translate the corner back","A flag moves by "+vec([-4,7])+" to (2, 1). Find its starting point.",
  "pmShift",[6,-6,-4,7,0,1],[6,-6],"Apply the reverse translation.",
  "Move 4 right from 2 and 7 down from 1.","This gives (6, −6).","ordered");
displacement("Position from O",O,[3,-8]);
displacement("An arrow to O",O,[3,-8],true);
displacement("Height change from the lower point",[4,-7],[-1,5]);
displacement("Reverse the diagonal",[4,-7],[-1,5],true);
displacement("A half-unit height",[2,1.5],[-1,4]);
displacement("A half-unit width",[-3.5,4],[2,-2]);
displacement("Through both axes",[2,-1],[-8,4]);
displacement("On the same vertical line",[-4,6],[-4,-2],true);
displacement("Coincident endpoints",[3,-5],[3,-5]);

section("Draw from a chosen tail",calc,3,[26],"Plot the start. Follow each signed component, then draw one directed segment from start to finish.",
  ["Reverse a missing start","If the finish is (2, −3) and the movement is 5 left and 2 up, the start must have been (7, −5)."]);
function endpoint(title:string,p:Point,v:Point,back=false){
  const q=add(p,v);
  ask(title,"The vector ~\\overrightarrow{PQ}~ is "+vec(v)+". "+(back?"Q is "+at(q)+". Find P.":"P is "+at(p)+". Plot the arrow and give Q."),
    "dvSegment",[...p,...q,0],back?p:q,back?"Start at the tip and subtract both components.":"Add both components to the starting coordinates.",
    "The directed change is horizontal "+v[0]+", vertical "+v[1]+".",
    (back?"Subtract it from "+at(q)+" to obtain P "+at(p):"Add it to "+at(p)+" to obtain Q "+at(q))+".","ordered");
}
endpoint("Start at a grid junction",[1,3],[4,2]);
endpoint("Begin in quadrant II",[-5,2],[6,-6]);
endpoint("Cross the vertical axis",[-3,-1],[7,1]);
endpoint("Find the tip below",[2,4],[-2,-7]);
endpoint("Move along the axis",[3,0],[-8,0]);
endpoint("Directed half step",[1.5,-3],[-4,2.5]);
endpoint("Across and up from O",O,[-6,5]);
endpoint("Return from the right",[1,6],[7,-3],true);
endpoint("Undo a leftward arrow",[5,-4],[-9,0],true);
endpoint("Reconstruct a downward step",[-6,4],[3,-8],true);
endpoint("Reconstruct the bottom point",[-2,-5],[-4,9],true);
endpoint("Work back from the axis",[5,-2],[-5,6],true);
ask("Align the heights","An arrow from (−8, h) to (2, 3) has vertical component −4. Find h and then the horizontal component.",
  "dvSegment",[-8,7,2,3,0],[7,10],"The vertical change is finish minus start.",
  "~3-h=-4~ gives ~h=7~.","The horizontal displacement is ~2-(-8)=10~.","ordered");
ask("Read two missing coordinates","A(2, k) and B(m, 5) satisfy ~\\overrightarrow{AB}=~"+vec([-6,8])+". Give k then m.",
  "dvSegment",[2,-3,-4,5,0],[-3,-4],"Match horizontal components and vertical components separately.",
  "~5-k=8~ gives ~k=-3~.","From ~m-2=-6~ obtain ~m=-4~.","ordered");
ask("Choose a new tail","The arrow from (−3, 7) to (4, 2) is copied with tail (1, −1). Find its new tip.",
  "dvSegment",[1,-1,8,-6,0],[8,-6],"Compute the original change first.",
  "The displacement is (7, −5).","Adding this to the new tail gives (8, −6).","ordered");

section("Match the displacement",slide,2,[38],"A translation acts on every point of a shape. A circle keeps its radius because its centre and boundary move together.",
  ["Check the centre","A radius of 3 units stays 3 units long after translation. Only the location changes."]);
function translated(title:string,p:Point,v:Point,i:number){
  const pts=[p,add(p,[4,0]),add(p,[0,2])],q=add(pts[i],v);
  ask(title,"Translate triangle A, B, C at "+pts.map(at).join(", ")+" by "+vec(v)+". Give the image of "+"ABC"[i]+".",
    "pmShift",[...p,...v,1,1],q,"Identify the named vertex before translating.",
    "This corner starts at "+at(pts[i])+". Move "+v[0]+" horizontally and "+v[1]+" vertically.",
    "The image is "+at(q)+". Every corner receives the same vector.","ordered");
}
translated("Copy the lower corner",[-4,-3],[3,6],0);
translated("The right-hand tip",[0,1],[-5,4],1);
translated("Shift the top downward",[-3,4],[7,-5],2);
translated("Pass through the axis",[2,-5],[-8,3],1);
translated("Keep the x-coordinate",[-4,1],[0,6],2);
ask("A translated circle","A circle has centre (−2, 5) and radius 3. Translate it by "+vec([6,-7])+". Give the two new centre coordinates then the radius.",
  "dvCircle",[-2,5,6,-7,3],[4,-2,3],"Move the centre and keep the size.",
  "The centre becomes ~(-2+6,5-7)=(4,-2)~.","Every boundary point moves identically, so the radius stays 3.","ordered");
ask("Complete a parallelogram","ABCD is a parallelogram in order. A(1, −3), B(6, −1) and D(−3, 2) are known. Find C.",
  "dvSegment",[-3,2,2,4,0],[2,4],"The directed sides AB and DC are equal.",
  "~\\overrightarrow{AB}~ has entries 5 and 2.","Starting at D, add these to give C(2, 4).","ordered");
displacement("Compare a return path",[-6,1],[1,8],true);

section("Signed multiples",calc,4,[42,46],"A scalar multiplies every component. Its magnitude gives the length factor. A negative scalar also reverses the direction.",
  ["Three steps backwards","If a has entries 2 and −5, the vector −3a has entries −6 and 15. Its length is three times the original."]);
ask("Twice a stride","A stride moves from (−3, 2) to (0, 1). Give the components of two such strides.",
  "dvSegment",[-3,2,0,1,0],[6,-2],"Find one displacement and double it.",
  "One stride has vector "+vec([3,-1])+".","Two copies give "+vec([6,-2])+".","ordered");
ask("Two reversed blocks","A block in a pattern is the step "+vec([-4,3])+". Give the column entries of two reversed steps.",
  "dvScale",[-4,3,-2,1],[8,-6],"Reversing changes both signs.",
  "One reverse block moves 4 right and 3 down.","Two move 8 right and 6 down.","ordered");
function multiple(title:string,p:Point,k:number,back=false){
  const q=times(p,k);
  ask(title,back?"Multiplying a vector by "+k+" gives "+vec(q)+". Find the original vector.":"For ~\\mathbf{a}=~"+vec(p)+", give the entries of ~"+k+"\\mathbf{a}~.",
    "dvScale",[...p,k,1],back?p:q,back?"Divide both entries by the same non-zero number.":"Multiply the horizontal and vertical entries separately.",
    (back?"Divide "+q[0]+" and "+q[1]+" by "+k:"Multiply "+p[0]+" and "+p[1]+" by "+k)+".",
    "The required vector is "+vec(back?p:q)+". "+(k===0?"Its length is zero.":k<0?"The signed factor reverses direction.":"The direction is unchanged."),"ordered");
}
multiple("A positive triple",[2,-5],3);
multiple("Both directions reversed",[4,7],-2);
multiple("Scale one zero entry",[0,-5],4);
ask("Locate a point beyond B","A is (−1, 1) and B is (2, 5). Find C if ~\\overrightarrow{AC}=2\\overrightarrow{AB}~.",
  "dvScale",[3,4,2,1],[5,9],"Scale the displacement, then add A.",
  "AB gives a change of (3, 4). Double it to obtain (6, 8).","C is (−1 + 6, 1 + 8) = (5, 9).","ordered");
multiple("Negative of a vector",[-6,3],-1);
multiple("A half-length arrow",[-8,6],.5);
multiple("Shorter and reversed",[10,-4],-.5);
multiple("Half again as long",[6,2],1.5);
multiple("Multiply by zero",[-3,5],0);
multiple("Recover before tripling",[-2,5],3,true);
multiple("Undo the negative scalar",[4,-7],-2,true);

section("Equal or parallel?",proof,4,[58,61],"Equal vectors have equal components. Parallel non-zero vectors are scalar multiples. A negative multiple points the other way.",
  ["Compare ratios","The vectors (2, −3) and (−6, 9) have common factor −3, so they are parallel but oppositely directed."]);
function match(title:string,p:Point,q:Point,r:Point,k:number){
  const v=subtract(q,p),d=add(r,times(v,k));
  ask(title,"A "+at(p)+", B "+at(q)+" and C "+at(r)+" are given. Find D if ~\\overrightarrow{CD}="+(k===1?"":k)+"\\overrightarrow{AB}~.",
    "dvPath",[...r,...v,1,k,0],d,"Find AB, multiply by the signed scalar and add the result to C.",
    "AB has entries "+at(v)+". The required change from C is "+at(times(v,k))+".",
    "Adding to C gives D "+at(d)+".","ordered");
}
match("Another equal arrow",[1,1],[5,3],[-4,5],1);
match("A reversed parallel side",[-2,5],[4,1],[6,1],-1);
match("Parallel with double length",[2,-1],[5,1],[-3,-3],2);
match("A shorter parallel side",[2,1],[-6,5],[1,-4],.5);
match("A reversed half",[-4,-3],[2,5],[2,6],-.5);
match("A shared vertical direction",[4,1],[4,4],[-2,0],3);
function factor(title:string,p:Point,k:number){
  const q=times(p,k);
  ask(title,"Let ~\\mathbf{u}=~"+vec(p)+" and ~\\mathbf{v}=~"+vec(q)+". Find k such that ~\\mathbf{v}=k\\mathbf{u}~.",
    "dvScale",[...p,1,1],k,"Compare matching non-zero components. Check the second component too.",
    "The horizontal ratio is "+q[0]+" ÷ ("+p[0]+") = "+k+".",
    "The vertical check is "+p[1]+" × ("+k+") = "+q[1]+". Both components agree.","ordered");
}
factor("Same direction",[2,5],3);
factor("Parallel but reversed",[3,-2],-4);
factor("Compare negative components",[-4,-6],.5);
factor("The same displacement",[-5,2],1);

section("Complete a multiple",proof,3,[68],"When one coordinate is missing, use the known pair to find the factor before applying it to the other coordinate.",
  ["A test for parallelism","To make (9, y) parallel to (3, −5), the first entries give a factor of 3. The second entry must be −15."]);
function missing(title:string,p:Point,k:number){
  ask(title,"The vector "+vec(p)+" is parallel to a vector whose horizontal entry is "+k*p[0]+". Give the multiplier then the missing vertical entry.",
    "dvScale",[...p,1,0],[k,k*p[1]],"Divide the new horizontal component by the original one.",
    "The factor is "+p[0]*k+" ÷ ("+p[0]+") = "+k+".",
    "The vertical component is "+p[1]+" × ("+k+") = "+p[1]*k+".","ordered");
}
missing("Missing height",[4,5],-2);
missing("A fractional multiple",[-6,10],.5);
missing("Scale through a sign change",[8,-4],-1.5);
missing("Triple an oblique direction",[-2,-3],3);
ask("Line through A and B","A is (1, 4) and B is (4, 2). C is on the line AB and has x-coordinate 13. Give k for ~\\overrightarrow{AC}=k\\overrightarrow{AB}~, then the height of C.",
  "dvSegment",[1,4,4,2,0],[4,-4],"The horizontal change from A to C is 12.",
  "AB has horizontal step 3 and vertical step −2. The multiplier is ~12/3=4~.","The height is ~4+4(-2)=-4~. The common start A and the multiple show collinearity.","ordered");

section("Head to tail",calc,4,[69,72],"Put the tail of the second vector at the tip of the first. The resultant joins the start to the final point.",
  ["Use a common start","For ~\\overrightarrow{OA}=\\mathbf{a}~ and ~\\overrightarrow{OB}=\\mathbf{b}~, go from A back to O and then to B. So ~\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}~."]);
function path(title:string,u:Point,v:Point,m:number,n:number){
  const p=times(u,m),q=times(v,n),r=add(p,q);
  const term=(k:number,name:string)=>(k===1?"":k===-1?"-":k)+"\\mathbf{"+name+"}";
  ask(title,"Let ~\\mathbf{u}=~"+vec(u)+" and ~\\mathbf{v}=~"+vec(v)+". Find ~"+term(m,"u")+(n>0?"+":"")+term(n,"v")+"~.",
    "dvPath",[...u,...v,m,n,0],r,"Apply both signed multipliers before adding.",
    "The two signed arrows are "+vec(p)+" and "+vec(q)+".",
    "Add corresponding components. The resultant is "+vec(r)+".","ordered");
}
path("Join two steps",[3,2],[1,-5],1,1);
path("Subtract a directed step",[3,2],[1,-5],1,-1);
ask("A walk along the quay","A walker moves 4 m west and 3 m north, then 7 m east and 5 m south. Give the final displacement in metres, east and north positive.",
  "dvPath",[-4,3,7,-5,1,1,0],[3,-2],"Use negative numbers for west and south.",
  "The east component is ~-4+7=3~.","The north component is ~3-5=-2~. The walker ends 3 east and 2 south.","ordered");
ask("Required second leg","A drone must finish 2 units right and 6 up from O. Its first step is "+vec([5,-2])+". Give its next step.",
  "dvPath",[2,6,5,-2,1,-1,0],[-3,8],"Subtract the first step from the desired resultant.",
  "Horizontal change ~2-5=-3~.","Vertical change ~6-(-2)=8~. Check the sum gives (2, 6).","ordered");
ask("Close the route","A boat travels by "+vec([6,-4])+" then "+vec([-1,7])+". Which single vector returns it to its start?",
  "dvPath",[6,-4,-1,7,1,1,0],[-5,-3],"Reverse the resultant.",
  "Adding gives (5, 3).","The return vector is (−5, −3). The full route has zero displacement.","ordered");
ask("A change in position","A marker moves from position vector "+vec([-5,1])+" to "+vec([4,-6])+". Give the displacement.",
  "dvPath",[-5,1,4,-6,-1,1,0],[9,-7],"Finish position minus start position.",
  "~4-(-5)=9~ horizontally.","~-6-1=-7~ vertically. The result is "+vec([9,-7])+".","ordered");
ask("Third side from two","In triangle ABC, AB is "+vec([2,7])+" and AC is "+vec([9,1])+". Here AB and AC denote directed vectors. Find BC.",
  "dvPath",[2,7,9,1,-1,1,0],[7,-6],"Use BA followed by AC.",
  "Reverse AB to get (−2, −7).","Add (9, 1) to get (7, −6).","ordered");
ask("Paths around a triangle","For triangle OAB with ~\\overrightarrow{OA}=~"+vec([6,1])+" and ~\\overrightarrow{AB}=~"+vec([-4,3])+", give the position vector of B.",
  "dvPath",[6,1,-4,3,1,1,0],[2,4],"Follow the path O to A to B.",
  "The middle point A is shared, so the arrows add.","The endpoint is (6 − 4, 1 + 3) = (2, 4).","ordered");
ask("Back to the vertex","A to B is "+vec([-5,4])+" and B to C is "+vec([8,1])+". Find the vector C to A.",
  "dvPath",[-5,4,8,1,-1,-1,1],[-3,-5],"Take CB followed by BA.",
  "CB is (−8, −1) and BA is (5, −4).","Their sum is (−3, −5).","ordered");
ask("A parallelogram diagonal","The adjacent sides from O in a parallelogram are "+vec([6,2])+" and "+vec([-3,5])+". Give the diagonal from O.",
  "dvPath",[6,2,-3,5,1,1,0],[3,7],"Translate the second side to the tip of the first.",
  "The two steps add.","The diagonal is (6 − 3, 2 + 5) = (3, 7).","ordered");
ask("Other diagonal","In parallelogram OACB the vectors OA and OB are "+vec([6,2])+" and "+vec([-3,5])+". Find the directed diagonal AB.",
  "dvPath",[6,2,-3,5,-1,1,0],[-9,3],"Use AO followed by OB.",
  "Reverse OA to obtain (−6, −2).","Add (−3, 5) to get (−9, 3).","ordered");
path("Two signed changes",[-3,-6],[-7,4],1,-1);

section("Midpoint paths",route,4,[81,83],"Mark the midpoint as halfway along a directed segment. Compare two paths with exactly the same start and finish.",
  ["Position of a midpoint","With A(1, 4) and B(7, −2), the midpoint is ~(1,4)+\\frac12(6,-6)=(4,1)~."]);
ask("Take half the side","A has position (2, 6) and B has position (8, −2). M is halfway from A to B. Give the vector AM.",
  "dvRatio",[2,6,8,-2,1,1],[3,-4],"Find half of B minus A.",
  "AB has entries (6, −8).","Half of AB gives AM = (3, −4).","ordered");
ask("Position of M","For A(2, 6) and B(8, −2), M is their midpoint. Give the position vector OM.",
  "dvRatio",[2,6,8,-2,1,1],[5,2],"Add the displacement AM to the position OA.",
  "AM = (3, −4).","Thus OM = (2, 6) + (3, −4) = (5, 2).","ordered");
ask("General midpoint rule","A and B have position vectors ~\\mathbf{a}~ and ~\\mathbf{b}~. Which expression gives the position of the midpoint M?",
  "dvProof",[8,2,2,6,1],"~(\\mathbf{a}+\\mathbf{b})/2~","Start with OA and add half AB.",
  "The path is ~\\mathbf{a}+(\\mathbf{b}-\\mathbf{a})/2~.","Collecting gives half the sum of the two position vectors.",
  ["~(\\mathbf{a}-\\mathbf{b})/2~","~(\\mathbf{a}+\\mathbf{b})/2~","~\\mathbf{a}+\\mathbf{b}/2~"]);
ask("Midpoint on a diagonal","Parallelogram OACB has adjacent sides OA and OB equal to "+vec([8,2])+" and "+vec([2,6])+". Find the vector from O to the midpoint of OC.",
  "dvProof",[8,2,2,6,1],[5,4],"C has position OA + OB.",
  "The full diagonal OC has entries (10, 8).","Halving gives (5, 4), also the position of the midpoint of AB.","ordered");
ask("Recover a missing endpoint","A(3, −2) and B have midpoint M(5, 4). Find B.",
  "dvPath",[5,4,3,-2,2,-1,0],[7,10],"Twice the midpoint position is the sum of the endpoint positions.",
  "~2\\overrightarrow{OM}~ has entries (10, 8).","Subtract (3, −2) to obtain (7, 10).","ordered");
ask("Join two midpoints","The vectors OA and OB are "+vec([10,4])+" and "+vec([-2,8])+". U and V are midpoints of OA and OB respectively. Give UV.",
  "dvProof",[10,4,-2,8,0],[-6,2],"Halve each position, then subtract.",
  "U is (5, 2) and V is (−1, 4).","Therefore UV has entries (−6, 2).","ordered");

section("Combine columns",calc,3,[89,94],"Multiply every entry of a column by the signed scalar attached to that column. Then add corresponding entries.",
  ["Subtract a multiple","For vectors (2, 1) and (−1, 3), the first minus twice the second is (2, 1) + (2, −6) = (4, −5)."]);
path("Combine positive multiples",[2,-1],[3,2],2,3);
path("Subtract a double",[-1,5],[2,-3],1,-2);
path("Reverse both",[3,-4],[-2,-1],-2,-3);
path("One half and a whole",[8,-6],[1,3],.5,1);
path("Two opposing multiples",[4,1],[-2,3],-1,2);
path("Three minus one",[-3,5],[6,2],3,-1);
path("Take half the difference",[7,1],[1,-5],.5,-.5);
path("A zero resultant",[6,-4],[-3,2],1,2);
ask("Read the unknown step","Two copies of vector u plus "+vec([1,-4])+" give "+vec([11,2])+". Find u.",
  "dvPath",[11,2,1,-4,.5,-.5,0],[5,3],"Subtract the known vector, then halve.",
  "Twice u has entries (11 − 1, 2 + 4) = (10, 6).","Halving gives (5, 3).","ordered");

section("Divide in a ratio",route,5,[96,106],"For AP : PB = m : n, travel m of the m + n equal parts from A to B. This is an internal division.",
  ["From one end","If AP : PB = 2 : 3 then ~\\overrightarrow{AP}=\\frac25\\overrightarrow{AB}~. The position of P is ~\\frac35\\mathbf a+\\frac25\\mathbf b~, where a and b are the positions of A and B."]);
function ratio(title:string,a:Point,b:Point,m:number,n:number,target:"AP"|"PB"|"OP"){
  const t=m+n,v=subtract(b,a),part:Point=[v[0]/t,v[1]/t],ap=times(part,m),p=add(a,ap);
  const answer=target==="AP"?ap:target==="PB"?subtract(b,p):p;
  ask(title,"P divides A "+at(a)+" to B "+at(b)+" internally in the ratio AP : PB = "+m+" : "+n+". O is the origin. Find ~\\overrightarrow{"+target+"}~.",
    "dvRatio",[...a,...b,m,n],answer,"Use "+t+" equal steps from A to B. The first "+m+" reach P.",
    "AB has entries "+at(v)+". Each part has entries "+at(part)+", so AP = "+at(ap)+".",
    "This puts P at "+at(p)+". Read the displacement "+target+" as "+vec(answer)+".","ordered");
}
ratio("Two steps from A",[1,1],[11,6],2,3,"AP");
ratio("The remaining three parts",[1,1],[11,6],2,3,"PB");
ratio("The position after two fifths",[1,1],[11,6],2,3,"OP");
ratio("A point near B",[-4,3],[4,-9],3,1,"OP");
ratio("Descending a line",[2,10],[-8,0],1,4,"OP");
ratio("The final share",[0,-3],[12,6],1,2,"PB");
ratio("Position on a vertical line",[3,-4],[3,10],3,4,"OP");
ask("Coefficient of each position","Non-collinear O, A and B satisfy ~\\overrightarrow{OA}=\\mathbf a~ and ~\\overrightarrow{OB}=\\mathbf b~. If AP : PB = 3 : 5 internally and ~\\overrightarrow{OP}=s\\mathbf a+t\\mathbf b~, give s then t.",
  "dvRatio",[8,0,0,8,3,5],["5/8","3/8"],"Start at A and add three eighths of AB.",
  "~\\overrightarrow{OP}=\\mathbf a+\\frac38(\\mathbf b-\\mathbf a)~.","The coefficients are ~1-3/8=5/8~ and ~3/8~.","ordered");
ask("Read the ratio from the weights","P lies on AB. The position of P is ~\\frac25\\mathbf a+\\frac35\\mathbf b~, where a and b are positions of distinct A and B. Give AP : PB as two whole numbers in simplest form.",
  "dvRatio",[5,0,0,5,3,2],[3,2],"Subtract the position of A.",
  "~\\overrightarrow{AP}=\\frac35(\\mathbf b-\\mathbf a)~.","Three of five parts are used from A. Two remain, so the ratio is 3 : 2.","ordered");
ask("An endpoint from a ratio","A(−2, 3) and P(4, 1) are known. P divides AB internally with AP : PB = 2 : 1. Find B.",
  "dvRatio",[-2,3,7,0,2,1],[7,0],"P is two parts from A and one part from B.",
  "AP has entries (6, −2), so one part is (3, −1).","Add one part to P to find B(7, 0).","ordered");
ask("Which coefficient is larger?","P divides segment AB with AP : PB = 1 : 4. Which expression gives its position if A and B have position vectors a and b?",
  "dvRatio",[10,0,0,5,1,4],"~(4\\mathbf a+\\mathbf b)/5~","P is closer to A. Its position should give more weight to A.",
  "Start at A and add one fifth of the change from A to B.","This gives ~\\mathbf a+(\\mathbf b-\\mathbf a)/5=(4\\mathbf a+\\mathbf b)/5~.",
  ["~(\\mathbf a+4\\mathbf b)/5~","~(4\\mathbf a+\\mathbf b)/5~","~\\mathbf a+\\mathbf b/5~"]);

section("Magnitude and position",size,3,[107,112],"A vector has direction. Its magnitude is a non-negative number. Use the absolute component lengths for the two shorter sides of a right triangle.",
  ["A distance of 13","For a displacement 5 left and 12 up, the magnitude is ~\\sqrt{(-5)^2+12^2}=13~. The sign belongs to the direction."]);
function lengthOf(title:string,p:Point,rounded=false){
  const [x,y]=p,s=x*x+y*y,r=Math.sqrt(s),answer=rounded?Number(r.toFixed(2)):r;
  ask(title,"Find the magnitude of "+vec(p)+(rounded?" to two decimal places.":"."),
    "dvLength",[0,0,x,y,1],answer,"Square the components before adding them.",
    "The sum of the squares is ~("+x+")^2+("+y+")^2="+s+"~.",
    "The non-negative square root "+(rounded?"rounds to "+answer+" to two decimal places.":"is "+answer+"."));
}
lengthOf("Magnitude from a right triangle",[-3,4]);
lengthOf("Signs in both components",[-5,-12]);
lengthOf("A horizontal arrow",[-9,0]);
displacement("Difference of positions",[7,-3],[-5,2]);
displacement("Position vector in reverse",[-1,8],[3,-1],true);
ask("Length between two markers","Markers have position vectors "+vec([-3,4])+" and "+vec([5,-2])+". Give their distance apart.",
  "dvLength",[-3,4,8,-6,1],10,"Subtract positions to find the two legs.",
  "The displacement is (8, −6).","Its magnitude is ~\\sqrt{64+36}=10~.");

section("From squares to length",size,3,[115,123],"Keep exact squares until the last step. Decide whether the question asks for a length or the square of a length.",
  ["Round only the root","A vector with entries 2 and 3 has squared length 13. Its length is ~\\sqrt{13}\\approx3.61~ to two decimal places."]);
lengthOf("Twice a familiar triangle",[6,-8]);
lengthOf("A longer hypotenuse",[-8,15]);
lengthOf("Unequal small steps",[4,7],true);
lengthOf("Two equal steps",[-6,-6],true);
lengthOf("A narrow diagonal",[-1,9],true);
lengthOf("Half a familiar pair",[1.5,-2]);
lengthOf("On the vertical axis",[0,-11]);
lengthOf("No movement",O);
ask("Squared magnitude","Give the square of the magnitude of "+vec([-7,9])+".",
  "dvLength",[-1,1,-7,9,1],130,"Stop before the square root.",
  "The squares are 49 and 81.","Their sum, 130, is the required squared magnitude.");
ask("Unknown positive entry","The vector with entries x and −16 has length 20 and x is positive. Find x.",
  "dvLength",[0,0,8,-16,1],12,"Subtract the known square from the square of the length.",
  "~x^2=20^2-16^2=144~.","Choose the positive root 12.");
ask("Negative vertical component","A vector has horizontal entry 7, a negative vertical entry and magnitude 25. Give the vertical entry.",
  "dvLength",[0,0,7,-18,1],-24,"Use Pythagoras, then apply the sign condition.",
  "The missing square is ~25^2-7^2=576~.","The absolute entry is 24, so the vertical step is −24.");

section("Distances from positions",route,3,[128],"Coordinates identify locations relative to O. The displacement between those locations is independent of O.",
  ["Translate both points","Moving both endpoints by the same vector adds it to both position vectors. Subtracting the new positions cancels the common change."]);
ask("A direct path","A hiker walks from (−2, −1) to (4, 7). Give the length of the direct path in grid units.",
  "dvLength",[-2,-1,6,8,1],10,"Calculate horizontal and vertical changes.",
  "The legs measure 6 and 8.","The distance is ~\\sqrt{36+64}=10~ units.");
ask("Position and its length","Q has position vector "+vec([-9,12])+". Find the distance OQ.",
  "dvLength",[0,0,-9,12,1],15,"The entries already measure the changes from O.",
  "Compute ~(-9)^2+12^2=225~.","The distance is ~\\sqrt{225}=15~.");
ask("After the shift","P has coordinates (−1, −2) and moves by "+vec([4,6])+". Find the distance of the new point from O.",
  "dvLength",[0,0,3,4,1],5,"Find the final coordinates before taking a magnitude.",
  "The final point is (3, 4).","Its distance from O is 5.");
displacement("Position of the start relative to the finish",[4,9],[-2,1],true);
ask("Locate the end of a return","A has position "+vec([3,-5])+" and ~\\overrightarrow{BA}=~"+vec([-4,7])+". Find the position vector of B.",
  "dvSegment",[7,-12,3,-5,0],[7,-12],"Subtract BA from the position of A.",
  "The x-coordinate is ~3-(-4)=7~.","The y-coordinate is ~-5-7=-12~. Adding BA recovers A.","ordered");
lengthOf("An oblique final step",[11,7],true);

section("Prove with two routes",proof,5,[133,136],"Use a and b for non-parallel position vectors. Equal coefficients of both vectors prove equal positions, even when a diagram is not to scale.",
  ["The midpoint segment","For midpoints U of OA and V of OB, ~\\overrightarrow{UV}=\\frac12\\mathbf b-\\frac12\\mathbf a=\\frac12\\overrightarrow{AB}~. Thus UV is parallel to AB and half as long."]);
const para="OACB is a parallelogram in order with ~\\overrightarrow{OA}=\\mathbf a~ and ~\\overrightarrow{OB}=\\mathbf b~. ";
ask("Coefficients of a diagonal",para+"Give the coefficients of a then b in the position of C.",
  "dvProof",[5,1,1,5,1],[1,1],"Follow the sides OA then AC.",
  "The vector AC equals OB, so ~\\overrightarrow{OC}=\\mathbf a+\\mathbf b~.","Both coefficients are 1.","ordered");
ask("The diagonal midpoint",para+"N is the midpoint of OC. Give the coefficients of a then b in ON.",
  "dvProof",[5,1,1,5,1],["1/2","1/2"],"Halve both terms of the position vector of C.",
  "~\\overrightarrow{OC}=\\mathbf a+\\mathbf b~.","Thus ~\\overrightarrow{ON}=\\frac12\\mathbf a+\\frac12\\mathbf b~.","ordered");
ask("A second route",para+"M is the midpoint of AB. Express AM by giving the coefficients of a then b.",
  "dvProof",[5,1,1,5,1],["-1/2","1/2"],"Use half of AB, not half of the position of B.",
  "~\\overrightarrow{AB}=\\mathbf b-\\mathbf a~.","Therefore ~\\overrightarrow{AM}=-\\frac12\\mathbf a+\\frac12\\mathbf b~.","ordered");
ask("Prove the diagonals bisect",para+"M is the midpoint of AB. Use OA then AM to find the coefficients of a then b in OM. Explain why M also bisects OC.",
  "dvProof",[5,1,1,5,1],["1/2","1/2"],"Compare OM with half of OC.",
  "~\\overrightarrow{OM}=\\mathbf a+\\frac12(\\mathbf b-\\mathbf a)=\\frac12(\\mathbf a+\\mathbf b)~.",
  "The coefficients are both one half. This position is exactly half of OC, so both diagonals share their midpoint.","ordered");
ask("Diagonal and half-diagonal","In parallelogram OACB, A is (7, 1) and B is (−1, 7). Give the length OC then the distance from O to the diagonal intersection.",
  "dvLength",[0,0,6,8,1],[10,5],"Find the sum of the adjacent sides.",
  "OC has entries (6, 8), giving length ~\\sqrt{36+64}=10~.","The diagonals bisect each other, giving half-length 5.","ordered");
ask("Same displacement, shifted start","The vector from A to B is "+vec([5,-12])+". Another equal vector starts at (−3, 8). Find its endpoint.",
  "dvLength",[-3,8,5,-12,1],[2,-4],"Translation preserves both components.",
  "The new horizontal coordinate is ~-3+5=2~.","The height is ~8-12=-4~, giving (2, −4).","ordered");
ask("Length of a midpoint segment","A(−4, 2) and B(8, −3) form triangle OAB. U and V bisect OA and OB. Find the distance UV.",
  "dvLength",[0,0,6,-2.5,1],6.5,"UV is half the displacement AB.",
  "AB has entries (12, −5), so its magnitude is 13.","The midpoint segment is parallel and half as long, namely 6.5.");
ask("A position along a ray","The vector OP has entries 8 and 15. Q lies on the same ray and OQ is three times OP. Give the distance OQ.",
  "dvLength",[0,0,8,15,1],51,"The magnitude is multiplied by the positive scalar.",
  "OP has length ~\\sqrt{64+225}=17~.","Multiply by 3 to get 51.");

section("Prove with a common point",proof,5,[140,145],"To prove a shared point, give the same position vector using two paths. For collinearity, show parallel vectors with a common point.",
  ["Same line","If ~\\overrightarrow{PX}=3\\overrightarrow{PY}~ and P differs from Y, the two arrows start at P and point along the same line. Thus P, X and Y are collinear."]);
ask("Two equal fractions","In triangle OAB, U and V are one third of the way from O to A and B respectively. Give k such that ~\\overrightarrow{UV}=k\\overrightarrow{AB}~.",
  "dvRatio",[0,0,9,3,1,2],"1/3","Subtract the two scaled position vectors.",
  "~\\overrightarrow{UV}=\\frac13\\mathbf b-\\frac13\\mathbf a~ where a and b are the positions of A and B.","Factoring gives one third of AB.");
ask("Compare corresponding lengths","In triangle OAB, OU : UA = OV : VB = 2 : 3 on the two sides from O. If AB is 35 cm, find UV in cm.",
  "dvRatio",[0,0,10,5,2,3],14,"Both positions are scaled by two fifths from O.",
  "Subtracting the two positions gives ~\\overrightarrow{UV}=\\frac25\\overrightarrow{AB}~.","Therefore ~UV=(2/5)(35)=14~ cm.");
ask("A sufficient argument","P, Q and R are distinct. Which fact alone proves they are collinear?",
  "dvRatio",[1,2,7,5,1,2],"~\\overrightarrow{PR}=3\\overrightarrow{PQ}~","Check for the same start and a scalar multiple.",
  "Two displacements with the same start and one a scalar multiple of the other lie on a single line.","Equal distances alone can also occur in a triangle.",
  ["~PR=PQ~","~\\overrightarrow{PR}=3\\overrightarrow{PQ}~","~QR=2PQ~"]);
const median="In triangle OAB, A and B have positions a and b. M bisects AB and V bisects OB. ";
ask("The median from O",median+"G lies two thirds of the way from O to M. Give the coefficients of a then b in OG.",
  "dvProof",[9,0,3,9,2],["1/3","1/3"],"Use the midpoint position of M.",
  "~\\overrightarrow{OG}=\\frac23\\cdot\\frac12(\\mathbf a+\\mathbf b)~.","Simplify to coefficients one third and one third.","ordered");
ask("The median from A",median+"Give the coefficients of a then b in AV.",
  "dvProof",[9,0,3,9,2],[-1,"1/2"],"Take the path AO then OV.",
  "AO has position change ~-\\mathbf a~ and OV has ~\\mathbf b/2~.","The sum is ~-\\mathbf a+\\frac12\\mathbf b~.","ordered");
ask("A point on AV",median+"H lies two thirds of the way from A to V. Give the coefficients of a then b in OH.",
  "dvProof",[9,0,3,9,2],["1/3","1/3"],"Add two thirds of AV to OA.",
  "~\\overrightarrow{OH}=\\mathbf a+\\frac23(-\\mathbf a+\\frac12\\mathbf b)~.","Collect terms to obtain one third of each position vector.","ordered");
ask("Check the meeting point",median+"Take A(9, 0) and B(3, 9). Find the coordinates of the point two thirds of the way along both medians from their vertices.",
  "dvProof",[9,0,3,9,2],[4,3],"Add the positions of O, A and B and divide by 3.",
  "M is (6, 4.5). Two thirds of OM gives (4, 3).","From A, two thirds of the step to V(1.5, 4.5) is (−5, 3). This also gives (4, 3).","ordered");
ask("Why the medians meet",median+"Points G on OM and H on AV have the same position vector. What proves that G and H are the same point?",
  "dvProof",[9,0,3,9,2],"Both vectors have the same start, direction and length","Start the two arrows at the same origin.",
  "Equal position vectors are identical displacements from O. Their tips coincide.","Here each position is one third of the sum of a and b. The third median gives the same expression on exchanging A and B.",
  ["They are the same distance from O","The medians have equal length","Both vectors have the same start, direction and length"]);

section("Exit check",calc,4,[146,147,148],"Check signs, use magnitude for distance and explain the final ratio.");
ask("Exit · reverse a displacement","A(−1, 5) and B(7, 2) are given. Find the column entries of ~\\overrightarrow{BA}~.",
  "dvSegment",[-1,5,7,2,1],[-8,3],"Read the vector from B to A.",
  "Subtract B from A component by component.","The change is (−1 − 7, 5 − 2) = (−8, 3).","ordered");
ask("Exit · length of the result","If ~\\mathbf u=~"+vec([4,3])+" and ~\\mathbf v=~"+vec([2,-2])+", find ~|2\\mathbf u-\\mathbf v|~.",
  "dvPath",[4,3,2,-2,2,-1,0],10,"Combine columns before using Pythagoras.",
  "The resultant is (8, 6) − (2, −2) = (6, 8).","Its magnitude is ~\\sqrt{36+64}=10~.");
ask("Exit · ratio point","P divides the segment from A(−1, 5) to B(11, −1) with AP : PB = 1 : 2. Give the position vector of P.",
  "dvRatio",[-1,5,11,-1,1,2],[3,3],"Take one third of the displacement from A to B.",
  "One third of (12, −6) is (4, −2).","Add that step to A to obtain P(3, 3).","ordered");

export const vectorsDeck=assemble(course[127],groups,cards,{model:"dvPath",seed:[3,1,-1,4,1,1,0]},{
  hook:"If a walker changes the order of two fixed displacements, does the endpoint move? Can the length of the direct arrow equal the full walk?",
  objective:"Use directed segments, column arithmetic, magnitudes and position vectors to divide a line and prove geometric relationships.",
  success:"I can trace a signed vector, calculate its magnitude and justify equal positions, parallelism or collinearity with a route calculation.",
  codes:"E7.2 · C7.1 / E7.1 · E7.4 · E7.3",
  homework:"Design two different walks between the same points and compare their displacements. For Extended, choose an oblique triangle and prove the midpoint segment is half the third side. Check with coordinates.",
  examples,notes:[
    ["Core link","Use Q7–8 and Q33–38 for translations. The remaining vector arithmetic, magnitude and geometry are Extended."],
    ["Notation","O is the origin unless named otherwise. In a vector calculation AB denotes the directed vector from A to B. For a distance or a ratio of lengths, AB denotes its magnitude. Enter horizontal then vertical components."],
    ["Scalars","A negative factor reverses direction. Multiply both entries. The magnitude scales by the absolute factor."],
    ["Paths","Follow arrows head to tail. For positions a and b, ~\\overrightarrow{AB}=\\mathbf b-\\mathbf a~."],
    ["Magnitude","A vector with entries x and y has length ~\\sqrt{x^2+y^2}~. Square the signed entries before adding."],
    ["Proof","Equal position vectors give one point. Parallel non-zero displacements with a shared start give collinearity. An internal ratio of m : n means travel ~m/(m+n)~ of the way from the first end."]
  ]
});
