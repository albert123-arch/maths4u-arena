import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {perimeterDeck} from "@/lib/public-perimeter-deck";

export const metadata:Metadata={
  title:perimeterDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Measure boundaries, test equal perimeters and trace the exposed edges of sectors and compound curves.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={perimeterDeck}/>;
}
