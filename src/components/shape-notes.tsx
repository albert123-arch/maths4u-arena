import { dot, reflect } from "@/lib/shape-labs";
import { LessonFormula as M } from "./lesson-formula";
import { MirrorGrid, PrismFigure, Tile } from "./shape-figures";
import sheet from "./lesson-summary.module.css";

export function MirrorNotes() {
  return <>
    <h2>1. Fold or turn?</h2>
    <div className={sheet.pair}>
      <Tile fold="Vertical"/>
      <div>
        <p>A <strong>line of symmetry</strong> is a fold that makes the two halves fit exactly. This rectangle has two such folds, vertical and horizontal.</p>
        <p>For <strong>rotational symmetry</strong>, count how often the outline matches in a full turn. Start counting after you move. Include 360°.</p>
      </div>
    </div>
    <table>
      <thead><tr><th>Shape</th><th>Lines</th><th>First match</th><th>Order</th></tr></thead>
      <tbody><tr><th scope="row">Non-square rectangle</th><td>2</td><td>180°</td><td>2</td></tr>
        <tr><th scope="row">Square</th><td>4</td><td>90°</td><td>4</td></tr></tbody>
    </table>
    <h2>2. Find a mirror image</h2>
    <div className={sheet.pair}>
      <MirrorGrid source={[dot]} marks={[reflect(dot,3)]} mirror={3} measured/>
      <div>
        <p>Move from P to the mirror at a right angle. Go the same distance on the other side to reach P′.</p>
        <p>For the mirror <M tex="x=3"/>, go two squares right, then two more. <M tex="P(1,4)\to P'(5,4)"/>.</p>
        <p>A point on the mirror stays still. For a polygon, reflect each corner, then join the images in order.</p>
      </div>
    </div>
    <h2>3. Reflect in the axes</h2>
    <p>In the horizontal x-axis, stay in the same column. <M tex="(-2,3)\to(-2,-3)"/>.</p>
    <p>In the vertical y-axis, stay in the same row. <M tex="(2,-1)\to(-2,-1)"/>.</p>
    <aside><strong>Check your drawing</strong><p>The mirror cuts each point-to-image segment in half at a right angle. The two shapes are congruent. Corresponding lengths and angles match.</p></aside>
  </>;
}

export function PrismNotes() {
  return <>
    <h2>1. Look at one end</h2>
    <div className={sheet.pair}>
      <PrismFigure view="End" length={5}/>
      <div>
        <p>Slice parallel to the end. Every cross-section has the same size and shape.</p>
        <p>Measure the height at right angles to the base.</p>
        <M tex="A=\tfrac12 bh=\tfrac12\times6\times4=12\text{ cm}^2"/>
      </div>
    </div>
    <h2>2. Build the prism</h2>
    <div className={sheet.pair}>
      <PrismFigure length={5} joined/>
      <div>
        <p>Measure the length <M tex="L"/> straight between the ends. Five layers, each 1 cm thick, give</p>
        <M tex="V=AL=12\times5=60\text{ cm}^3."/>
        <p>Two matching prisms fill the box. Its volume is <M tex="6\times4\times5=120\text{ cm}^3"/>.</p>
      </div>
    </div>
    <table>
      <thead><tr><th>End area</th><th>Length</th><th>Volume</th></tr></thead>
      <tbody><tr><td>12 cm²</td><td>5 cm</td><td>60 cm³</td></tr>
        <tr><td>12 cm²</td><td>10 cm</td><td>120 cm³</td></tr>
        <tr><td>24 cm²</td><td>5 cm</td><td>120 cm³</td></tr></tbody>
    </table>
    <h2>3. Work backwards</h2>
    <p>Divide volume by end area to find the length. <M tex="L=\frac{126\text{ cm}^3}{18\text{ cm}^2}=7\text{ cm}"/>.</p>
    <aside><strong>Check the units</strong><p>Use the same unit for every length. Area uses square units and volume uses cubic units. If you already have the triangle’s area, multiply by the length just once.</p></aside>
  </>;
}
