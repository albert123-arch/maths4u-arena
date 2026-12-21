import { createHash } from "node:crypto";
import { readFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, join, relative, resolve } from "node:path";

import manifest from "./presentation-manifest.json";
import type { PresentationMode } from "./presentation-model";

// Only metadata and SHA-256 digests are checked in. Never enumerate the
// operator's files at request time, or accept a path or query from a client.
export type Source = {
  id: string; course: string; chapterNumber: number; n: number; section: string;
  title: string; focus?: string; part?: number; short?: string; archive?: string;
  path: string; sha: string; minutes?: number;
};
export const sources: Source[] = manifest;
const previewIds = new Set(["angles-1", "angles-2", "angles-3", "integration", "data", "logarithms", "symmetry"]);
export const pilotSources = sources.filter(item => previewIds.has(item.id));

export const courses: [string, [string, string, string]][] = [
  ["9709 P1", ["Pure Mathematics 1", "Paper 1", "pure"]],
  ["9709 P2 & P3", ["Pure Mathematics 2 & 3", "Papers 2 & 3", "exponential"]],
  ["9709 M", ["Mechanics", "Paper 4", "mechanics"]],
  ["9709 S1", ["Statistics 1", "Paper 5", "statistics"]],
  ["9231 FP1", ["Further Pure Mathematics 1", "Paper 1", "vectors"]],
  ["9231 FP2", ["Further Pure Mathematics 2", "Paper 2", "calculus"]],
  ["9231 FM", ["Further Mechanics", "Paper 3", "mechanics"]],
  ["9231 FS", ["Further Statistics", "Paper 4", "probability"]],
  ["0580", ["IGCSE Mathematics · Core and Extended", "Core and Extended", "shapes"]],
  ["0606", ["Additional Mathematics", "Year 11", "log"]],
  ["0862", ["Stage 7", "Lower Secondary", "shapes"]],
  ["0862 S8", ["Stage 8", "Lower Secondary", "shapes"]],
  ["0862 S9", ["Stage 9", "Lower Secondary", "shapes"]],
];
const chapters: Record<string, Record<number, string>> = {
  "9231 FP1": {
    1: "Roots of polynomial equations", 2: "Rational functions", 3: "Summation of series", 4: "Matrices 1",
    5: "Polar coordinates", 6: "Vectors", 7: "Proof by induction",
  },
  "9231 FP2": {
    19: "Hyperbolic functions", 20: "Matrices 2", 21: "Differentiation",
    22: "Integration", 23: "Complex numbers", 24: "Differential equations",
  },
  "9231 FM": {
    13: "Projectiles", 14: "Equilibrium of a rigid body", 15: "Circular motion", 16: "Hooke’s law",
    17: "Linear motion under a variable force", 18: "Momentum",
  },
  "9231 FS": {
    8: "Continuous random variables", 9: "Inferential statistics", 10: "Chi-squared tests",
    11: "Non-parametric tests", 12: "Probability generating functions",
  },
  "9709 P1": {
    1: "Quadratics", 2: "Functions", 3: "Coordinate geometry", 4: "Circular measure", 5: "Trigonometry",
    6: "Series", 7: "Differentiation", 8: "Further differentiation", 9: "Integration",
  },
  "9709 P2 & P3": {
    1: "Algebra", 2: "Logarithmic and exponential functions", 3: "Trigonometry", 4: "Differentiation",
    5: "Integration", 6: "Numerical solutions of equations", 7: "Further algebra", 8: "Further calculus",
    9: "Vectors", 10: "Differential equations", 11: "Complex numbers",
  },
  "9709 M": {
    1: "Velocity and acceleration", 2: "Force and motion in one dimension", 3: "Forces in two dimensions",
    4: "Friction", 5: "Connected particles", 6: "General motion in a straight line", 7: "Momentum",
    8: "Work and energy", 9: "The work–energy principle and power",
  },
  "9709 S1": {
    1: "Representation of data", 2: "Measures of central tendency", 3: "Measures of variation",
    4: "Probability", 5: "Permutations and combinations", 6: "Probability distributions",
    7: "The binomial and geometric distributions", 8: "The normal distribution",
  },
  "0580": {
    1: "Reviewing number concepts",
    2: "Making sense of algebra",
    3: "Lines, angles and shapes",
    4: "Collecting, organising and displaying data",
    5: "Fractions and standard form",
    6: "Equations and rearranging formulae",
    7: "Perimeter, area and volume",
    8: "Introduction to probability",
    9: "Sequences and sets",
    10: "Straight lines and quadratic equations",
    11: "Pythagoras’ theorem and similar shapes",
    12: "Averages and measures of spread",
    13: "Understanding measurement",
    14: "Further solving of equations and inequalities",
    15: "Scale drawings, bearings and trigonometry",
    16: "Scatter diagrams and correlation",
    17: "Managing money",
    18: "Curved graphs",
    19: "Symmetry",
    20: "Histograms and frequency distribution diagrams",
    21: "Ratio, rate and proportion",
    22: "More equations, formulae and functions",
    23: "Vectors and transformations",
    24: "Probability using tree diagrams and Venn diagrams",
  },
  "0606": {
    1: "Functions", 2: "Simultaneous equations and quadratics", 3: "Factors and polynomials",
    4: "Equations, inequalities and graphs", 5: "Logarithmic and exponential functions", 6: "Straight-line graphs",
    7: "Coordinate geometry of the circle", 8: "Circular measure", 9: "Trigonometry",
    10: "Permutations and combinations", 11: "Series", 12: "Calculus – Differentiation 1",
    13: "Vectors", 14: "Calculus – Differentiation 2", 15: "Calculus – Integration", 16: "Kinematics",
  },
  "0862": {
    1: "Integers",
    2: "Expressions, formulae and equations",
    3: "Place value and rounding",
    4: "Decimals",
    5: "Angles and constructions",
    6: "Collecting data",
    7: "Fractions",
    8: "Shapes and symmetry",
    9: "Sequences and functions",
    10: "Percentages",
    11: "Graphs",
    12: "Ratio and proportion",
    13: "Probability",
    14: "Position and transformation",
    15: "Shapes, area and volume",
    16: "Interpreting results",
  },
  "0862 S8": {
    1: "Integers",
    2: "Expressions, formulae and equations",
    3: "Place value and rounding",
    4: "Decimals",
    5: "Angles and constructions",
    6: "Collecting data",
    7: "Fractions",
    8: "Shapes and symmetry",
    9: "Sequences and functions",
    10: "Percentages",
    11: "Graphs",
    12: "Ratio and proportion",
    13: "Probability",
    14: "Position and transformation",
    15: "Distance, area and volume",
    16: "Interpreting and discussing results",
  },
  "0862 S9": {
    1: "Indices and standard form",
    2: "Pythagoras’ theorem",
    3: "Data collection and sampling",
    4: "Area and circumference of a circle",
    5: "Order of operations with algebra",
    6: "Large and small units",
    7: "Record, organise and represent data",
    8: "Surface area and volume of prisms",
    9: "Rational and irrational numbers",
    10: "Mutually exclusive events",
    11: "Rounding and estimating numbers",
    12: "Further data interpretation",
    13: "Further transformations",
    14: "Further fractions and decimals",
    15: "Manipulating algebraic expressions",
    16: "Combined events",
    17: "Further constructions, polygons and angles",
    18: "Further algebraic expressions and formulae",
    19: "Probability – expected and relative frequency",
    20: "Further algebraic equations and inequalities",
    21: "Linear and quadratic sequences",
    22: "Compound percentages",
    23: "Scale and area factors of enlargement",
    24: "Functions and their representation",
    25: "Coordinates and straight-line segments",
    26: "Estimating surds",
    27: "Linear functions and solving simultaneous linear equations",
    28: "Bearings and scale drawings",
    29: "Direct and inverse proportion",
    30: "Compound measures and graphs",
  },
};

