import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {indicesDeck} from "@/lib/public-indices-deck";

export const metadata:Metadata={
  title:indicesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build powers from prime factors, model index laws, investigate reciprocals and roots and solve equations by matching bases.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={indicesDeck}/>;
}
