import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {DirectedModel} from "./public-directed-tools";

const {groups,cards,examples,section,ask}=lessonCards<DirectedModel>();
const arithmetic="operations-signed",ordering="ordering-signed-values",clocks="time-clocks";

section("Where is zero?",arithmetic,5,[1,5],"Describe a position relative to a chosen reference.",
  ["A new zero","A rock at 3 m above sea level is 5 m below a bridge at 8 m. Relative to the bridge its position is ~3-8=-5~ m."]);
ask("Under the jetty","A diver is 7 m below the water surface. Take the surface as zero and upwards as positive. Write the diver’s signed position in metres.","elevation",[-7,0],-7,
  "Which direction takes you from the surface to the diver?","Going down gives a negative change.","Seven metres down from zero gives ~0-7=-7~ m.");
ask("Between two decks","Deck 0 is the entrance. A lift stops on deck −4. It then goes up to deck 3. How many deck intervals has it travelled?","elevation",[3,-4],7,
  "Count the intervals up to deck 0 first.","It takes 4 intervals to reach the entrance.","There are 3 more to deck 3, making ~4+3=7~.");
ask("A reference underground","A tunnel is at −13 m and a platform is at −5 m relative to street level. Give the signed height of the tunnel relative to the platform in metres, positive upwards.","elevation",[-13,-5],-8,
  "Use the platform as the new zero.","Subtract the platform reading from the tunnel reading.","The result is ~-13-(-5)=-8~ m, so the tunnel is lower.");
ask("Exactly level","The tip of a floating gauge and its reference mark both stand at −6 cm on a wall scale. What is the tip’s reading relative to the mark in centimetres?","elevation",[-6,-6],0,
  "Measure the separation of the two marks.","Both marks have the same position.","Their difference is ~-6-(-6)=0~ cm.");
ask("The tide comes in","A fixed sensor is 2 m above the old waterline. The surface rises 5 m. Give the sensor’s new signed height in metres above the water, taking upwards as positive.","elevation",[2,5],-3,
  "The sensor stays where it is. Which height becomes the new zero?","On the old scale the sensor is at 2 and the new surface is at 5.","Relative to the new surface ~2-5=-3~ m. The sensor is submerged.");
ask("Reverse the comparison","The landing is 9 steps below the gate. With the landing at zero and up positive, what is the gate’s signed position in steps?","elevation",[5,-4],9,
  "Read the relationship in the opposite direction.","Moving from the gate to the landing is a change of −9.","Moving from the landing to the gate is the opposite change, +9.");
ask("Which reference fits?","A lamp is at −2 m on the harbour scale. From which reference height, in metres on that scale, would it read +6 m? Use upwards as positive.","elevation",[-2,0],-8,
  "The reference must be lower than the lamp.","Move 6 m down from −2 to find the reference.","It is at ~-2-6=-8~ m. Check that ~-2-(-8)=6~.");

section("Order and distance",ordering,6,[8,13],"Compare positions and distinguish distance from signed change.",
  ["The colder reading","On a horizontal number line −9 lies to the left of −2. So ~-9<-2~, although the distance of −9 from zero is greater."]);
ask("Choose a sign","Which symbol belongs between −11 and −6, in that order?","signedOrder",[-11,-6],"<",
  "The smaller value is further left.","Both values are negative. Starting at −11, move right 5 steps to reach −6.","So ~-11<-6~.",["<","=",">"]);
ask("Descending steps","Arrange 0, −1.5, 4 and −3 in decreasing order.","signedOrder",[-1.5,-3],[4,0,-1.5,-3],
  "Start at the right-hand end of the number line.","The positive value comes first, then zero.","Of the negatives, −1.5 is closer to zero. The order is 4, 0, −1.5, −3.","ordered");
ask("Open interval","Select every point strictly between −4 and −1.5.","signedOrder",[-4,-1.5],"−3.5|−2",
  "Do not include either endpoint.","The chosen values must be greater than −4 and less than −1.5.","Only −3.5 and −2 meet both tests.",["−4","−3.5","−2","−1.5","−1"]);