// The independent one-use preview stays limited to the seven pilot lessons.
export const shelf = {
  courses: courses.filter(([key]) => pilotSources.some(item => item.course === key)),
  chapters: Object.fromEntries(Object.entries(chapters).filter(([key]) => pilotSources.some(item => item.course === key))),
  items: pilotSources.map(({ id, title, part, course, section, sha, short }) =>
    ({ id, title, part, course, section, revision: sha.slice(0, 16), hasShort: !!short })),
};

export function modeParameters(source: Source): Partial<Record<PresentationMode, string>> {
  const modes: Partial<Record<PresentationMode, string>> = { full: "" };
  if (source.short) modes.short = source.short;
  if (source.course === "9709 P1" && source.chapterNumber === 5 && source.n >= 19) modes.book = "book=1";
  if (source.course === "9709 P1" && source.chapterNumber === 9 && source.n === 24) modes.test = "test=1";
  if (source.course === "9709 S1" && source.n === 87) {
    modes.test = "test=1";
    modes["test-1"] = "test=1&part=1";
    modes["test-2"] = "test=1&part=2";
  }
  return modes;
}

export const catalogue = sources.map(source => {
  const { id, course, chapterNumber, n, section, title, part, focus, archive, sha, minutes } = source;
  return {
    id, course, chapterNumber, n, section, title, part, focus, archive, minutes, revision: sha.slice(0, 16),
    chapter: chapters[course][chapterNumber], modes: Object.keys(modeParameters(source)) as PresentationMode[],
  };
});

