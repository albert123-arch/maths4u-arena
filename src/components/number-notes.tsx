import type { NumberTopic } from "@/lib/number-lesson-index";
import { tree } from "@/lib/number-experiments";
import { BlockStack, NumberLine, RepeatDiagram, Rows, TreeDiagram } from "./number-figures";
import sheet from "./lesson-summary.module.css";
import { LessonFormula as M } from "./lesson-formula";

export function NumberNotes({topic}:{topic:NumberTopic}) {
  switch (topic) {
    case "classify": return <>
      <h2>From the number line to a name</h2>
      <div className={sheet.pair}><NumberLine index={2}/><p>Moving left decreases the value. For negative numbers, the one farther from zero is smaller. For example, <M tex="-9<-4"/>.</p></div>
      <p>We count from 1 for natural numbers. Integers also include zero and negative whole numbers. Every integer is rational because <M tex="n=n/1"/>.</p>
      <table><thead><tr><th>Value</th><th>Classification</th><th>Evidence</th></tr></thead><tbody>
        <tr><td><M tex="\sqrt{81}"/></td><td>Natural, integer, rational</td><td><M tex="9^2=81"/></td></tr>
        <tr><td>0</td><td>Integer, rational</td><td><M tex="0/1=0"/></td></tr>
        <tr><td>0.45</td><td>Rational</td><td><M tex="45/100=9/20"/></td></tr>
        <tr><td><M tex="\sqrt{82}"/></td><td>Irrational</td><td>82 is a non-square integer.</td></tr>
      </tbody></table>
      <p>Rational numbers have terminating or eventually recurring decimals. A rounded display cannot prove that a decimal terminates.</p>
      <h2>Read groups of three</h2>
      <p>From the right, mark units, thousands, millions and billions. Say “five billion, eight thousand and nineteen” for <M tex="5\,000\,008\,019"/>.</p>
      <aside><strong>Check the scale</strong><p>A whole number in the billions needs at least ten digits. Leave three zeroes for an empty group inside the number.</p></aside>
    </>;
    case "factors": return <>
      <h2>Read the same product in two directions</h2>
      <p><M tex="6\times 8=48"/> means 6 and 8 are factors of 48. The number 48 is a multiple of both. Multiples can continue without end.</p>
      <h2>Organise the search</h2>
      <div className={sheet.pair}><Rows total={48} width={5}/><p>For 48, check smaller sides up to 6 because <M tex="6^2<48<7^2"/>. A width of 5 leaves three tiles over.</p></div>
      <table><tbody>
        <tr><th scope="row">Width</th>{[1,2,3,4,6].map(n=><td key={n}>{n}</td>)}</tr>
        <tr><th scope="row">Rows</th>{[48,24,16,12,8].map(n=><td key={n}>{n}</td>)}</tr>
      </tbody></table>
      <p>The two rows contain every positive factor. Swapping the sides gives the same rectangle. For a perfect square, count the repeated side just once.</p>
      <h2>Prove a number is prime</h2>
      <p>A prime has exactly two distinct positive factors. For 43, test 2, 3 and 5. None divides 43. The next prime, 7, is already beyond the square root, so 43 is prime.</p>
      <aside><strong>Boundary check</strong><p>1 has just one positive factor. The only even prime is 2. A single divisor strictly between 1 and the number proves it is composite.</p></aside>
    </>;
    case "prime-products": return <>
      <h2>Keep the product fixed</h2>
      <div className={sheet.pair}><TreeDiagram root={tree(198,11,3).root} count={4}/><p>Start with any two factors greater than 1. Every time you branch, check that the product of the children equals the parent. Stop at primes only.</p></div>
      <table><thead><tr><th>First split of 198</th><th>Next split</th><th>Sorted leaves</th></tr></thead>
        <tbody><tr><td><M tex="2\times99"/></td><td><M tex="99=9\times11"/></td><td>2, 3, 3, 11</td></tr>
          <tr><td><M tex="11\times18"/></td><td><M tex="18=2\times9"/></td><td>2, 3, 3, 11</td></tr></tbody></table>
      <h2>Count copies</h2>
      <p>Both routes require the final split <M tex="9=3\times3"/>. Carry the prime leaves forward, including both copies of 3.</p>
      <p><M tex="198=2\times3^2\times11"/>. The exponent counts copies of the prime. It does not multiply the base by two.</p>
      <h2>Recover a missing exponent</h2>
      <p>For <M tex="2^k\times7=112"/>, divide out 7 first. The remaining 16 is <M tex="2^4"/>, so <M tex="k=4"/>.</p>
      <aside><strong>Final check</strong><p>Every base is prime, each occurs once in index form and the factors multiply to the starting number.</p></aside>
    </>;
    case "hcf-lcm": return <>
      <h2>Identify the unknown first</h2>
      <div className={sheet.pair}><RepeatDiagram a={44} b={66} hcf={22} lcm={132}/><p>Do you want a unit that fits both totals or a total that contains both units? Draw the strips or mark the repeats before choosing a calculation.</p></div>
      <table><thead><tr><th>Question</th><th>Use</th><th>Check</th></tr></thead><tbody>
        <tr><td>Longest equal cut</td><td>HCF</td><td>Divides both lengths</td></tr>
        <tr><td>Most identical packs</td><td>HCF</td><td>Divides both counts</td></tr>
        <tr><td>First repeat together</td><td>LCM</td><td>Contains both periods</td></tr>
      </tbody></table>
      <h2>Compare copies of each prime</h2>
      <p><M tex="44=2^2\times11"/> and <M tex="66=2\times3\times11"/>.</p>
      <p>Take the smaller exponent for a common factor. If a prime is missing on one side, omit it. The HCF is <M tex="2\times11=22"/>. The two lengths give 2 and 3 pieces.</p>
      <p>Take the larger exponent for a common multiple. The LCM is <M tex="2^2\times3\times11=132"/>. Three intervals of 44 match two intervals of 66.</p>
      <aside><strong>Check the starting point</strong><p>The LCM gives the next shared repeat when both rhythms start together. Count elapsed time from that shared start.</p></aside>
    </>;
    case "powers-and-reciprocals": return <>
      <h2>See the power in the shape</h2>
      <div className={sheet.pair}><BlockStack edge={4} height={4} angle={32}/><p>A square of side <M tex="n"/> contains <M tex="n^2"/> unit tiles. A cube has <M tex="n"/> layers of <M tex="n^2"/> blocks, giving <M tex="n^3"/> blocks.</p></div>
      <table><tbody>
        <tr><th scope="row">Edge</th>{[2,3,4,5,6,7,8].map(n=><td key={n}>{n}</td>)}</tr>
        <tr><th scope="row">Square</th>{[2,3,4,5,6,7,8].map(n=><td key={n}>{n*n}</td>)}</tr>
        <tr><th scope="row">Cube</th>{[2,3,4,5,6,7,8].map(n=><td key={n}>{n**3}</td>)}</tr>
      </tbody></table>
      <h2>Undo the power</h2>
      <p><M tex="\sqrt{64}=8"/> while <M tex="\sqrt[3]{64}=4"/>. The square root is non-negative. A cube root can be negative, for example <M tex="\sqrt[3]{-125}=-5"/>.</p>
      <p>To locate <M tex="\sqrt{70}"/>, compare neighbouring squares. Since <M tex="64<70<81"/>, the root lies between 8 and 9.</p>
      <h2>Undo multiplication</h2>
      <p>For non-zero <M tex="a,b"/>, the reciprocal of <M tex="a/b"/> is <M tex="b/a"/>. Check by multiplying. For instance, <M tex="(-3/7)(-7/3)=1"/>.</p>
      <aside><strong>Check the operation</strong><p>An opposite adds to give zero. A reciprocal multiplies to give one. Zero has no reciprocal because every product with zero is zero.</p></aside>
    </>;
  }
}