ask("Same distance","Point A is at −8.5. A different point B is just as far from zero. Where is B?","signedOrder",[-8.5,0],8.5,
  "Reflect A in zero.","The distance from −8.5 to zero is 8.5.","The only other position at that distance is +8.5.");
ask("Halfway underground","What number lies halfway between −14 and −5?","signedOrder",[-14,-5],-9.5,
  "Find half the distance and move right from the smaller value.","The distance is ~-5-(-14)=9~. Half of 9 is 4.5.","From −14 move right 4.5 units to ~-14+4.5=-9.5~.");
ask("Two meanings of difference","A marker moves from +3.5 to −6. Give its signed change, then the distance between the endpoints.","signedOrder",[3.5,-6],[-9.5,9.5],
  "Subtract start from finish. A distance cannot be negative.","The change is ~-6-3.5=-9.5~.","The endpoints are 9.5 units apart.","ordered");
ask("All true statements","For ~a=-5~ and ~b=-2~, select all the true comparisons.","signedOrder",[-5,-2],"~a<b~|~-a>-b~|~a+b<0~",
  "Place the points on the line, then reflect both through zero.","We have ~-5<-2~ and ~5>2~.","The sum is −7, so it is negative. Also −2 is below zero.",["~a<b~","~-a>-b~","~b>0~","~a+b<0~"]);

section("Moves on a line",arithmetic,8,[15,19],"Draw each movement and explain how subtraction reverses it.",
  ["Undo a move","Subtracting a move of −3 reverses a step to the left. Start at −5 and go right 3 to find ~-5-(-3)=-2~."]);
ask("Through the origin","Start at −9, move 14 units right and then 8 left. Where do you finish?","journey",[-9,14,-8],-3,
  "Right is positive. Mark the intermediate position.","The first move ends at ~-9+14=5~.","After the second move ~5-8=-3~.");
ask("A sum of debts","Calculate ~-12+(-7)~. Which way does the second term take you? Enter the total.","journey",[-12,-7,0],-19,
  "Adding a negative takes you left.","Start 12 units to the left of zero.","Move another 7 left to −19.");
ask("Subtract a loss","Evaluate ~4-(-9)~.","journey",[4,9,0],13,
  "Which operation undoes adding −9?","Subtracting −9 has the same effect as adding 9.","So ~4-(-9)=4+9=13~.");
ask("Still negative","Find ~-17-(-6)~.","journey",[-17,6,0],-11,
  "Move to the right without reaching zero.","Replace subtraction of −6 by addition of 6.","Then ~-17+6=-11~.");
ask("Return trip","A robot starts at −3 m, rolls 11 m right and 15 m left. Give its final coordinate in metres, signed change in metres and total distance travelled in metres, in that order.","journey",[-3,11,-15],[-7,-4,26],
  "Keep a separate tally of the lengths of both moves.","The robot visits 8 and finishes at ~8-15=-7~. The change is ~-7-(-3)=-4~ m.","The wheels travel ~11+15=26~ m.","ordered");
ask("Missing move","On a line, ~-6+x-8=3~. Find the signed move ~x~.","journey",[-6,0,-8],17,
  "Undo the last move first.","The position before going left 8 must be ~3+8=11~.","From −6 to 11 the change is ~11-(-6)=17~.");
ask("Two subtractions","Find ~-4-7-(-10)~.","journey",[-4,-7,10],-1,
  "Work left to right. Decide the direction of each move.","The first subtraction gives −11.","Subtracting −10 adds 10, giving ~-11+10=-1~.");
ask("Back to the start","An explorer moves east 6 km and then west 18 km, finishing at coordinate −8 km. East is positive. Find the starting coordinate in kilometres.","journey",[0,6,-18],4,
  "Work backwards along the two arrows.","Undo the westward move to get ~-8+18=10~.","Undo the eastward move to get ~10-6=4~ km.");