export async function readPinned(root: string, source: Source) {
  const directory = await realpath(resolve(root));
  // Immutable revisions can be staged before a release without replacing a
  // live file. Originals and earlier releases keep their book-relative paths.
  let candidate = join(directory, source.path);
  if (/^[a-f0-9]{64}$/.test(source.sha)) {
    const revision = join(directory, "by-sha256", source.sha + ".html");
    try {
      await stat(revision);
      candidate = revision;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  const file = await realpath(candidate);
  const local = relative(directory, file);
  if (isAbsolute(local) || local.startsWith("..") || local !== relative(directory, candidate)) {
    throw Error("Invalid source path");
  }
  const info = await stat(file);
  if (!info.isFile() || info.size > 5_000_000) throw Error("Invalid source");
  const bytes = await readFile(file);
  if (createHash("sha256").update(bytes).digest("hex") !== source.sha) throw Error("Revision mismatch");
  return bytes.toString("utf8");
}

// Keep the source directory for cross-chapter links, without dates, planner or
// references to an archive-only deck for a viewer with no matching grant.
type Scope = { preview?: boolean; archive0580?: boolean; archive0606?: boolean; archive9231?: boolean; archive9709?: boolean };
export function canReadArchive(programme: string, scope: Scope) {
  return !scope.preview && ((programme === "0580" && scope.archive0580 === true) ||
    (programme === "0606" && scope.archive0606 === true) ||
    (programme === "9231" && scope.archive9231 === true) ||
    (programme === "9709" && scope.archive9709 === true));
}

// These chapter players share a one-based lesson directory and a core route.
// The original P1 chapters 5 and 9 and Additional Mathematics 5 have older players.
export function usesChapterPlayer(source: Source) {
  return source.course.startsWith("9231 ") || source.id.startsWith("m9709-") ||
    source.id.startsWith("ig0580-") || source.id.startsWith("am0606-") || source.id.startsWith("ls0862-");
}

function directoryConfig(json: string, source: Source, scope: Scope) {
  const config = JSON.parse(json);
  if (scope.preview) {
    config.all = config.all.slice(0, source.id.startsWith("angles-") ? 4 : 2);
    if (source.id === "integration") config.routes = config.routes.slice(0, 1);
  }
  if (source.course === "0606" && source.chapterNumber === 5 && !scope.archive0606) {
    config.all = config.all.slice(0, 12);
  }
  if (usesChapterPlayer(source)) {
    // Preserve all[n] for links across gaps. Only send authorised directory entries.
    const available = new Set(sources.filter(row => row.course === source.course &&
      row.chapterNumber === source.chapterNumber && (!row.archive || canReadArchive(row.archive, scope)))
      .map(row => row.n));
    config.all = config.all.map((row: { n: number } | null, i: number) =>
      row?.n === i && available.has(i) ? row : null);
  }
  if (source.course === "9709 S1") {
    if (scope.preview) {
      config.order = [1];
      config.routes = config.routes.slice(0, 1);
      config.chapters = config.chapters.slice(0, 2);
    }
    delete config.slots;
    delete config.planner;
    for (const route of [...config.routes, config.fast]) {
      if (route) { delete route.slot; delete route.late; }
    }
  }
  return JSON.stringify(config).replaceAll("<", "\\u003c");
}

function withoutPlanner(script: string, preview: boolean) {
  let player = script
    .replace(/^const daytag=.*$/m, "")
    .replace(",late=params.get('late')==='1'", "")
    .replace(/^const lost=.*?,displayRef=/m, "const displayRef=")
    .replace(/\+scheduleQuery\),calendar=.*$/m, ");")
    .replaceAll("calendar()+", "")
    .replace("+' <small>'+daytag(classSlots[34+r.no])+'</small></a>'", "+'</a>'")
    .replace("short?daytag(slot)+' / '+cfg.focus:cfg.focus", "cfg.focus")
    .replace("daytag(slot)+' &nbsp;·&nbsp; '+cfg.span", "cfg.span")
    .replaceAll("'Year plan'", "'Contents'");
  if (preview) player = player
    .replace(/^const following=.*$/m, "const following=null,forwardName=()=>'Contents';")
    .replaceAll("38 lessons", "Short lessons")
    .replace("Full course  /  75 lessons  /  50 hours", "Presentations")
    .replace(/\+link\(87,'(?:Practice paper|Paper 5)','&test=1'\)/g, "");
  if (/daytag|classSlots|scheduleQuery|calendar\(|Year plan|source\.planner/.test(player)) throw Error("Unknown planner");
  return player;
}

// Keep the writing canvas from intercepting the toolbar after scrolling.
// On short landscape boards the zoomed SVG needs more space than its normal minimum.
const boardStyle = `<style>
#right #paper { overflow: hidden; overflow: clip; }
@media (min-width: 861px) and (min-aspect-ratio: 11/10) {
  .bigModel #model #picture { min-height: 265px; flex-basis: 265px; }
}
</style>`;

export function renderDeck(html: string, source: Source, mode: PresentationMode, nonce: string, origin: string, scope: Scope = {}) {
  const start = /<script>const (cfg|source)=/.exec(html);
  const end = html.indexOf(";\n!function", start?.index);
  const params = modeParameters(source)[mode];
  if (!start || end < 0 || typeof params !== "string" || (scope.preview && !previewIds.has(source.id)) ||
      (source.archive && !canReadArchive(source.archive, scope))) throw Error("Unsupported deck");
  const config = directoryConfig(html.slice(start.index + start[0].length, end), source, scope);
  // A sandbox has its own viewport. Older boards need the fallback inside the lesson too.
  const head = html.slice(0, start.index)
    .replace("</head>", (usesChapterPlayer(source) ? boardStyle : "") + "</head>")
    .replace(/\b((?:min-|max-)?height):(\d+)dvh\b/g, "$1:$2vh;$1:$2dvh")
    .replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' +
    "default-src 'none'; base-uri 'none'; form-action 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'nonce-" + nonce + "'\">");
  // Preserve the original teaching and drawing code. The parent resolves only
  // known lesson numbers, modes and question labels within this directory.
  const script = html.slice(end)
    // The standalone player runs in a sandbox, outside the site's browser compatibility layer.
    .replaceAll("Object.hasOwn(palettes,", "Object.prototype.hasOwnProperty.call(palettes,")
    .replace(/\b(lines\(\)|route\(\)|(?:\w+\.)*\w+)\.at\(-([12])\)/g, "pilotLast($1,$2)")
    .replace("new URLSearchParams(location.search)", "new URLSearchParams(" + JSON.stringify(params) + ")")
    .replace(/^const safeGet=.*$/m, "const safeGet=()=>null,save=(k,v)=>pilotSend(k==='theme'?'theme':'position',v);")
    .replace(/,url=\(i,extras=''\)=>.*?,link=\(i,name/, ",url=pilotHref,link=(i,name")
    .replace(/location\.href=([^;\r\n]+)/g, (_, destination: string) => {
      if (scope.preview) return "pilotSend('next')";
      if (destination.includes("source.planner")) return "pilotSend('home')";
      return "pilotNavigate(" + destination + ")";
    });
  const player = source.course === "9709 S1" ? withoutPlanner(script, !!scope.preview)
    : usesChapterPlayer(source) ? script.replace(/all\.slice\(1\)\.filter\(a=>offline\|\|!a\.archive(?:\|\|a\.n===n)?\)/, "all.slice(1).filter(Boolean)")
    : source.course === "0606" ? script.replaceAll("n<12?", "n<all.length-1?")
    : script;
  if (/location\.|localStorage|<script/i.test(player) || !player.includes("url=pilotHref")) throw Error("Unknown player");
  const bridge = [
    "const pilotLast=(items,offset)=>items[items.length-offset];",
    "const pilotSend=(type,value)=>parent.postMessage({type,value}," + JSON.stringify(origin) + ");",
    "const pilotNavigate=href=>href.startsWith('#lesson-')?pilotSend('lesson',href):pilotSend('home');",
    "const pilotHref=(i,extras='')=>{",
    " const p=new URLSearchParams(extras);",
    " const suffix=p.has('test')?'-test'+(p.has('part')?'-'+p.get('part'):''):p.has('book')?'-book':",
    "   p.has('fast')" + (source.course === "0606" && !scope.preview ? "||brief" : "") + "?'-short':'';",
    " return '#lesson-'+i+suffix+(p.has('q')?'?q='+encodeURIComponent(p.get('q')):'');",
    "};",
    // Browsers block native submission before the lesson's onsubmit handler in
    // an allow-scripts-only frame. Run only the local handler, including for
    // controls rebuilt by Clear answers, question changes or the model editor.
    "const pilotCheck=(event,form)=>{",
    " if(!form||!form.onsubmit||!['checkForm','fields','setValues'].includes(form.id))return;",
    " event.preventDefault();",
    " if(form.reportValidity())form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));",
    "};",
    "document.addEventListener('keydown',event=>{",
    " if(event.key==='Enter'&&!event.isComposing&&event.target.tagName==='INPUT')pilotCheck(event,event.target.form);",
    "});",
    "document.addEventListener('click',event=>{",
    " const button=event.target.closest('button,input');",
    " if(button&&button.type==='submit')pilotCheck(event,button.form);",
    " const a=event.target.closest('a'); if(!a)return; event.preventDefault();",
    " const href=a.getAttribute('href')||'';",
    " if(href.startsWith('#lesson-'))pilotSend('lesson',href);",
    " else if(/^https?:/.test(href))pilotSend('external');",
    " else pilotSend('home');",
    "},true);",
    "document.addEventListener('auxclick',e=>e.preventDefault());",
    "document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&!document.fullscreenElement)pilotSend('home')});",
    "window.addEventListener('error',()=>pilotSend('error'));",
    "window.addEventListener('message',e=>{",
    " if(e.source!==parent||e.origin!==" + JSON.stringify(origin) + ")return;",
    " const {theme,slide,question}=e.data||{};",
    " if(Object.prototype.hasOwnProperty.call(palettes,theme))setTheme(theme);",
    " if(typeof question==='string'){const j=data.findIndex(v=>v.id===question||v.code===question);if(j>=0)go(j+1);}",
    " else if(Number.isInteger(slide)&&slide>0&&slide<=len)go(slide);",
    "});",
    "window.addEventListener('load',()=>pilotSend('ready'));",
  ].join("\n");
  return head + '<script nonce="' + nonce + '">' + bridge + "\nconst " + start[1] + "=" + config +
    player;
}
