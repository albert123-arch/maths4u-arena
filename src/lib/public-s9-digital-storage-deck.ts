import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-units-volume";

const standard="lower-0862-s9-standard-form",decimal="lower-0862-s9-products-and-decimals";
const units="s9ByteScale",space="s9FileBudget",rate="s9Transfer";
const form=" Give the coefficient and exponent in standard form, in that order.";
section("From physical units to bytes",reader,10,[1,2,3],
  "Transfer the meanings of kilo, mega, giga and tera to digital storage. In this lesson 1 kB is 1000 bytes, 1 MB is 1000 kB, 1 GB is 1000 MB and 1 TB is 1000 GB. We use decimal prefixes throughout. A byte, B, contains eight bits, b.",
  ["Reusing a prefix","A megalitre is a million litres. In the same way a megabyte is a million bytes. In this decimal system 4500 kB is 4.5 MB."]);
ask("The label on a drive","Which unit describes the greatest amount of data in this decimal system?",units,[1,0,4,3,0],"1 TB",
  "Read the prefixes, starting with kilo.","Each step kB, MB, GB, TB multiplies the size of one unit by 1000.","A terabyte is the largest of these four.",["1 kB","1 GB","1 TB","1 MB"]);
ask("Capital letters matter","Two labels read 8 Mb and 8 MB. If 8 bits make one byte, how many times as much data is in 8 MB as in 8 Mb?",rate,[8,8,1,1,0],8,
  "The M is the same. Compare the final letters.","8 Mb means eight million bits, which is one million bytes.","8 MB is eight million bytes. The factor is 8.");
ask("Try a file that nearly fits","There are 0.5 GB free. A single file takes 120 MB. What is the largest whole number of these files that can be saved? Use 1 GB = 1000 MB.",space,[500,0,120,4,0],4,
  "Start by expressing the space in MB.","Four files take 480 MB, within the 500 MB available.","Five need 600 MB, so four is the maximum.");

section("Follow the decimal scale",standard,14,[4,6,7,9,11],
  "Moving towards a smaller unit increases the number of units. Use a power of ten for every group of three places. Reverse the operation to check the size. These are decimal units, distinct from binary units such as KiB.",
  ["From bytes to megabytes","A data file contains 8 400 000 bytes. Divide twice by 1000 to find 8400 kB, then 8.4 MB. In bytes the size is ~8.4\\times10^6~."]);
ask("A message","Convert 42 kB to bytes using decimal units.",units,[4.2,1,2,1,0],42000,
  "Each kB contains one thousand bytes.","Multiply 42 by 1000.","The message uses 42 000 bytes.");
ask("A scanned sketch","A sketch occupies 6.3 MB. Give its size in kB using decimal units.",units,[6.3,0,3,2,0],6300,
  "One MB holds 1000 kB.","Count 6 whole thousands and 0.3 of a thousand.","The size is 6300 kB.");
ask("A set of drawings","Write 0.084 GB as a number of MB in decimal units.",units,[8.4,-2,4,3,0],84,
  "The new unit is smaller.","Use ~1~ GB ~=1000~ MB.","The drawings occupy ~0.084\\times1000=84~ MB.");
ask("Local backup","Write 15 200 MB in GB using decimal units.",units,[1.52,4,3,4,0],15.2,
  "Group the megabytes in thousands.","15 000 MB gives 15 GB and 200 MB gives 0.2 GB.","The backup occupies 15.2 GB.");
ask("A large collection","Write 0.72 TB in MB using decimal units.",units,[7.2,-1,5,3,0],720000,
  "First convert TB to GB.","0.72 TB is 720 GB.","Convert again to obtain 720 000 MB.");
ask("A log file","A log contains 35 000 000 bytes. Express its size in decimal GB.",units,[3.5,4,2,4,0],.035,
  "How many bytes make a GB?","A GB contains a billion bytes.","Divide 35 000 000 by 1 000 000 000 to get 0.035 GB.");
ask("Storage in standard form","An archive occupies 2.65 TB. Express its size in bytes using decimal units."+form,units,[2.65,0,5,1,0],[2.65,12],
  "Match tera to its power of ten.","One TB is ~10^{12}~ bytes.","The size is ~2.65\\times10^{12}~ bytes.","ordered");
ask("Two labels, one file","One label reads 650 MB and another reads 0.065 GB. By what factor is the larger value greater? Use decimal units.",units,[6.5,-2,4,3,0],10,
  "Read both labels in MB.","0.065 GB is 65 MB.","Dividing 650 by 65 gives a factor of 10.");

section("Fit complete files",decimal,15,[12,13,14,15],
  "Subtract reserved space before dividing. Keep only complete files that fit and check whether one more is possible. Assume that the stated sizes include all storage needed. Test a claim with both an example and a counterexample.",
  ["A packed folder","A 3 GB folder has 600 MB reserved. In 2400 MB of free space, files of 140 MB fit 17 times because ~17\\times140=2380~ but ~18\\times140=2520~. The spare 20 MB is not enough for another file."]);