section("Zero pairs",arithmetic,5,[23,27],"Use opposite counters to explain subtraction and equivalence.",
  ["Build a subtraction","To model ~2-(-3)~, put down two positive counters. Add three zero pairs. Removing the three negative counters leaves five positives."]);
ask("Cancel to see the score","A tray holds six +1 counters and eleven −1 counters. Cancel all possible zero pairs. Enter the number of pairs removed and then the signed score.","counters",[6,11,0],[6,-5],
  "Each pair uses one counter from each row.","There are only six positives, so six pairs can be taken away.","Five negatives remain. The score is −5.","ordered");
ask("Spot the invariant","A board contains 12 positive and 7 negative unit counters. Remove four opposite pairs. What is the new score?","counters",[12,7,4],5,
  "How much is a pair worth?","The rows now contain 8 positives and 3 negatives.","The value is ~8-3=5~, the same as before.");
ask("Make a second tray","Select every tray worth −3. Each pair of numbers gives the positive count first and the negative count second.","counters",[4,7,0],"0 and 3|9 and 12|2 and 5",
  "For a negative score the negative row must be longer.","We need exactly three more negatives than positives.","The differences ~0-3~, ~9-12~ and ~2-5~ all give −3. The other tray gives +3.",["0 and 3","9 and 12","7 and 4","2 and 5"]);
ask("Build enough positives","Start with four negative unit counters. To model ~-4-6~, how many zero pairs must you add at minimum so that you can take away six positives?","counters",[0,4,0],6,
  "How many positives does one pair supply?","There are no positives at first. Each new pair provides one.","Six pairs give six positives and ten negatives. Remove the positives to leave a value of −10.");
ask("Remove more negatives","Start with three negative counters. Model ~-3-(-8)~ by adding as few zero pairs as possible. Enter the number of pairs added, then the final score.","counters",[0,3,0],[5,5],
  "Make eight negatives available without changing the score.","Five pairs give five positives and eight negatives, still worth −3.","Taking away all eight negatives leaves five positives, worth +5.","ordered");
ask("Reconstruct the tray","There are 14 unit counters altogether. Their value is −6. How many are positive and how many are negative, in that order?","counters",[7,7,0],[4,10],
  "After cancelling every zero pair, what must remain?","Six negative counters remain. This leaves ~14-6=8~ counters in zero pairs.","Four pairs give four positives and four negatives. Include the six extra negatives to get 4 and 10.","ordered");

section("Rates and signs",arithmetic,7,[29,35],"Connect products, quotients and the direction of time.",
  ["Reverse a rate","At noon a sensor reads 1. It falls by 2 per hour. Three hours earlier the change from noon is ~(-2)\\times(-3)=6~, so it read ~1+6=7~."]);
ask("An afternoon fall","At noon a freezer reads −2 °C. Its temperature changes by −3 °C each hour. Find the change by 16:00 and then the reading at 16:00, both in °C.","rate",[-2,-3,4],[-12,-14],
  "How many hours pass between noon and 16:00?","Four equal changes give ~4\\times(-3)=-12~ °C.","Add the change to the initial reading to get ~-2-12=-14~ °C.","ordered");
ask("Equal losses","Calculate ~(-7)\\times5~.","rate",[0,-7,5],-35,
  "Imagine five equal losses.","Each contributes −7. The magnitude of the total is ~7\\times5=35~.","There is one negative factor, so the product is −35.");
ask("Both factors negative","Calculate ~(-6)\\times(-4)~.","rate",[0,-6,-4],24,
  "Reverse the sign of just one factor in ~(-6)\\times4~.","The product with positive 4 is −24.","Changing 4 to −4 reverses the product, giving +24.");
ask("Share a change","A tank level changes by −30 cm over 5 hours at a constant rate. What is the signed change in centimetres per hour?","rate",[0,-6,5],-6,
  "Divide the total change by the number of hours.","The magnitude per hour is ~30\\div5=6~.","The level is falling, so the rate is −6 cm per hour.");
