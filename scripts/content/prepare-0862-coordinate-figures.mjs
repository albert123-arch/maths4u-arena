// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";

const root = "content/original/0862";
const assetRoot = root + "/coordinate-svg";
const packages = [
  ["0862-s7-position-transform", "1.2.0", "1.2.1", ["scales-coordinates"], 44],
  ["0862-s8-transformations", "1.1.0", "1.1.1", ["translations-reflections", "rotations-enlargements"], 100],
  ["0862-s9-transformations", "1.1.0", "1.1.1", ["rigid-moves", "scale-and-area"], 100],
  ["0862-s7-shape-measure", "1.1.0", "1.1.1", ["polygons-symmetry"], 44],
];
const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const coord = ([x, y]) => "(" + x + ", " + y + ")";
const point = (at, label, role = "source") => ({ at, label, role });
const image = (at, label) => point(at, label, "image");
const centre = at => point(at, "C", "centre");
const dim = (x, y, label, size = 17) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" fill="#183147">' + escape(label) + "</text>";
const canvas = (body, height, caption) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 ' + height
  + '" role="img" aria-labelledby="diagram-description"><title id="diagram-description">' + escape(caption)
  + '</title><rect width="440" height="' + height + '" fill="#f8fbfe"/><g font-family="system-ui,sans-serif">' + body + "</g></svg>\n";

export function grid(points, mirror, triangles = []) {
  const coordinates = points.map(p => p.at);
  assert(coordinates.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isInteger)));
  const samples = coordinates.concat(mirror ? [[mirror.value, mirror.value]] : []);
  const extent = Math.max(4, ...samples.flatMap(p => p.map(Math.abs)));
  const step = extent <= 8 ? 1 : extent <= 16 ? 2 : extent < 40 ? 5 : 10;
  const limit = Math.ceil((extent + 1) / step) * step;
  const x = a => 220 + 176 * a / limit;
  const y = b => 220 - 176 * b / limit;
  const line = ([a,b], [c,d], color, width, dash = "") =>
    '<line x1="'+x(a)+'" y1="'+y(b)+'" x2="'+x(c)+'" y2="'+y(d)+'" stroke="'+color+'" stroke-width="'+width+'"'
    + (dash ? ' stroke-dasharray="'+dash+'"' : "") + "/>";
  let drawing = "";
  for (let n = -limit; n <= limit; n += step) {
    drawing += line([n,-limit],[n,limit],n ? "#d5e1eb" : "#526c83",n ? 1 : 2)
      + line([-limit,n],[limit,n],n ? "#d5e1eb" : "#526c83",n ? 1 : 2);
    if (n % (step * (limit / step > 6 ? 2 : 1)) === 0) drawing += dim(x(n), 419, n, 13) + dim(23, y(n) + 4, n, 13);
  }
  drawing += dim(416, 224, "x") + dim(226, 28, "y");
  if (mirror) {
    const m = mirror.value;
    const ends = mirror.axis === "x" ? [[m,-limit],[m,limit]]
      : mirror.axis === "y" ? [[-limit,m],[limit,m]] : [[-limit,-limit],[limit,limit]];
    drawing += line(...ends, "#8c4909", 3, "8 6");
  }
  for (const [index, vertices] of triangles.entries()) {
    drawing += '<polygon points="' + vertices.map(([a,b]) => x(a) + "," + y(b)).join(" ")
      + '" fill="' + (index ? "#f2e8fc" : "#e0edf9") + '" stroke="' + (index ? "#6a3884" : "#215f94")
      + '" stroke-width="2" ' + (index ? 'stroke-dasharray="6 3"' : "") + "/>";
  }
  for (const [index, p] of points.entries()) {
    const [a, b] = [x(p.at[0]), y(p.at[1])];
    const close = points.some((other, i) => i !== index && Math.hypot(x(other.at[0])-a, y(other.at[1])-b) < 28);
    const dx = close ? (index % 3 === 1 ? 15 : -13) : 12;
    const dy = close && index % 3 === 2 ? 19 : -9;
    const colour = p.role === "image" ? "#6a3884" : p.role === "centre" ? "#8c4909" : "#215f94";
    drawing += p.role === "centre" ? '<rect x="'+(a-4)+'" y="'+(b-4)+'" width="8" height="8" fill="white" stroke="'+colour+'" stroke-width="2"/>'
      : '<circle cx="'+a+'" cy="'+b+'" r="4.5" fill="'+colour+'" stroke="white"/>';
    drawing += dim(a + dx, b + dy, p.label, 15);
  }
  const caption = points.map(p => (p.role === "centre" ? "Centre " : "") + p.label + " " + coord(p.at)).join(", ")
    + "." + (mirror ? " Dashed mirror line " + mirror.axis + " = " + (mirror.axis === "diagonal" ? "x" : mirror.value) + "." : "");
  return { blob: canvas(drawing, 440, caption.replace("diagonal = x", "y = x")), caption: caption.replace("diagonal = x", "y = x"), height: 440 };
}

