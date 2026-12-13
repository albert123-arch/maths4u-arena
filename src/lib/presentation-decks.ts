import { createHash } from "node:crypto";
import { readFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, join, relative, resolve } from "node:path";

// Shared with the offline preview. Only this server module knows the paths and hashes.
const trigonometry = "9709/Pure 1/05 Trigonometry/";
export const sources = [
  {
    id: "angles-1", course: "9709 P1", section: "5.1", title: "Angles between 0° and 90°", part: 1,
    path: trigonometry + "01 - 5.1 Angles between 0° and 90° - Part 1.html",
    sha: "f4e57a2871427bd22cab1b3544ad5a2be6f9ce6595b2ed7b5df4082b1f56c978",
  },
  {
    id: "angles-2", course: "9709 P1", section: "5.1", title: "Angles between 0° and 90°", part: 2,
    path: trigonometry + "02 - 5.1 Angles between 0° and 90° - Part 2.html",
    sha: "2ee106e7d73844221b50b81df61c6fd88dab7f8795aa2730ee3fedc3078f722b",
  },
  {
    id: "angles-3", course: "9709 P1", section: "5.2", title: "The general definition of an angle",
    path: trigonometry + "03 - 5.2 The general definition of an angle.html",
    sha: "d6c813e23447115f983ceb1594230e20ab4f2a2786e993245e8b9ff846f21efb",
  },
  {
    id: "integration", course: "9709 P1", section: "9.1", title: "Integration as the reverse of differentiation", part: 1,
    path: "9709/Pure 1/09 Integration/01 - 9.1 Integration as the reverse of differentiation - Part 1.html",
    sha: "f26ddedd4dd18acccd477cba2f7285474114576cfbaba42db54fc4181ff9d9cb", short: "fast=1",
  },
  {
    id: "data", course: "9709 S1", section: "1.1", title: "Types of data",
    path: "9709/Statistics 1/01 Representation of data/01 - 1.1 Types of data.html",
    sha: "27e82a541e3e3eb043f7df90b7cec088b663bc9d518812b879c9f58cd1a0269c", short: "fast=1",
  },
  {
    id: "logarithms", course: "0606", section: "5.1", title: "Logarithms to base 10",
    path: "0606/Year 11/05 Logarithmic and exponential functions/01 - 5.1 Logarithms to base 10.html",
    sha: "b7db15e416bf7e94b6f841597ee375e07bfc7696df4f92467bd38d9041b72b91", short: "route=class",
  },
  {
    id: "symmetry", course: "0862", section: "8.1", title: "Mirror lines and turns",
    path: "0862/Stage 7/08 Shapes and symmetry/01 - 8.1 Identifying the symmetry of 2D shapes - Mirror lines and turns.html",
    sha: "71950c95404eebb6bfc5cad3b269103f180c7cd0b3d611e1ecbc6e6764fa3652",
  },
];

export const shelf = {
  courses: [
    ["9709 P1", ["Pure Mathematics 1", "Paper 1", "pure"]],
    ["9709 S1", ["Statistics 1", "Paper 5", "statistics"]],
    ["0606", ["Additional Mathematics", "Year 11", "log"]],
    ["0862", ["Stage 7", "Lower Secondary", "shapes"]],
  ] as [string, [string, string, string]][],
  chapters: {
    "9709 P1": { 5: "Trigonometry", 9: "Integration" },
    "9709 S1": { 1: "Representation of data" },
    "0606": { 5: "Logarithmic and exponential functions" },
    "0862": { 8: "Shapes and symmetry" },
  },
  items: sources.map(({ id, title, part, course, section, sha, short }) =>
    ({ id, title, part, course, section, revision: sha.slice(0, 16), hasShort: !!short })),
};

export type Source = typeof sources[number];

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