ask("Which multiplier?","Calculate ~(-32)\\div(-8)~. Check by multiplying back.","rate",[0,-8,4],4,
  "What must you multiply −8 by to obtain −32?","The signs of the dividend and divisor match, so the quotient is positive.","It is 4 because ~(-8)\\times4=-32~.");
ask("Before or after?","A gauge drops 5 units per hour. At what signed time from noon was its reading 20 units higher than at noon? Give hours, using a negative value for earlier.","rate",[0,-5,0],-4,
  "Divide the signed change by the signed rate.","A higher reading means an earlier time because the gauge is falling.","The time is ~20\\div(-5)=-4~ hours, which means 08:00.");
ask("Rewind the clock","At noon a buoy is at −8 cm on a scale. Its height has been falling steadily by 4 cm per hour since 06:00. What was its reading in centimetres at 09:00?","rate",[-8,-4,-3],4,
  "Measure time relative to noon. A time before noon is negative.","The change going back three hours is ~(-4)\\times(-3)=12~ cm.","The earlier height was ~-8+12=4~ cm. Three hours of falling returns it to −8 cm.");
ask("Three signs","Find ~(-3)\\times(-8)\\div(-6)~.","rate",[0,-4,-6],-4,
  "Work from the left. Check the final division with a product.","The first two factors give +24.","Then ~24\\div(-6)=-4~ because ~(-6)\\times(-4)=24~.");

section("Read a temperature graph",arithmetic,7,[37,42],"Interpret interval changes, range and crossings of zero.",
  ["What changed?","From −3 °C to 5 °C the change is +8 °C. In reverse it is −8 °C. The range of those two readings is 8 °C either way."]);
const times="Readings at 06:00, 10:00, 14:00 and 18:00 are ";
ask("Hill station",times+"−9, −2, 6 and 1 °C. Give the signed change in °C over each successive four-hour interval, in order.","forecast",[-9,-2,6,1],[7,8,-5],
  "For each line segment use end minus start.","The first two changes are ~-2-(-9)=7~ and ~6-(-2)=8~.","The last change is ~1-6=-5~ °C. The falling segment has negative change.","ordered");
ask("Largest spread",times+"−4, 3, 11 and −7 °C. What is the range in °C?","forecast",[-4,3,11,-7],18,
  "Find the highest and the lowest reading anywhere on the trace.","The high is 11 °C and the low is −7 °C.","The range is ~11-(-7)=18~ °C.");
ask("A cold evening",times+"−8, 2, −1 and −12 °C. Find the overall signed change in °C.","forecast",[-8,2,-1,-12],-4,
  "Only two readings are needed for the overall change.","The start is −8 and the finish is −12.","The change is ~-12-(-8)=-4~ °C.");
ask("When was the fall fastest?",times+"12, 6, −3 and −8 °C. Which interval has the greatest average fall per hour?","forecast",[12,6,-3,-8],"10:00–14:00",
  "The three intervals are of equal length.","The falls have sizes 6, 9 and 5 °C respectively.","The largest is 9 °C over the four hours from 10:00 to 14:00.",["06:00–10:00","10:00–14:00","14:00–18:00"]);
ask("Fill the gap","At 06:00 it was −10 °C. By 10:00 it rose 7 °C. By 14:00 it rose another 9 °C and by 18:00 it fell 8 °C. Enter the three later readings in °C in time order.","forecast",[-10,0,0,0],[-3,6,-2],
  "Each rise or fall starts at the previous reading.","At 10:00 it was ~-10+7=-3~. At 14:00 it was ~-3+9=6~.","At 18:00 it was ~6-8=-2~ °C.","ordered");