function route(text) {
  const fact = /scale of (\d+) cm for every (\d+) km\. The route between a farm and a station is (\d+) cm/.exec(text);
  assert(fact);
  const [, cm, km, length] = fact;
  const caption = "Sketch map, not to scale. Farm to station measures " + length + " cm on the map. Scale: " + cm + " cm represents " + km + " km.";
  const drawing = '<path d="M62 86 L142 54 L214 102 L302 58 L378 86" fill="none" stroke="#215f94" stroke-width="4" stroke-linecap="round"/>'
    + '<circle cx="62" cy="86" r="7" fill="#215f94"/><rect x="372" y="80" width="12" height="12" fill="#215f94"/>'
    + dim(62, 117, "Farm") + dim(378, 117, "Station") + dim(220, 32, length + " cm on the map")
    + '<path d="M60 150 h320" stroke="#526c83" stroke-dasharray="4 5"/>'
    + dim(220, 181, cm + " cm represents " + km + " km") + dim(220, 206, "Sketch map, not to scale", 14);
  return { blob: canvas(drawing, 225, caption), caption, height: 225 };
}

function rectangle(text) {
  const fact = /(?:measures|measuring) (\d+) cm by (\d+) cm/.exec(text);
  assert(fact);
  const [, w, h] = fact;
  const scale = 148 / Math.max(+w, +h);
  const width = Math.round(+w * scale), height = Math.round(+h * scale);
  const drawing = '<rect x="105" y="36" width="' + width + '" height="' + height + '" fill="#e0edf9" stroke="#215f94" stroke-width="3"/>'
    + dim(105 + width / 2, 24, w + " cm") + dim(105 + width + 46, 41 + height / 2, h + " cm") + dim(315, 208, "Original rectangle", 15);
  const caption = "The original rectangle measures " + w + " cm by " + h + " cm.";
  return { blob: canvas(drawing, 232, caption), caption, height: 232 };
}

function symmetryFigure(text) {
  if (/sign measures/.test(text)) return rectangle(text);
  const regular = /regular polygon has (\d+) sides\. Every side is (\d+) m long/.exec(text);
  if (regular) {
    const [, sides, sideLength] = regular;
    const vertices = Array.from({ length: Number(sides) }, (_, index) => {
      const angle = 2 * Math.PI * index / Number(sides) - Math.PI / 2;
      return (220 + 99 * Math.cos(angle)).toFixed(2) + "," + (132 + 99 * Math.sin(angle)).toFixed(2);
    });
    const caption = "Regular polygon with " + sides + " sides. Each side is " + sideLength + " m.";
    const shape = '<polygon points="' + vertices.join(" ") + '" fill="#e0edf9" stroke="#215f94" stroke-width="3" stroke-linejoin="round"/>';
    return { blob: canvas(shape + dim(220,264,"Each side is " + sideLength + " m"), 286, caption), caption, height: 286 };
  }
  const sectors = Number(/divided into (\d+) equal sectors/.exec(text)?.[1]);
  assert(Number.isInteger(sectors) && sectors >= 2 && sectors <= 30, text);
  const angle = 360 / sectors;
  const caption = "Circular logo divided into " + sectors + " equal sectors with the same motif in each.";
  let drawing = '<circle cx="220" cy="145" r="112" fill="#e0edf9" stroke="#215f94" stroke-width="3"/>';
  for (let index = 0; index < sectors; index++) {
    drawing += '<line x1="220" y1="145" x2="220" y2="33" transform="rotate(' + angle * index
      + ' 220 145)" stroke="#526c83" stroke-dasharray="5 4"/>';
    drawing += '<path d="M216 68 l9 6 -4 11 z" transform="rotate(' + angle * (index + 0.5)
      + ' 220 145)" fill="#215f94"/>';
  }
  return { blob: canvas(drawing, 290, caption), caption, height: 290 };
}

