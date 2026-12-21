// Public, original, ungraded investigations for 0580 C1.1 / E1.1.
// For exercises with several inputs, the numerical answer is generated from the same data.
import {assemble,course,type Card,type FactorModel,type Section} from "./public-lesson";
import {commonDivisors,divisors,firstMeeting} from "./public-factor-tools";

const groups:Section[]=[
  {title:"Finding multiples",min:7,start:1,picks:[1,5,12],aim:"Recognise a multiple and respect both ends of an interval."},
  {title:"Meeting again",min:9,start:15,picks:[15,20,27],aim:"Find the lowest common multiple (LCM) and use it to predict coincidences."},
  {title:"Factor pairs",min:8,start:29,picks:[29,34,42],aim:"Build rectangles and justify when the search is complete."},
  {title:"Common factors",min:6,start:45,picks:[45,51],aim:"List shared divisors and identify the highest common factor (HCF)."},
  {title:"Equal cuts",min:6,start:59,picks:[59,65],aim:"Choose the longest exact cut and count the pieces."},
  {title:"Identical kits",min:6,start:70,picks:[70,75],aim:"Distinguish the number of kits from their contents."},
  {title:"Rebuild a pair",min:7,start:80,picks:[80,85],aim:"Recover missing integers and justify uniqueness."},
  {title:"Which method?",min:4,start:90,picks:[92],aim:"Decide what divides what in an unfamiliar problem."},
  {title:"Exit check",min:7,start:95,picks:[95,96,97],aim:"Solve three independent questions without the model first."}
];

const cards:Card[]=[];
type Answer=number|string|number[];
function ask(title:string,prompt:string,model:FactorModel,seed:number[],value:Answer,hint:string,
  first:string,second:string,options?:string[],ordered=false){
  cards.push({n:cards.length+1,title,prompt,model,seed,answer:String(value),hint,steps:[first,second],
    format:options?"pick":Array.isArray(value)?ordered?"ordered":"set":"value",choices:options});
}
const seq=(a:number,b:number)=>Array.from({length:b-a+1},(_,i)=>a+i);
const list=(xs:number[])=>xs.join(", ");
const hcf=(a:number,b:number)=>commonDivisors(a,b).at(-1)!;
const meet=firstMeeting;

