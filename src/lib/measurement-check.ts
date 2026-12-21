import { checkExact } from "./exact-answer";
import { measurementTopic, measurementBase, type MeasureField, type MeasurementTopic } from "./measurement-index";

// Formative prompts only. Never include the answer table in client components.
type Answer = [exact:string, hint:string, explanation:string];
const answers: Record<MeasurementTopic, Record<MeasureField,Answer>> = {
  "metric": {
    recall: ["1800","One kilometre contains 1000 metres. How many are in eight tenths?","1 km gives 1000 m and 0.8 km gives 800 m."],
    first: ["1350","A kilogram contains 1000 grams.","1.35 × 1000 gives 1350 g."],
    second: ["190","Add the book and case before subtracting from the limit.","2000 − 1350 − 460 leaves 190 g."],
    apply: ["2.435","Express 875 m as a fraction of one kilometre.","0.875 + 1.56 gives 2.435 km."],
    exit: ["0.075","A metre contains ten groups of 100 mm.","75 divided by 1000 is 0.075 m."],
  },
  "units": {
    recall: ["10000","Count 100 columns and 100 rows.","100 × 100 gives 10 000 cm²."],
    first: ["24000","One square kilometre contains a million square metres.","0.024 × 1 000 000 gives 24 000 m²."],
    second: ["40","Divide the whole area by one plot area in the same unit.","24 000 divided by 600 gives 40."],
    apply: ["3.3","Convert mm³ to cm³ first. A cubic centimetre is a millilitre.","Four strokes give 3 300 000 mm³ or 3300 ml, so 3.3 litres."],
    exit: ["3.65","Divide by the number of square centimetres in a square metre.","36 500 divided by 10 000 gives 3.65 m²."],
  },
  "flat": {
    recall: ["66","How many rows of 11 squares fit?","11 × 6 gives 66 cm²."],
    first: ["6","Divide the parallelogram area by the base.","84 divided by 14 gives 6 cm."],
    second: ["42","The base and perpendicular height have stayed fixed.","Half of 84 is 42 cm²."],
    apply: ["17","Double the area, divide by the height and remove the known side.","224 divided by 8 is 28. Subtract 11 to get 17 cm."],
    exit: ["36","Use the distance straight across the parallel lines.","12 × 3 gives 36 m²."],
  },
  "edges": {
    recall: ["7","Half the perimeter is one length plus one width.","19 − 12 gives 7 m."],
    first: ["22","Both parallel sides count once.","8 + 14 gives 22 cm."],
    second: ["32","Add both sloping sides to your first answer.","22 + 5 + 5 gives 32 cm."],
    apply: ["10","Remove both bases. Two equal sides remain.","54 − 34 gives 20 cm for two sides, so each is 10 cm."],
    exit: ["38.2","Subtract the gate only once from the complete boundary.","2 × 20 − 1.8 gives 38.2 m."],
  },
  "circles": {
    recall: ["9","The diameter crosses the centre and spans two radii.","Half of 18 cm is 9 cm."],
    first: ["24pi","Multiply the diameter by π.","The diameter is 24 cm, giving 24π cm."],
    second: ["36pi","Square the radius, then take a quarter of the area.","The radius is 12 cm. A quarter of 144π is 36π cm²."],
    apply: ["18+6pi","The arc is a third of the circumference. Include both radii.","A third of 18π gives 6π m of arc. The straight edges add 18 m."],
    exit: ["49pi","14 cm is the diameter. Halve it before squaring.","The radius is 7 cm, so the area is 49π cm²."],
  },
  "sectors": {
    recall: ["225","The two angles together make a full turn.","360 − 135 gives 225°."],
    first: ["260","The required fraction is 13 out of 18.","360 × 13/18 gives 260°."],
    second: ["117pi/2","Use the same fraction of 81π.","13/18 of 81π is 117π/2 cm²."],
    apply: ["30+19pi","Use 228° for the arc and include both radii.","228/360 of 30π is 19π. Add 30 cm."],
    exit: ["7pi","What fraction of the area of a full disc is shaded?","The fraction is 35/100. Multiply it by 20π to get 7π cm."],
  },
  "notch": {
    recall: ["172","Calculate each area before subtracting.","192 − 20 leaves 172 cm²."],
    first: ["8pi","Use half a disc with radius 4 cm.","Half of 16π gives 8π cm²."],
    second: ["44+4pi","Remove the diameter from 52 cm before adding the arc.","52 − 8 + 4π gives 44 + 4π cm."],
    apply: ["56pi","Subtract the two disc areas. Convert both diameters first.","The radii are 9 and 5 cm. The difference of their squares is 56."],
    exit: ["60+25pi/8","Add half a disc of radius 2.5 m to the rectangle.","The rectangle contributes 60 m² and the half disc contributes 25π/8 m²."],
  },
  "prisms": {
    recall: ["252","How many cubes are in one 7 by 4 layer?","28 cubes per layer times 9 layers gives 252 cm³."],
    first: ["36","A triangle fills half of its matching rectangle.","Half of 9 × 8 gives 36 cm²."],
    second: ["12.5","How many layers of volume 36 cm³ make 450 cm³?","450 divided by 36 gives 12.5 cm."],
    apply: ["480pi","Use a quarter of the circular end before multiplying by 30.","A quarter of 64π is 16π. Multiply by 30 to get 480π cm³."],
    exit: ["13.5","First find the full capacity in litres.","18 000 cm³ is 18 litres. Three quarters is 13.5 litres."],
  },
  "prism-surface": {
    recall: ["118","Pair each face with the opposite face.","Double the sum of 10, 14 and 35 cm²."],
    first: ["88pi","Use the circumference times the height.","8π times 11 gives 88π cm²."],
    second: ["120pi","Add both end discs to the label.","88π + 2 × 16π gives 120π cm²."],
    apply: ["304","Count one base and four upright rectangles.","The base is 120 cm². The walls add 2 × 23 × 4 = 184 cm²."],
    exit: ["85pi","Add one disc to the curved surface.","The band is 60π cm² and the base is 25π cm²."],
  },
  "spheres": {
    recall: ["36pi","This is a flat disc through the centre.","π times 6 squared gives 36π cm²."],
    first: ["7","The square of the radius is 49.","The positive square root of 49 is 7."],
    second: ["98pi","The cover is open across its base.","Half the original skin gives 98π cm²."],
    apply: ["27","Compare volumes. Both share the factor 4π/3.","The radius ratio is 9 to 3. The volume ratio is 27 to 1."],
    exit: ["50pi","The curved skin is unchanged. Count both new discs.","Two circular faces of 25π cm² each are new."],
  },
  "solids": {
    recall: ["18","Each cube gives up one face at the join.","Each hidden square has area 9 cm². Two squares give 18 cm²."],
    first: ["160pi","Multiply the ring area by the pipe length.","The ring area is 16π cm². Ten centimetres gives 160π cm³."],
    second: ["192pi","Include both cylindrical walls and two flat rings.","100π outside, 60π inside and 32π on the ends give 192π cm²."],
    apply: ["216+10pi","Start with six squares. Remove two discs and add the wall inside the hole.","216 − 2π + 12π gives 216 + 10π cm²."],
    exit: ["126pi","Take two radii off the total length. The two halves form one sphere.","The cylinder is 10 cm long. Add 90π and 36π cm³."],
  },
  "frustum": {
    recall: ["9","Corresponding lengths have the same ratio.","Half of 18 is 9 cm."],
    first: ["3","The difference between twice the missing height and once that height is 3 cm.","The cone heights are 3 cm and 6 cm."],
    second: ["112pi","Use the full height with radius 8 and the missing height with radius 4.","The full volume is 128π and the tip is 16π, leaving 112π cm³."],
    apply: ["220pi","Find the slant from 5 and 12. Only the smaller end is closed.","The band is π × 15 × 13. Add 25π for the bottom."],
    exit: ["8","The horizontal leg is the difference of the radii.","The height squared is 100 − 36. The positive height is 8 cm."],
  },
};