ask("Crossing freezing point",times+"−11, −6, 2 and −2 °C. Assume steady change between readings. Give the two hours on the 24-hour clock when the temperature was 0 °C, earlier first.","forecast",[-11,-6,2,-2],[13,16],
  "Find the rate on each segment that crosses zero.","From 10:00 to 14:00 the rise is 2 °C per hour. A rise of 6 °C takes 3 hours, reaching zero at 13:00.","The next fall is 1 °C per hour. From 2 °C at 14:00 it reaches zero at 16:00.","ordered");
ask("Same end, different day",times+"−5, 7, 1 and −5 °C. Give first the overall change and then the range in °C.","forecast",[-5,7,1,-5],[0,12],
  "Can a graph finish where it started without being flat?","Both end readings are −5, so the change is 0.","The range uses the extremes. It is ~7-(-5)=12~ °C.","ordered");
ask("Check a claim",times+"−2, 4, −5 and 3 °C. A student adds the sizes of all the changes. How much larger is that total than the overall rise, in °C?","forecast",[-2,4,-5,3],18,
  "Calculate the distance travelled up and down the scale, then subtract the net rise.","The changes are +6, −9 and +8. Their sizes add to 23 °C.","The rise from −2 to 3 is 5 °C. The excess is ~23-5=18~ °C.");

section("Running balances",arithmetic,6,[45,50],"Treat income as positive and spending as negative, then reverse an entry.",
  ["A refund","A balance of −$9 becomes +$5 after a refund. The entry must be ~5-(-9)=14~ dollars. Check by adding 14 to −9."]);
ask("Bike hire","A travel card has $12. A bike hire charge of $19 is allowed to take it below zero. Then $5 is added. Give the two successive signed balances in dollars.","balance",[12,-19,5],[-7,-2],
  "Write one signed entry for the charge and another for the top-up.","After the charge the balance is ~12-19=-7~ dollars.","After the top-up it is ~-7+5=-2~ dollars.","ordered");
ask("Clear a debt","A café owes its supplier $34. It pays $21 towards the bill. Use a negative balance for money still owed. What is the new signed balance in dollars?","balance",[-34,21,0],-13,
  "A payment reduces the amount owed.","The initial balance is −34. The payment changes it by +21.","The balance is ~-34+21=-13~ dollars. The café owes $13.");
ask("Money needed","An account shows −$28. How many dollars must be added to leave $15 available?","balance",[-28,0,0],43,
  "Clear the debt before building a positive balance.","The first $28 brings the account to zero.","Another $15 is needed. The total deposit is $43.");
ask("Correct the entry","A balance of −$11 includes a mistaken charge of $17. The charge is cancelled. What is the corrected signed balance in dollars?","balance",[-11,17,0],6,
  "Cancelling a charge reverses a negative entry.","The original charge was −17. Reverse it by adding 17.","The corrected balance is ~-11-(-17)=6~ dollars.");
ask("Opening the ledger","After a deposit of $32 and a payment of $18, a club’s account shows −$7. What was the signed opening balance in dollars?","balance",[0,32,-18],-21,
  "Undo the payment before undoing the deposit.","Before the payment the balance was ~-7+18=11~ dollars.","Before the deposit it was ~11-32=-21~ dollars.");
ask("Does the order matter?","A card starts with $9. It records a charge of $24 and a deposit of $17. Give the lowest balance if the charge comes first, then the lowest if the deposit comes first, then the common final balance. Include the starting balance and use dollars.","balance",[9,-24,17],[-15,2,2],
  "Write both running totals or swap the entries in the model.","Charge first gives ~9,-15,2~. Deposit first gives ~9,26,2~.","The minima are −15 and 2. Both routes finish at 2 dollars.","ordered");
ask("A spending limit","An account must stay at or above −$20. It starts at −$6 and a deposit of $13 arrives. What is the greatest whole number of dollars that can then be spent?","balance",[-6,13,0],27,
  "Measure from the new balance down to the permitted limit.","The deposit raises the balance to ~-6+13=7~ dollars.","The distance down to −20 is ~7-(-20)=27~ dollars.");