// 01–14 · A jumping counter, whole groups and open or closed endpoints.
ask("Landing squares","A counter starts on 0 and moves six squares each turn. Select all the numbered squares it can land on in a positive number of turns.","track",[6,1],"12|30|48","Divide the square number by the jump length.","The quotients for 12, 30 and 48 are 2, 5 and 8 whole turns.","There is no whole number of six-square jumps to 14, 27 or 50.",["12","14","27","30","48","50"]);
ask("Reverse the sentence","A display has 63 lights in 7 equal rows. Which statements are true?","array",[63,7],"7 divides 63|63 is a multiple of 7","Write a product with 63 as its result.","~7\\times9=63~, so 7 divides 63 exactly.","This makes 63 a multiple of 7. Reversing the two numbers changes the claim.",["7 divides 63","63 divides 7","7 is a multiple of 63","63 is a multiple of 7"]);
for(const [a,b] of [[9,7],[12,8]]){
  ask("Jump "+b+" on the "+a+" track","Starting at zero, take "+b+" jumps of length "+a+". Which number do you reach?","track",[a,2],a*b,"Zero is the starting point, before the first jump.","Each jump adds "+a+". The first two landings are "+a+" and "+(2*a)+".","The landing is ~"+b+"\\times"+a+"="+(a*b)+"~.");
}
ask("Two closed gates","A light is fitted at every eighth metre from the start of a path. List all the light positions in metres strictly between 24 and 59.","track",[8,3],[32,40,48,56],"Do not include 24, even though it is a multiple.","The first permitted multiplier is 4. The last is 7 because ~8\\times8=64~.","The positions are 32, 40, 48 and 56 metres.");
for(const [a,lo,hi] of [[7,28,50],[11,40,77],[9,27,54]]){
  const start=Math.ceil(lo/a),end=Math.floor(hi/a);
  ask("The "+a+" trail from "+lo,"Record all multiples of "+a+" from "+lo+" to "+hi+", including either endpoint if it qualifies.","track",[a,start],seq(start,end).map(k=>k*a),"Check both endpoints by division.","Use whole multipliers from "+start+" through "+end+".","The complete list is "+list(seq(start,end).map(k=>k*a))+".");
}
ask("A step before zero","Which cards are multiples of 9 if any integer multiplier is allowed?","track",[9,0],"−27|0|18","A multiplier can be negative or zero.","Multiply 9 by −3, 0 and 2 to get −27, 0 and 18.","The remaining cards do not divide by 9 exactly.",["−27","−15","0","18","32"]);
ask("A missing step size","Three consecutive positive multiples of one integer are 52, 65 and 78. What is the integer?","track",[5,4],13,"Use the gap between consecutive landings.","~65-52=13~ and ~78-65=13~.","The values are 4, 5 and 6 times 13.");
ask("A broken meter","A printer prints 14 labels per sheet, one label at a time. It has printed 118 labels so far. How many more labels will finish the current sheet?","track",[14,8],8,"Find the next multiple above 118.","Eight sheets give 112 labels. The next sheet ends at 126.","The gap is ~126-118=8~ labels.");
ask("The last marker","A cyclist passes a marker every 12 km. The start is at 0 km. How many markers are passed after 30 km and up to and including 96 km?","track",[12,3],6,"Count valid multipliers, not the difference in distances.","The first is ~3\\times12=36~ and the last is ~8\\times12=96~.","There are ~8-3+1=6~ markers.");
ask("A false stopping rule","A pupil says 180 is the greatest multiple of 15. Give the smallest multiple of 15 greater than 180.","track",[15,12],195,"One more jump is always possible.","~180=12\\times15~. Increase the multiplier by 1.","~13\\times15=195~. Adding another 15 always produces a larger multiple.");
ask("A row of lockers","The first positive multiple of an integer is printed on locker 1, the second on locker 2 and so on. Locker 8 shows 136. What appears on locker 5?","track",[17,1],85,"Find the common jump before moving to locker 5.","The jump is ~136\\div8=17~.","Locker 5 shows ~5\\times17=85~.");

// 15–28 · Positive common multiples. Zero is the shared start, never a repeat.
ask("The first duet","A drum sounds every 4 beats and a triangle every 6 beats. They sound together at beat 0. List the next three beats on which they sound together.","cycles",[4,6,8],[12,24,36],"Mark both rhythms. Do not count the starting beat.","The triangle sounds at beats 6, 12, 18 and so on. The first positive beat on that list divisible by 4 is 12.","The pattern repeats every 12 beats. The next coincidences are at beats 12, 24 and 36.");
for(const [a,b] of [[5,8],[6,18],[8,14],[9,15]]){
  const m=meet(a,b);
  ask("Overlap of "+a+" and "+b,"List the first four positive common multiples of "+a+" and "+b+".","cycles",[a,b,b],seq(1,4).map(i=>m*i),"Find the first shared landing, then repeat the same distance.","The first multiple of "+b+" divisible by "+a+" is ~"+(m/b)+"\\times"+b+"="+m+"~.","Take one, two, three and four copies of "+m+" to obtain "+list(seq(1,4).map(i=>m*i))+".");
}
ask("A longer show","Two stage lamps flash together at the start of a 100-second show. They then flash every 8 seconds and every 12 seconds. How many more simultaneous flashes occur during the show?","cycles",[8,12,12],4,"Count only positive multiples of the repeat time.","The lowest common multiple (LCM) of 8 and 12 is 24. Shared flashes occur at 24, 48, 72 and 96 seconds.","There are four. The next would be at 120 seconds.");
ask("Clock check","A ferry leaves every 18 minutes and a water taxi every 24 minutes. Both leave at 09:35. Enter the hour and minutes of their next shared departure, in that order.","cycles",[18,24,36],[10,47],"Find the repeat time before adjusting the clock.","~18\\times4=24\\times3=72~ is the first meeting in minutes.","Adding 1 hour 12 minutes to 09:35 gives 10:47.",undefined,true);
ask("The first after lunch","Two sensors upload together at noon, then every 10 and 16 minutes. How many minutes after noon is their first shared upload strictly after 14:00?","cycles",[10,16,32],160,"Compare the common period with 120 minutes.","The lowest common multiple is 80, which is before the threshold.","Two periods take 160 minutes, the first shared time after 14:00.");
ask("An impossible badge","A badge number must be a positive multiple of both 7 and 9 and be less than 60. How many numbers qualify?","cycles",[7,9,21],0,"Find the first possible positive number.","The first shared positive multiple is 63, since 7 and 9 share no factor above 1.","No positive number below 60 qualifies. The answer is zero.");
for(const [a,b,cap] of [[3,5,50],[6,10,120],[4,9,140]]){
  const m=meet(a,b),k=Math.floor(cap/m);
  ask("Last overlap up to "+cap,"Find the largest integer no greater than "+cap+" that is a multiple of both "+a+" and "+b+".","cycles",[a,b,b],k*m,"There is a largest answer here because the range has an upper bound.","The first positive common multiple is "+m+". All positive overlaps are multiples of "+m+".","~"+k+"\\times"+m+"="+(k*m)+"~ fits, but "+((k+1)*m)+" exceeds the limit.");
}
ask("No final meeting","A pupil claims that 90 is the greatest common multiple of 6 and 15. Which cards are counterexamples?","cycles",[6,15,90],"120|150|180","Each counterexample must exceed 90 and be divisible by both numbers.","All common multiples here are multiples of 30. The claim concerns numbers above 90.","The cards 120, 150 and 180 show the claim fails. There is no greatest common multiple.",["60","90","105","120","150","165","180"]);
ask("Three performances","A carousel makes a full turn in 6 seconds, a wheel in 10 seconds and a light beam in 15 seconds. They start aligned. How many seconds before they all first return to their starting positions together?","cycles",[6,10,15],30,"First combine the two shorter periods.","The first common positive multiple of 6 and 10 is 30.","Since 30 is also divisible by 15, all three return after 30 seconds.");

