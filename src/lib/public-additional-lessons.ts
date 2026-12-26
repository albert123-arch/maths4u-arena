export type AdditionalReader=`addmaths-0606-${string}`;
export type AdditionalLesson={
  programme:"0606";section:string;name:string;path:string;id:string;anchor:"show";topic:AdditionalReader;
};

export const additionalLessons:AdditionalLesson[]=[
  {programme:"0606",section:"2.1",name:"Completing the square and turning points",
    path:"/lessons/0606",id:"amTurning",anchor:"show",topic:"addmaths-0606-quadratics-simultaneous-turning-point"}
];

export const additionalBook={
  code:"0606",title:"Additional Mathematics",level:"Cambridge IGCSE",store:"0606",
  course:additionalLessons,
  chapters:{"2":"Quadratic functions"} as Record<string,string>,
  chapterStarts:additionalLessons.filter(item=>item.section.endsWith(".1"))
};

export function additionalReaderPath(topic:AdditionalReader){
  return "/courses/maths4u-0606/topics/"+topic;
}