section("Local time and dates",clocks,10,[52,56,61],"Use fixed UTC offsets and separate a clock change from elapsed time.",
  ["Via UTC","UTC+5 means five hours ahead of UTC. For 02:15 Tuesday at UTC+5, subtract 5 hours to reach 21:15 Monday UTC. Add 1 hour for UTC+1 to get 22:15 Monday."]);
const hm=" Enter the 24-hour clock hour, then minutes, in separate boxes.";
ask("Which way to shift?","One studio uses UTC−4 and another uses UTC+3. At the same instant, what signed number of hours must be added to the first clock to obtain the second?","localTime",[11,0,-4,3],7,
  "Find destination offset minus source offset.","From UTC−4 to UTC takes +4 hours.","Add 3 more hours. The total shift is ~3-(-4)=7~ hours.");
ask("Satellite signal","A satellite transmits at 12:48 UTC. What is the local time then at UTC+5?"+hm,"localTime",[12,48,0,5],[17,48],
  "A positive offset means ahead of UTC.","Add 5 hours to 12:48.","The clock shows 17:48 on the same day.","ordered");
ask("Back to UTC","A station at UTC−6 logs a sample at 15:25. What is the corresponding UTC time?"+hm,"localTime",[15,25,-6,0],[21,25],
  "Reverse the offset of the station.","The station is 6 hours behind UTC, so add 6 hours.","UTC is 21:25 on that day.","ordered");
ask("Midnight boundary","It is Tuesday 21:40 at UTC+2. What is the simultaneous local day and time at UTC+7?","localTime",[21,40,2,7],"Wednesday 02:40",
  "Compute the difference in offsets before changing the clock.","The second clock is 5 hours ahead. It takes 2 h 20 min to reach midnight.","There are 2 h 40 min left, giving Wednesday 02:40.",["Tuesday 16:40","Tuesday 02:40","Wednesday 02:40","Wednesday 04:40"]);
ask("Half-hour offset","A call starts on Monday at 02:10 at UTC+5:30. What day and time is it then at UTC−3?","localTime",[2,10,5.5,-3],"Sunday 17:40",
  "UTC+5:30 means 5 hours 30 minutes ahead of UTC. Go back to UTC first.","Subtract 5 h 30 min to get Sunday 20:40 UTC.","Subtract another 3 hours for Sunday 17:40.",["Monday 10:40","Sunday 18:40","Sunday 17:40","Monday 17:40"]);
ask("Stay on the same date","A broadcast begins at 08:55 at UTC−3:30. Find the simultaneous time at UTC+5:45."+hm,"localTime",[8,55,-3.5,5.75],[18,10],
  "Combine the offset hours and minutes separately.","The shift is forward ~3~ h ~30~ min plus ~5~ h ~45~ min, or 9 h 15 min.","Adding 9 h 15 min to 08:55 gives 18:10.","ordered");
ask("An overnight run","A train leaves at 22:47 and arrives at 05:18 the next morning in the same time zone. Give the journey duration in whole hours and remaining minutes.","localTime",[22,47,1,1],[6,31],
  "Split the journey at midnight. Equal offsets give no clock shift.","From 22:47 to midnight is 1 h 13 min. The next part takes 5 h 18 min.","Together these make 6 h 31 min.","ordered");
ask("Travel east","A flight leaves on Friday at 19:35 from UTC−2. It takes 6 h 50 min and lands at UTC+4. Select the local arrival day and time.","localTime",[19,35,-2,4],"Saturday 08:25",
  "Find the arrival time on the departure clock first.","Adding 6 h 50 min gives Saturday 02:25 at UTC−2.","The destination is six hours ahead, so arrival is Saturday 08:25.",["Friday 20:25","Saturday 02:25","Saturday 08:25","Saturday 06:25"]);