// 29–44 · Count complementary pairs only once.
ask("The mosaic maker","Use all 36 tiles to form rectangles with whole-number sides. Rotating a rectangle does not make a new design. How many designs are possible?","array",[36,5],5,"Organise the pairs by their shorter side.","The pairs are ~1\\times36~, ~2\\times18~, ~3\\times12~, ~4\\times9~ and ~6\\times6~.","Count the square once. Larger first sides repeat one of these five designs.");
for(const n of [26,40,45,49,72]){
  const ds=divisors(n), small=ds.filter(i=>i*i<=n);
  ask("The complete list for "+n,"Find every positive factor of "+n+". Pair each one with its partner, then enter each distinct factor once.","array",[n,5],ds,"Stop testing new smaller sides once the sides meet or cross.","The pairs are "+small.map(i=>"~"+i+"\\times"+(n/i)+"~").join(", ")+".","List both entries from each pair"+(Number.isInteger(Math.sqrt(n))?", recording the square root only once":"")+". The factors are "+list(ds)+".");
}
ask("A square in the list","Which positive integers shown have an odd number of positive factors?","array",[25,4],"16|25|64","A self-paired factor changes the parity of the count.","The divisors of a non-square come in distinct pairs. A perfect square has just one self-paired divisor.","The squares here are 16, 25 and 64.",["12","16","18","25","48","64"]);
ask("Only two choices","A rectangle with 77 unit tiles has both sides longer than 1. Find its two side lengths, shorter first.","array",[77,6],[7,11],"Test possible short sides up to the square root.","The factor pairs of 77 are (1, 77) and (7, 11).","Only 7 and 11 satisfy the restriction.",undefined,true);
ask("A prime number of seats","Forty-three chairs must be arranged in equal rows with no surplus. How many possible row lengths are greater than 1 and less than 43?","array",[43,6],0,"A non-trivial factor pair would have a smaller member below 7.","None of 2, 3 and 5 divides 43. These are all the possible prime divisors below 7.","So 43 is prime and no permitted row length exists.");
for(const [n,width] of [[58,7],[83,9],[99,12]]){
  const rows=Math.floor(n/width),r=n%width;
  ask("Unused tiles from "+n,"A tray has room for "+width+" tiles per row. With "+n+" tiles, how many complete rows can be filled and how many tiles are left? Give the two counts in order.","array",[n,width],[rows,r],"The remainder is smaller than one row.","~"+width+"\\times"+rows+"="+(n-r)+"~ tiles fill complete rows.","Subtract to find "+r+" spare tiles. There are "+rows+" complete rows.",undefined,true);
}
ask("A short side sets the limit","A rectangle covers 96 square units. Its sides are positive integers. What is the largest possible length of its shorter side?","array",[96,7],8,"The shorter side cannot exceed the square root of 96.","A short side of 10 would need at least 100 tiles. Nine does not divide 96.","Eight divides 96, giving an 8 by 12 rectangle. The answer is 8.");
ask("Count without double counting","How many different rectangles have area 64 square units and whole-number side lengths? Include the square and ignore rotations.","array",[64,4],4,"Examine the factor pairs up to 8.","The pairs are (1, 64), (2, 32), (4, 16) and (8, 8).","There are four rectangles, even though there are seven different factors.");
ask("An omitted factor","A student lists the factors of 54 as 1, 2, 3, 6, 9, 27 and 54. Which positive factor is missing?","array",[54,4],18,"Pair every value with the one that makes 54.","The pairs using 1, 2 and 6 have partners 54, 27 and 9. The factor 3 still needs a partner.","~54\\div3=18~, the missing factor.");
ask("Reduce the boundary","A rectangle of area 48 square units has whole-number side lengths. What is the smallest perimeter, in units?","array",[48,4],28,"Test all five pairs, including those close together.","The side lengths are (1, 48), (2, 24), (3, 16), (4, 12) and (6, 8). Their sums are 49, 26, 19, 16 and 14.","The smallest doubled sum is ~2(6+8)=28~.");

