import {advancedBooks} from "./public-advanced-lessons";
import {chapterOf,chapters,course} from "./public-lesson";
import {lowerBook} from "./public-lower-lessons";
import {additionalBook as additional} from "./public-additional-lessons";

// The catalogue only needs the public route metadata. The selected page loads its own lesson.
export type LessonLink = {section:string; name:string; contents:string; start:string; sourcePath?:string};
type Chapter = {number:string; title:string; lessons:LessonLink[]};
export type LibraryBook = {store:string; code:string; title:string; label:string; chapters:Chapter[]};

function book(store:string,code:string,title:string,label:string,names:Record<string,string>,
  entries:readonly {section:string;name:string;path:string;anchor:string;pilot?:boolean;sourcePath?:string}[]):LibraryBook {
  const chapters:Chapter[]=[];
  for(const {section,name,path,anchor,pilot,sourcePath} of entries){
    const number=chapterOf(section);
    if(chapters.at(-1)?.number!==number)chapters.push({number,title:names[number],lessons:[]});
    chapters.at(-1)!.lessons.push(pilot
      ?{section,name,contents:path,start:path.split("#")[0]+"#"+anchor}
      :{section,name,contents:path+"#contents",start:path+"#"+anchor+"/60",...(sourcePath?{sourcePath}:{})});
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

export function findLessons(query:string,currentBook?:string){
  const terms=query.trim().toLowerCase().match(/stage\s+\d+\b|\S+/g)??[];
  const matches=libraryChapters.flatMap(({book,chapter,hash})=>{
    const label=[book.code,book.title,book.label,chapter.title].join(" ").toLowerCase();
    const lessons=chapter.lessons.filter(({section,name})=>{
      const text=label+" "+section.toLowerCase()+" "+name.toLowerCase();
      return terms.every(term=>{
        if(/^stage\s*\d+$/.test(term))return book.title.toLowerCase()===term.replace(/\s*(\d+)$/," $1");
        if(/^\d+\.[a-z0-9]+$/.test(term))return section.toLowerCase()===term;
        return text.includes(term);
      });
    });
    return lessons.length?[{book,chapter,hash,lessons}]:[];
  });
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
