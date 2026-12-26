import {normalPilot,rootsPilot} from "./lesson-pilots";
import {chapterOf,chapters,course} from "./public-lesson";
import {lowerBook} from "./public-lower-lessons";
import {additionalBook as additional} from "./public-additional-lessons";

// The catalogue only needs the public route metadata. The selected page loads its own lesson.
export type LessonLink = {section:string; name:string; contents:string; start:string};
type Chapter = {number:string; title:string; lessons:LessonLink[]};
export type LibraryBook = {store:string; code:string; title:string; label:string; chapters:Chapter[]};

function book(store:string,code:string,title:string,label:string,names:Record<string,string>,
  entries:readonly {section:string;name:string;path:string;anchor:string}[]):LibraryBook {
  const chapters:Chapter[]=[];
  for(const {section,name,path,anchor} of entries){
    const number=chapterOf(section);
    if(chapters.at(-1)?.number!==number)chapters.push({number,title:names[number],lessons:[]});
    chapters.at(-1)!.lessons.push({section,name,contents:path+"#contents",start:path+"#"+anchor+"/60"});
  }
  return {store,code,title,label,chapters};
}

function pilot(p:typeof rootsPilot|typeof normalPilot,paper:string,section:string,chapter:string):LibraryBook {
  const path="/courses/maths4u-9709-"+paper+"/topics/"+p.id;
  const title=p.subject.split(" · ")[1];
  const lesson={section,name:p.title,contents:path+"#"+p.prefix+"-lesson",start:path+"#present-"+p.prefix+"-"+p.steps[0][0]};
  return {store:"9709."+paper,code:"9709",title,label:paper.toUpperCase(),
    chapters:[{number:chapterOf(section),title:chapter,lessons:[lesson]}]};
}

export const books:LibraryBook[]=[
  ...([7,8,9] as const).map(stage=>{
    const b=lowerBook(stage);
    return book(b.store,b.code,b.level,b.title,b.chapters,b.course);
  }),
  book("0580","0580","IGCSE Mathematics","Core & Extended",chapters,course),
  book(additional.store,additional.code,additional.title,additional.level,additional.chapters,additional.course),
  pilot(rootsPilot,"p1","1.1","Quadratics"),
  pilot(normalPilot,"s1","8.1","The normal distribution")
];

export const libraryChapters=books.flatMap(book=>book.chapters.map(chapter=>({
  book,chapter,hash:"#"+book.store+"/"+chapter.number
})));
export const lessonCount=libraryChapters.reduce((n,{chapter})=>n+chapter.lessons.length,0);

export function findLessons(query:string){
  const terms=query.trim().toLowerCase().match(/stage\s+\d+\b|\S+/g)??[];
  return libraryChapters.flatMap(({book,chapter,hash})=>{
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
}