// 45–58 · Divisibility on both sides.
for(const [a,b] of [[24,36],[28,42],[35,55],[48,80],[27,40],[45,90]]){
  const common=commonDivisors(a,b);
  ask("Shared divisors of "+a+" and "+b,"List all the positive common factors of "+a+" and "+b+". Explain why your list is complete.","common",[a,b,5],common,"Start with all the factors of the smaller number.","The positive factors of "+a+" are "+list(divisors(a))+".","Keep only those that divide "+b+" exactly. The complete shared list is "+list(common)+".");
}
ask("The greatest surviving card","Each pupil holds one card. Every positive factor of 84 appears once. Pupils sit down unless their number also divides 60. What is the largest number held by a pupil still standing?","common",[84,60,7],12,"A large card must divide both numbers, not just one.","The shared divisors are 1, 2, 3, 4, 6 and 12.","The highest common factor (HCF) is 12.");
for(const [a,b] of [[54,72],[32,56],[63,81],[42,70]]){
  const k=hcf(a,b);
  ask("The HCF of "+a+" and "+b,"Find the highest common factor of "+a+" and "+b+". Explain how you rule out a larger factor.","common",[a,b,4],k,"List all shared factors, or reduce both numbers by your proposed HCF.","The common factors are "+list(commonDivisors(a,b))+".","The greatest is "+k+". Dividing both numbers by it leaves "+a/k+" and "+b/k+", which have no common factor above 1.");
}
ask("Two composites can be coprime","Which pairs share no positive factor other than 1?","common",[14,25,4],"8 and 9|14 and 25","Coprime does not require either number to be prime.","The prime factors in each of (8, 9) and (14, 25) are disjoint.","The other pairs both have factors above 1 in common, namely 3 and 7 respectively.",["8 and 9","12 and 21","14 and 25","35 and 49"]);
ask("A common divisor of three","Find the greatest integer that divides 48, 72 and 108 exactly.","common",[48,72,8],12,"Reduce the first pair, then include the third number.","The HCF of 48 and 72 is 24. Any factor of all three must divide 24.","The HCF of 24 and 108 is 12.");
ask("A claim about the smaller number","The HCF of 16 and an integer greater than 16 is 16. Which numbers on the cards could be the larger integer?","common",[16,38,8],"32|48|80","If the smaller number is the HCF, it must divide the larger number.","The possible values are multiples of 16.","The cards 32, 48 and 80 equal 16 multiplied by 2, 3 and 5 respectively.",["24","32","40","48","72","80"]);

