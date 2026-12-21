import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {netsDeck} from "@/lib/public-nets-deck";

export const metadata:Metadata={
  title:netsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Sketch a solid, fold a cube net and match its seams and corners in a rotatable model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={netsDeck}/>;
}
