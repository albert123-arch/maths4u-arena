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
  path: string; sha: string;
};
export const sources: Source[] = manifest;
const previewIds = new Set(["angles-1", "angles-2", "angles-3", "integration", "data", "logarithms", "symmetry"]);
export const pilotSources = sources.filter(item => previewIds.has(item.id));

export const courses: [string, [string, string, string]][] = [
  ["9709 P1", ["Pure Mathematics 1", "Paper 1", "pure"]],
  ["9709 S1", ["Statistics 1", "Paper 5", "statistics"]],
  ["9231 FP1", ["Further Pure Mathematics 1", "Paper 1", "vectors"]],
  ["0606", ["Additional Mathematics", "Year 11", "log"]],
  ["0862", ["Stage 7", "Lower Secondary", "shapes"]],
];
const chapters: Record<string, Record<number, string>> = {
  "9231 FP1": { 6: "Vectors" },
  "9709 P1": { 5: "Trigonometry", 9: "Integration" },
  "9709 S1": {
    1: "Representation of data", 2: "Measures of central tendency", 3: "Measures of variation",
    4: "Probability", 5: "Permutations and combinations", 6: "Probability distributions",
    7: "The binomial and geometric distributions", 8: "The normal distribution",
  },
  "0606": { 5: "Logarithmic and exponential functions" },
  "0862": { 8: "Shapes and symmetry" },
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
  const { id, course, chapterNumber, n, section, title, part, focus, archive, sha } = source;
  return {
    id, course, chapterNumber, n, section, title, part, focus, archive, revision: sha.slice(0, 16),
    chapter: chapters[course][chapterNumber], modes: Object.keys(modeParameters(source)) as PresentationMode[],
  };
});

export async function readPinned(root: string, source: Source) {
  const directory = await realpath(resolve(root));
  const file = await realpath(join(directory, source.path));
  const local = relative(directory, file);
  if (isAbsolute(local) || local.startsWith("..") || local !== relative(directory, join(directory, source.path))) {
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
type Scope = { preview?: boolean; archive0606?: boolean; archive9231?: boolean };
export function canReadArchive(programme: string, scope: Scope) {
  return !scope.preview && ((programme === "0606" && scope.archive0606 === true) ||
    (programme === "9231" && scope.archive9231 === true));
}

function directoryConfig(json: string, source: Source, scope: Scope) {
  const config = JSON.parse(json);
  if (scope.preview) {
    config.all = config.all.slice(0, source.id.startsWith("angles-") ? 4 : 2);
    if (source.id === "integration") config.routes = config.routes.slice(0, 1);
  }
  if (source.course === "0606" && !scope.archive0606) config.all = config.all.slice(0, 12);
  if (source.course === "9231 FP1") {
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

export function renderDeck(html: string, source: Source, mode: PresentationMode, nonce: string, origin: string, scope: Scope = {}) {
  const start = /<script>const (cfg|source)=/.exec(html);
  const end = html.indexOf(";\n!function", start?.index);
  const params = modeParameters(source)[mode];
  if (!start || end < 0 || typeof params !== "string" || (scope.preview && !previewIds.has(source.id)) ||
      (source.archive && !canReadArchive(source.archive, scope))) throw Error("Unsupported deck");
  const config = directoryConfig(html.slice(start.index + start[0].length, end), source, scope);
  // A sandbox has its own viewport. Older boards need the fallback inside the lesson too.
  const head = html.slice(0, start.index)
    .replace(/\b((?:min-|max-)?height):(\d+)dvh\b/g, "$1:$2vh;$1:$2dvh")
    .replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' +
    "default-src 'none'; base-uri 'none'; form-action 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'nonce-" + nonce + "'\">");
  // Preserve the original teaching and drawing code. The parent resolves only
  // known lesson numbers, modes and question labels within this directory.
  const script = html.slice(end)
    // The standalone player runs in a sandbox, outside the site's browser compatibility layer.
    .replaceAll("Object.hasOwn(palettes,", "Object.prototype.hasOwnProperty.call(palettes,")
    .replace(/\b(lines\(\)|route\(\)|cfg\.list|regions|vs|sum|history|t)\.at\(-1\)/g, "pilotLast($1)")
    .replace("new URLSearchParams(location.search)", "new URLSearchParams(" + JSON.stringify(params) + ")")
    .replace(/^const safeGet=.*$/m, "const safeGet=()=>null,save=(k,v)=>pilotSend(k==='theme'?'theme':'position',v);")
    .replace(/,url=\(i,extras=''\)=>.*?,link=\(i,name/, ",url=pilotHref,link=(i,name")
    .replace(/location\.href=([^;\r\n]+)/g, (_, destination: string) => {
      if (scope.preview) return "pilotSend('next')";
      if (destination.includes("source.planner")) return "pilotSend('home')";
      return "pilotNavigate(" + destination + ")";
    });
  const player = source.course === "9709 S1" ? withoutPlanner(script, !!scope.preview)
    : source.course === "0606" ? script.replaceAll("n<12?", "n<all.length-1?")
    : source.course === "9231 FP1" ? script.replace("all.slice(1).filter(a=>offline||!a.archive)", "all.slice(1).filter(Boolean)")
    : script;
  if (/location\.|localStorage|<script/i.test(player) || !player.includes("url=pilotHref")) throw Error("Unknown player");
  const bridge = [
    "const pilotLast=items=>items[items.length-1];",
    "const pilotSend=(type,value)=>parent.postMessage({type,value}," + JSON.stringify(origin) + ");",
    "const pilotNavigate=href=>href.startsWith('#lesson-')?pilotSend('lesson',href):pilotSend('home');",
    "const pilotHref=(i,extras='')=>{",
    " const p=new URLSearchParams(extras);",
    " const suffix=p.has('test')?'-test'+(p.has('part')?'-'+p.get('part'):''):p.has('book')?'-book':",
    "   p.has('fast')" + (source.course === "0606" && !scope.preview ? "||brief" : "") + "?'-short':'';",
    " return '#lesson-'+i+suffix+(p.has('q')?'?q='+encodeURIComponent(p.get('q')):'');",
    "};",
    "document.addEventListener('click',event=>{",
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