const pyramid: Record<"height"|"skin",Answer> = {
  height: ["12","Multiply the volume by three before dividing by the base area.","3 × 400 divided by 100 gives a perpendicular height of 12 cm."],
  skin: ["360","There are four triangular faces and one square base.","Each triangular face has area 65 cm². Add four of these to the 100 cm² base."],
};

const alternatives:Partial<Record<MeasurementTopic|"cones",Record<string,Answer>>> = {
  prisms:{
    case0:["19","Both tanks have an area of 600 cm² at the base. Convert litres to cm³.","The extra 3000 cm³ needs 5 cm more depth. Add 5 cm to 14 cm."],
    case1:["12pi","For a uniform solid, divide the volume by the length.","216π divided by 18 gives a cross-section of 12π cm²."],
    case2:["10","Convert 4π litres to cubic centimetres, then divide by the depth.","The base area is 100π cm². The positive square root of 100 is 10 cm."],
  },
  "prism-surface":{
    case0:["5","Remove one base and divide by the perimeter of that base.","274 − 84 leaves 190 cm² for a strip of width 38 cm. The height is 5 cm."],
    case1:["9","Subtract two triangular faces before dividing by the end perimeter.","264 − 48 leaves 216 cm². The panel widths total 24 cm, so their common length is 9 cm."],
  },
  cones:{
    case0:["800","The vertical section to the midpoint of an edge has legs 8 and 15.","The face height is 17 cm. Add four triangles of 136 cm² to the 256 cm² base."],
    case1:["7","Recover the square base area, then take the positive square root.","Three times 196 divided by 12 gives 49 cm². Each edge is 7 cm."],
    case2:["136pi","Find the slant from the radius and vertical height. The rim is open.","The radius is 8 cm and slant is 17 cm. There is no disc, so the fabric covers 136π cm²."],
  },
  spheres:{
    case0:["6","The displaced water has the same volume as the sphere. One ml is one cm³.","The cube of the radius is 288 × 3/4 = 216. Its cube root is 6 cm."],
  },
};

export function checkMeasurement(lessonId:string, key:string, input:string) {
  const topic = measurementTopic(lessonId);
  const route=topic ?? (lessonId===measurementBase+"cones" ? "cones" : undefined);
  if (!route) return;
  const fields: Record<string,Answer> | undefined = key.startsWith("case") ? alternatives[route]
    : route==="cones" ? pyramid : answers[route];
  if (!fields || !Object.hasOwn(fields,key)) return;
  const [expected,hint,explanation] = fields[key];
  const value = input.trim();
  if (!value || value.length>100) return {correct:false,feedback:"Enter a short exact value without units."};
  try {
    if (checkExact({key,label:"Exact answer",type:"number",expected},value)) {
      return {correct:true,feedback:"Correct. "+explanation};
    }
    if (expected.includes("pi") && !/pi|π/i.test(value))
      return {correct:false,feedback:"Keep the exact answer. Use pi or π instead of rounding the circle constant."};
  } catch {
    return {correct:false,feedback:"Enter the value without units. You can use fractions, pi or π."};
  }
  return {correct:false,feedback:hint};
}
