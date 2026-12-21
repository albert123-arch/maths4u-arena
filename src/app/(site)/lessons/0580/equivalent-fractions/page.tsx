import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {equivalentDeck} from "@/lib/public-equivalent-deck";

export const metadata:Metadata={
  title:equivalentDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Make equivalent fractions using equal strips and a hundred square. Check missing terms, mixed numbers and lowest terms using factors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={equivalentDeck}/>;
}