// Each pinned original is a self-contained page with a JSON literal, KaTeX and a player.
// Restrict its directory to the pilot. Keep the teaching data, CSS and drawing code intact.
function narrowDirectory(json: string, source: Source) {
  const config = JSON.parse(json);
  const trig = source.path.startsWith(trigonometry);
  config.all = config.all.slice(0, trig ? 4 : 2);
  if (source.id === "integration") config.routes = config.routes.slice(0, 1);
  if (source.id === "data") {
    config.order = [1];
    config.routes = config.routes.slice(0, 1);
    config.chapters = config.chapters.slice(0, 2);
    delete config.slots;
    delete config.planner;
  }
  return JSON.stringify(config).replaceAll("<", "\\u003c");
}

// The Statistics player embeds a year planner, even in its short route.
// Remove its navigation and date labels without changing lesson content.
function withoutPlanner(script: string) {
  const player = script
    .replace(/^const daytag=.*$/m, "")
    .replace(",late=params.get('late')==='1'", "")
    .replace(/^const lost=.*?,displayRef=/m, "const displayRef=")
    .replace(/\+scheduleQuery\),calendar=.*$/m, ");")
    .replaceAll("calendar()+", "")
    .replace("+' <small>'+daytag(classSlots[34+r.no])+'</small></a>'", "+'</a>'")
    .replace("short?daytag(slot)+' / '+cfg.focus:cfg.focus", "cfg.focus")
    .replace("daytag(slot)+' &nbsp;·&nbsp; '+cfg.span", "cfg.span")
    .replace(/^const following=.*$/m, "const following=null,forwardName=()=>'Contents';")
    .replaceAll("38 lessons", "Short lessons")
    .replace("Full course  /  75 lessons  /  50 hours", "Presentations")
    .replace(/\+link\(87,'(?:Practice paper|Paper 5)','&test=1'\)/g, "");
  if (/daytag|classSlots|scheduleQuery|calendar\(|Year plan|source\.planner/.test(player)) throw Error("Unknown planner");
  return player;
}

export function renderDeck(html: string, source: Source, short: boolean, nonce: string, origin: string) {
  const start = /<script>const (cfg|source)=/.exec(html);
  const end = html.indexOf(";\n!function", start?.index);
  if (!start || end < 0 || (short && !source.short)) throw Error("Unsupported deck");
  const config = narrowDirectory(html.slice(start.index + start[0].length, end), source);
  const head = html.slice(0, start.index).replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' +
    "default-src 'none'; base-uri 'none'; form-action 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'nonce-" + nonce + "'\">");
  // These are the only browser dependencies of the seven approved players.
  // Replace storage and navigation, never evaluate the source on the server.
  const script = html.slice(end)
    .replace("new URLSearchParams(location.search)", "new URLSearchParams(" + JSON.stringify(short ? source.short : "") + ")")
    .replace(/^const safeGet=.*$/m, "const safeGet=()=>null,save=(k,v)=>pilotSend(k==='theme'?'theme':'position',v);")
    .replace(/,url=\(i,extras=''\)=>.*?,link=\(i,name/, ",url=(i,extras='')=>'#lesson-'+i+(extras.includes('fast=')?'-short':''),link=(i,name")
    .replace(/location\.href=[^;\r\n]+/g, "pilotSend('next')");
  if (/location\.|localStorage|<script/i.test(script) || !script.includes("#lesson-")) throw Error("Unknown player");
  const bridge = [
    "const pilotSend=(type,value)=>parent.postMessage({type,value}," + JSON.stringify(origin) + ");",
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
    " const {theme,slide}=e.data||{};",
    " if(Object.hasOwn(palettes,theme))setTheme(theme);",
    " if(Number.isInteger(slide)&&slide>0&&slide<=len)go(slide);",
    "});",
    "window.addEventListener('load',()=>pilotSend('ready'));",
  ].join("\n");
  return head + '<script nonce="' + nonce + '">' + bridge + "\nconst " + start[1] + "=" + config +
    (source.id === "data" ? withoutPlanner(script) : script);
}
