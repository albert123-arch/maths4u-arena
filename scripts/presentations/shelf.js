"use strict";

const $ = id => document.getElementById(id);
let courses, chapters;

const library = $("library"), viewer = $("viewer"), stage = $("stage");
let session, items, selected, active, frame, pending, timer, reminder, heartbeat, previousFocus;
const request = (path, method = "GET", key = session, signal) =>
  fetch(path, { method, signal, cache: "no-store", credentials: "omit", headers: { Authorization: "Bearer " + key } });
function saved(key) {
  try { return JSON.parse(sessionStorage.getItem("pilot." + key)); } catch { return null; }
}
function remember(key, value) {
  try { sessionStorage.setItem("pilot." + key, JSON.stringify(value)); } catch { /* Optional storage */ }
}

function notice(text) {
  $("notice").textContent = text;
  $("notice").hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { $("notice").hidden = true; }, 3500);
}

function contents(course) {
  selected = course;
  const [name, paper, art] = courses.get(course);
  $("code").textContent = course.slice(0, 4) + "   /   " + paper;
  $("title").textContent = name;
  for (const g of document.querySelectorAll(".art g")) g.toggleAttribute("hidden", g.id !== art);
  $("course").value = course;
  for (const b of $("courses").children) b.setAttribute("aria-current", String(b.value === course));
  const rows = $("rows");
  rows.replaceChildren();
  let previous;
  for (const item of items.filter(it => it.course === course)) {
    const chapter = item.section.split(".")[0];
    if (chapter !== previous) {
      const h = document.createElement("h3");
      h.textContent = chapter.padStart(2, "0") + "  ·  " + chapters[course][chapter];
      h.lang = "en";
      rows.append(h);
      previous = chapter;
    }
    const node = $("row").content.firstElementChild.cloneNode(true);
    const start = node.querySelector(".start"), short = node.querySelector(".short");
    node.querySelector(".number").textContent = item.section;
    const label = node.querySelector(".name");
    label.textContent = item.title;
    if (item.part) {
      const sub = document.createElement("small");
      sub.textContent = "Part " + item.part;
      label.append(sub);
    }
    start.dataset.lesson = item.id;
    start.title = "Start from the beginning";
    start.onclick = () => openLesson(item);
    short.hidden = !item.hasShort;
    short.title = "Open the 40-minute lesson";
    short.setAttribute("aria-label", item.title + " · 40 minutes");
    short.onclick = () => openLesson(item, true);
    rows.append(node);
  }
  const last = saved("last"), resume = $("resume");
  const item = items.find(it => it.course === selected && it.id === last?.id && it.revision === last.revision);
  resume.hidden = !item;
  if (item) {
    resume.querySelector("span").textContent = "Resume · " + item.section +
      (item.part ? " · Part " + item.part : "") + (last.short ? " · 40 min" : "") + " · Question " + last.slide;
    resume.onclick = () => openLesson(item, last.short, last.slide);
  }
}

function shade(on) {
  stage.classList.toggle("shaded", on);
  $("shade").setAttribute("aria-pressed", String(on));
  $("shade").textContent = on ? "Show" : "Blank screen";
  if (!on) frame?.focus();
}
function discard() {
  pending?.abort();
  clearTimeout(reminder);
  frame?.remove();
  frame = active = null;
  shade(false);
}
function home() {
  if (viewer.hidden) return;
  discard();
  viewer.hidden = true;
  library.hidden = false;
  contents(selected);
  (previousFocus === $("resume") ? previousFocus :
    document.querySelector(".start[data-lesson='" + previousFocus + "']"))?.focus({ preventScroll: true });
}
function leave() {
  home();
  if (history.state?.show) history.back();
}
function stop(message) {
  clearInterval(heartbeat);
  discard();
  session = null;
  for (const key of ["session", "theme", "last"]) {
    try { sessionStorage.removeItem("pilot." + key); } catch { /* Optional storage */ }
  }
  document.body.classList.remove("locked");
  library.remove();
  viewer.remove();
  $("gate").textContent = message;
  $("gate").hidden = false;
}
async function check() {
  if (!session) return;
  try {
    if (!(await request("/active", "GET", session, AbortSignal.timeout(3000))).ok) throw Error();
    document.body.classList.remove("locked");
  } catch { stop("The local preview has ended. Restart it on this computer."); }
}
function nextPart(item) {
  const next = items[items.indexOf(item) + 1];
  return next?.course === item.course && next.section.split(".")[0] === item.section.split(".")[0] ? next : null;
}

