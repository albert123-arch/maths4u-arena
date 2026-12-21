import type {Model,PrimeModel} from "./public-lesson";
import type {Limit,Result} from "./public-number-tools";

export const isPrimeModel=(model:Model):model is PrimeModel=>Object.hasOwn(primeLabs,model);
export const primeLabs:Record<PrimeModel,{title:string; fields:Limit[]; guide:[string,string,string]}>={
  trial:{title:"Test the small primes",fields:[["Number",1,225,1],["Test up to",2,15,1]],
    guide:["How far must you test before you can stop?","Choose a number. Tap a prime to include every test up to it. A zero remainder gives an exact pair.","If both factors were greater than the square root, how would their product compare with the number?"]},
  sieve:{title:"Sieve of Eratosthenes",fields:[["Passes",0,4,1],["Inspect",1,100,1]],
    guide:["Which numbers will survive the next pass?","Move through 2, 3, 5 and 7. Keep the prime itself. Tap any square to explain its status.","Why is a pass for 11 unnecessary on a grid ending at 100?"]},
  twoSquares:{title:"Two square tiles",fields:[["Side A",1,12,1],["Side B",1,12,1]],
    guide:["Could the sum of these two areas be prime?","Change one side at a time. Try two odd sides and then one of each parity. Check whether the sum is prime.","Why must an odd prime made from two squares have one even side and one odd side?"]},
  tree:{title:"Build a factor tree",fields:[["Number",2,360,1],["First divisor",2,180,1],["Levels",0,5,1]],
    guide:["Which first splits are possible?","Choose a factor pair. Open one level at a time. A ring marks a prime leaf. Try a different split for the same number.","Which part of the tree changes? Which prime factors remain, including repeated ones?"]},
  ladder:{title:"Division ladder",fields:[["Number",2,1000,1],["Divisions",0,9,1]],
    guide:["What is the smallest prime that divides the current value?","Take one division at a time. Use a prime again if it still divides. The ladder stops at 1.","How could you reconstruct the start from the divisors and the remaining number?"]},
  powers:{title:"Group the prime factors",fields:[["Twos",0,6,1],["Threes",0,4,1],["Fives",0,3,1],["Group size",2,3,1]],
    guide:["Which groups are incomplete?","Use groups of two to make squares and groups of three to make cubes. Change one prime count. Look for an incomplete group.","Why does an even count of every prime make a square? What must be true of the counts for a cube?"]},
  overlap:{title:"Match prime copies",fields:[["Number A",2,360,1],["Number B",2,360,1]],
    guide:["Which prime copies can be paired across both numbers?","Count the shared copies once. Then include every unmatched copy. Try two numbers where one divides the other.","Why do the shared copies give the HCF and all three columns together give the LCM?"]},
  divisibility:{title:"Divisibility detective",fields:[["Number",1,999999,1],["Divisor",2,12,1]],
    guide:["Which digits do you need to inspect?","Select a divisor to see the relevant digits and rule. Use Edit to change a single digit. Predict before checking.","Which changes leave divisibility by 4 unchanged? Would those changes preserve divisibility by 9?"]}
};

// Classroom integers only. Keep each copy so a pair of repeated prime factors is visible.
export function primeList(n:number){
  const leaves:number[]=[];
  for(let p=2;p*p<=n;p++)while(n%p===0){leaves.push(p);n/=p;}
  if(n>1)leaves.push(n);
  return leaves;
}
export const isPrime=(n:number)=>n>=2&&primeList(n).length===1;
export function powerText(leaves:number[]){
  return [...new Set(leaves)].map(p=>{
    const e=leaves.filter(x=>x===p).length;
    return String(p)+(e>1?"^{"+e+"}":"");
  }).join("\\times ")||"1";
}
export function assessProduct(expected:string,values:string[]):Result{
  const no=(message:string)=>({correct:false,message});
  const syntax="Use prime factors, for example 2^3 × 5 or 2*2*2*5.";
  if(values.length!==1||values[0].length>140)return no(syntax);
  const parts=values[0].trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""))
    .split(/\s*[xX×*·⋅]\s*/);
  const goal=Number(expected);
  let product=1;
  for(const piece of parts){
    const match=/^([1-9]\d{0,5})(?:\s*\^\s*([1-9]\d?))?$/.exec(piece);
    if(!match)return no(syntax);
    const base=Number(match[1]),exponent=Number(match[2]??1);
    if(base===1)return no("1 has just one positive factor. Leave it out of the product.");
    if(!isPrime(base))return no(base+" is composite. Split it into smaller factors.");
    product*=base**exponent;
    if(product>goal)return no("Your product is too large. Check the repeated factors.");
  }
  if(product!==goal)return no(goal%product===0?"All these primes fit. Divide the original number by your product to find what remains.":"Check which primes divide the original number and how often.");
  return {correct:true,message:"Correct. Every base is prime and the product recovers the original number."};
}