// 59–69 · Distinguish cut size, piece count and number of cuts.
for(const [a,b,material] of [[42,63,"paper streamers"],[56,80,"ribbons"],[72,90,"fabric strips"] ] as const){
  const k=hcf(a,b);
  ask("Equal lengths of "+material,"Two "+material+" measure "+a+" cm and "+b+" cm. Cut both into equal whole-centimetre lengths, leaving nothing. What is the longest possible length in centimetres?","cuts",[a,b,5],k,"An acceptable length divides each strip exactly.","The possible lengths in centimetres are "+list(commonDivisors(a,b))+".","Use "+k+" cm. This gives "+a/k+" pieces and "+b/k+" pieces with no waste.");
}
ask("Choose the blades","A cutter takes 30 cm and 54 cm strips. Which blade settings, in centimetres, divide both strips into equal pieces with no waste?","cuts",[30,54,4],"2|3|6","Test both strips for a remainder.","The shared divisors of 30 and 54 are 1, 2, 3 and 6.","Of the offered settings, 2, 3 and 6 work.",["2","3","5","6","9","10"]);
ask("Count the offcuts","A ribbon is 67 cm long. It is cut into as many 8 cm lengths as possible. How many centimetres remain?","cuts",[67,32,8],3,"Find the largest multiple of eight that fits.","Eight lengths use ~8\\times8=64~ cm.","The unused length is ~67-64=3~ cm.");
ask("Only a limited choice","Two rails are 48 cm and 72 cm long. The available equal cut lengths are 6, 8, 9 and 16 cm. What is the longest available length that leaves no waste?","cuts",[48,72,9],8,"The actual HCF may not be available.","The HCF is 24. Of the choices, only 6 and 8 divide 24.","Choose 8 cm. Nine fails on the first rail and 16 fails on the second.");
ask("Pieces are not cuts","Two strips of 36 cm and 60 cm are cut separately into the longest possible equal lengths without waste. Each cut splits a single piece in two. How many cuts are needed altogether?","cuts",[36,60,8],6,"First find the number of pieces made from each original strip.","The factors of 36 above 12 are 18 and 36. Neither divides 60. The longest length is 12 cm, giving 3 and 5 pieces.","The first needs 2 cuts and the second needs 4 cuts. The total is 6.");
ask("A roll too short","Rolls measuring 54 cm and 75 cm are cut into 9 cm pieces. How much ribbon in centimetres is left over altogether? Do not join offcuts.","cuts",[54,75,9],3,"Work out the remainder from each roll separately.","The first roll gives six pieces with no waste. The second gives eight pieces using 72 cm.","Only the second has a remainder, which is ~75-72=3~ cm.");
ask("Exactly twelve pieces","Lengths of 50 cm and 70 cm are cut into 12 pieces in total, all the same length, with no waste. Find the length of each piece in centimetres.","cuts",[50,70,6],10,"Combine the lengths for the calculation, then check each strip separately.","The total is 120 cm. Dividing by 12 gives 10 cm per piece.","This is possible because the strips make 5 and 7 whole pieces.");
ask("Make one adjustment","A 48 cm rail is kept unchanged. A 65 cm rail can be shortened. How many centimetres must be removed at least to cut both remaining rails into exact 12 cm lengths?","cuts",[48,65,12],5,"Use the largest multiple of 12 below 65.","The first rail is already a multiple of 12. The last complete length on the other ends at 60 cm.","Remove ~65-60=5~ cm.");
ask("One square tile size","A rectangular panel is 84 cm by 96 cm. Cover it with the largest identical square tiles that fit exactly, in rows parallel to the edges. How many tiles are needed?","cuts",[84,96,8],56,"The HCF gives a side length. The question asks for a count.","The HCF is 12 cm. This gives 7 rows and 8 columns.","The panel needs ~7\\times8=56~ tiles.");

