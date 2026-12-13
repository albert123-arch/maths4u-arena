export type PresentationItem = {
  id: string;
  title: string;
  section: string;
  course: string;
  chapter: string;
  part?: number;
  hasShort: boolean;
  revision: string;
};

export type Show = { item: PresentationItem; short: boolean; slide: number };

export type PresentationLibrary = {
  items: PresentationItem[];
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
  return item.section + " " + item.title + (item.part ? " · Part " + item.part : "");
}