ask("Flight duration","A plane leaves at 10:50 at UTC+5 and lands at 12:15 at UTC+1 on the same local calendar date. How long was the flight? Give whole hours then remaining minutes.","localTime",[10,50,5,1],[5,25],
  "Express departure and arrival using the same clock.","The destination is four hours behind. Its clock reads 06:50 at departure.","From 06:50 to 11:50 is 5 hours and a further 25 minutes gives 12:15. Duration is 5 h 25 min.","ordered");
ask("Work back to departure","A ferry arrives at a port at UTC+3 on Thursday at 04:20. The crossing took 7 h 35 min. What were the departure day and local time at UTC−1?","localTime",[4,20,3,-1],"Wednesday 16:45",
  "Convert the arrival instant to the departure clock, then subtract the journey.","At arrival the departure port shows Thursday 00:20, four hours earlier.","Go back 20 minutes to midnight and a further 7 h 15 min to Wednesday 16:45.",["Wednesday 20:45","Thursday 00:45","Wednesday 16:45","Wednesday 17:15"]);

section("Exit check",arithmetic,6,[62,63,64],"Check the sign, the reference and the date without a worked example.");
ask("Exit · A new reference","A mine sensor is at −16 m on a survey scale. A platform is at −7 m. Give the signed height of the sensor relative to the platform in metres, then the distance between them in metres. Up is positive.","elevation",[-16,-7],[-9,9],
  "Which reading is the reference?","Subtract the platform height to get ~-16-(-7)=-9~ m.","The sensor is below the platform. The distance is 9 m.","ordered");
ask("Exit · Trace the rate","At noon a lab reads 5 °C. It has been warming by 3 °C each hour since 06:00. Find its reading in °C at 08:00.","rate",[5,3,-4],-7,
  "08:00 is four hours before noon.","The change going back is ~3\\times(-4)=-12~ °C.","The earlier reading was ~5-12=-7~ °C.");
ask("Exit · The final call","A call starts at 23:50 on Saturday at UTC−5. It lasts 35 minutes. When does it end on a clock at UTC+2?","localTime",[23,50,-5,2],"Sunday 07:25",
  "Move both clocks forward by the call duration. Remember the day.","The end on the original clock is Sunday 00:25.","The shift is ~2-(-5)=7~ hours, giving Sunday 07:25.",["Saturday 17:25","Sunday 06:50","Sunday 07:25","Sunday 05:25"]);

export const directedDeck=assemble(course[4],groups,cards,{model:"elevation",seed:[2,0]},{
  hook:"A harbour sensor stays fixed. Can its signed height change from positive to negative?",
  objective:"Use a chosen zero to describe position and change, calculate with signs and convert between local clocks.",
  success:"I can distinguish a change from a distance, explain a sign with a model and check a time conversion by reversing it.",
  codes:"C1.1 / E1.1 · C1.5 / E1.5 · C1.6 / E1.6 · C1.15 / E1.15",
  homework:"Make two temperature traces with a range of 12 °C. One should have an overall change of +4 °C and the other −4 °C. Mark any crossings of zero and explain how you found their times.",
  examples,
  notes:[
    ["Set zero","State a reference and a positive direction. A reading relative to a reference is position minus reference. Values increase to the right on a horizontal number line."],
    ["Change or distance?","Change is final minus initial. The distance between the endpoints is the size of that change. For total distance, add the lengths of the individual moves."],
    ["Undo a move","One positive and one negative counter have total zero. Subtracting a negative is the same as adding its opposite. For example ~-5-(-7)=-5+7=2~."],
    ["Product or quotient","Two non-zero numbers with the same sign give a positive product or quotient. Opposite signs give a negative result. Multiplying by zero gives zero. Division by zero is undefined."],
    ["Read a trace","The range is highest minus lowest. Rate is signed change divided by elapsed time. A straight line between readings models a steady rate."],
    ["Local time","For fixed offsets, subtract the source offset and add the destination offset. A negative offset means behind UTC. Count every midnight crossed. For a journey compare both times on one clock."]
  ]
});
