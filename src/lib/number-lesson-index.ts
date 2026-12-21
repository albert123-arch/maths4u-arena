function lesson<T extends string>(topic: T, reference: string, title: string, outcome: string,
  headings: [string,string,string,string,string,string,string]) {
  return {
    topic, id:"igcse-0580-number-"+topic, packageKey:"0580-number-types", prefix:"number",
    subject:"0580 · Core & Extended", version:"1.2.0", objectives:["C1.1","E1.1"], reference, title, outcome,
    steps:[
      ["recall",headings[0],0,5], ["predict",headings[1],5,12], ["test",headings[2],12,25],
      ["method",headings[3],25,35], ["guide",headings[4],35,45], ["apply",headings[5],45,55],
      ["exit",headings[6],55,60],
    ],
  } as const;
}

export const numberPilots = [
  lesson("classify","Integers, rational numbers and place value","One number, several names",
    "Place exact values on a line, justify their number types and read or write numbers up to billions.",
    ["Which side of zero?", "Does a root sign settle it?", "Move the marker and test your rule",
      "How can an empty group matter?", "Read a population counter", "Decode the archive label", "Can a decimal be a fraction?"]),
  lesson("factors","Factors, multiples and prime numbers","When do the tiles fit?",
    "Use rectangles to find all factor pairs, test for primes and select multiples inside an interval.",
    ["Which way does the division go?", "Can a rectangle prove a number is composite?", "Pack rows without gaps",
      "When can you stop testing?", "Find the missing factors", "Plan the inspection stops", "One factor or two?"]),
  lesson("prime-products","Prime factor trees and prime powers","Different trees, the same primes?",
    "Choose a first split, split every composite branch and write the result as a product of prime powers.",
    ["What makes a valid split?", "Can the first split change the primes?", "Grow two trees for one number",
      "From leaves to indices", "Check each branch", "Recover a missing index", "Is every base prime?"]),
  lesson("hcf-lcm","Highest common factor and lowest common multiple","Cut into pieces or wait for a match?",
    "Choose common factors for equal lengths and common multiples for repeating events. Justify the greatest or least choice.",
    ["Does the length fit both strips?", "Will doubling one input double both answers?", "Test equal cuts and repeating signals",
      "Why use the smaller or larger power?", "Find the longest piece", "When will the lights coincide?", "Which quantity is fixed?"]),
  lesson("powers-and-reciprocals","Squares, cubes and reciprocals","From a layer to a cube",
    "Relate squares to cubes, locate roots between integers and find the number that gives a product of one.",
    ["How many tiles in one layer?", "What changes when the edge doubles?", "Build a cube one layer at a time",
      "Can you reverse a power?", "Estimate before calculating", "What undoes a multiplication?", "Does every number have a reciprocal?"]),
] as const;

export type NumberPilot = typeof numberPilots[number];
export type NumberTopic = NumberPilot["topic"];
export type NumberPrompt = "recall" | "first" | "second" | "apply" | "exit" | "transfer";