ask("A recording project","A group has 1.4 GB free and copies complete recordings of 85 MB each. With 1 GB = 1000 MB, enter the maximum number of recordings and the MB left, in that order.",space,[1400,0,85,16,0],[16,40],
  "Try whole multiples of 85 near 1400.","16 recordings need 1360 MB and 17 would need 1445 MB.","There is room for 16. The remaining space is 40 MB.","ordered");
ask("Reserved phone storage","A 12 GB phone keeps 15% of its storage for the system. How many GB remain for the user?",space,[12000,15,150,0,0],10.2,
  "Work in GB throughout.","The available percentage is ~100-15=85~.","The space remaining is ~0.85\\times12=10.2~ GB.");
ask("Offline map tiles","A phone has 10.2 GB free. Each offline map tile takes 150 MB. How many tiles fit if 1 GB = 1000 MB?",space,[12000,15,150,68,0],68,
  "The free space is already stated. No further reserve is needed.","10.2 GB is 10 200 MB.","Each tile uses 150 MB, so ~10200/150=68~ tiles fit.");
ask("A camera setting","There are 900 MB free. Amir says changing each photo from 60 MB to 120 MB must halve the number that fit exactly. Enter the two maximum whole photo counts, smaller file size first.",space,[900,0,120,7,0],[15,7],
  "Test the rule on the given camera.","At 60 MB each, 15 photos fit. At 120 MB each, 7 use 840 MB and 8 use 960 MB.","The counts are 15 and 7. Rounding down to whole photos breaks the exact halving rule.","ordered");

section("From size to time",decimal,15,[16,17,18],
  "Compare size and rate in matching units before dividing. Use a steady transfer with no delays. A count of complete files rounds down, but the first whole second by which a transfer is finished rounds up.",
  ["A steady link","A link rated at 32 Mb per second transfers 4 MB each second. A 90 MB video needs 22.5 s. It has not finished at 22 s, but it has finished by 23 s."]);
ask("One episode","A video occupies 840 MB. It downloads at a steady 12 MB per second. Find the download time in seconds.",rate,[840,12,0,70,0],70,
  "The rate is already measured in megabytes per second.","Divide the file size by the rate.","The time is ~840/12=70~ seconds.");
ask("A whole series","Six episodes each occupy 840 MB. A connection transfers 56 Mb per second. Using 8 bits per byte, how many minutes will it take to download all six at a steady rate?",rate,[840,56,1,120,0],12,
  "The model shows one episode. Find its time, then scale up.","The rate is 7 MB per second, so one episode takes 120 seconds.","Six need 720 seconds, which is 12 minutes.");
ask("An audio transfer","A set of audio files occupies 211 MB. At 10 MB per second, what is the first whole number of seconds by which the entire transfer is finished?",rate,[211,10,0,21,0],22,
  "Check the last second carefully.","At 21 seconds only 210 MB have transferred. The exact time is 21.1 s.","The first whole second by which the transfer is finished is 22.");

section("Exit check",reader,6,[19,20,21],"Convert between prefixes, count whole files and check whether a speed is measured in bits or bytes.");
ask("Exit · A large drive","A drive stores 0.38 TB. How many decimal GB is that?",units,[3.8,-1,5,4,0],380,
  "How many gigabytes make a terabyte?","There are 1000 GB in a decimal TB.","The drive stores ~0.38\\times1000=380~ GB.");
ask("Exit · Leave some room","A 2000 MB card must keep 10% free. How many whole 70 MB clips can be stored while meeting this rule?",space,[2000,10,70,25,0],25,
  "Calculate the largest space you may use.","At most 1800 MB can be used. 25 clips need 1750 MB.","A 26th would take the total to 1820 MB, so only 25 fit.");
ask("Exit · Watch the symbol","A 135 MB file transfers at 24 Mb per second. If 8 bits make a byte, how many seconds are needed?",rate,[135,24,1,45,0],45,
  "The lower-case b means bits.","24 Mb per second is 3 MB per second.","The time is ~135/3=45~ seconds.");

export const digitalStorage9Deck=assemble(lowerLessons[187],groups,cards,{model:units,seed:[1,0,4,3,0]},{
  hook:"A device claims to have enough space for a recording. Why might the last file fail to fit, even when you rounded correctly to the nearest whole number?",
  objective:"Apply decimal prefixes to file sizes, decide how many complete files fit and calculate transfer times.",
  success:"I can distinguish Mb from MB, choose a common unit and justify whether to round up or down.",
  codes:"9Gg.02 · 9Nf.06",
  homework:"Plan a gallery on a 4 GB card with 400 MB reserved. Photos take 12 MB each and videos take 150 MB each. Find two different combinations that leave less than 12 MB unused. Assume decimal units and no other files.",
  examples,notes:[
    ["Decimal units","1 TB = 1000 GB, 1 GB = 1000 MB and 1 MB = 1000 kB."],
    ["Bits and bytes","1 B = 8 b. A speed of 8 Mb/s equals 1 MB/s."],
    ["Free space","Remove reserved space before counting whole files."],
    ["Boundary","Test the last count that fits and the next count that fails."],
    ["Duration","At a steady rate divide size by rate in matching units. Round up only when a finishing deadline requires it."]
  ]
});