export const trials=[2,3,5,7,11,13];
export const sievePrimes=trials.slice(0,4);
export const crossedBy=(n:number,passes:number)=>sievePrimes.slice(0,passes).find(p=>n>p&&n%p===0);
export function trialResult(n:number,limit:number){
  if(n===1)return "1 has just one positive factor. It is neither prime nor composite.";
  const tests=trials.filter(p=>p*p<=n);
  const factor=tests.find(p=>p<=limit&&n%p===0);
  if(factor)return n+" = "+factor+" × "+n/factor+". This proves it is composite.";
  const next=tests.find(p=>p>limit);
  if(next)return "No divisor found yet. Test "+next+" next.";
  return n+" is prime. "+(tests.length?"Every prime up to its square root leaves a remainder.":"No pair of integers greater than 1 can have this product.");
}
export function splits(n:number){
  const left:number[]=[];
  for(let i=2;i*i<=n;i++)if(n%i===0)left.push(i);
  return left;
}
export type Branch={n:number;children?:[Branch,Branch]};
export function tree(n:number,depth:number,first?:number):Branch{
  const divisor=first??splits(n).at(-1);
  if(!depth||!divisor||divisor<2||divisor>=n||n%divisor)return {n};
  return {n,children:[tree(divisor,depth-1),tree(n/divisor,depth-1)]};
}
export function matches(a:number,b:number){
  const alone:number[]=[],shared:number[]=[],other=primeList(b);
  for(const p of primeList(a)){
    const index=other.indexOf(p);
    if(index<0)alone.push(p);
    else shared.push(...other.splice(index,1));
  }
  return [alone,shared,other];
}
export const product=(leaves:number[])=>leaves.reduce((a,b)=>a*b,1);
export const built=([a,b,c]:number[])=>2**a*3**b*5**c;
export const digitSum=(n:number)=>[...String(n)].reduce((s,x)=>s+Number(x),0);
export function digitRule(n:number,d:number){
  const last=n%10, sum=digitSum(n);
  switch(d){
    case 2:return "Test whether the final digit "+last+" is even.";
    case 3:case 9:return "Test the digit sum "+sum+" for divisibility by "+d+".";
    case 4:case 8:return "Test the last "+(d===4?"two":"three")+" digits as a number, "+n%(d===4?100:1000)+". Use the whole number if shorter.";
    case 5:return "The final digit "+last+" must be 0 or 5.";
    case 6:return "Check both conditions. Is "+last+" even? Is the digit sum "+sum+" a multiple of 3?";
    case 7:return "Remove the last digit and subtract twice its value from the rest. Test "+(Math.floor(n/10)-2*last)+" for divisibility by 7.";
    case 10:return "The final digit "+last+" must be 0.";
    case 11:return "Alternate + and − from the left. The result "+[...String(n)].reduce((s,x,i)=>s+(i%2?-1:1)*Number(x),0)+" must be a multiple of 11, including zero.";
    default:return "Test "+n%100+" for divisibility by 4 and the digit sum "+sum+" for divisibility by 3.";
  }
}
export function primeResult(model:PrimeModel,values:number[]){
  const [n,k]=values;
  switch(model){
    case "trial":return trialResult(n,k);
    case "sieve":{
      const p=crossedBy(k,n);
      if(k===1)return "1 is excluded before the first pass.";
      if(p)return k+" was crossed out on the pass for "+p+".";
      return n===4||sievePrimes.slice(0,n).includes(k)?k+" is prime.":k+" has survived so far. Finish the sieve to decide.";
    }
    case "twoSquares":{
      const sum=n*n+k*k;
      return sum+(isPrime(sum)?" is prime.":" is composite. Its prime factors are "+primeList(sum).join(" × ")+".");
    }
    case "tree":{
      if(isPrime(n))return n+" is already prime. No split is needed.";
      if(k>=n||n%k)return "Choose a proper divisor of "+n+" greater than 1 to start the tree.";
      return n+" = "+primeList(n).join(" × ")+". Try a different first pair if one is available.";
    }
    case "ladder":{
      const list=primeList(n),rest=product(list.slice(k));
      return rest===1?"Complete. "+n+" = "+list.join(" × ")+".":"Remaining number "+rest+". Divide by "+list[Math.min(k,list.length-1)]+" next.";
    }
    case "powers":{
      const size=values[3],value=built(values),shape=size===2?"square":"cube";
      const extra=product([2,3,5].map((p,i)=>p**((size-values[i]%size)%size)));
      return extra===1?value+" is a "+shape+". Its positive "+shape+" root is "+Math.round(value**(1/size))+".":
        "Multiply by "+extra+" to make the smallest "+shape+" multiple, "+value*extra+".";
    }
    case "overlap":{
      const columns=matches(n,k);
      return "HCF = "+product(columns[1])+" · LCM = "+product(columns.flat())+". An empty shared column gives HCF 1.";
    }
    case "divisibility":return n+" = "+k+" × "+Math.floor(n/k)+" + "+n%k+". "+(n%k?"There is a remainder.":"The division is exact.");
  }
}