// 70–79 · Equal contents, with and without a restriction.
for(const [a,b,x,y] of [[32,48,"pens","cards"],[45,60,"pins","badges"],[54,81,"beads","rings"]] as const){
  const k=hcf(a,b);
  ask("Pack "+x+" and "+y,"A club has "+a+" "+x+" and "+b+" "+y+". Every kit must receive the same number of each item, using all the stock. What is the greatest number of kits?","kits",[a,b,6],k,"The kit count must divide both stock counts.","The common divisors are "+list(commonDivisors(a,b))+". The largest is "+k+".","Make "+k+" kits, each with "+a/k+" "+x+" and "+b/k+" "+y+".");
}
ask("Contents of one box","A museum shares 28 fossils and 42 replicas among the largest possible number of identical boxes with no leftovers. Enter the number of fossils and the number of replicas in one box, in that order.","kits",[28,42,4],[2,3],"The HCF gives the number of boxes.","There are 14 boxes because the HCF of 28 and 42 is 14.","Each box contains ~28\\div14=2~ fossils and ~42\\div14=3~ replicas.",undefined,true);
ask("All possible group counts","A project has 20 editors and 30 artists. Form at least two identical teams using everyone. List all possible numbers of teams.","kits",[20,30,4],[2,5,10],"The number of teams must be a factor of each headcount.","The common factors are 1, 2, 5 and 10.","One team is not allowed. That leaves 2, 5 and 10.");
ask("A shortage at the desk","There are 35 pencils and 46 stickers. Make 7 identical packs with as many whole items of each type as possible. How many stickers remain?","kits",[35,46,7],4,"Find the largest multiple of 7 at most 46.","The pencils divide exactly. The stickers give six per pack, using 42.","The remaining sticker count is ~46-42=4~.");
ask("A minimum in each bag","Divide 36 red counters and 60 blue counters into the greatest possible number of identical bags. Use every counter. Each bag needs at least 4 red counters. How many bags are possible?","kits",[36,60,12],6,"Check the red count even if the HCF divides both stock totals.","The shared factors are 1, 2, 3, 4, 6 and 12. Twelve bags would give only 3 red counters per bag.","Six bags give 6 red and 10 blue each, so 6 is the largest permitted count.");
ask("A box on every desk","A teacher wants one identical pack for each of 8 desks. There are 48 sheets and 34 clips. How many extra clips must be bought at least to use all items?","kits",[48,34,8],6,"Find the first multiple of eight at least 34.","The sheets give six per desk. The next multiple of 8 after 34 is 40.","Buy 6 clips to give five clips per desk.");
ask("Three ingredients","An art room has 40 brushes, 56 sponges and 72 trays. Share them all equally among as many tables as possible. How many tables can there be?","kits",[40,56,6],8,"Check whether the third count is divisible by the HCF of the first two.","The HCF of 40 and 56 is 8. The third stock gives ~72\\div8=9~ trays per table.","Eight tables work. More cannot divide the first two counts exactly.");
ask("Choose every possible kit count","There are 42 bolts and 70 washers. Every item goes into an identical kit. Which proposed counts of kits are possible?","kits",[42,70,5],"2|7|14","Test a proposed kit count on both types of part.","The HCF is 14, so use its factors.","The available counts that divide 14 are 2, 7 and 14.",["2","3","5","6","7","10","14"]);

