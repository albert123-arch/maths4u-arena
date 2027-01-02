import {advancedBooks} from "./public-advanced-lessons";
import {chapterOf,chapters,course,lessonReader,type LessonEntry} from "./public-lesson";
import {lowerBook} from "./public-lower-lessons";
import {additionalBook as additional} from "./public-additional-lessons";

// The catalogue only needs the public route metadata. The selected page loads its own lesson.
export type LessonLink = {section:string; name:string; contents:string; start:string; practice:string; sourcePath?:string};
type Chapter = {number:string; title:string; lessons:LessonLink[]};
export type LibraryBook = {store:string; code:string; title:string; label:string; chapters:Chapter[]};
type Entry = (LessonEntry & {sourcePath?:string}) | Extract<typeof advancedBooks.p1.course[number],{pilot:boolean}>;

function book(store:string,code:string,title:string,label:string,names:Record<string,string>,
  entries:readonly Entry[]):LibraryBook {
  const chapters:Chapter[]=[];
  for(const entry of entries){
    const {section,name,path,anchor}=entry;
    const number=chapterOf(section);
    if(chapters.at(-1)?.number!==number)chapters.push({number,title:names[number],lessons:[]});
    chapters.at(-1)!.lessons.push("pilot" in entry
      ?{section,name,contents:path,start:path.split("#")[0]+"#"+anchor,practice:path.split("#")[0]+"#practice"}
      :{section,name,contents:path+"#contents",start:path+"#"+anchor+"/60",practice:lessonReader(entry)+"#practice",
        ...(entry.sourcePath?{sourcePath:entry.sourcePath}:{})});
  }
  return {store,code,title,label,chapters};
}

function advancedBook(b:typeof advancedBooks.p1){
  return book(b.store,b.code,b.title,b.level,b.chapters,b.course);
}

export const books:LibraryBook[]=[
  ...([7,8,9] as const).map(stage=>{
    const b=lowerBook(stage);
    return book(b.store,b.code,b.level,b.title,b.chapters,b.course);
  }),
  book("0580","0580","IGCSE Mathematics","Core & Extended",chapters,course),
  book(additional.store,additional.code,additional.title,additional.level,additional.chapters,additional.course),
  advancedBook(advancedBooks.p1),
  advancedBook(advancedBooks.p2),
  advancedBook(advancedBooks.p3),
  advancedBook(advancedBooks.m1),
  advancedBook(advancedBooks.s1),
  advancedBook(advancedBooks.s2),
  advancedBook(advancedBooks.fp1),
  advancedBook(advancedBooks.fp2),
  advancedBook(advancedBooks.fs),
  advancedBook(advancedBooks.fm)
];

export const libraryChapters=books.flatMap(book=>book.chapters.map(chapter=>({
  book,chapter,hash:"#"+book.store+"/"+chapter.number
})));
export const lessonCount=libraryChapters.reduce((n,{chapter})=>n+chapter.lessons.filter(l=>!l.sourcePath).length,0);

export function findLessons(query:string,currentBook?:string,onlyCurrent=false){
  const terms=query.toLowerCase().replace(/\b(?:year|grade|yr|stage|y)\s*([789])\b/g,"stage$1")
    .replace(/\b(?:chapter|ch)\.?\s*0*(\d+)\b/g,"ch$1")
    .replace(/\badd\s*maths\b/g,"0606").replace(/\bfurther\s*maths\b/g,"9231")
    .replace(/симметри[яию]/gu,"symmetr").split(/[\s,·:]+/).filter(Boolean);
  const byChapter=terms.every(t=>/^(?:stage[789]|0862|0580|0606|9709|9231|f?p[123]|s[12]|m1|fm|fs|\d{1,2})$/.test(t));
  const matches=libraryChapters.flatMap(({book,chapter,hash})=>{
    if(onlyCurrent&&book.store!==currentBook)return [];
    const label=[book.code,book.title,book.label,chapter.title].join(" ").toLowerCase();
    const lessons=chapter.lessons.filter(({section,name})=>{
      const text=label+" "+section.toLowerCase()+" "+name.toLowerCase();
      return terms.every(term=>{
        if(/^stage\d+$/.test(term))return book.store==="0862.s"+term.slice(5);
        if(/^ch\d+$/.test(term))return chapter.number===term.slice(2);
        if(/^(?:f?p[123]|s[12]|m1|fm|fs)$/.test(term))return book.label.toLowerCase()===term;
        if(/^(0862|0580|0606|9709|9231)$/.test(term))return book.code===term;
        if(byChapter&&/^\d{1,2}$/.test(term))return chapter.number===String(Number(term));
        // Decimal factors such as 0.1 and 0.01 are part of lesson titles.
        if(/^[1-9]\d*\.[a-z0-9]+$/.test(term))return section.toLowerCase()===term;
        return text.includes(term);
      });
    });
    return lessons.length?[{book,chapter,hash,lessons}]:[];
  }).sort((a,b)=>Number(b.book.store===currentBook)-Number(a.book.store===currentBook));
  // Deduplicate after matching so an explicit book or section number always wins.
  const preferred=new Map<string,LessonLink>();
  for(const {book,lessons} of matches)for(const lesson of lessons){
    const canonical=lesson.sourcePath?lesson.sourcePath+"#contents":lesson.contents;
    const existing=preferred.get(canonical);
    if(!existing||book.store===currentBook||(existing.sourcePath&&currentBook!=="9709.p2")){
      preferred.set(canonical,lesson);
    }
  }
  const visible=new Set(preferred.values());
  return matches.flatMap(group=>{
    const lessons=group.lessons.filter(l=>visible.has(l));
    return lessons.length?[{...group,lessons}]:[];
  });
}

// A tab remembers a position, never a URL to follow or an answer.
export function resumeLesson(book:LibraryBook,position:string){
  const parts=/^(\d+\.[\da-z]+)\/(60|full)\/([1-9]\d{0,2})$/i.exec(position);
  if(!parts)return;
  const [,section,mode,number]=parts;
  const chapter=book.chapters.find(c=>c.number===chapterOf(section));
  const lesson=chapter?.lessons.find(l=>l.section===section);
  if(!chapter||!lesson||!lesson.start.endsWith("/60"))return;
  return {lesson,number,href:lesson.start.slice(0,-2)+mode+"/"+number,hash:"#"+book.store+"/"+chapter.number};
}
