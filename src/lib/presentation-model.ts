export const presentationModes = {
  full: "Full lesson",
  short: "40 min",
  book: "Book order",
  test: "Test",
  "test-1": "Q1–5 · 39 min",
  "test-2": "Q6–8 · 36 min",
} as const;
export type PresentationMode = keyof typeof presentationModes;

export type PresentationItem = {
  id: string;
  title: string;
  section: string;
  course: string;
  chapter: string;
  chapterNumber: number;
  n: number;
  focus?: string;
  minutes?: number;
  part?: number;
  modes: PresentationMode[];
  archive?: string;
  revision: string;
};

export type Show = { item: PresentationItem; mode: PresentationMode; slide: number; question?: string };

export type PresentationLibrary = {
  items: PresentationItem[];
  archive0580: boolean;
  archive0606: boolean;
  archive9231: boolean;
  archive9709: boolean;
  courses: [string, string][];
  pinnedId: string | null;
  revision: number;
  session: string;
  room?: { bound: boolean; enabled: boolean; expires: string | null };
};

export type PresentationChange =
  | { type: "pin"; id: string | null }
  | { type: "room"; enabled: boolean; expires: string | null };

export function lessonLabel(item: PresentationItem) {
  return (/^\d/.test(item.section) ? item.section + " " : "") + item.title + (item.part ? " · Part " + item.part : "");
}

export function modeLabel(item: PresentationItem, mode: PresentationMode) {
  if (mode === "short" && item.minutes) return item.minutes + " min";
  return mode === "test" ? (item.course === "9709 P1" ? "30 min test" : "75 min test") : presentationModes[mode];
}

// S1 numbers its reviews after the teaching chapters. All other directories
// use the file number within the current chapter.
export function directory(items: PresentationItem[], item: PresentationItem) {
  return items.filter(x => x.course === item.course && (item.course === "9709 S1" || x.chapterNumber === item.chapterNumber));
}

export function linkedPresentation(items: PresentationItem[], item: PresentationItem, link: string): Show | null {
  const match = /^#lesson-(\d{1,3})(?:-(short|book|test(?:-[12])?))?(?:\?q=([^#&]{1,180}))?$/.exec(link);
  if (!match) return null;
  const target = directory(items, item).find(x => x.n === Number(match[1]));
  const mode = (match[2] || "full") as PresentationMode;
  if (!target?.modes.includes(mode)) return null;
  const question = match[3] ? new URLSearchParams("q=" + match[3]).get("q") ?? undefined : undefined;
  return { item: target, mode, question, slide: 0 };
}

export function nextPresentation(items: PresentationItem[], show: Show): Show | null {
  const { item, mode } = show;
  const sequence = directory(items, item).filter(x => mode !== "short" || x.modes.includes("short"));
  const target = sequence[sequence.findIndex(x => x.id === item.id) + 1];
  if (!target || mode.startsWith("test")) return null;
  return { item: target, mode: target.modes.includes(mode) ? mode : "full", slide: 0 };
}