// Build from the given stem only. Inverse problems may show both observations.
// An image, axis of reflection or transformed length is never calculated here.
export function figure(question) {
  const text = question.prompt_html.split(/<\/p>/)[0].replace(/<[^>]+>/g,"");
  const pairs = [...text.matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(match => [Number(match[1]), Number(match[2])]);
  const requirePairs = n => assert.equal(pairs.length, n, question.id + " " + text);
  if (question.lesson === "polygons-symmetry") return symmetryFigure(text);
  if (/map uses a scale/.test(text)) return route(text);
  if (/rectangle measures|rectangular sign measuring/.test(text)) return rectangle(text);
  if (/A triangle has vertices/.test(text)) {
    requirePairs(6);
    const labels = ["A", "B", "C", "A′", "B′", "C′"];
    return grid(pairs.map((p,i)=>i < 3 ? point(p,labels[i]) : image(p,labels[i])), null, [pairs.slice(0,3), pairs.slice(3)]);
  }
  if (/Points A and B/.test(text)) {
    requirePairs(2);
    return grid([point(pairs[0],"A"),point(pairs[1],"B")]);
  }
  if (/after a reflection in a vertical line/.test(text)) {
    requirePairs(2);
    return grid([point(pairs[0],"A"),image(pairs[1],"A′")]);
  }
  if (/mirror line is/.test(text)) {
    requirePairs(1);
    const mirror = /([xy])=(-?\d+|x)/.exec(text);
    assert(mirror, question.id);
    return grid([point(pairs[0],"A")], mirror[2] === "x" ? {axis:"diagonal",value:0} : {axis:mirror[1],value:Number(mirror[2])});
  }
  if (/Reflect it in the y-axis/.test(text)) {
    requirePairs(1);
    return grid([point(pairs[0],"P")], {axis:"x",value:0});
  }
  if (/Translate A|One vertex of a shape/.test(text)) {
    requirePairs(1);
    return grid([point(pairs[0],"A")]);
  }
  if (/Rotate/.test(text)) {
    requirePairs(2);
    return grid([point(pairs[0],"P"),centre(pairs[1])]);
  }
  if (/Its vertex P is/.test(text)) {
    requirePairs(2);
    return grid([centre(pairs[0]),point(pairs[1],"P")]);
  }
  if (/A shape has a vertex at/.test(text)) {
    requirePairs(2);
    return grid([point(pairs[0],"P"),centre(pairs[1])]);
  }
  if (/enlargement has centre|enlargement with centre|centre of an enlargement/.test(text)) {
    requirePairs(3);
    const label = /Point A/.test(text) ? "A" : "P";
    return grid([centre(pairs[0]),point(pairs[1],label),image(pairs[2],label+"′")]);
  }
  assert.fail("Unrecognised visual pattern for " + question.id + ": " + text);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) prepare();
function prepare() {
mkdirSync(assetRoot, { recursive: true });
const editions = packages.map(([key, previousVersion, version, lessons, count]) => {
  const pack = contentPackage(key, previousVersion);
  assert.equal(pack.version, previousVersion);
  const selected = pack.questions.filter(q => lessons.includes(q.lesson));
  assert.equal(selected.length, count);
  const assets = [];
  const prompts = Object.fromEntries(selected.map(question => {
    const { blob, caption, height } = figure(question);
    const sha256 = createHash("sha256").update(blob).digest("hex");
    const path = assetRoot + "/" + sha256 + ".svg";
    const file_id = "pkg_coord_" + sha256;
    writeFileSync(path, blob);
    assets.push({ question_uid: question.id, role:"STATEMENT", file_id, path, sha256,
      size: Buffer.byteLength(blob), width:440, height, mime:"image/svg+xml", caption });
    const index = question.prompt_html.indexOf("<ol");
    const diagram = '<figure><img src="/api/files/' + file_id + '" alt="' + escape(caption)
      + '" width="440" height="' + height + '"><figcaption>' + escape(caption) + "</figcaption></figure>";
    return [question.id, index < 0 ? question.prompt_html + diagram
      : question.prompt_html.slice(0,index) + diagram + question.prompt_html.slice(index)];
  }));
  return { key, previousVersion, version, prompts, assets };
});
writeFileSync(root + "/coordinate-visual-editions.json", JSON.stringify(editions, null, 2) + "\n");
console.log(editions.map(e => e.key + " " + e.version + " " + e.assets.length).join("\n"));
}