// 80–89 · Reverse problems. The model accepts two proposed numbers and reports both tests.
ask("Find the hidden partner","Two positive integers have HCF 6 and LCM 72. One is 18. Find the other.","mystery",[18,12,6,72],24,"The partner must divide 72 and be a multiple of 6.","Call the other integer ~b~. For two positive integers their product equals the product of their HCF and LCM. Here ~18b=6\\times72~.","So ~b=24~. The HCF of 18 and 24 is 6 and their first shared positive multiple is 72.");
for(const [a,b] of [[16,28],[24,40],[15,35],[27,45]]){
  const k=hcf(a,b),m=meet(a,b);
  ask("One card shows "+a,"The HCF of two positive integers is "+k+" and their LCM is "+m+". One integer is "+a+". Find the other.","mystery",[a,k,k,m],b,"Multiply the HCF and LCM, then divide by the known integer.","The product is ~"+k+"\\times"+m+"="+a*b+"~. Divide by "+a+" to obtain "+b+".","After dividing the two integers by "+k+", the results "+a/k+" and "+b/k+" share only 1. The LCM is "+m+".");
}
ask("Which pairs work?","Select every pair of positive integers with HCF 4 and LCM 60.","mystery",[12,12,4,60],"4 and 60|12 and 20","The product must be 240, but this test alone is insufficient.","The pairs (4, 60) and (12, 20) have product 240 and HCF 4.","The pair (8, 30) also has product 240, but its HCF is 2. The pair (12, 24) has HCF 12.",["4 and 60","8 and 30","12 and 20","12 and 24"]);
ask("A pair, neither equal to the HCF","Two integers are both greater than 5. Their HCF is 5 and their LCM is 60. Enter both integers in increasing order and justify uniqueness.","mystery",[10,30,5,60],[15,20],"Divide both numbers by 5. The reduced pair must be coprime and have product 12.","The possible reduced pairs are (1, 12), (2, 6) and (3, 4). The first uses 1 and the second is not coprime.","Only (3, 4) remains. Multiply by 5 to recover 15 and 20.",undefined,true);
ask("Impossible targets","Can two positive integers have HCF 8 and LCM 54?","mystery",[8,54,8,54],"No","Every shared multiple must be divisible by the HCF.","Both integers would be multiples of 8, so every common multiple would also be a multiple of 8.","The number 54 is not divisible by 8. There is no such pair.",["Yes","No"]);
ask("Equal ends","The HCF and the LCM of two positive integers are both 21. What is the sum of the integers?","mystery",[7,21,21,21],42,"Each integer must be a multiple of 21 and a factor of 21.","The only positive integer satisfying both conditions is 21.","Both numbers are 21, so their sum is 42.");
ask("A narrow gap","Two positive integers have HCF 3 and LCM 90. Their difference is 3. Enter the smaller number first, then the larger.","mystery",[6,45,3,90],[15,18],"Divide both numbers by 3. The new difference is 1.","The reduced numbers have product 30 and must be consecutive. The only such factors are 5 and 6.","Multiply both by 3. The original pair is 15 and 18, with difference 3.",undefined,true);

// 90–94 · Choose the operation from the constraint.
ask("Box size or batch size?","A bakery wants the smallest positive batch of rolls that fills either boxes of 8 or boxes of 14 exactly. Which operation gives this batch size?","cycles",[8,14,28],"LCM","Does a box count divide the batch size, or must the batch size divide the box count?","The batch size must be divisible by both 8 and 14.","Use the LCM. The first possible batch contains 56 rolls.",["HCF","LCM","Difference"]);
ask("A matching border","A rectangular garden is 18 m by 30 m. Posts go at every corner and at a constant whole-metre spacing around the edge. Find the largest possible spacing in metres.","cuts",[18,30,4],6,"The spacing must fit along each side separately.","The spacing divides both 18 and 30. Their common factors are 1, 2, 3 and 6.","The largest possible spacing is 6 m.");
ask("Same numbers, different jobs","A workshop has 12 metal beads and 18 glass beads. Find the greatest number of identical sets using every bead. A supplier sells cords in packs of 12 or packs of 18. Find the smallest positive total of cords obtainable using either pack size alone. Give the two answers in order.","common",[12,18,4],[6,36],"A set count divides both totals. A cord total must be divisible by both pack sizes.","The HCF of 12 and 18 is 6, giving 2 metal and 3 glass beads per set.","The LCM is 36. Three packs of 12 or two packs of 18 give the same total.",undefined,true);
ask("Two tracks, different starts","A red robot marks 0 and then every 6 metres. A blue robot marks 3 and then every 6 metres. How many shared marks are there between 0 and 60 metres inclusive?","track",[6,1],0,"Do the robots start on the same mark?","Every red mark is divisible by 6. Every blue mark leaves remainder 3 on division by 6.","No mark has both remainders. There are zero shared marks.");
ask("A missing start","A fountain sprays every 9 minutes and a lamp blinks every 12 minutes. They coincide at 15:18. When was their immediately preceding coincidence? Enter hour and minutes in that order using the 24-hour clock.","cycles",[9,12,18],[14,42],"Subtract one complete common period.","The lowest common multiple of 9 and 12 is 36.","Subtracting 36 minutes from 15:18 gives 14:42.",undefined,true);