async function openLesson(item, short = false, slide = 0) {
  if (!item || !session || (short && !item.hasShort)) return;
  if (viewer.hidden) {
    previousFocus = document.activeElement === $("resume") ? $("resume") : item.id;
    history.pushState({ show: true }, "");
  }
  discard();
  pending = new AbortController();
  const signal = pending.signal;
  active = { item, short, slide, ready: false };
  library.hidden = true;
  viewer.hidden = false;
  $("loading").hidden = false;
  $("heading").textContent = item.section + "  " + item.title +
    (item.part ? " · Part " + item.part : "") + (short ? " · 40 min" : "");
  $("next").hidden = !nextPart(item);
  $("notice").hidden = true;
  reminder = setTimeout(failed, 10000);
  try {
    const response = await request("/deck/" + item.id + (short ? "/short" : "/full"), "GET", session, signal);
    if (response.status === 403) return stop("Your preview session has expired.");
    if (!response.ok) throw Error();
    const html = await response.text();
    if (signal.aborted) return;
    frame = document.createElement("iframe");
    frame.title = item.title;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.allow = "fullscreen";
    frame.srcdoc = html;
    stage.append(frame);
  } catch { if (!signal.aborted) failed(); }
}
function failed() {
  leave();
  notice("This lesson could not open. Check the source file and its version.");
}

window.addEventListener("message", e => {
  if (!frame || e.source !== frame.contentWindow || e.origin !== "null" || !active) return;
  const { type, value } = e.data || {};
  const { item, short, slide } = active;
  if (type === "error") return failed();
  if (type === "ready" && !active.ready) {
    clearTimeout(reminder);
    $("loading").hidden = true;
    active.ready = true;
    // An opaque sandbox cannot be addressed by URL. Only send display preferences
    // to this specific frame, never the launcher token or an Arena credential.
    frame.contentWindow.postMessage({ theme: saved("theme"), slide }, "*");
    frame.focus();
    return;
  }
  if (!active.ready) return;
  if (type === "theme" && ["paper", "sea", "chalk", "night"].includes(value)) remember("theme", value);
  if (type === "position" && Number.isInteger(value) && value > 0 && value < 1000) {
    remember("last", { id: item.id, revision: item.revision, short, slide: value });
  }
  if (type === "home") leave();
  if (type === "external") notice("External sites are unavailable in this preview.");
  if (type === "next") {
    const next = nextPart(item);
    if (next) openLesson(next);
    else { leave(); notice("You have reached the end of this section."); }
  }
  if (type === "lesson" && typeof value === "string") {
    const route = /^#lesson-(\d+)(-short)?$/.exec(value);
    if (!route) return;
    const target = item.id.startsWith("angles-") ? items.find(it => it.id === "angles-" + route[1]) :
      route[1] === "1" ? item : null;
    if (target && (!route[2] || target.hasShort)) openLesson(target, !!route[2]);
    else notice("This lesson is outside the preview.");
  }
});
window.addEventListener("popstate", home);
window.addEventListener("keydown", e => { if (e.key === "Escape" && !viewer.hidden) leave(); });
window.addEventListener("pagehide", () => { document.body.classList.add("locked"); discard(); });
window.addEventListener("pageshow", e => { if (e.persisted) { home(); check(); } });
document.addEventListener("visibilitychange", () => {
  if (document.hidden && session) document.body.classList.add("locked");
  else if (!document.hidden) check();
});
$("course").onchange = e => contents(e.target.value);
$("back").onclick = leave;
$("next").onclick = () => openLesson(nextPart(active.item));
$("shade").onclick = () => shade(!stage.classList.contains("shaded"));
$("close").onclick = () => {
  void request("/close", "POST").catch(() => {});
  stop("Preview closed. Start a new session on this computer to open the library again.");
};

async function start() {
  const ticket = location.hash.slice(1);
  history.replaceState(null, "", "/");
  session = saved("session");
  if (ticket) {
    const response = await request("/session", "POST", ticket);
    if (!response.ok) throw Error();
    session = await response.text();
    remember("session", session);
  }
  if (!session) throw Error();
  const response = await request("/shelf");
  if (!response.ok) throw Error();
  const shelf = await response.json();
  items = shelf.items;
  courses = new Map(shelf.courses);
  chapters = shelf.chapters;
  for (const [course, [name]] of courses) {
    const button = document.createElement("button");
    button.value = course;
    const code = document.createElement("b");
    code.textContent = course.slice(0, 4);
    button.append(code, name);
    button.onclick = () => contents(course);
    $("courses").append(button);
    $("course").add(new Option(code.textContent + " · " + name, course));
  }
  $("total").textContent = items.length + " lessons  ·  " + courses.size + " courses";
  const last = saved("last");
  contents(items.find(it => it.id === last?.id)?.course || items[0].course);
  $("gate").hidden = true;
  library.hidden = false;
  heartbeat = setInterval(check, 15000);
}
start().catch(() => stop("Private preview. Open the library using the local Arena launcher."));