// 95–97 · Independent exit check.
ask("Exit · Find every landing","List all multiples of 13 strictly between 39 and 100.","track",[13,3],[52,65,78,91],"Test the first and last multipliers separately.","The multiplier 3 gives the excluded boundary. The multiplier 8 gives 104, which is too large.","Use 4, 5, 6 and 7 to obtain 52, 65, 78 and 91.");
ask("Exit · Equal strips","A banner uses strips of length 66 cm and 90 cm. They are divided into the longest equal pieces with no waste. Give the piece length in centimetres and then the total number of pieces.","cuts",[66,90,4],[6,26],"A length and a count have different meanings here.","The common factors are 1, 2, 3 and 6. The longest piece is 6 cm.","There are 11 pieces from the first strip and 15 from the second, giving 26 altogether.",undefined,true);
ask("Exit · Return to the start","Two automated carts leave a depot together. One completes a circuit in 12 minutes, the other in 20 minutes. Find the first time in minutes when both return to the depot together and the number of circuits completed by the faster cart. Enter time, then circuits.","cycles",[12,20,24],[60,5],"Find the first shared positive return time. The faster cart takes fewer minutes per circuit.","The first common positive multiple is 60. The carts have both finished whole circuits.","The faster cart completes ~60\\div12=5~ circuits. The other completes 3.",undefined,true);

export const factorsDeck=assemble(course[1],groups,cards,{model:"cycles",seed:[4,6,8]},{
  hook:"When do two rhythms meet, and how is that different from sharing a collection?",
  objective:"Identify positive multiples and factor pairs. Use common factors and common multiples to solve problems.",
  success:"I can explain what must divide what, choose HCF or LCM and check the units of my answer.",
  codes:"C1.1 / E1.1",
  homework:"Design two questions using 16 and 24. In one the answer should be 8. In the other it should be 48. Explain why each answer fits.",
  examples:[
    ["Follow a jumping counter","For jumps of 5, the positive landings are 5, 10, 15 and so on. A gate strictly between 10 and 24 admits 15 and 20. The landing at 10 is excluded."],
    ["Find a shared beat","For periods 3 and 8, list 8, 16 and 24. The first one divisible by 3 is 24, the lowest common multiple (LCM). The next shared beat is 48. The starting beat 0 does not count as a repeat."],
    ["Find every pair","For 20 tiles, try short sides from 1 through 4. The arrangements are ~1\\times20~, ~2\\times10~ and ~4\\times5~. At 5 the sides have already swapped."],
    ["Intersect two lists","The factors of 10 are 1, 2, 5 and 10. The factors of 15 are 1, 3, 5 and 15. The common factors are 1 and 5, so the highest common factor (HCF) is 5."],
    ["Count pieces and cuts","A strip of 20 cm cut every 4 cm gives five pieces. The last piece is already separate after the fourth cut."],
    ["Pack identical kits","With 15 clips and 25 cards the greatest possible kit count is 5. Each kit contains 3 clips and 5 cards. Multiply each count by 5 to check."],
    ["Scale down first","With HCF 2 and LCM 30, divide both integers by 2. The smaller pair has HCF 1 and LCM 15. With no shared prime factors, its product is 15. The coprime pairs (1, 15) and (3, 5) give (2, 30) and (6, 10)."],
    ["Choose a direction","For an equal step that fits 10 and 14, the greatest length is their HCF, 2. For the first shared positive landing of steps 10 and 14, use their LCM, 70."]
  ],
  notes:[
    ["Factors and multiples","If ~a\\times b=c~ with positive integers, a and b are factors of c. The number c is a multiple of both. Every positive integer divides zero, but a list of positive multiples starts above zero."],
    ["The highest common factor","For exact cuts or identical groups, the answer must divide each total. Find all shared factors and take the largest one allowed by the question. A square has one self-paired factor."],
    ["The lowest common multiple","For a repeat from a shared start, the time must be a positive multiple of each period. The first one is the LCM. Check for different starting points or a time limit."],
    ["Why the product works","If the HCF is h, write the two integers as ~hu~ and ~hv~. Now u and v have no common factor above 1. Their first shared positive multiple is ~uv~, so the original LCM is ~huv~. Multiplying by h gives ~h^2uv=(hu)(hv)~. This identity is for a pair of positive integers."],
    ["Check the final quantity","The length of a piece, the number of pieces and the number of individual cuts are different. After choosing a divisor, divide each original length by it and check for a remainder."]
  ]
});
